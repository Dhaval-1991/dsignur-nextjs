import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const RESEND_FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';

const siteEmail = 'dsignur01@gmail.com';
const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_EXTENSIONS = /\.(pdf|docx?|png|jpe?g|webp|zip)$/i;

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type') || '';

    let fullName: string;
    let email: string;
    let phone: string;
    let projectDescription: string;
    let consent = true;
    let companyName = '';
    let preferredContactMethod = 'Email';
    let services: string[] = [];
    let customService = '';
    let projectTitle = '';
    let businessGoal = '';
    let targetAudience = '';
    let deliverables = '';
    let visualStyle = '';
    let referenceLinks = '';
    let existingWebsite = '';
    let socialUrl = '';
    let expectedStartDate = '';
    let deadline = '';
    let deadlineFlexible = false;
    let budgetRange = '';
    let discoverySource = '';
    let additionalNotes = '';
    let whatsappPermission = false;
    let cityCountry = '';
    let files: File[] = [];

    if (contentType.includes('application/json')) {
      const body = await req.json();
      fullName = body.name || '';
      email = body.email || '';
      phone = body.phone || '';
      companyName = body.company || '';
      projectDescription = body.description || '';
      services = body.serviceNeeded ? [body.serviceNeeded] : [];
      budgetRange = body.budgetRange || '';
      deadline = body.timeline || '';
      projectTitle = body.projectType || '';
      preferredContactMethod = body.preferredCommunication || 'Email';
      consent = true;
    } else {
      const formData = await req.formData();

      const getString = (key: string): string => (formData.get(key) as string) || '';
      const getBool = (key: string): boolean => formData.get(key) === 'true';
      const getArray = (key: string): string[] => {
        const raw = formData.get(key);
        if (!raw) return [];
        try { return JSON.parse(raw as string); } catch { return []; }
      };

      fullName = getString('fullName');
      email = getString('email');
      phone = getString('phone');
      projectDescription = getString('projectDescription');
      consent = getBool('consent');
      companyName = getString('companyName');
      preferredContactMethod = getString('preferredContactMethod') || 'Email';
      services = getArray('services');
      customService = getString('customService');
      projectTitle = getString('projectTitle');
      businessGoal = getString('businessGoal');
      targetAudience = getString('targetAudience');
      deliverables = getString('deliverables');
      visualStyle = getString('visualStyle');
      referenceLinks = getString('referenceLinks');
      existingWebsite = getString('existingWebsite');
      socialUrl = getString('socialUrl');
      expectedStartDate = getString('expectedStartDate');
      deadline = getString('deadline');
      deadlineFlexible = getBool('deadlineFlexible');
      budgetRange = getString('budgetRange');
      discoverySource = getString('discoverySource');
      additionalNotes = getString('additionalNotes');
      whatsappPermission = getBool('whatsappPermission');
      cityCountry = getString('cityCountry');
      files = formData.getAll('files') as File[];
    }

    // Server-side validation
    if (!fullName.trim()) return NextResponse.json({ error: 'Full name is required' }, { status: 400 });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
    if (!projectDescription.trim()) return NextResponse.json({ error: 'Project description is required' }, { status: 400 });
    if (!consent) return NextResponse.json({ error: 'Consent is required' }, { status: 400 });

    // Process files (only for multipart form submissions)
    const attachmentMetadata: Array<{ name: string; path: string; size: number; type: string }> = [];

    if (!supabaseUrl || !supabaseServiceKey) {
      return NextResponse.json({ error: 'Database not configured' }, { status: 500 });
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    for (const file of files) {
      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json({ error: `File ${file.name} exceeds 10MB limit` }, { status: 400 });
      }
      if (!ALLOWED_EXTENSIONS.test(file.name)) {
        return NextResponse.json({ error: `File type not allowed: ${file.name}` }, { status: 400 });
      }

      const fileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
      const filePath = `enquiries/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('enquiry-attachments')
        .upload(filePath, file, { contentType: file.type });

      if (uploadError) {
        console.error('Upload error:', uploadError);
      } else {
        attachmentMetadata.push({
          name: file.name,
          path: filePath,
          size: file.size,
          type: file.type,
        });
      }
    }

    // Insert enquiry
    const { data, error } = await supabase
      .from('client_enquiries')
      .insert({
        full_name: fullName,
        company_name: companyName || null,
        email,
        phone,
        city_country: cityCountry || null,
        preferred_contact_method: preferredContactMethod || 'email',
        services,
        custom_service: customService || null,
        project_title: projectTitle || null,
        project_description: projectDescription,
        business_goal: businessGoal || null,
        target_audience: targetAudience || null,
        deliverables: deliverables || null,
        visual_style: visualStyle || null,
        reference_links: referenceLinks || null,
        existing_website: existingWebsite || null,
        social_url: socialUrl || null,
        expected_start_date: expectedStartDate || null,
        deadline: deadline || null,
        deadline_flexible: deadlineFlexible,
        budget_range: budgetRange,
        discovery_source: discoverySource || null,
        additional_notes: additionalNotes || null,
        consent,
        whatsapp_permission: whatsappPermission,
        attachments: attachmentMetadata,
      })
      .select('reference_number')
      .single();

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json({ error: 'Failed to save enquiry' }, { status: 500 });
    }

    const referenceNumber = data.reference_number;

    // Send email notifications via Resend (if configured)
    if (RESEND_API_KEY) {
      try {
        await sendNotificationEmails(supabase, {
          referenceNumber,
          fullName,
          email,
          phone,
          formData: {
            companyName,
            preferredContactMethod,
            services,
            customService,
            projectTitle,
            projectDescription,
            businessGoal,
            targetAudience,
            deliverables,
            visualStyle,
            referenceLinks,
            existingWebsite,
            socialUrl,
            expectedStartDate,
            deadline,
            deadlineFlexible,
            budgetRange,
            discoverySource,
            additionalNotes,
            whatsappPermission,
          },
          attachments: attachmentMetadata,
        });
      } catch (emailErr) {
        console.error('Email sending failed:', emailErr);
        // Don't fail the request — enquiry is saved
      }
    }

    return NextResponse.json({
      success: true,
      referenceNumber,
      message: 'Enquiry submitted successfully',
    });
  } catch (err) {
    console.error('API error:', err);
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 },
    );
  }
}

async function sendNotificationEmails(
  supabase: { storage: { from: (bucket: string) => { createSignedUrl: (path: string, expiresIn: number) => Promise<{ data: { signedUrl: string } | null }> } } },
  ctx: {
    referenceNumber: string;
    fullName: string;
    email: string;
    phone: string;
    formData: Record<string, string | boolean | string[]>;
    attachments: Array<{ name: string; path: string; size: number; type: string }>;
  },
) {
  const { referenceNumber, fullName, email, phone, formData: fd, attachments } = ctx;

  // Generate signed URLs for attachments
  let attachmentLinks = '';
  if (attachments.length > 0) {
    const links = await Promise.all(
      attachments.map(async (a) => {
        const { data } = await supabase.storage
          .from('enquiry-attachments')
          .createSignedUrl(a.path, 3600);
        return `${a.name}: ${data?.signedUrl || 'URL unavailable'}`;
      }),
    );
    attachmentLinks = links.join('\n');
  }

  const submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  const services = Array.isArray(fd.services) ? fd.services.join(', ') : '';
  const servicesList = services + (fd.customService ? `, ${fd.customService}` : '');

  // Notification email to DSIGNUR
  const notificationHtml = `
    <h2>New Project Enquiry — ${referenceNumber}</h2>
    <p><strong>Submitted:</strong> ${submittedAt}</p>
    <hr>
    <h3>Contact Details</h3>
    <p><strong>Name:</strong> ${fullName}</p>
    <p><strong>Company:</strong> ${fd.companyName || 'N/A'}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Preferred Contact:</strong> ${fd.preferredContactMethod}</p>
    <h3>Project Type</h3>
    <p><strong>Services:</strong> ${servicesList}</p>
    <h3>Project Requirements</h3>
    <p><strong>Title:</strong> ${fd.projectTitle || 'N/A'}</p>
    <p><strong>Description:</strong> ${fd.projectDescription}</p>
    <p><strong>Business Goal:</strong> ${fd.businessGoal || 'N/A'}</p>
    <p><strong>Target Audience:</strong> ${fd.targetAudience || 'N/A'}</p>
    <p><strong>Deliverables:</strong> ${fd.deliverables || 'N/A'}</p>
    <p><strong>Visual Style:</strong> ${fd.visualStyle || 'N/A'}</p>
    <p><strong>References:</strong> ${fd.referenceLinks || 'N/A'}</p>
    <p><strong>Existing Website:</strong> ${fd.existingWebsite || 'N/A'}</p>
    <p><strong>Social URL:</strong> ${fd.socialUrl || 'N/A'}</p>
    <h3>Timeline & Budget</h3>
    <p><strong>Start Date:</strong> ${fd.expectedStartDate || 'N/A'}</p>
    <p><strong>Deadline:</strong> ${fd.deadline || 'N/A'} (Flexible: ${fd.deadlineFlexible ? 'Yes' : 'No'})</p>
    <p><strong>Budget:</strong> ${fd.budgetRange || 'N/A'}</p>
    <h3>Additional</h3>
    <p><strong>Discovery Source:</strong> ${fd.discoverySource || 'N/A'}</p>
    <p><strong>Notes:</strong> ${fd.additionalNotes || 'N/A'}</p>
    <p><strong>WhatsApp Permission:</strong> ${fd.whatsappPermission ? 'Yes' : 'No'}</p>
    ${attachmentLinks ? `<h3>Attachments</h3><pre>${attachmentLinks}</pre>` : ''}
  `;

  // Confirmation email to client
  const confirmationHtml = `
    <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto;">
      <h1 style="font-size: 24px; color: #0A0A0A;">We received your project enquiry</h1>
      <p>Hi ${fullName},</p>
      <p>Thank you for reaching out to DSIGNUR. We've received your project enquiry and will get back to you within two working days.</p>
      <p style="background: #f4f4f0; padding: 16px; border-radius: 8px;">
        <strong>Your reference number:</strong><br>
        <span style="font-family: monospace; font-size: 18px; color: #2457FF;">${referenceNumber}</span>
      </p>
      <p><strong>Selected services:</strong> ${servicesList}</p>
      <p>If you have any questions in the meantime, feel free to reply to this email or contact us:</p>
      <p>
        Email: ${siteEmail}<br>
        Phone: +91 884 957 8108
      </p>
      <p style="color: #888; font-size: 14px; margin-top: 32px;">
        DSIGNUR — Creative Agency, Ahmedabad, India
      </p>
    </div>
  `;

  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: RESEND_FROM_EMAIL,
      to: [siteEmail],
      subject: `New Project Enquiry — ${referenceNumber} — ${fullName}`,
      html: notificationHtml,
    }),
  });

  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: RESEND_FROM_EMAIL,
      to: [email],
      subject: 'We received your project enquiry — DSIGNUR',
      html: confirmationHtml,
    }),
  });
}
