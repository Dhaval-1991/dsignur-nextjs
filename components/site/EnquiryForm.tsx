'use client';

import { useState } from 'react';
import { ArrowUpRight, ArrowLeft, ArrowRight, Check, Loader2, AlertCircle } from 'lucide-react';
import { siteConfig } from '@/data/site';

type FormData = {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  cityCountry: string;
  preferredContactMethod: string;
  services: string[];
  customService: string;
  projectTitle: string;
  projectDescription: string;
  businessGoal: string;
  targetAudience: string;
  deliverables: string;
  visualStyle: string;
  referenceLinks: string;
  existingWebsite: string;
  socialUrl: string;
  expectedStartDate: string;
  deadline: string;
  deadlineFlexible: boolean;
  budgetRange: string;
  discoverySource: string;
  additionalNotes: string;
  consent: boolean;
  whatsappPermission: boolean;
  files: File[];
};

const STEPS = [
  { id: 0, label: 'Contact' },
  { id: 1, label: 'Project Type' },
  { id: 2, label: 'Requirements' },
  { id: 3, label: 'Timeline & Budget' },
  { id: 4, label: 'Files' },
  { id: 5, label: 'Review' },
];

const SERVICE_OPTIONS = [
  'Brand Identity',
  'Logo Design',
  'Graphic Design',
  'Social Media Design',
  'Social Media Management',
  'Website Design',
  'Website Development',
  'UI/UX Design',
  'Packaging Design',
  'Video Editing',
  'Motion Graphics',
  'Marketing Campaign',
  'Print Design',
  'Other',
];

const BUDGET_RANGES = [
  'Below ₹10,000',
  '₹10,000–₹25,000',
  '₹25,000–₹50,000',
  '₹50,000–₹1,00,000',
  'Above ₹1,00,000',
  'Not decided yet',
];

const CONTACT_METHODS = ['Email', 'WhatsApp', 'Phone Call'];

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/png',
  'image/jpeg',
  'image/webp',
  'application/zip',
];

const emptyForm: FormData = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  cityCountry: '',
  preferredContactMethod: 'Email',
  services: [],
  customService: '',
  projectTitle: '',
  projectDescription: '',
  businessGoal: '',
  targetAudience: '',
  deliverables: '',
  visualStyle: '',
  referenceLinks: '',
  existingWebsite: '',
  socialUrl: '',
  expectedStartDate: '',
  deadline: '',
  deadlineFlexible: false,
  budgetRange: '',
  discoverySource: '',
  additionalNotes: '',
  consent: false,
  whatsappPermission: false,
  files: [],
};

export function EnquiryForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceNumber, setReferenceNumber] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const update = (field: keyof FormData, value: string | boolean | string[] | File[]) => {
    setData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const toggleService = (service: string) => {
    setData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    const valid = Array.from(fileList).filter((f) => {
      const typeOk = ALLOWED_TYPES.includes(f.type) || f.name.match(/\.(pdf|docx?|png|jpe?g|webp|zip)$/i);
      const sizeOk = f.size <= MAX_FILE_SIZE;
      return typeOk && sizeOk;
    });
    update('files', [...data.files, ...valid]);
  };

  const removeFile = (idx: number) => {
    update('files', data.files.filter((_, i) => i !== idx));
  };

  const validateStep = (s: number): boolean => {
    const errs: Record<string, string> = {};
    if (s === 0) {
      if (!data.fullName.trim()) errs.fullName = 'Please enter your full name';
      if (!data.email.trim()) errs.email = 'Please enter your email';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = 'Please enter a valid email';
      if (!data.phone.trim()) errs.phone = 'Please enter your mobile number';
    }
    if (s === 1) {
      if (data.services.length === 0) errs.services = 'Select at least one service';
      if (data.services.includes('Other') && !data.customService.trim()) errs.customService = 'Please specify';
    }
    if (s === 2) {
      if (!data.projectDescription.trim()) errs.projectDescription = 'Please describe your project';
    }
    if (s === 3) {
      if (!data.budgetRange) errs.budgetRange = 'Please select a budget range';
    }
    if (s === 5) {
      if (!data.consent) errs.consent = 'Please accept the consent to proceed';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const next = () => {
    if (validateStep(step)) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const back = () => setStep((s) => Math.max(s - 1, 0));

  const handleSubmit = async () => {
    if (!validateStep(5)) return;
    setSubmitting(true);
    setSubmitError('');

    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (key === 'files') {
          (value as File[]).forEach((file) => formData.append('files', file));
        } else if (Array.isArray(value)) {
          formData.append(key, JSON.stringify(value));
        } else if (typeof value === 'boolean') {
          formData.append(key, String(value));
        } else {
          formData.append(key, value as string);
        }
      });

      const res = await fetch('/api/enquiry', { method: 'POST', body: formData });
      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || 'Submission failed');
      }

      setReferenceNumber(result.referenceNumber);

      if (data.preferredContactMethod === 'WhatsApp' || data.whatsappPermission) {
        const msg = `Hi DSIGNUR, I'm ${data.fullName}. Ref: ${result.referenceNumber}. Interested in: ${data.services.join(', ')}. Project: ${data.projectTitle || 'TBD'}`;
        setWhatsappUrl(`${siteConfig.whatsappHref}?text=${encodeURIComponent(msg)}`);
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <Check size={32} className="text-primary" />
        </div>
        <h3 className="font-sans text-heading-sm font-medium tracking-tight mb-3">
          Enquiry received
        </h3>
        <p className="text-body text-ink/70 mb-2">Your reference number:</p>
        <p className="label-mono text-primary text-lg mb-6">{referenceNumber}</p>
        <p className="text-body-sm text-ink/60 max-w-sm mb-8">
          We&#39;ll get back to you within two working days. A confirmation email is on its way.
        </p>
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="label-mono group flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-background transition-transform hover:scale-[1.02]"
          >
            Continue on WhatsApp
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        )}
      </div>
    );
  }

  return (
    <div>
      {/* Progress indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs transition-colors ${
                  i <= step
                    ? 'border-primary bg-primary text-background'
                    : 'border-ink/20 text-muted'
                }`}
              >
                {i < step ? <Check size={14} /> : i + 1}
              </div>
              {i < STEPS.length - 1 && (
                <div className={`h-px w-8 md:w-12 ${i < step ? 'bg-primary' : 'bg-ink/20'}`} />
              )}
            </div>
          ))}
        </div>
        <p className="label-mono-sm text-muted mt-3">
          Step {step + 1} of {STEPS.length} — {STEPS[step].label}
        </p>
      </div>

      {/* Step content */}
      <div className="min-h-[280px]">
        {step === 0 && (
          <div className="space-y-6">
            <Field label="Full Name" name="fullName" value={data.fullName} onChange={(v) => update('fullName', v)} error={errors.fullName} />
            <Field label="Company or Brand Name" name="companyName" value={data.companyName} onChange={(v) => update('companyName', v)} required={false} />
            <Field label="Email Address" name="email" type="email" value={data.email} onChange={(v) => update('email', v)} error={errors.email} />
            <Field label="Mobile / WhatsApp Number" name="phone" type="tel" value={data.phone} onChange={(v) => update('phone', v)} error={errors.phone} />
            <Field label="City and Country" name="cityCountry" value={data.cityCountry} onChange={(v) => update('cityCountry', v)} required={false} />
            <div>
              <label className="label-mono-sm text-muted block mb-3">Preferred Contact Method</label>
              <div className="flex flex-wrap gap-3">
                {CONTACT_METHODS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => update('preferredContactMethod', m)}
                    className={`label-mono rounded-full border px-4 py-2 transition-colors ${
                      data.preferredContactMethod === m
                        ? 'border-primary bg-primary text-background'
                        : 'border-ink/20 hover:border-ink/40'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            <div>
              <label className="label-mono-sm text-muted block mb-4">What do you need help with?</label>
              <p className="text-body-sm text-muted mb-4">Select all that apply</p>
              {errors.services && <p className="text-body-sm text-red-500 mb-3">{errors.services}</p>}
              <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                {SERVICE_OPTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleService(s)}
                    className={`flex items-center gap-3 rounded-sm border px-4 py-3 text-left text-body transition-colors ${
                      data.services.includes(s)
                        ? 'border-primary bg-primary/5'
                        : 'border-ink/15 hover:border-ink/30'
                    }`}
                  >
                    <span className={`flex h-5 w-5 items-center justify-center rounded-sm border ${
                      data.services.includes(s) ? 'border-primary bg-primary text-background' : 'border-ink/30'
                    }`}>
                      {data.services.includes(s) && <Check size={12} />}
                    </span>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            {data.services.includes('Other') && (
              <Field label="Please specify" name="customService" value={data.customService} onChange={(v) => update('customService', v)} error={errors.customService} />
            )}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <Field label="Project Title" name="projectTitle" value={data.projectTitle} onChange={(v) => update('projectTitle', v)} required={false} />
            <div>
              <label className="label-mono-sm text-muted block mb-3">Tell Us About Your Project *</label>
              <textarea
                value={data.projectDescription}
                onChange={(e) => update('projectDescription', e.target.value)}
                rows={4}
                className="w-full resize-none border-b border-ink bg-transparent pb-3 text-body-lg placeholder:text-muted/60 focus:border-primary focus:outline-none transition-colors"
                placeholder="Describe your project in detail"
              />
              {errors.projectDescription && <p className="text-body-sm text-red-500 mt-1">{errors.projectDescription}</p>}
            </div>
            <Field label="Main Business Goal" name="businessGoal" value={data.businessGoal} onChange={(v) => update('businessGoal', v)} required={false} />
            <Field label="Target Audience" name="targetAudience" value={data.targetAudience} onChange={(v) => update('targetAudience', v)} required={false} />
            <Field label="Required Deliverables" name="deliverables" value={data.deliverables} onChange={(v) => update('deliverables', v)} required={false} />
            <Field label="Preferred Visual Style" name="visualStyle" value={data.visualStyle} onChange={(v) => update('visualStyle', v)} required={false} />
            <Field label="Reference Website or Inspiration Links" name="referenceLinks" value={data.referenceLinks} onChange={(v) => update('referenceLinks', v)} required={false} />
            <Field label="Existing Website URL" name="existingWebsite" value={data.existingWebsite} onChange={(v) => update('existingWebsite', v)} required={false} />
            <Field label="Existing Social Media URL" name="socialUrl" value={data.socialUrl} onChange={(v) => update('socialUrl', v)} required={false} />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <Field label="Expected Start Date" name="expectedStartDate" type="date" value={data.expectedStartDate} onChange={(v) => update('expectedStartDate', v)} required={false} />
            <Field label="Final Deadline" name="deadline" type="date" value={data.deadline} onChange={(v) => update('deadline', v)} required={false} />
            <div>
              <label className="label-mono-sm text-muted block mb-3">Is the deadline flexible?</label>
              <div className="flex gap-3">
                <button type="button" onClick={() => update('deadlineFlexible', true)} className={`label-mono rounded-full border px-5 py-2.5 transition-colors ${data.deadlineFlexible ? 'border-primary bg-primary text-background' : 'border-ink/20'}`}>Yes</button>
                <button type="button" onClick={() => update('deadlineFlexible', false)} className={`label-mono rounded-full border px-5 py-2.5 transition-colors ${!data.deadlineFlexible ? 'border-primary bg-primary text-background' : 'border-ink/20'}`}>No</button>
              </div>
            </div>
            <div>
              <label className="label-mono-sm text-muted block mb-3">Estimated Budget Range *</label>
              {errors.budgetRange && <p className="text-body-sm text-red-500 mb-2">{errors.budgetRange}</p>}
              <div className="flex flex-col gap-2">
                {BUDGET_RANGES.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => update('budgetRange', b)}
                    className={`rounded-sm border px-4 py-3 text-left text-body transition-colors ${
                      data.budgetRange === b ? 'border-primary bg-primary/5' : 'border-ink/15 hover:border-ink/30'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div>
              <label className="label-mono-sm text-muted block mb-3">Upload Files (Optional)</label>
              <p className="text-body-sm text-muted mb-4">
                Brief, existing logo, brand guidelines, reference images, documents.
                Max 10MB per file. PDF, DOC, PNG, JPG, WEBP, ZIP.
              </p>
              <input
                type="file"
                multiple
                onChange={(e) => handleFiles(e.target.files)}
                className="block w-full text-body-sm text-muted file:mr-4 file:rounded-full file:border-0 file:bg-primary file:px-4 file:py-2 file:text-background file:cursor-pointer file:transition-colors hover:file:bg-primary/80"
              />
              {data.files.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {data.files.map((f, i) => (
                    <li key={i} className="flex items-center justify-between text-body-sm">
                      <span className="truncate">{f.name}</span>
                      <button type="button" onClick={() => removeFile(i)} className="text-muted hover:text-red-500 ml-2">
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-6">
            <Field label="How did you hear about DSIGNUR?" name="discoverySource" value={data.discoverySource} onChange={(v) => update('discoverySource', v)} required={false} />
            <div>
              <label className="label-mono-sm text-muted block mb-3">Additional Notes</label>
              <textarea
                value={data.additionalNotes}
                onChange={(e) => update('additionalNotes', e.target.value)}
                rows={3}
                className="w-full resize-none border-b border-ink bg-transparent pb-3 text-body-lg placeholder:text-muted/60 focus:border-primary focus:outline-none transition-colors"
                placeholder="Anything else we should know?"
              />
            </div>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={data.consent}
                onChange={(e) => update('consent', e.target.checked)}
                className="mt-1 h-4 w-4 accent-primary"
              />
              <span className="text-body-sm text-ink/70">
                I agree to the processing of my data for the purpose of this enquiry. *
              </span>
            </label>
            {errors.consent && <p className="text-body-sm text-red-500">{errors.consent}</p>}
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={data.whatsappPermission}
                onChange={(e) => update('whatsappPermission', e.target.checked)}
                className="mt-1 h-4 w-4 accent-primary"
              />
              <span className="text-body-sm text-ink/70">
                You may contact me through WhatsApp
              </span>
            </label>
          </div>
        )}
      </div>

      {/* Error message */}
      {submitError && (
        <div className="mt-4 flex items-center gap-2 rounded-sm border border-red-500/30 bg-red-500/5 px-4 py-3 text-body-sm text-red-600">
          <AlertCircle size={16} />
          {submitError}
        </div>
      )}

      {/* Navigation buttons */}
      <div className="mt-8 flex items-center justify-between">
        {step > 0 ? (
          <button
            type="button"
            onClick={back}
            disabled={submitting}
            className="label-mono flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 transition-colors hover:border-ink/40 disabled:opacity-50"
          >
            <ArrowLeft size={14} />
            Back
          </button>
        ) : (
          <div />
        )}

        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={next}
            className="label-mono flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-background transition-colors hover:bg-primary"
          >
            Next
            <ArrowRight size={14} />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className="label-mono flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-background transition-transform hover:scale-[1.02] disabled:opacity-50"
          >
            {submitting ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                Submit enquiry
                <ArrowUpRight size={14} />
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  required = true,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="label-mono-sm text-muted block mb-3">
        {label} {required && '*'}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border-b border-ink bg-transparent pb-3 text-body-lg placeholder:text-muted/60 focus:border-primary focus:outline-none transition-colors"
      />
      {error && <p className="text-body-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
}
