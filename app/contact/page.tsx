// import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { contactConfig, faqs } from '@/data/contact';
// import { siteConfig } from '@/data/site';
// import { QrCode } from '@/components/site/QrCode';
import { ContactSection } from '@/components/site/ContactSection';

export const metadata = {
  title: 'Contact',
  description: 'Start a project with DSIGNUR. We reply within two working days.',
};

export default function ContactPage() {
  return (
    <section className="bg-background pt-24 md:pt-28">
      <div className="container-siteee px-6 lg:px-10">
        <div className="mb-16 md:mb-24">
          <h1 className="font-sans text-display-sm font-medium tracking-tight text-balance pacifico-font title-accent-bg">
            {contactConfig.heading}
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-ink/70">
            {contactConfig.intro}
          </p>
          <div className="mt-6 flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            <span className="label-mono-sm text-muted">{contactConfig.availability}</span>
          </div>
          <p className="handwritten-tag text-primary mt-6">let's make something good</p>
        </div>

        
        {/* /* contact form */ }
        <ContactSection />



        <div className="mt-22 md:mt-30">
          <div className="mb-8 md:mb-12">
            <p className="label-mono-sm text-muted mb-4">FAQ</p>
            <h2 className="pacifico-font text-display-sm font-medium tracking-tight md:text-display-md title-accent-bg">
              Common questions
            </h2>
          </div>
          <div className="border-t border-ink/10">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group border-b border-ink/10 py-3 md:py-6"
              >
                <summary className="flex cursor-pointer items-center justify-between list-none">
                  <h3 className="font-sans text-heading-sm font-medium tracking-tight md:text-heading-md">
                    {faq.question}
                  </h3>
                  <span className="label-mono text-[20px] sm:text-[30px] lg:text-[50px] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl text-body-lg text-ink/70">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// function ContactForm() {
//   return (
//     <form className="space-y-8" action={`mailto:${contactConfig.email}`} method="post">
//       <FormField label="Name" name="name" type="text" placeholder="Your name" />
//       <FormField label="Email" name="email" type="email" placeholder="you@company.com" />
//       <FormField label="Company" name="company" type="text" placeholder="Optional" required={false} />
//       <div>
//         <label htmlFor="message" className="label-mono-sm text-muted block mb-3">
//           Message
//         </label>
//         <textarea
//           id="message"
//           name="message"
//           rows={5}
//           required
//           placeholder="Tell us about the project"
//           className="w-full resize-none border-b border-ink bg-transparent pb-3 text-body-lg placeholder:text-muted/60 focus:border-primary focus:outline-none transition-colors"
//         />
//       </div>
//       <label className="flex items-start gap-3">
//         <input
//           type="checkbox"
//           required
//           className="mt-1 h-4 w-4 accent-primary"
//         />
//         <span className="text-body-sm text-ink/70">
//           I agree to the processing of my data for the purpose of contact.
//         </span>
//       </label>
//       <button
//         type="submit"
//         className="label-mono group flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-background transition-colors hover:bg-primary"
//       >
//         Send message
//         <ArrowUpRight
//           size={16}
//           className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//         />
//       </button>
//     </form>
//   );
// }

// function FormField({
//   label,
//   name,
//   type,
//   placeholder,
//   required = true,
// }: {
//   label: string;
//   name: string;
//   type: string;
//   placeholder?: string;
//   required?: boolean;
// }) {
//   return (
//     <div>
//       <label htmlFor={name} className="label-mono-sm text-muted block mb-3">
//         {label}
//       </label>
//       <input
//         id={name}
//         name={name}
//         type={type}
//         required={required}
//         placeholder={placeholder}
//         className="w-full border-b border-ink bg-transparent pb-3 text-body-lg placeholder:text-muted/60 focus:border-primary focus:outline-none transition-colors"
//       />
//     </div>
//   );
// }
