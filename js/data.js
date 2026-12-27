const portfolioCategories = [
  { id: 'all', label: 'All Work' },
  { id: 'brand', label: 'Brand Design' },
  { id: 'business', label: 'Business Design' },
  { id: 'events', label: 'Event Design' },
  { id: 'birthdays', label: 'Birthday Design' },
  { id: 'campaigns', label: 'Campaign & Promo' }
];

const portfolioItems = [
  {
    id: 'chidori-1',
    category: 'brand',
    categoryLabel: 'Brand Design',
    title: 'CHIDORI Brand Campaign',
    caption: 'A bold visual identity piece built around presence, confidence, and street-ready character.',
    src: 'assets/portfolio/01-brand-design/B1.webp',
    width: 877,
    height: 1080,
    alt: 'CHIDORI brand design featuring a model in a green jacket with bold typography and campaign messaging',
    aspect: 'portrait',
    featured: true,
    collection: 'chidori'
  },
  {
    id: 'chidori-2',
    category: 'brand',
    categoryLabel: 'Brand Design',
    title: 'CHIDORI Campaign Visual',
    caption: 'Campaign art direction balancing attitude, product focus, and memorable brand language.',
    src: 'assets/portfolio/01-brand-design/b2.webp',
    width: 900,
    height: 1080,
    alt: 'CHIDORI brand campaign poster with stylized portrait and promotional brand text',
    aspect: 'portrait',
    collection: 'chidori'
  },
  {
    id: 'chidori-3',
    category: 'brand',
    categoryLabel: 'Brand Design',
    title: 'CHIDORI Identity Creative',
    caption: 'A cohesive campaign visual designed to make the brand feel sharp and unmistakable.',
    src: 'assets/portfolio/01-brand-design/b3.webp',
    width: 840,
    height: 1080,
    alt: 'CHIDORI branding creative with strong green palette and fashion-forward composition',
    aspect: 'portrait',
    collection: 'chidori'
  },
  {
    id: 'chidori-4',
    category: 'brand',
    categoryLabel: 'Brand Design',
    title: 'CHIDORI Promotional Visual',
    caption: 'Brand storytelling through color, composition, and a confident visual voice.',
    src: 'assets/portfolio/01-brand-design/b4.webp',
    width: 1080,
    height: 1080,
    alt: 'CHIDORI promotional brand design with editorial layout and striking visual treatment',
    aspect: 'portrait',
    collection: 'chidori'
  },
  {
    id: 'business-deeglow',
    category: 'business',
    categoryLabel: 'Business Design',
    title: 'DeeGlow Pieces Promo',
    caption: 'A product-forward promotional design made to attract attention and drive interest.',
    src: 'assets/portfolio/02-business-design/Bus1.webp',
    width: 1026,
    height: 1280,
    alt: 'Promotional business flyer design for DeeGlow Pieces featuring product imagery and offer details',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'business-chuly',
    category: 'business',
    categoryLabel: 'Business Design',
    title: 'Chuly G Hairline Promo',
    caption: 'Clean promotional graphics designed to present beauty services with clarity and appeal.',
    src: 'assets/portfolio/02-business-design/Bus2.webp',
    width: 1024,
    height: 1280,
    alt: 'Business promotional design for Chuly G Hairline with beauty service visuals and branding',
    aspect: 'portrait'
  },
  {
    id: 'business-animasahun',
    category: 'business',
    categoryLabel: 'Business Design',
    title: 'Animasahun Luxury Wears',
    caption: 'Luxury-focused promotional design crafted to elevate product perception and desire.',
    src: 'assets/portfolio/02-business-design/BUs3.webp',
    width: 1024,
    height: 1280,
    alt: 'Promotional flyer for Animasahun Luxury Wears showcasing fashion products in a premium layout',
    aspect: 'portrait'
  },
  {
    id: 'event-1',
    category: 'events',
    categoryLabel: 'Event Design',
    title: 'Event Poster Design',
    caption: 'A high-energy event visual built to capture mood, information, and anticipation.',
    src: 'assets/portfolio/03-event-design/event1.webp',
    width: 1030,
    height: 1280,
    alt: 'Event poster design with vibrant composition and event details',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'event-2',
    category: 'events',
    categoryLabel: 'Event Design',
    title: 'Event Promotional Poster',
    caption: 'An expressive event creative designed to stand out and pull the right audience in.',
    src: 'assets/portfolio/03-event-design/event2.webp',
    width: 1030,
    height: 1280,
    alt: 'Promotional event poster with dynamic typography and colorful visual style',
    aspect: 'portrait'
  },
  {
    id: 'event-3',
    category: 'events',
    categoryLabel: 'Event Design',
    title: 'Event Experience Flyer',
    caption: 'A polished event flyer that turns key details into a compelling visual invite.',
    src: 'assets/portfolio/03-event-design/event3.webp',
    width: 1024,
    height: 1280,
    alt: 'Event flyer design featuring themed graphics and clear event information',
    aspect: 'portrait'
  },
  {
    id: 'birthday-1',
    category: 'birthdays',
    categoryLabel: 'Birthday Design',
    title: 'Birthday Celebration Design',
    caption: 'A personal celebration design made to feel vibrant, memorable, and full of life.',
    src: 'assets/portfolio/04-birthday-design/bir1.webp',
    width: 876,
    height: 1080,
    alt: 'Birthday celebration graphic design with festive layout and portrait imagery',
    aspect: 'portrait'
  },
  {
    id: 'birthday-2',
    category: 'birthdays',
    categoryLabel: 'Birthday Design',
    title: 'Birthday Portrait Creative',
    caption: 'A celebratory visual that turns a special moment into a keepsake-worthy design.',
    src: 'assets/portfolio/04-birthday-design/bir2.webp',
    width: 1042,
    height: 1280,
    alt: 'Birthday poster design with elegant celebratory styling and personalized details',
    aspect: 'portrait',
    featured: true
  },
  {
    id: 'campaign-1',
    category: 'campaigns',
    categoryLabel: 'Campaign & Promo',
    title: 'Campaign Poster Design',
    caption: 'A persuasive campaign visual designed for clarity, confidence, and public impact.',
    src: 'assets/portfolio/05-campaign-and-promo-design/p1.webp',
    width: 1020,
    height: 1280,
    alt: 'Campaign poster design featuring a candidate portrait and promotional message',
    aspect: 'portrait'
  },
  {
    id: 'campaign-2',
    category: 'campaigns',
    categoryLabel: 'Campaign & Promo',
    title: 'Promotional Campaign Creative',
    caption: 'Strategic campaign design that communicates the message with authority and style.',
    src: 'assets/portfolio/05-campaign-and-promo-design/p2.webp',
    width: 1024,
    height: 1280,
    alt: 'Promotional campaign graphic with bold typography and candidate presentation',
    aspect: 'portrait'
  }
];

const designerProfile = {
  name: 'Rikash Design',
  portrait: 'assets/portfolio/06-designer-profile/designer1.webp',
  portraitAlt: 'Portrait of Rikash, graphic designer behind Rikash Design',
  whatsappNumber: '0808 301 7121',
  whatsappLink: 'https://wa.me/2348083017121',
  tiktok: 'https://www.tiktok.com/@rikash_design',
  tiktokHandle: '@rikash_design'
};
