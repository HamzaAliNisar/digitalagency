import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}) {
  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-widest text-accent-400">{eyebrow}</p>
      )}
      <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-mist-400 leading-relaxed">{subtitle}</p>}
    </div>
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-navy-850 p-6 transition-all duration-300 hover:border-accent-500/40 hover:bg-navy-800 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30 ${className}`}
    >
      {children}
    </div>
  );
}

export function CtaButton({
  to,
  children,
  variant = 'primary',
  className = '',
}: {
  to: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
}) {
  const styles =
    variant === 'primary'
      ? 'bg-accent-500 text-white shadow-md shadow-accent-500/30 hover:bg-accent-400 hover:shadow-lg hover:shadow-accent-500/40 hover:-translate-y-0.5'
      : 'border border-white/15 text-white hover:bg-white/10 hover:border-white/25';
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all ${styles} ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="relative overflow-hidden pt-32 lg:pt-40 pb-16">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(60% 80% at 50% 0%, rgba(47,127,255,0.14), transparent 70%)',
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center animate-fade-up">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-400">{eyebrow}</p>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
            {title}
          </h1>
          <p className="mt-5 text-lg text-mist-400 leading-relaxed">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}
