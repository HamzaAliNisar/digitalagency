import { Link } from 'react-router-dom';
import {
  Stethoscope, Scissors, Car, UtensilsCrossed, GraduationCap, Dumbbell, Store,
  CheckCircle2, ArrowRight,
} from 'lucide-react';
import { PageHero, SectionHeading, CtaButton } from '@/components/ui';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Stethoscope, Scissors, Car, UtensilsCrossed, GraduationCap, Dumbbell, Store,
};

type Industry = {
  name: string;
  icon: string;
  niche?: boolean;
  intro: string;
  problems: string[];
  solutions: string[];
};

const INDUSTRIES: Industry[] = [
  {
    name: 'Dental Clinics',
    icon: 'Stethoscope',
    niche: true,
    intro:
      'Our primary focus. Patients choose clinics they can find and trust online — we make sure your clinic is both.',
    problems: [
      'New patients search "dentist near me" and find competitors instead',
      'Appointment requests arrive by phone only, during clinic hours',
      'No-shows waste chair time that could have been booked',
    ],
    solutions: [
      'A professional clinic website with services, team and location',
      'Online appointment request form with instant email confirmation',
      'Google Business Profile setup so your clinic appears in local search',
      'Appointment reminders that cut down no-shows',
    ],
  },
  {
    name: 'Beauty Salons',
    icon: 'Scissors',
    intro:
      'Salons sell visual results. We give your work a home online where customers can see it and book it.',
    problems: [
      'Your best work lives in a phone gallery customers never see',
      'Price inquiries fill your DMs while you are with a client',
      'Bookings depend on whoever answers the phone',
    ],
    solutions: [
      'A stylish website with a service gallery and price list',
      'WhatsApp booking button on every page',
      'Automated booking confirmations and reminders',
    ],
  },
  {
    name: 'Car Dealerships',
    icon: 'Car',
    intro:
      'Buyers research online long before they visit a lot. We put your inventory where they are looking.',
    problems: [
      'Available cars are only visible to people who walk in',
      'Buyers ask the same questions about each vehicle, one call at a time',
      'Your competitors\u2019 listings look more professional than yours',
    ],
    solutions: [
      'A listing-style website with photos and prices per vehicle',
      'An inquiry button on every car that lands in your dashboard',
      'Local search optimization for "cars for sale in [your city]"',
    ],
  },
  {
    name: 'Restaurants',
    icon: 'UtensilsCrossed',
    intro:
      'Hunger is a mobile search. We make sure your restaurant shows up looking its best when it does.',
    problems: [
      'Diners cannot find your menu or photos when searching',
      'Reservations rely on phone calls during service hours',
      'An outdated Google profile shows the wrong hours or address',
    ],
    solutions: [
      'A mouth-watering website with a digital menu and photo gallery',
      'Reservation request form with confirmation emails',
      'Google Business Profile cleanup with correct hours and photos',
    ],
  },
  {
    name: 'Educational Institutes',
    icon: 'GraduationCap',
    intro:
      'Parents research schools and institutes thoroughly. We make your programs, admissions and results easy to find.',
    problems: [
      'Admission details only exist on paper or by word of mouth',
      'Parents call repeatedly with the same basic questions',
      'No way to collect admission inquiries outside office hours',
    ],
    solutions: [
      'A website with programs, fee structure and admission process',
      'Online admission inquiry forms',
      'Announcements section for results, dates and events',
    ],
  },
  {
    name: 'Gyms & Fitness Centres',
    icon: 'Dumbbell',
    intro:
      'Fitness decisions are made on phones, at night. We turn late-night browsing into morning trials.',
    problems: [
      'Membership plans and schedules are hard to find online',
      'Interested people message but never follow through',
      'Trial sessions are arranged informally and often forgotten',
    ],
    solutions: [
      'A high-energy website with plans, schedules and trainer profiles',
      'Trial session booking form with automatic confirmation',
      'Social media design packages for consistent posting',
    ],
  },
  {
    name: 'Other Local Businesses',
    icon: 'Store',
    intro:
      'Any business that serves customers in person benefits from being easy to find, contact and book online.',
    problems: [
      'You rely entirely on word of mouth for new customers',
      'There is no professional place to send people who ask "do you have a website?"',
      'Inquiries and records live in notebooks and chats',
    ],
    solutions: [
      'A professional website tailored to your services',
      'Inquiry forms and WhatsApp contact that feed one dashboard',
      'Automation for reminders, confirmations and follow-ups',
    ],
  },
];

export default function Industries() {
  return (
    <div>
      <PageHero
        eyebrow="Industry solutions"
        title="Solutions shaped around your industry"
        subtitle="A dental clinic and a dealership need very different websites. Here is how we approach each one."
      />

      <section className="pb-20 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {INDUSTRIES.map((ind) => {
              const Icon = ICONS[ind.icon];
              return (
                <article
                  key={ind.name}
                  id={ind.name.toLowerCase().replace(/[^a-z]+/g, '-')}
                  className="scroll-mt-24 rounded-3xl border border-white/10 bg-navy-850 p-8 lg:p-10 transition-all duration-300 hover:border-accent-500/40"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-300">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="font-display text-2xl font-bold text-white">{ind.name}</h2>
                        {ind.niche && (
                          <span className="rounded-full bg-accent-500 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                            Our focus niche
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-mist-400">{ind.intro}</p>
                    </div>
                  </div>

                  <div className="mt-8 grid gap-8 md:grid-cols-2">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-widest text-mist-500">
                        The typical problems
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {ind.problems.map((p) => (
                          <li key={p} className="flex items-start gap-2.5 text-sm text-mist-400">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-error/70" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-widest text-mist-500">
                        How we solve them
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {ind.solutions.map((s) => (
                          <li key={s} className="flex items-start gap-2.5 text-sm text-mist-300">
                            <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-success" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8">
                    <Link
                      to="/consultation"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-400 hover:text-accent-300 transition-colors"
                    >
                      Discuss a project for your {ind.name.toLowerCase().replace(/s$/, '')} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <SectionHeading
              title="Your industry not listed?"
              subtitle="If you serve customers locally, our approach will work for you. Ask us in a free consultation."
            />
            <div className="mt-8 flex justify-center">
              <CtaButton to="/consultation">Ask About Your Business</CtaButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
