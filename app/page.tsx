import { Hero } from '@/components/site/Hero';
import { AgencyIntro } from '@/components/site/AgencyIntro';
import { ServicesShowcase } from '@/components/site/ServicesShowcase';
import { CaseStudyTable } from '@/components/site/CaseStudyTable';
import { Process } from '@/components/site/Process';
import { Testimonials } from '@/components/site/Testimonials';
import { ProjectStart } from '@/components/site/ProjectStart';
// import { ContactSection } from '@/components/site/ContactSection';
import Link from 'next/link';
import { siteConfig } from '@/data/site';
import { QrCode } from '@/components/site/QrCode';
import { contactConfig } from '@/data/contact';
import { ArrowUpRight } from 'lucide-react';

export default function HomePage() {
  return (
    <> 
      <Hero />
      <AgencyIntro />
      <ServicesShowcase />
      <CaseStudyTable />
      <Process />
      <Testimonials />
      <ProjectStart />
      {/* <ContactSection /> */}
      <div className="container-siteee max-w-[2000px] px-6 lg:px-12 mx-auto pb-12 bg-pattern">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
            <div className="contact-form-panel md:col-span-7 p-10 rounded-[10px]">
              <ContactForm />
            </div>

            <div className="md:col-span-5 md:border-l md:border-ink/10 md:pl-12">
              <div className="space-y-10">
                <div>
                  <p className="label-mono-sm text-muted mb-3">Email</p>
                  <a
                    href={`mailto:${contactConfig.email}`}
                    className="text-body-lg hover:text-primary"
                  >
                    {contactConfig.email}
                  </a>
                </div>
                <div>
                  <p className="label-mono-sm text-muted mb-3">Phone</p>
                  <a
                    href={contactConfig.phoneHref}
                    className="text-body-lg hover:text-primary"
                  >
                    {contactConfig.phone}
                  </a>
                </div>
                <div>
                  <p className="label-mono-sm text-muted mb-3">Agency</p>
                  <p className="text-body-lg">{contactConfig.address}</p>
                  <p className="text-body-sm text-muted mt-1">By appointment</p>
                </div>
                <div>
                  <p className="label-mono-sm text-muted mb-3">Instagram</p>
                  <a
                    href={contactConfig.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-body-lg hover:text-primary"
                  >
                    {contactConfig.instagramHandle}
                  </a>
                </div>
                <div>
                  <p className="label-mono-sm text-muted mb-3">Follow us on Instagram</p>
                  <QrCode
                    url={contactConfig.instagramUrl}
                    size={128}
                    alt="QR code linking to DSIGNUR Instagram"
                  />
                </div>
              </div>
            </div>
        </div>
      </div>

      
    </>
  );
}


function ContactForm() {
  return (
    <form className="space-y-8" action={`mailto:${contactConfig.email}`} method="post">
      <FormField label="Name" name="name" type="text" placeholder="Your name" />
      <FormField label="Email" name="email" type="email" placeholder="you@company.com" />
      <FormField label="Company" name="company" type="text" placeholder="Optional" required={false} />
      <div>
        <label htmlFor="message" className="label-mono-sm text-muted block mb-3">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell us about the project"
          className="w-full resize-none border-b border-ink bg-transparent pb-3 text-body-lg placeholder:text-muted/60 focus:border-primary focus:outline-none transition-colors"
        />
      </div>
      <label className="flex items-start gap-3">
        <input
          type="checkbox"
          required
          className="mt-1 h-4 w-4 accent-primary"
        />
        <span className="contact-consent text-body-sm">
          I agree to the processing of my data for the purpose of contact.
        </span>
      </label>
      <button
        type="submit"
        className="label-mono group flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-background transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        Send message
        <ArrowUpRight
          size={16}
          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </button>
    </form>
  );
}

function FormField({
  label,
  name,
  type,
  placeholder,
  required = true,
}: {
  label: string;
  name: string;
  type: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="label-mono-sm text-muted block mb-3">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full border-b border-ink bg-transparent pb-3 text-body-lg placeholder:text-muted/60 focus:border-primary focus:outline-none transition-colors"
      />
    </div>
  );
}
