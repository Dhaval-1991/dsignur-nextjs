'use client';

import { useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useIsomorphicLayoutEffect } from '@/lib/use-isomorphic-layout-effect';
import { contactConfig } from '@/data/contact';
import { siteConfig } from '@/data/site';
import { ArrowUpRight, Check, Loader2, AlertCircle } from 'lucide-react';

type ContactFormData = {
  name: string;
  email: string;
  company: string;
  phone: string;
  serviceNeeded: string;
  budgetRange: string;
  timeline: string;
  projectType: string;
  description: string;
  preferredCommunication: string;
};

const SERVICE_OPTIONS = [
  'Brand Identity',
  'Web Design',
  'Development',
  'Motion & Interaction',
  'Strategy',
  'Other',
];

const BUDGET_RANGES = [
  'Below ₹10,000',
  '₹10,000–₹25,000',
  '₹25,000–₹50,000',
  '₹50,000–₹1,00,000',
  'Above ₹1,00,000',
];

const TIMELINES = ['ASAP', '1–2 months', '3–4 months', 'Flexible'];

const PROJECT_TYPES = ['New Brand', 'Redesign', 'Website', 'Campaign', 'Other'];

const COMMUNICATION = ['Email', 'WhatsApp', 'Phone Call'];

const emptyForm: ContactFormData = {
  name: '',
  email: '',
  company: '',
  phone: '',
  serviceNeeded: '',
  budgetRange: '',
  timeline: '',
  projectType: '',
  description: '',
  preferredCommunication: 'Email',
};

export function ContactSection() {
  const rootRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<ContactFormData>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const update = (field: keyof ContactFormData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!data.name.trim()) errs.name = 'Required';
    if (!data.email.trim()) errs.email = 'Required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = 'Invalid email';
    if (!data.serviceNeeded) errs.serviceNeeded = 'Select a service';
    if (!data.budgetRange) errs.budgetRange = 'Select a budget';
    if (!data.description.trim()) errs.description = 'Tell us about your project';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || 'Submission failed');
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.set([headingRef.current, cardRef.current], { opacity: 0, y: 30 });
      const st = ScrollTrigger.create({
        trigger: root,
        start: 'top 72%',
        onEnter: () => {
          gsap.to(headingRef.current, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' });
          gsap.to(cardRef.current, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.15 });
        },
      });
      return () => st.kill();
    }, root);

    return () => ctx.revert();
  }, []);

  if (submitted) {
    return (
      <section id="contact" className="bg-background py-14 md:py-22 lg:py-30">
        <div className="container-site">
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
              <Check size={40} className="text-primary" />
            </div>
            <h3 className="font-sans text-heading-lg font-medium tracking-tight mb-3">
              Message received
            </h3>
            <p className="text-body-lg text-muted max-w-md">
              Thank you for reaching out. We&apos;ll get back to you within two working days.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={rootRef}
      id="contact"
      className="bg-background py-12 md:py-18 lg:py-22"
    >
      <div className="container-siteee px-6 lg:px-12 mx-auto">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          {/* LEFT — info */}
          <div className="md:col-span-5">
            <div ref={headingRef}>
              {/* <p className="label-mono-sm text-muted mb-4">04 — Contact</p> */}
              <h2 className="contact-section-heading font-sans font-medium pacifico-font title-accent-bg">
                Let&apos;s Create Something Extraordinary.
              </h2>
              <p className="text-body-lg text-muted mt-6 max-w-md">
                Tell us about your project. We reply to every message within two working days.
              </p>
            </div>

            <div className="mt-10 space-y-6">
              <div>
                <p className="label-mono-sm text-muted mb-1">Email</p>
                <a href={`mailto:${contactConfig.email}`} className="text-body-lg hover:text-primary transition-colors">
                  {contactConfig.email}
                </a>
              </div>
              <div>
                <p className="label-mono-sm text-muted mb-1">Phone</p>
                <a href={contactConfig.phoneHref} className="text-body-lg hover:text-primary transition-colors">
                  {contactConfig.phone}
                </a>
              </div>
              <div>
                <p className="label-mono-sm text-muted mb-1">Location</p>
                <p className="text-body-lg">{contactConfig.address}</p>
              </div>
              <div>
                <p className="label-mono-sm text-muted mb-1">Social</p>
                <a
                  href={contactConfig.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-body-lg hover:text-primary transition-colors"
                >
                  {contactConfig.instagramHandle}
                </a>
              </div>
              <div className="flex items-center gap-2 pt-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
                <span className="label-mono-sm text-muted">
                  {contactConfig.availability}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT — glass card form */}
          <div className="md:col-span-7">
            <div ref={cardRef} className="contact-glass-card">
              <div className="space-y-6">
                <FloatingField label="Name" value={data.name} onChange={(v) => update('name', v)} error={errors.name} />
                <FloatingField label="Email" type="email" value={data.email} onChange={(v) => update('email', v)} error={errors.email} />
                <FloatingField label="Company" value={data.company} onChange={(v) => update('company', v)} required={false} />
                <FloatingField label="Phone" type="tel" value={data.phone} onChange={(v) => update('phone', v)} required={false} />

                <FloatingSelect
                  label="Service Needed"
                  value={data.serviceNeeded}
                  onChange={(v) => update('serviceNeeded', v)}
                  options={SERVICE_OPTIONS}
                  error={errors.serviceNeeded}
                />
                <FloatingSelect
                  label="Budget Range"
                  value={data.budgetRange}
                  onChange={(v) => update('budgetRange', v)}
                  options={BUDGET_RANGES}
                  error={errors.budgetRange}
                />
                <FloatingSelect
                  label="Timeline"
                  value={data.timeline}
                  onChange={(v) => update('timeline', v)}
                  options={TIMELINES}
                  required={false}
                />
                <FloatingSelect
                  label="Project Type"
                  value={data.projectType}
                  onChange={(v) => update('projectType', v)}
                  options={PROJECT_TYPES}
                  required={false}
                />

                <div className="floating-field floating-field--textarea">
                  <textarea
                    id="description"
                    value={data.description}
                    onChange={(e) => update('description', e.target.value)}
                    rows={4}
                    className="floating-input floating-input--textarea"
                    placeholder=" "
                  />
                  <label htmlFor="description" className="floating-label">
                    Describe your project {errors.description && <span className="text-red-500">— {errors.description}</span>}
                  </label>
                </div>

                <div>
                  <p className="contact-pref-label mb-4">Preferred Communication</p>
                  <div className="flex flex-wrap gap-3">
                    {COMMUNICATION.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => update('preferredCommunication', m)}
                        className={`contact-pref-btn ${
                          data.preferredCommunication === m
                            ? 'is-selected'
                            : ''
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {submitError && (
                  <div className="flex items-center gap-2 rounded-sm border border-red-500/30 bg-red-500/5 px-4 py-3 text-body-sm text-red-600">
                    <AlertCircle size={16} />
                    {submitError}
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="contact-submit-btn group"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit
                      <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingField({
  label,
  type = 'text',
  value,
  onChange,
  error,
  required = true,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
}) {
  return (
    <div className="floating-field">
      <input
        id={label}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="floating-input"
        placeholder=" "
      />
      <label htmlFor={label} className="floating-label">
        {label} {required && !error && '*'}
        {error && <span className="text-red-500"> — {error}</span>}
      </label>
    </div>
  );
}

function FloatingSelect({
  label,
  value,
  onChange,
  options,
  error,
  required = true,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  error?: string;
  required?: boolean;
}) {
  return (
    <div className="floating-field">
      <select
        id={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`floating-input ${value ? 'floating-input--filled' : ''}`}
      >
        <option value="" disabled></option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      <label htmlFor={label} className={`floating-label ${value ? 'floating-label--floated' : ''}`}>
        {label} {required && !error && '*'}
        {error && <span className="text-red-500"> — {error}</span>}
      </label>
    </div>
  );
}
