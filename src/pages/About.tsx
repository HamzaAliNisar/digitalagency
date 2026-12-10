import { Target, Eye, HeartHandshake, Compass } from 'lucide-react';
import { PageHero, SectionHeading, Card, CtaButton } from '@/components/ui';

const VALUES = [
  {
    icon: Target,
    title: 'Practical over flashy',
    text: 'Every feature we recommend should earn its keep — bring inquiries, save time, or build trust. If it does none of those, we skip it.',
  },
  {
    icon: Eye,
    title: 'Honest marketing',
    text: 'We never guarantee rankings, sales or growth. We deliver measurable work — a fast website, working forms, better visibility — and report results honestly.',
  },
  {
    icon: HeartHandshake,
    title: 'Small businesses first',
    text: 'We price and plan for real budgets. Our packages are designed so a two-chair dental clinic gets the same care as a bigger client.',
  },
  {
    icon: Compass,
    title: 'Long-term thinking',
    text: 'We build websites that can grow — into booking systems, automation, and AI assistants — so you never have to start over.',
  },
];

export default function About() {
  return (
    <div>
      <PageHero
        eyebrow="About us"
        title="A digital agency built for local businesses"
        subtitle="NexaGrow Digital exists because good local businesses deserve the same quality of online presence as big brands — at a price that makes sense."
      />

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 items-start">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Our story"
                title="We started where our clients are"
              />
              <div className="mt-6 space-y-4 text-mist-400 leading-relaxed">
                <p>
                  NexaGrow Digital began with a simple observation: excellent local
                  businesses — clinics, salons, restaurants, dealerships — were
                  losing customers not because of their service, but because nobody
                  could find them online. Their competitors with a basic website
                  were winning calls before they even rang.
                </p>
                <p>
                  We set out to fix that with professional, affordable websites and
                  simple automation: inquiry forms that never lose a message,
                  booking systems that confirm themselves, and a presence on Google
                  that does the first impression properly.
                </p>
                <p>
                  We focus on dental clinics first because that is where we know
                  the customer journey best — but everything we build works for any
                  service business that books customers.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-navy-850 p-8">
              <h3 className="font-display text-xl font-semibold text-white">Our mission</h3>
              <p className="mt-3 text-sm text-mist-400 leading-relaxed">
                To help small and medium businesses get discovered online, receive
                more customer inquiries, manage appointments, and automate
                repetitive tasks — through professional websites and honest digital
                services.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-4 text-center">
                {[
                  { n: '6', l: 'Core services' },
                  { n: '7+', l: 'Industries served' },
                  { n: '1 day', l: 'Reply time' },
                ].map((s) => (
                  <div key={s.l} className="rounded-xl bg-navy-900 border border-white/5 px-2 py-4">
                    <p className="font-display text-xl font-bold text-accent-400">{s.n}</p>
                    <p className="mt-1 text-xs text-mist-500">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-navy-900/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What we believe"
            title="Principles we work by"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {VALUES.map((v) => (
              <Card key={v.title}>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500/15 text-accent-300">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{v.title}</h3>
                <p className="mt-2 text-sm text-mist-400 leading-relaxed">{v.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Let\u2019s see if we are a good fit
          </h2>
          <p className="mt-4 text-mist-400 leading-relaxed">
            A free consultation costs you 20 minutes and tells you exactly where
            your online presence stands.
          </p>
          <div className="mt-8 flex justify-center">
            <CtaButton to="/consultation">Get a Free Consultation</CtaButton>
          </div>
        </div>
      </section>
    </div>
  );
}
