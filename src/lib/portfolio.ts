export type PortfolioItem = {
  title: string;
  industry: string;
  summary: string;
  results: string[];
  image: string;
  tags: string[];
};

export const PORTFOLIO: PortfolioItem[] = [
  {
    title: 'BrightSmile Dental Clinic',
    industry: 'Dental Clinic',
    summary:
      'A clean, fast website with online appointment requests, service pages and a map so patients can find and reach the clinic easily.',
    results: [
      'Appointment request form that lands directly in a simple dashboard',
      'Mobile-first design for patients searching on phones',
      'Google Maps integration and click-to-call buttons',
    ],
    image:
      'https://images.pexels.com/photos/4269268/pexels-photo-4269268.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['Website', 'Booking form', 'Local SEO'],
  },
  {
    title: 'Lumière Beauty Salon',
    industry: 'Beauty Salon',
    summary:
      'A stylish showcase site with a gallery of services, prices, and a WhatsApp button that turned browsers into booked appointments.',
    results: [
      'Photo gallery and price list that is easy to update',
      'WhatsApp contact button on every page',
      'Fast loading even on slow mobile connections',
    ],
    image:
      'https://images.pexels.com/photos/13068377/pexels-photo-13068377.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['Website', 'WhatsApp', 'Gallery'],
  },
  {
    title: 'The Copper Table Restaurant',
    industry: 'Restaurant',
    summary:
      'A warm, appetising website with a digital menu, reservation requests and photo highlights of the dining experience.',
    results: [
      'Digital menu that customers can view on their phones',
      'Reservation request form with email confirmation',
      'Google Business Profile cleanup for better discovery',
    ],
    image:
      'https://images.pexels.com/photos/28575445/pexels-photo-28575445.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['Website', 'Reservations', 'Menu'],
  },
  {
    title: 'Prime Motors Dealership',
    industry: 'Car Dealership',
    summary:
      'An inventory-style website where the dealership lists available cars with photos, prices and an inquiry button for each vehicle.',
    results: [
      'Vehicle listing layout with inquiry buttons per car',
      'Inquiry form connected to a simple tracking dashboard',
      'Website optimized for local search terms',
    ],
    image:
      'https://images.pexels.com/photos/18108314/pexels-photo-18108314.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['Website', 'Inquiries', 'Local SEO'],
  },
];

export type ProjectIdea = {
  title: string;
  industry: string;
  summary: string;
  image: string;
};

export const COMING_SOON: ProjectIdea[] = [
  {
    title: 'Apex Fitness Studio',
    industry: 'Gym',
    summary:
      'Membership plans, class schedules and a trial-session booking form — currently in design.',
    image:
      'https://images.pexels.com/photos/4716814/pexels-photo-4716814.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Iqra Learning Institute',
    industry: 'Education',
    summary:
      'Course catalogue, admission inquiry forms and result announcements — currently in design.',
    image:
      'https://images.pexels.com/photos/12662868/pexels-photo-12662868.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];
