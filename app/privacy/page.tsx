import { privacyContent } from '@/data/privacy';
import { siteConfig } from '@/data/site';
import { ScriptAccent } from '@/components/site/ScriptAccent';
import { MicroAnimation } from '@/components/site/MicroAnimation';

export const metadata = {
  title: 'Privacy Policy',
  description: 'How DSIGNUR handles personal data.',
};

export default function PrivacyPage() {
  return (
    <section className="bg-background pt-28 pb-22 md:pt-36 md:pb-30">
      <div className="container-site max-w-prose-narrow">
        <div className="mb-12 md:mb-16">
          <p className="label-mono-sm text-muted mb-6">Legal</p>
          <h1 className="font-sans text-display-md font-medium tracking-tight md:text-display-lg title-accent-bg">
            Privacy Policy
          </h1>
          <p className="label-mono-sm text-muted mt-4">Last updated: {privacyContent.updated}</p>
          <div className="mt-4 flex items-center gap-3">
            <ScriptAccent text="the necessary details" />
            <MicroAnimation type="line" />
          </div>
        </div>

        <p className="text-body-lg text-ink/70 mb-12 md:mb-16">
          {privacyContent.intro}
        </p>

        <div className="space-y-12">
          {privacyContent.sections.map((section, i) => (
            <div key={i} className="border-t border-ink/10 pt-8">
              <h2 className="font-sans text-heading-md font-medium tracking-tight mb-4">
                {section.heading}
              </h2>
              <p className="text-body text-ink/70">{section.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-ink/10 pt-8">
          <p className="text-body-sm text-muted">
            {siteConfig.name} — {siteConfig.address}
          </p>
          <p className="text-body-sm text-muted mt-1">
            Contact: <a href={`mailto:${siteConfig.email}`} className="hover:text-primary">{siteConfig.email}</a>
          </p>
          <p className="text-body-sm text-muted mt-1">
            Phone: <a href={siteConfig.phoneHref} className="hover:text-primary">{siteConfig.phone}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
