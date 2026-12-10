import { CalendarCheck, FileText, Rocket } from 'lucide-react';
import RequestForm from '@/components/RequestForm';

const WHAT_HAPPENS = [
  {
    icon: CalendarCheck,
    title: '1. We schedule a call',
    text: 'After you send the form, we reply within one business day to arrange a short call or visit at a time that suits you.',
  },
  {
    icon: FileText,
    title: '2. You get honest advice',
    text: 'We review your current online presence and tell you plainly what is working, what is missing, and what it should cost.',
  },
  {
    icon: Rocket,
    title: '3. You decide, no pressure',
    text: 'If we are a good fit, you get a written proposal. If not, you keep the advice — the consultation is free either way.',
  },
];

export default function Consultation() {
  return (
    <div className="relative overflow-hidden pt-32 lg:pt-40 pb-20 lg:pb-24">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(60% 70% at 50% 0%, rgba(47,127,255,0.15), transparent 70%)',
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center animate-fade-up">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-400">Free consultation</p>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
            Tell us about your business
          </h1>
          <p className="mt-5 text-lg text-mist-400 leading-relaxed">
            Twenty minutes, free of charge, and you will know exactly what your
            next step online should be — even if you never work with us.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_1fr] items-start">
          <div className="rounded-3xl border border-white/10 bg-navy-850 p-6 lg:p-10">
            <RequestForm type="consultation" submitLabel="Book my free consultation" />
          </div>

          <div className="space-y-4">
            {WHAT_HAPPENS.map((s) => (
              <div
                key={s.title}
                className="flex gap-4 rounded-2xl border border-white/10 bg-navy-900/60 p-6 transition-all duration-300 hover:border-accent-500/40"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-500/15 text-accent-300">
                  <s.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-mist-400 leading-relaxed">{s.text}</p>
                </div>
              </div>
            ))}
            <div className="rounded-2xl border border-success/25 bg-success/10 p-5">
              <p className="text-sm text-mist-200 leading-relaxed">
                No obligation, no automated sales calls, and your details are never
                shared with anyone. If we cannot help, we will say so.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
