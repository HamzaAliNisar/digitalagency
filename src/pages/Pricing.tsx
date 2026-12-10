import { CheckCircle2, Minus, Info, MessageCircle } from 'lucide-react';
import { PageHero, SectionHeading, CtaButton } from '@/components/ui';
import { PRICING, FAQS } from '@/lib/services';
import { SITE } from '@/lib/site';
import { useState, type ReactNode } from 'react';

const EXTRAS: { name: string; note: string }[] = [
  { name: 'Domain name (annual)', note: 'Roughly PKR 2,000–4,000/year, billed by the registrar' },
  { name: 'Hosting (annual)', note: 'Free tiers available for most small sites; paid tiers quoted honestly if needed' },
  { name: 'Custom quotation', note: 'Free of charge — larger or unusual projects are quoted individually' },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-white/10 bg-navy-850 overflow-hidden">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
        <span className="font-medium text-white">{q}</span>
        <span className="text-accent-400 text-xl leading-none">{open ? '\u2212' : '+'}</span>
      </button>
      {open && <p className="px-6 pb-5 text-sm text-mist-400 leading-relaxed animate-fade-in">{a}</p>}
    </div>
  );
}

function Plan({ plan, children }: { plan: (typeof PRICING)[number]; children?: ReactNode }) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 ${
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
      <p className="mt-4">
        <span className="font-display text-3xl font-bold text-white">{plan.price}</span>
        <span className="ml-2 text-xs text-mist-500">{plan.period}</span>
      </p>
      <p className="mt-3 text-sm text-mist-400 leading-relaxed">{plan.description}</p>
      <ul className="mt-6 flex-1 space-y-2.5">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-mist-300">
            <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-success" />
            {f}
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}

export default function Pricing() {
  return (
    <div>
      <PageHero
        eyebrow="Pricing"
        title="Honest pricing for real budgets"
        subtitle="Fixed prices agreed before work starts. No hourly billing surprises, no hidden fees."
      />

      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {PRICING.map((plan) => (
              <Plan key={plan.name} plan={plan}>
                <div className="mt-6 space-y-2.5">
                  <CtaButton to="/consultation" className="w-full">
                    {plan.period === 'per month' ? 'Ask about this plan' : 'Start with this'}
                  </CtaButton>
                  <a
                    href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
                      'Hello! I want to know more about the ' + plan.name + '.'
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10"
                  >
                    <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
                  </a>
                </div>
              </Plan>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-white/10 bg-navy-850 p-8 lg:p-10">
            <div className="flex items-center gap-3">
              <Minus className="h-5 w-5 text-accent-400" />
              <h2 className="font-display text-2xl font-bold text-white">What about other costs?</h2>
            </div>
            <p className="mt-3 text-sm text-mist-400 max-w-2xl">
              We list every ongoing cost up front so you can plan. Nothing on this
              page is charged by us without telling you first.
            </p>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="pb-3 pr-6 font-medium text-mist-300">Item</th>
                    <th className="pb-3 font-medium text-mist-300">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {EXTRAS.map((e) => (
                    <tr key={e.name} className="border-b border-white/5">
                      <td className="py-4 pr-6 font-medium text-white">{e.name}</td>
                      <td className="py-4 text-mist-400">{e.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-8 flex items-start gap-3 rounded-xl border border-accent-500/25 bg-accent-500/10 p-4">
              <Info className="h-4 w-4 mt-0.5 shrink-0 text-accent-400" />
              <p className="text-sm text-mist-300 leading-relaxed">
                Prices shown are introductory starting prices and may be adjusted as
                we learn what different projects require. Any quote you receive is
                fixed for 30 days. For larger projects we typically take an advance
                and split the rest across milestones — the exact schedule is in your
                written proposal.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Pricing FAQ" title="Common questions about costs" />
          <div className="mt-10 grid gap-4 max-w-3xl mx-auto">
            {FAQS.filter((f) =>
              ['costs', 'own my website', 'How long', 'need from me'].some((k) => f.q.includes(k) || f.a.toLowerCase().includes('cost'))
            ).map((f) => (
              <FaqItem key={f.q} q={f.q} a={f.a} />
            ))}
            {FAQS.filter((f) => !['costs', 'own my website', 'How long', 'need from me'].some((k) => f.q.includes(k) || f.a.toLowerCase().includes('cost'))).map((f) => (
              <FaqItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
