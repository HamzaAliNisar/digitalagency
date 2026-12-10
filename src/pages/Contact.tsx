import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { PageHero } from '@/components/ui';
import RequestForm from '@/components/RequestForm';
import { SITE } from '@/lib/site';

export default function Contact() {
  return (
    <div>
      <PageHero
        eyebrow="Contact"
        title="Talk to us about your business"
        subtitle="Ask anything — a question about your website, an idea for automation, or just where to start."
      />

      <section className="pb-20 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
                { icon: Phone, label: 'Phone', value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, '')}` },
                { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', href: `https://wa.me/${SITE.whatsapp}` },
                { icon: MapPin, label: 'Location', value: SITE.location },
                { icon: Clock, label: 'Working hours', value: 'Mon–Sat, 10:00 AM – 7:00 PM (PKT)' },
              ].map((c) => {
                const inner = (
                  <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-navy-850 p-5 transition-all duration-300 hover:border-accent-500/40">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-500/15 text-accent-300">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-mist-500">{c.label}</p>
                      <p className="mt-1 text-sm font-medium text-white">{c.value}</p>
                    </div>
                  </div>
                );
                return c.href ? (
                  <a key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                    {inner}
                  </a>
                ) : (
                  <div key={c.label}>{inner}</div>
                );
              })}
            </div>

            <div className="rounded-3xl border border-white/10 bg-navy-850 p-6 lg:p-10">
              <h2 className="font-display text-xl font-semibold text-white">Send us a message</h2>
              <p className="mt-2 text-sm text-mist-400">
                We reply within one business day.
              </p>
              <div className="mt-6">
                <RequestForm type="contact" submitLabel="Send message" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
