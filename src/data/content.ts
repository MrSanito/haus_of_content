export const BRAND_COLORS = {
  pink: '#F31666',
  sun: '#FFC629',
  lilac: '#B8A0FF',
  tang: '#FF6B35',
  ink: '#1C1A22',
  blush: '#FFDCE8',
  white: '#FFFFFF',
} as const;

export type ArtName =
  | 'play'
  | 'eye'
  | 'heart'
  | 'arch'
  | 'rings'
  | 'star'
  | 'flower'
  | 'sun'
  | 'person'
  | 'chat'
  | 'home'
  | 'lips';

export interface ServiceItem {
  icon: ArtName;
  title: string;
  skin: string;
}

export interface WorkflowStep {
  number: number;
  title: string;
  description: string;
  skin: string;
}

export interface Creator {
  name: string;
  handle: string;
  followers: string;
  image: string;
  borderColor: string;
}

export interface BrandItem {
  name: string;
  logo: string;
  className?: string;
}

export const SKINS = [
  'bg-pink text-white',
  'bg-sun text-ink',
  'bg-lilac text-ink',
  'bg-ink text-white',
  'bg-tang text-ink',
] as const;

export const WALL_COLORS = [
  'bg-blush text-ink',
  'bg-pink text-white',
  'bg-white text-ink',
  'bg-sun text-ink',
  'bg-lilac text-ink',
  'bg-ink text-white',
  'bg-tang text-ink',
] as const;

export const CREATOR_BORDER_COLORS = [
  BRAND_COLORS.sun,
  BRAND_COLORS.lilac,
  BRAND_COLORS.tang,
  BRAND_COLORS.pink,
] as const;

export const HERO_MOSAIC: readonly ArtName[] = [
  'play',
  'rings',
  'eye',
  'sun',
  'heart',
  'arch',
  'person',
  'star',
  'home',
  'flower',
  'lips',
  'flower',
  'play',
  'chat',
  'rings',
  'chat',
  'arch',
  'heart',
  'person',
  'eye',
  'star',
  'sun',
  'home',
  'lips',
  'arch',
];

export const FOOTER_STRIP: readonly ArtName[] = [
  'eye',
  'arch',
  'heart',
  'rings',
  'play',
  'flower',
  'chat',
  'home',
];

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Creators', href: '#creators' },
  { label: 'Brands', href: '#brands' },
] as const;

export const SCALE_CATEGORIES = [
  { label: 'Beauty', className: 'bg-sun aspect-square p-4 flex items-end' },
  { label: 'Skincare', className: 'bg-lilac aspect-square p-4 flex items-end' },
  { label: 'Makeup', className: 'bg-blush aspect-square p-4 flex items-end' },
  { label: 'Lifestyle', className: 'bg-tang p-4 flex items-end' },
  { label: 'Gen Z', className: 'bg-ink text-white p-4 flex items-end' },
] as const;

export const SERVICES: readonly ServiceItem[] = [
  {
    icon: 'chat',
    title: 'Influencer marketing campaigns',
    skin: SKINS[0],
  },
  {
    icon: 'play',
    title: 'UGC content activation',
    skin: SKINS[1],
  },
  {
    icon: 'person',
    title: 'Creator sourcing and bulk onboarding',
    skin: SKINS[2],
  },
  {
    icon: 'eye',
    title: 'Campaign coordination and tracking',
    skin: SKINS[3],
  },
];

export const WORKFLOW_STEPS: readonly WorkflowStep[] = [
  {
    number: 1,
    title: 'Source',
    description: '50k+ creator ecosystem, from nano to million+',
    skin: SKINS[0],
  },
  {
    number: 2,
    title: 'Onboard',
    description: 'Fast bulk onboarding',
    skin: SKINS[1],
  },
  {
    number: 3,
    title: 'Coordinate',
    description: 'Scalable creator management workflows',
    skin: SKINS[2],
  },
  {
    number: 4,
    title: 'Track',
    description: 'Live link tracking and follow-ups',
    skin: SKINS[3],
  },
];

export const CREATORS: readonly Creator[] = [
  {
    name: 'Twinkle Soni',
    handle: 'twinklesonnii',
    followers: '23.7K',
    image: '/images/creators/twinklesonnii.jpg',
    borderColor: CREATOR_BORDER_COLORS[0],
  },
  {
    name: 'Samayita Ray',
    handle: 'samayita._',
    followers: '12K',
    image: '/images/creators/samayita.jpg',
    borderColor: CREATOR_BORDER_COLORS[1],
  },
  {
    name: 'Soumya',
    handle: 'ohnosom',
    followers: '11.6K',
    image: '/images/creators/ohnosom.jpg',
    borderColor: CREATOR_BORDER_COLORS[2],
  },
  {
    name: 'Bornali Mili',
    handle: 'bornali.milii1',
    followers: '8,902',
    image: '/images/creators/bornali.jpg',
    borderColor: CREATOR_BORDER_COLORS[3],
  },
  {
    name: 'Garvika Geet',
    handle: 'playlistxfun',
    followers: '8,344',
    image: '/images/creators/playlistxfun.jpg',
    borderColor: CREATOR_BORDER_COLORS[0],
  },
  {
    name: 'Manya Chitkara',
    handle: 'manya_chitkara_',
    followers: '5,304',
    image: '/images/creators/manya-chitkara.jpg',
    borderColor: CREATOR_BORDER_COLORS[1],
  },
  {
    name: 'Lavanya',
    handle: 'lavanyakapoor270',
    followers: '5,190',
    image: '/images/creators/lavanyakapoor270.jpg',
    borderColor: CREATOR_BORDER_COLORS[2],
  },
  {
    name: 'Bhumika',
    handle: 'miss.bhumikkaa_',
    followers: '3,704',
    image: '/images/creators/miss-bhumikkaa.jpg',
    borderColor: CREATOR_BORDER_COLORS[3],
  },
];

export const BRANDS: readonly BrandItem[] = [
  { name: 'Tira', logo: '/images/brands/tira.webp' },
  { name: 'Sanfe', logo: '/images/brands/sanfe.png' },
  { name: 'Lakmé', logo: '/images/brands/lakme.svg' },
  { name: 'Nykaa', logo: '/images/brands/nykaa.svg' },
  { name: 'Elle18', logo: '/images/brands/elle18.png', className: 'max-h-14 md:max-h-16' },
  { name: 'Maybelline', logo: '/images/brands/maybelline.svg' },
  { name: 'Nat Habit', logo: '/images/brands/nat-habit.webp', className: 'max-h-14 md:max-h-16' },
  { name: 'Garnier', logo: '/images/brands/garnier.svg' },
  { name: 'Bellavita', logo: '/images/brands/bellavita.png' },
  { name: 'Johnson’s Baby', logo: '/images/brands/johnsons-baby.svg', className: 'max-h-14 md:max-h-16' },
  { name: 'Naturali', logo: '/images/brands/naturali.svg' },
  { name: 'Head & Shoulders', logo: '/images/brands/head-and-shoulders.svg', className: 'max-h-14 md:max-h-16' },
  { name: 'Novology', logo: '/images/brands/novology.svg' },
  { name: 'Plum', logo: '/images/brands/plum.svg', className: 'max-h-16 md:max-h-[4.5rem]' },
  { name: 'Everteen', logo: '/images/brands/everteen.png', className: 'max-h-14 md:max-h-16' },
  { name: 'Foxtale', logo: '/images/brands/foxtale.png' },
  { name: 'SHEIN', logo: '/images/brands/shein.png' },
  { name: 'NEWME', logo: '/images/brands/newme.svg', className: 'max-h-16 md:max-h-[4.5rem]' },
  { name: 'Google Gemini', logo: '/images/brands/google-gemini.svg' },
  { name: 'Philips', logo: '/images/brands/philips.svg' },
  { name: 'Flipkart', logo: '/images/brands/flipkart.svg', className: 'max-h-14 md:max-h-16' },
  { name: 'Rapido', logo: '/images/brands/rapido.svg', className: 'max-h-14 md:max-h-16' },
  { name: 'Uber', logo: '/images/brands/uber.svg' },
  { name: 'Godrej', logo: '/images/brands/godrej.svg', className: 'max-h-14 md:max-h-16' },
];

export const PARTNER_REASONS: readonly string[] = [
  'Strong creator coordination and communication',
  'Bulk creator onboarding and campaign execution',
  'Fast turnaround, execution-focused workflows',
  'A growing network of 50k+ creators',
  'Experience across beauty, skincare, lifestyle and Gen Z',
  'Efficient live link tracking and campaign management',
];

export const CONTACT = {
  email: 'contacthausofcontact@gmail.com',
  phoneDisplay: '+91 97520 57063',
  phoneHref: '+919752057063',
} as const;
