# Project memory

## Product intent & audience

- Project: **NexaGrow Digital** — a digital agency business (websites, automation, digital solutions) targeting local/international small businesses, starting in Pakistan (PKR pricing, WhatsApp outreach).
- Final goal: agency → recurring maintenance revenue → subscription SaaS from repeated customer problems. Value honesty and commercial viability over flashy features; never promise income, rankings, or customer counts.
- Full system spans: public agency website (11 pages), internal CRM (customers, leads, projects, invoices), admin dashboard with charts, outreach dashboard, booking system, AI assistant, and pricing management. Developed in 8 phases; Phase 1 (website) is complete, Phase 2 (CRM) is next pending user approval.
- Deliverables must be production-worthy, fully functional, and free/zero-budget (PKR 0): free hosting tiers, open-source libraries, mock integrations during dev; any paid requirement must be explicitly flagged.

## Brand personality & voice

- Professional, trustworthy, international-agency tone — not generic or AI-looking.
- Honest voice: testimonials only when genuine, no guaranteed outcomes, demo data clearly distinguished from real records.

## Visual design & UX direction

- Dark navy/charcoal backgrounds, white + subtle grey text, professional blue accents (violet acceptable); clean typography, modern cards, subtle animations, smooth navigation, responsive mobile layouts.
- Avoid: excessive animations, clutter, unnecessary gradients, cookie-cutter layouts.
- Site structure built in Phase 1: Home, About, Services, Industry Solutions, Portfolio, Pricing, Contact, Free Consultation, Blog, Privacy, Terms. Home includes "Most popular" pricing highlight, WhatsApp buttons, industry sections — all must link to real pages.
- Forms (contact + consultation) persist submissions to the database; public read access blocked (submit-only RLS). Every button must be functional; no fake integrations.

## Decisions, constraints & rationale

- Vite + React + Tailwind; `@/` path alias; lucide-react icons only (per `.bolt/prompt`).
- Planned stack: React Router frontend, FastAPI backend, Supabase/Postgres, backend-held API keys, pluggable AI provider abstraction. Zero-investment constraint drives hosting and integration choices.
- Phase 1 used a database table for consultation requests, tested end-to-end (submission works, public reads return nothing), test rows cleaned up.
- Placeholder business details in place: `hello@nexagrow.digital`, `+92 300 0000000` — awaiting real email/phone/WhatsApp from user.
- Portfolio uses stock-photo sample projects; blog entries are titles only — both to be replaced with real content.
- Pricing ranges (experimental, user-editable via a pricing management system): Basic PKR 10k–15k, Professional 15k–25k, Booking 20k–35k, Maintenance 2k–4k/month.
- Working style: one phase at a time, explain architecture/schema before coding, approval gates between phases, security (hashing, validation, rate limiting, env vars) built in from the start.

## Open questions & assumptions

- Real business contact details (email, phone, WhatsApp) not yet provided — placeholders active.
- CRM implementation details (Phase 2): schema, state management, and whether the FastAPI backend or Supabase client is used first are undecided until Phase 2 planning.
- Payment gateway intentionally deferred; invoices generated without online payment for now.
- Free-tier limits on hosting/AI may change; user has been told to expect restrictions.