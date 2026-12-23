import { siteConfig } from '@/data/site';
import { ScriptAccent } from '@/components/site/ScriptAccent';
import { MicroAnimation } from '@/components/site/MicroAnimation';

export const metadata = {
  title: 'Terms',
  description: 'Terms of service for DSIGNUR.',
};

export default function TermsPage() {
  return (
    <section className="bg-background pt-24 md:pt-28">
      <div className="container-sitee max-w-prose-narrow px-6 lg:px-10">
        <div className="mb-16">
          <p className="label-mono-sm text-muted mb-6">Legal</p>
          <h1 className="font-sans text-display-sm font-medium tracking-tight pacifico-font title-accent-bg">
            Terms of Service
          </h1>
          <div className="mt-4 flex items-center gap-3">
            <ScriptAccent text="the necessary details" />
            <MicroAnimation type="line" />
          </div>
        </div>

        <div className="space-y-8 text-body-lg text-ink/80">
          <div>
            <h2 className="font-sans text-heading-sm font-medium tracking-tight mb-3">
              1. Engagement
            </h2>
            <p>
              All projects are governed by a written proposal and contract agreed
              upon before work begins. These terms apply in addition to, not in
              place of, that contract.
            </p>
          </div>

          <div>
            <h2 className="font-sans text-heading-sm font-medium tracking-tight mb-3">
              2. Scope and revisions
            </h2>
            <p>
              Each project includes the scope and number of revision rounds
              specified in the proposal. Work outside the agreed scope is billed
              separately at the rate stated in the contract.
            </p>
          </div>

          <div>
            <h2 className="font-sans text-heading-sm font-medium tracking-tight mb-3">
              3. Payment
            </h2>
            <p>
              Payment terms are defined in the proposal. Unless otherwise agreed,
              an initial deposit is required before work begins, with the balance
              due upon delivery. Late payments may pause ongoing work.
            </p>
          </div>

          <div>
            <h2 className="font-sans text-heading-sm font-medium tracking-tight mb-3">
              4. Intellectual property
            </h2>
            <p>
              On full payment, all rights to the final delivered work transfer to
              the client. {siteConfig.name} retains the right to display the work
              in its portfolio and marketing materials unless otherwise agreed in
              writing.
            </p>
          </div>

          <div>
            <h2 className="font-sans text-heading-sm font-medium tracking-tight mb-3">
              5. Confidentiality
            </h2>
            <p>
              Both parties agree to keep confidential any non-public information
              shared during the course of a project. This obligation survives the
              end of the engagement.
            </p>
          </div>

          <div>
            <h2 className="font-sans text-heading-sm font-medium tracking-tight mb-3">
              6. Liability
            </h2>
            <p>
              {siteConfig.name} is not liable for indirect or consequential
              damages arising from the use of delivered work. Total liability is
              limited to the project fees paid.
            </p>
          </div>

          <div>
            <h2 className="font-sans text-heading-sm font-medium tracking-tight mb-3">
              7. Governing law
            </h2>
            <p>
              These terms are governed by the laws of India. Any disputes shall be
              resolved in the courts of Ahmedabad, Gujarat, India.
            </p>
          </div>
        </div>

        <p className="mt-12 label-mono-sm text-muted">
          Last updated: {new Date().getFullYear()}
        </p>
      </div>
    </section>
  );
}
