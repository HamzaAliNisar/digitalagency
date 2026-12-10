import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Info } from 'lucide-react';
import { PageHero, SectionHeading, CtaButton } from '@/components/ui';

type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
};

const POSTS: Post[] = [
  {
    slug: 'why-your-clinic-needs-a-website',
    title: 'Why your dental clinic needs a website (even if you have plenty of patients)',
    excerpt:
      'Most new patients check online before they ever call. Here is what they find when they search for a dentist in your area — and how to make sure it is you.',
    category: 'Dental Clinics',
    date: '2026-11-28',
    readTime: '5 min read',
  },
  {
    slug: 'google-business-profile-checklist',
    title: 'The 10-minute Google Business Profile checklist for local businesses',
    excerpt:
      'Hours, photos, categories, services — the small details on your Google profile that decide whether a searching customer calls you or your competitor.',
    category: 'Local Visibility',
    date: '2026-11-14',
    readTime: '4 min read',
  },
  {
    slug: 'stop-losing-inquiries',
    title: 'Stop losing customer inquiries: a simple system that catches every message',
    excerpt:
      'Calls, DMs and walk-in questions are easy to forget. Here is the lightweight setup we build so every inquiry lands in one place and nothing slips through.',
    category: 'Automation',
    date: '2026-10-30',
    readTime: '6 min read',
  },
  {
    slug: 'what-a-business-website-actually-costs',
    title: 'What a business website actually costs (and what it should)',
    excerpt:
      'Domain, hosting, design, maintenance — a transparent breakdown of website costs in Pakistan, and the red flags to watch for in quotes.',
    category: 'Buying Guide',
    date: '2026-10-16',
    readTime: '7 min read',
  },
];

export default function Blog() {
  return (
    <div>
      <PageHero
        eyebrow="Blog"
        title="Practical advice for local businesses"
        subtitle="Short, useful guides on websites, visibility and automation — written for business owners, not marketers."
      />

      <section className="pb-20 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {POSTS.map((post) => (
              <article
                key={post.slug}
                className="group rounded-2xl border border-white/10 bg-navy-850 p-7 transition-all duration-300 hover:border-accent-500/40 hover:-translate-y-1"
              >
                <div className="flex items-center gap-3 text-xs text-mist-500">
                  <span className="rounded-full bg-accent-500/15 px-3 py-1 font-medium text-accent-300">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="mt-4 font-display text-xl font-semibold text-white leading-snug">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm text-mist-400 leading-relaxed">{post.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-400 group-hover:text-accent-300 transition-colors">
                  Read article <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </article>
            ))}
          </div>

          <div className="mt-12 flex items-start gap-3 rounded-2xl border border-accent-500/25 bg-accent-500/10 p-5 max-w-3xl mx-auto">
            <Info className="h-4 w-4 mt-0.5 shrink-0 text-accent-400" />
            <p className="text-sm text-mist-300 leading-relaxed">
              Full articles are being written and will be published here soon. In
              the meantime, if any of these topics apply to your business, ask us in
              a free consultation and we will walk you through it.
            </p>
          </div>

          <div className="mt-12 text-center">
            <CtaButton to="/consultation">Ask Us Directly</CtaButton>
          </div>
        </div>
      </section>
    </div>
  );
}
