import {
  Globe, Workflow, Bot, MapPin, Palette, ShieldCheck, CheckCircle2, MessageCircle,
} from 'lucide-react';
import { PageHero, SectionHeading, CtaButton } from '@/components/ui';
import { SERVICES } from '@/lib/services';
import { SITE } from '@/lib/site';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe, Workflow, Bot, MapPin, Palette, ShieldCheck,
};

export default function Services() {
  return (
    <div>
      <PageHero
        eyebrow="Services"
        title="Digital services that pay for themselves"
        subtitle="From your first website to a fully automated booking flow — pick what you need now, add the rest later."
      />

      <section className="pb-20 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {SERVICES.map((s, i) => {
              const Icon = ICONS[s.icon];
              return (
                <article
                  key={s.id}
                  id={s.id}
                  className="scroll-mt-24 rounded-3xl border border-white/10 bg-navy-850 p-8 lg:p-10 transition-all duration-300 hover:border-accent-500/40"
                >
                  <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start">
                    <div>
                      <div className="flex items-center gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-300">
                          <Icon className="h-6 w-6" />
                        </span>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-widest text-mist-500">
                            Service {String(i + 1).padStart(2, '0')}
                          </p>
                          <h2 className="font-display text-2xl font-bold text-white">{s.name}</h2>
                        </div>
                      </div>
                      <p className="mt-3 text-sm font-medium uppercase tracking-wide text-accent-400">
                        {s.tagline}
                      </p>
                      <p className="mt-4 text-mist-400 leading-relaxed max-w-2xl">{s.description}</p>
                      <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                        {s.features.map((f) => (
                          <li key={f} className="flex items-start gap-2.5 text-sm text-mist-300">
                            <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-success" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="lg:w-52 flex lg:flex-col gap-3">
                      <CtaButton to="/consultation" className="w-full">Enquire</CtaButton>
                      <a
                        href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
                          'Hello! I am interested in your ' + s.name + ' service.'
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10"
                      >
                        <MessageCircle className="h-4 w-4" /> WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-16 rounded-3xl border border-accent-500/30 bg-gradient-to-br from-accent-700/20 to-navy-900 p-10 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Not sure which service you need?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-mist-300">
              That is exactly what the free consultation is for. Tell us your situation and we will recommend the shortest path.
            </p>
            <div className="mt-7 flex justify-center">
              <CtaButton to="/consultation">Book the Free Consultation</CtaButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
