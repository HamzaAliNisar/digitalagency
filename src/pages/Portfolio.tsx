import { CheckCircle2, Clock, Tag } from 'lucide-react';
import { PageHero, SectionHeading, Card, CtaButton } from '@/components/ui';
import { PORTFOLIO, COMING_SOON } from '@/lib/portfolio';

export default function Portfolio() {
  return (
    <div>
      <PageHero
        eyebrow="Portfolio"
        title="Work that shows what we can do"
        subtitle="Every project here is a real build or an active concept for an industry we serve."
      />

      <section className="pb-20 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {PORTFOLIO.map((item) => (
              <Card key={item.title} className="overflow-hidden p-0">
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-56 w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-850 to-transparent" />
                  <span className="absolute bottom-4 left-6 rounded-full bg-accent-500/90 px-3 py-1 text-xs font-semibold text-white">
                    {item.industry}
                  </span>
                </div>
                <div className="p-6 lg:p-8">
                  <h2 className="font-display text-xl font-bold text-white">{item.title}</h2>
                  <p className="mt-3 text-sm text-mist-400 leading-relaxed">{item.summary}</p>
                  <ul className="mt-5 space-y-2">
                    {item.results.map((r) => (
                      <li key={r} className="flex items-start gap-2.5 text-sm text-mist-300">
                        <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-success" />
                        {r}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-navy-900 px-3 py-1 text-xs text-mist-400"
                      >
                        <Tag className="h-3 w-3 text-accent-400" /> {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-20">
            <SectionHeading
              eyebrow="In the studio"
              title="Currently in design"
              subtitle="Projects we are working on right now — they will appear here once launched."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {COMING_SOON.map((item) => (
                <div key={item.title} className="relative overflow-hidden rounded-2xl border border-white/10">
                  <img src={item.image} alt={item.title} className="h-44 w-full object-cover opacity-30" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 to-navy-950/40" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-warning/20 px-3 py-1 text-xs font-medium text-warning">
                      <Clock className="h-3 w-3" /> Coming soon
                    </span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm text-mist-300">{item.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-20 rounded-3xl border border-accent-500/30 bg-gradient-to-br from-accent-700/20 to-navy-900 p-10 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Want a project like these?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-mist-300">
              Tell us about your business and we will show you exactly what we would build for it.
            </p>
            <div className="mt-7 flex justify-center">
              <CtaButton to="/consultation">Start Your Project</CtaButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
