export type Service = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  icon: string;
};

export const SERVICES: Service[] = [
  {
    id: 'websites',
    name: 'Professional Business Websites',
    tagline: 'Get discovered and build trust online',
    description:
      'A modern, mobile-friendly website that makes your business easy to find, easy to trust, and easy to contact — built to load fast and look professional on every device.',
    features: [
      'Professional homepage that explains what you do in seconds',
      'Services and pricing pages your customers actually read',
      'Photo gallery and Google Maps location',
      'WhatsApp button and customer inquiry form',
      'Basic search engine optimization for local searches',
      'Fast-loading, mobile-friendly design',
    ],
    icon: 'Globe',
  },
  {
    id: 'automation',
    name: 'Business Automation',
    tagline: 'Spend time on customers, not paperwork',
    description:
      'We connect simple tools so inquiries, bookings and reminders happen on their own — and you see everything in one clean dashboard instead of a pile of chats and notebooks.',
    features: [
      'Customer inquiry collection in one place',
      'Automated email confirmations',
      'Appointment booking forms and reminders',
      'Simple customer records and inquiry tracking',
      'An easy administrative dashboard',
    ],
    icon: 'Workflow',
  },
  {
    id: 'ai-assistant',
    name: 'AI Customer Assistant',
    tagline: 'Answers for customers, day and night',
    description:
      'A chat assistant on your website that answers common questions using only information you approve — opening hours, services, booking — and passes anything complicated to your team.',
    features: [
      'Answers frequently asked questions instantly',
      'Explains your services and opening hours',
      'Collects customer details for follow-up',
      'Points visitors to appointment booking',
      'Never invents prices, medical advice or policies — only approved info',
    ],
    icon: 'Bot',
  },
  {
    id: 'google-profile',
    name: 'Google Business Profile Services',
    tagline: 'Look right when customers search',
    description:
      'We set up and maintain your Google Business Profile the legitimate way — accurate information, good photos, and helpful review responses — so your business shows its best face in local search.',
    features: [
      'Profile creation and setup guidance',
      'Business information and category optimization',
      'Photo management and service updates',
      'Review response assistance',
      'Location and contact information management',
    ],
    icon: 'MapPin',
  },
  {
    id: 'social-design',
    name: 'Social Media Design',
    tagline: 'Look consistent everywhere',
    description:
      'Professional graphics and posts that keep your social media looking active and consistent, without you spending evenings in design apps.',
    features: [
      'Promotional graphics, Instagram and Facebook posts',
      'Business announcements and banners',
      'Content calendars planned a month ahead',
      'Product and service descriptions',
    ],
    icon: 'Palette',
  },
  {
    id: 'maintenance',
    name: 'Website Maintenance',
    tagline: 'Your site, kept healthy',
    description:
      'A monthly plan where we keep your website updated, secure, backed up and quick — and handle content changes when you need them.',
    features: [
      'Regular website and security updates',
      'Content changes when you need them',
      'Backup management',
      'Performance monitoring and technical support',
    ],
    icon: 'ShieldCheck',
  },
];

export type PricingPlan = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export const PRICING: PricingPlan[] = [
  {
    name: 'Basic Website',
    price: 'PKR 15,000',
    period: 'one-time',
    description: 'A professional one-page style site to put your business on the map.',
    features: [
      'Professional homepage',
      'Services and contact sections',
      'WhatsApp button and inquiry form',
      'Mobile-friendly design',
      'Basic SEO',
    ],
  },
  {
    name: 'Professional Website',
    price: 'PKR 25,000',
    period: 'one-time',
    description: 'A full multi-page website for businesses that want to stand out.',
    features: [
      'Everything in Basic',
      'Multiple pages (About, Services, Gallery)',
      'Photo gallery and Google Maps',
      'Customer inquiry form',
      'Local search optimization',
    ],
    highlighted: true,
  },
  {
    name: 'Website + Booking',
    price: 'PKR 35,000',
    period: 'one-time',
    description: 'A full website with an appointment booking system for your customers.',
    features: [
      'Everything in Professional',
      'Appointment booking form',
      'Email confirmations',
      'Simple booking dashboard',
      '30 days of free support',
    ],
  },
  {
    name: 'Monthly Care Plan',
    price: 'PKR 4,000',
    period: 'per month',
    description: 'Keep your website updated, secure and backed up every month.',
    features: [
      'Security and software updates',
      'Content changes on request',
      'Backups and monitoring',
      'Priority technical support',
    ],
  },
];

export const FAQS = [
  {
    q: 'How long does a website take to build?',
    a: 'Most basic websites are ready within 1 to 2 weeks. Larger websites with booking systems typically take 2 to 4 weeks, depending on how quickly content and feedback come in.',
  },
  {
    q: 'What do you need from me to get started?',
    a: 'Your business name, logo (if you have one), photos, a list of your services with prices, and your contact details. If you do not have photos or a logo, we can work with what you have and improve it.',
  },
  {
    q: 'Do I own my website?',
    a: 'Yes. Once the project is complete and paid for, the website belongs to you, including the content and your domain.',
  },
  {
    q: 'What are the ongoing costs?',
    a: 'Beyond the one-time build cost, you will need a domain name (roughly PKR 2,000–4,000 per year) and hosting. We use affordable or free hosting where possible and will always tell you exactly what costs what before you commit.',
  },
  {
    q: 'Will the AI assistant make up answers about my business?',
    a: 'No. The assistant only answers using information you have approved — your services, hours, and policies. Questions it cannot answer from approved information are passed to a human on your team.',
  },
  {
    q: 'Do you guarantee more customers?',
    a: 'No, and you should be careful with anyone who guarantees that. We deliver measurable services — a professional website, working inquiry forms, and better online visibility — and we track those results honestly.',
  },
];
