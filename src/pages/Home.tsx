import { Link } from 'react-router-dom';
import {
  Rocket, Globe, Workflow, Bot, MapPin, Palette, ShieldCheck, CheckCircle2,
  ArrowRight, Search, MessageSquare, CalendarCheck, ChevronDown,
  Stethoscope, Scissors, Car, UtensilsCrossed, GraduationCap, Dumbbell, Store,
} from 'lucide-react';
import { SectionHeading, Card, CtaButton } from '@/components/ui';
import { SERVICES, PRICING, FAQS } from '@/lib/services';
import { PORTFOLIO } from '@/lib/portfolio';
import { INDUSTRIES, SITE } from '@/lib/site';
import { useState } from 'react';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe, Workflow, Bot, MapPin, Palette, ShieldCheck,
  Stethoscope, Scissors, Car, UtensilsCrossed, GraduationCap, Dumbbell, Store,
};

const PROBLEMS = [
  {
    icon: Search,
    title: 'Customers can\u2019t find you',
    text: 'Most people search online before they visit a business. Without a proper website, you are invisible to them.',
  },
  {
    icon: MessageSquare,
    title: 'Inquiries get lost',
    text: 'Calls, chats and walk-ins are easy to forget. Missed messages mean missed customers.',
  },
  {
    icon: CalendarCheck,
    title: 'Bookings eat your day',
    text: 'Confirming appointments and sending reminders by hand takes hours every week.',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Free consultation',
    text: 'We discuss your business, your customers, and what would genuinely help. No pressure, no obligation.',
  },
  {
    step: '02',
    title: 'Proposal & plan',
    text: 'You get a clear written proposal with exactly what we will build, the timeline, and the price.',
  },
  {
    step: '03',
    title: 'Build & launch',
    text: 'We design, build and test your website, then launch it with your input at every step.',
  },
  {
    step: '04',
    title: 'Support & grow',
    text: 'After launch we keep things running smoothly and help you automate more over time.',
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-white/10 bg-navy-850 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-medium text-white">{q}</span>
        <ChevronDown
          className={`h-5 w-5 text-accent-400 shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <p className="px-6 pb-5 text-sm text-mist-400 leading-relaxed animate-fade-in">{a}</p>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 lg:pt-44 pb-20 lg:pb-28">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(70% 90% at 30% 0%, rgba(47,127,255,0.18), transparent 65%), radial-gradient(50% 60% at 85% 30%, rgba(47,127,255,0.08), transparent 70%)',
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent-500/30 bg-accent-500/10 px-4 py-1.5 text-xs font-medium text-accent-300">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
                Digital Growth & Automation Agency
              </span>
              <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-white leading-[1.15]">
                Get discovered online. Win more customers.{' '}
                <span className="text-accent-400">Automate the rest.</span>
              </h1>
              <p className="mt-6 text-lg text-mist-400 leading-relaxed max-w-xl">
                We help local businesses — dental clinics, salons, dealerships and
                more — get found online, receive more customer inquiries, and
                automate everyday tasks with professional websites and digital
                solutions.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <CtaButton to="/consultation">Get a Free Consultation</CtaButton>
                <CtaButton to="/portfolio" variant="secondary">See Our Work</CtaButton>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mist-400">
                {['No technical knowledge needed', 'Clear fixed pricing', 'You own your website'].map((t) => (
                  <span key={t} className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-success" /> {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative animate-fade-in lg:justify-self-end">
              <div className="absolute -inset-6 bg-accent-500/10 rounded-3xl blur-3xl" />
              <div className="relative rounded-3xl border border-white/10 bg-navy-850 p-6 shadow-2xl shadow-black/40">
                <p className="text-xs font-semibold uppercase tracking-widest text-mist-400">
                  Sample: clinic inquiry dashboard
                </p>
                <div className="mt-4 space-y-3">
                  {[
                    { name: 'Ayesha R.', text: 'Appointment request — teeth cleaning', time: '2 min ago', tag: 'New' },
                    { name: 'Bilal M.', text: 'Asked about braces pricing', time: '26 min ago', tag: 'New' },
                    { name: 'Sana K.', text: 'Confirmed visit — Saturday 11:00', time: '1 hr ago', tag: 'Booked' },
                  ].map((row) => (
                    <div key={row.name} className="flex items-start gap-3 rounded-xl bg-navy-900 border border-white/5 p-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-500/15 text-accent-300 text-xs font-bold">
                        {row.name.charAt(0)}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white">{row.name}</p>
                        <p className="text-xs text-mist-400 truncate">{row.text}</p>
                      </div>
                      <span
                        className={`ml-auto shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                          row.tag === 'New' ? 'bg-accent-500/15 text-accent-300' : 'bg-success/15 text-success'
                        }`}
                      >
                        {row.tag}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-center text-xs text-mist-500">
                  Illustration of what your inquiry dashboard could look like
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The problem"
            title="Great businesses stay hidden online"
            subtitle="Sound familiar? These are the three problems we hear most from local business owners."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PROBLEMS.map((p) => (
              <Card key={p.title}>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-error/15 text-error">
                  <p.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-sm text-mist-400 leading-relaxed">{p.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="py-20 lg:py-24 bg-navy-900/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What we do"
            title="Everything your business needs to grow online"
            subtitle="Six focused services, delivered end to end. Start with one and add more as your business grows."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => {
              const Icon = ICONS[s.icon];
              return (
                <Card key={s.id}>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500/15 text-accent-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-white">{s.name}</h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wide text-accent-400">{s.tagline}</p>
                  <p className="mt-3 text-sm text-mist-400 leading-relaxed">{s.description}</p>
                  <Link
                    to="/services"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-400 hover:text-accent-300 transition-colors"
                  >
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Who we serve"
            title="Built for local businesses"
            subtitle="We focus on dental clinics first — and our approach works for any service business that books customers."
          />
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {INDUSTRIES.map((ind) => {
              const Icon = ICONS[ind.icon];
              return (
                <Link
                  key={ind.name}
                  to="/industries"
                  className={`inline-flex items-center gap-2.5 rounded-2xl border px-5 py-3.5 text-sm font-medium transition-all hover:-translate-y-0.5 ${
                    'niche' in ind && ind.niche
                      ? 'border-accent-500/50 bg-accent-500/10 text-white shadow-md shadow-accent-500/10'
                      : 'border-white/10 bg-navy-850 text-mist-300 hover:border-accent-500/40 hover:text-white'
                  }`}
                >
                  <Icon className="h-4.5 w-4.5 h-[18px] w-[18px] text-accent-400" />
                  {ind.name}
                  {'niche' in ind && ind.niche && (
                    <span className="rounded-full bg-accent-500 px-2 py-0.5 text-[10px] font-semibold text-white">Focus</span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="py-20 lg:py-24 bg-navy-900/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why NexaGrow"
            title="A partner, not a vendor"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Plain-language pricing', text: 'Fixed prices, agreed before work starts. No surprises on the invoice.' },
              { title: 'You own everything', text: 'Your domain, your website, your customer data. Always.' },
              { title: 'Honest marketing', text: 'We never promise rankings or sales — only measurable, useful work.' },
              { title: 'Built to automate', text: 'Every website we ship can grow into booking and automation later.' },
            ].map((item) => (
              <Card key={item.title}>
                <CheckCircle2 className="h-6 w-6 text-success" />
                <h3 className="mt-4 font-display text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-mist-400 leading-relaxed">{item.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio preview */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our work"
            title="Recent projects"
            subtitle="A sample of the kind of websites and systems we build for local businesses."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {PORTFOLIO.slice(0, 2).map((item) => (
              <Link
                key={item.title}
                to="/portfolio"
                className="group relative overflow-hidden rounded-2xl border border-white/10"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-transparent" />
                <div className="absolute bottom-0 p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent-300">{item.industry}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-mist-300 line-clamp-2">{item.summary}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <CtaButton to="/portfolio" variant="secondary">View Full Portfolio</CtaButton>
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="py-20 lg:py-24 bg-navy-900/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Pricing"
            title="Clear pricing, no surprises"
            subtitle="Starting packages for small businesses. Custom quotes are always free."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PRICING.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                  plan.highlighted
                    ? 'border-accent-500/60 bg-gradient-to-b from-accent-500/15 to-navy-850 shadow-lg shadow-accent-500/10'
                    : 'border-white/10 bg-navy-850 hover:border-accent-500/40'
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent-500 px-3 py-1 text-[11px] font-semibold text-white">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-lg font-semibold text-white">{plan.name}</h3>
                <p className="mt-3">
                  <span className="font-display text-2xl font-bold text-white">{plan.price}</span>
                  <span className="ml-1.5 text-xs text-mist-500">{plan.period}</span>
                </p>
                <p className="mt-2 text-sm text-mist-400 leading-relaxed">{plan.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <CtaButton to="/pricing" variant="secondary">See Pricing Details</CtaButton>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How it works"
            title="From first call to launch in four steps"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <div key={s.step} className="relative">
                <div className="rounded-2xl border border-white/10 bg-navy-850 p-6 h-full transition-all duration-300 hover:border-accent-500/40">
                  <span className="font-display text-3xl font-bold text-accent-500/40">{s.step}</span>
                  <h3 className="mt-3 font-display text-base font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm text-mist-400 leading-relaxed">{s.text}</p>
                </div>
                {i < STEPS.length - 1 && (
                  <ArrowRight className="absolute top-1/2 -right-3.5 hidden md:block h-5 w-5 -translate-y-1/2 text-accent-500/50" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-24 bg-navy-900/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="FAQ" title="Questions people ask us" />
          <div className="mt-12 grid gap-4 max-w-3xl mx-auto">
            {FAQS.map((f) => (
              <FaqItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-accent-500/30 bg-gradient-to-br from-accent-700/30 via-navy-850 to-navy-900 px-6 py-16 text-center sm:px-16">
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(50% 70% at 50% 0%, rgba(47,127,255,0.2), transparent 70%)',
              }}
            />
            <div className="relative">
              <Rocket className="h-10 w-10 text-accent-400 mx-auto" />
              <h2 className="mt-5 font-display text-3xl sm:text-4xl font-bold text-white">
                Ready to put your business on the map?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-mist-300 leading-relaxed">
                Book a free consultation. We will look at your online presence and
                tell you honestly what would help — even if it is not us.
              </p>
              <div className="mt-8 flex justify-center">
                <CtaButton to="/consultation">Get a Free Consultation</CtaButton>
              </div>
              <p className="mt-6 text-xs text-mist-500">
                Prefer email? Write to {SITE.email}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
