import { SITE_ASSETS } from '../config/assets';

export type ProductCategory =
  | 'Wall Calendars'
  | 'Desk Calendars'
  | 'Pocket Calendars'
  | 'Customised Calendars';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Wall Calendars',
  'Desk Calendars',
  'Pocket Calendars',
  'Customised Calendars',
];

export interface CategoryOverview {
  id: ProductCategory;
  title: ProductCategory;
  summary: string;
  image: string;
  imageAlt: string;
}

export const CATEGORY_OVERVIEWS: CategoryOverview[] = [
  {
    id: 'Wall Calendars',
    title: 'Wall Calendars',
    summary:
      'Clear, spacious monthly layouts designed for effortless visibility across homes, offices, and commercial spaces.',
    image: SITE_ASSETS.wallCalendars.src,
    imageAlt: SITE_ASSETS.wallCalendars.alt,
  },
  {
    id: 'Desk Calendars',
    title: 'Desk Calendars',
    summary:
      'Structured tabletop calendars built for everyday scheduling at workspaces, reception counters, and executive desks.',
    image: SITE_ASSETS.deskCalendars.src,
    imageAlt: SITE_ASSETS.deskCalendars.alt,
  },
  {
    id: 'Pocket Calendars',
    title: 'Pocket Calendars',
    summary:
      'Compact, portable yearly calendars crafted for convenient everyday reference and wide retail or event distribution.',
    image: SITE_ASSETS.pocketCalendars.src,
    imageAlt: SITE_ASSETS.pocketCalendars.alt,
  },
  {
    id: 'Customised Calendars',
    title: 'Customised Calendars',
    summary:
      'Tailored calendar printing featuring your brand colours, logo placement, custom themes, and bespoke page artwork.',
    image: SITE_ASSETS.customCalendars.src,
    imageAlt: SITE_ASSETS.customCalendars.alt,
  },
];

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  customisationAvailability: string;
  specifications: ProductSpec[];
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'wall-wire-o-multi-sheet',
    name: 'Multi-Sheet Wire-O Wall Calendar',
    category: 'Wall Calendars',
    description:
      'A hanging monthly wall calendar offering dedicated artwork space above an uncluttered date grid for year-round visibility.',
    image: SITE_ASSETS.wallCalendars.src,
    imageAlt: SITE_ASSETS.wallCalendars.alt,
    customisationAvailability: 'Available with custom cover artwork, brand header, and footer imprint.',
    specifications: [
      { label: 'Dimensions', value: '[Add available sheet sizes]' },
      { label: 'Paper Stock', value: '[Add GSM & paper finish]' },
      { label: 'Binding', value: '[Add wire-o / hanger specification]' },
    ],
  },
  {
    id: 'wall-executive-monthly',
    name: 'Executive Classic Wall Calendar',
    category: 'Wall Calendars',
    description:
      'Designed for offices and retail environments requiring crisp date readability and balanced proportions on every page.',
    image: SITE_ASSETS.heroShowcase.src,
    imageAlt: SITE_ASSETS.heroShowcase.alt,
    imagePosition: 'object-left',
    customisationAvailability: 'Available with custom logo branding, colour themes, and bulk packaging.',
    specifications: [
      { label: 'Dimensions', value: '[Add available dimensions]' },
      { label: 'Sheet Count', value: '[Add 6-sheet / 12-sheet options]' },
      { label: 'Finish', value: '[Add matte / gloss lamination options]' },
    ],
  },
  {
    id: 'desk-executive-tent',
    name: 'Executive Tent Desk Calendar',
    category: 'Desk Calendars',
    description:
      'A sturdy freestanding desk calendar with an easel base and smooth flip-over monthly sheets tailored for daily workspace planning.',
    image: SITE_ASSETS.deskCalendars.src,
    imageAlt: SITE_ASSETS.deskCalendars.alt,
    customisationAvailability: 'Base branding, custom monthly artwork, and foil accents available on enquiry.',
    specifications: [
      { label: 'Dimensions', value: '[Add desk calendar dimensions]' },
      { label: 'Stand Material', value: '[Add board thickness & wrap material]' },
      { label: 'Inner Pages', value: '[Add paper GSM & sheet count]' },
    ],
  },
  {
    id: 'desk-landscape-planner',
    name: 'Landscape Office Desk Calendar',
    category: 'Desk Calendars',
    description:
      'Compact horizontal tabletop format featuring clear date cells and room for quick notes, ideal for corporate desks and counters.',
    image: SITE_ASSETS.heroShowcase.src,
    imageAlt: SITE_ASSETS.heroShowcase.alt,
    imagePosition: 'object-right',
    customisationAvailability: 'Full custom branding available on stand base and individual monthly leaves.',
    specifications: [
      { label: 'Dimensions', value: '[Add landscape size options]' },
      { label: 'Paper Stock', value: '[Add GSM & uncoated / matte options]' },
      { label: 'Binding', value: '[Add spiral / wiro options]' },
    ],
  },
  {
    id: 'pocket-folded-yearly',
    name: 'Folded Yearly Pocket Calendar',
    category: 'Pocket Calendars',
    description:
      'A slim bi-fold pocket calendar displaying the full twelve-month year cleanly inside a durable printed cover.',
    image: SITE_ASSETS.pocketCalendars.src,
    imageAlt: SITE_ASSETS.pocketCalendars.alt,
    imagePosition: 'object-left',
    customisationAvailability: 'Custom cover artwork, business contact details, and logo printing available.',
    specifications: [
      { label: 'Closed Size', value: '[Add closed pocket dimensions]' },
      { label: 'Card Stock', value: '[Add GSM & lamination finish]' },
      { label: 'Corner Style', value: '[Add square / rounded corner options]' },
    ],
  },
  {
    id: 'pocket-wallet-card',
    name: 'Wallet-Size Pocket Calendar Card',
    category: 'Pocket Calendars',
    description:
      'Single-card annual calendar designed to slip neatly into wallets, notebooks, and promotional welcome kits.',
    image: SITE_ASSETS.pocketCalendars.src,
    imageAlt: SITE_ASSETS.pocketCalendars.alt,
    imagePosition: 'object-center',
    customisationAvailability: 'Double-sided custom design with brand identity on front and calendar grid on reverse.',
    specifications: [
      { label: 'Card Size', value: '[Add card dimensions]' },
      { label: 'Material', value: '[Add board / laminated stock details]' },
      { label: 'Minimum Order', value: '[Add minimum quantity if applicable]' },
    ],
  },
  {
    id: 'custom-corporate-suite',
    name: 'Custom Branded Corporate Calendar Suite',
    category: 'Customised Calendars',
    description:
      'Coordinated wall and desk calendars produced to match your organisation’s visual guidelines, typography, and seasonal messaging.',
    image: SITE_ASSETS.customCalendars.src,
    imageAlt: SITE_ASSETS.customCalendars.alt,
    customisationAvailability: 'End-to-end customisation across layout, paper selection, colours, and finishes.',
    specifications: [
      { label: 'Formats', value: '[Wall, desk, or combined set options]' },
      { label: 'Branding Options', value: '[Logo print, custom artwork, special finishes]' },
      { label: 'Packaging', value: '[Add envelope / sleeve / box options]' },
    ],
  },
  {
    id: 'custom-promotional-edition',
    name: 'Bespoke Retail & Promotional Calendar',
    category: 'Customised Calendars',
    description:
      'Tailor-made printed calendars created for businesses, institutions, and community organisations seeking practical year-long brand presence.',
    image: SITE_ASSETS.printingPress.src,
    imageAlt: SITE_ASSETS.printingPress.alt,
    customisationAvailability: 'Fully customisable designs, regional holiday layouts, and tailored print runs.',
    specifications: [
      { label: 'Layout Options', value: '[Single-sheet, multi-sheet, or tabletop]' },
      { label: 'Print Method', value: '[Add offset / digital print details]' },
      { label: 'Order Quantity', value: '[Add bulk order quantity tiers]' },
    ],
  },
];
