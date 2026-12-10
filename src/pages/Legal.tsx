import { PageHero } from '@/components/ui';
import { SITE } from '@/lib/site';
import type { ReactNode } from 'react';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-10">
      <h2 className="font-display text-xl font-semibold text-white">{title}</h2>
      <div className="mt-3 space-y-3 text-sm text-mist-400 leading-relaxed">{children}</div>
    </div>
  );
}

export function Privacy() {
  return (
    <div>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="How we collect, use and protect the information you share with us."
      />
      <section className="pb-20 lg:pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-mist-500">Last updated: December 2026</p>

          <Section title="1. What we collect">
            <p>
              When you submit a form on our website, we collect the details you
              provide: your name, business name, industry, email address, phone
              number (if you provide it) and your message.
            </p>
          </Section>

          <Section title="2. How we use it">
            <p>
              We use your information only to respond to your inquiry, prepare a
              proposal, and communicate with you about services you asked about. We
              do not sell, rent or share your information with third parties for
              their marketing.
            </p>
          </Section>

          <Section title="3. Where it is stored">
            <p>
              Form submissions are stored in a secure, access-controlled database.
              Only authorised people at {SITE.name} can view them.
            </p>
          </Section>

          <Section title="4. Your choices">
            <p>
              You can ask us at any time to show you the information we hold about
              you, correct it, or delete it. Email {SITE.email} and we will act on
              your request promptly.
            </p>
          </Section>

          <Section title="5. Cookies and analytics">
            <p>
              Our website itself does not track you with advertising cookies. If we
              add privacy-respecting analytics in the future, this policy will be
              updated first.
            </p>
          </Section>

          <Section title="6. Changes to this policy">
            <p>
              If we change this policy, the updated version will be published on
              this page with a new date.
            </p>
          </Section>
        </div>
      </section>
    </div>
  );
}

export function Terms() {
  return (
    <div>
      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        subtitle="The ground rules for working with us and using this website."
      />
      <section className="pb-20 lg:pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-mist-500">Last updated: December 2026</p>

          <Section title="1. Our services">
            <p>
              {SITE.name} provides website design and development, business
              automation, AI customer assistant setup, Google Business Profile
              assistance, social media design, and website maintenance. The exact
              scope, price and timeline of your project are defined in a written
              proposal agreed before work begins.
            </p>
          </Section>

          <Section title="2. Quotes and payment">
            <p>
              Quoted prices are fixed for 30 days. Unless stated otherwise in your
              proposal, projects begin after an agreed advance payment, with the
              balance due at completion. Monthly maintenance plans are billed at
              the start of each month and can be cancelled with 14 days' notice.
            </p>
          </Section>

          <Section title="3. What we deliver">
            <p>
              We commit to the deliverables listed in your proposal and to honest,
              measurable work. We do not guarantee search rankings, customer
              numbers, sales or business growth — no agency honestly can.
            </p>
          </Section>

          <Section title="4. Client responsibilities">
            <p>
              You agree to provide the content, images and feedback needed to
              complete your project, and to confirm that you have the right to use
              any materials you give us.
            </p>
          </Section>

          <Section title="5. Ownership">
            <p>
              Once your project is fully paid, the website, its content and your
              customer data belong to you. We may showcase completed work in our
              portfolio unless you ask us not to.
            </p>
          </Section>

          <Section title="6. AI assistant limitations">
            <p>
              Where we deploy an AI customer assistant on your behalf, it answers
              only from business information you approve. You remain responsible
              for the accuracy of the information you provide.
            </p>
          </Section>

          <Section title="7. Limitation of liability">
            <p>
              Our liability for any claim related to our services is limited to the
              amount you paid us for the service in question.
            </p>
          </Section>

          <Section title="8. Contact">
            <p>
              Questions about these terms? Email {SITE.email}.
            </p>
          </Section>
        </div>
      </section>
    </div>
  );
}
