import { SITE_ASSETS } from '../config/assets';

export type GalleryCategory =
  | 'Wall Calendar Designs'
  | 'Desk Calendar Designs'
  | 'Pocket Calendars'
  | 'Customised Calendar Designs'
  | 'Printing and Manufacturing';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Wall Calendar Designs',
  'Desk Calendar Designs',
  'Pocket Calendars',
  'Customised Calendar Designs',
  'Printing and Manufacturing',
];

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  image: string;
  alt: string;
  aspect: 'wide' | 'standard';
  relatedCalendarType: string;
}

/**
 * Replace these curated showcase assets with actual company & production
 * photographs in `/src/config/assets.ts` or by updating this array.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-wall-botanical',
    title: 'Multi-Sheet Hanging Wall Calendar',
    category: 'Wall Calendar Designs',
    caption:
      'Wire-bound monthly wall calendar showcasing crisp date typography and balanced visual spacing.',
    image: SITE_ASSETS.wallCalendars.src,
    alt: SITE_ASSETS.wallCalendars.alt,
    aspect: 'standard',
    relatedCalendarType: 'Wall Calendars',
  },
  {
    id: 'gallery-desk-executive',
    title: 'Standing Executive Tent Desk Calendar',
    category: 'Desk Calendar Designs',
    caption:
      'Structured tabletop easel calendar finished with textured board wrapping and clean monthly cards.',
    image: SITE_ASSETS.deskCalendars.src,
    alt: SITE_ASSETS.deskCalendars.alt,
    aspect: 'standard',
    relatedCalendarType: 'Desk Calendars',
  },
  {
    id: 'gallery-custom-swatches',
    title: 'Custom Branded Calendar & Stock Selection',
    category: 'Customised Calendar Designs',
    caption:
      'Bespoke calendar formats paired with curated paper stock textures, brand colour matching, and foil details.',
    image: SITE_ASSETS.customCalendars.src,
    alt: SITE_ASSETS.customCalendars.alt,
    aspect: 'standard',
    relatedCalendarType: 'Customised Calendars',
  },
  {
    id: 'gallery-printing-press',
    title: 'Offset Press Production & Colour Proofing',
    category: 'Printing and Manufacturing',
    caption:
      'Freshly printed calendar sheets undergoing registration checks and colour inspection beside the press.',
    image: SITE_ASSETS.printingPress.src,
    alt: SITE_ASSETS.printingPress.alt,
    aspect: 'wide',
    relatedCalendarType: 'Customised Calendars',
  },
  {
    id: 'gallery-pocket-collection',
    title: 'Folded & Wallet-Size Pocket Calendars',
    category: 'Pocket Calendars',
    caption:
      'Portable twelve-month pocket calendars printed on smooth card stock with clean die-cut rounded corners.',
    image: SITE_ASSETS.pocketCalendars.src,
    alt: SITE_ASSETS.pocketCalendars.alt,
    aspect: 'standard',
    relatedCalendarType: 'Pocket Calendars',
  },
  {
    id: 'gallery-wall-desk-suite',
    title: 'Coordinated Wall & Desk Calendar Collection',
    category: 'Wall Calendar Designs',
    caption:
      'Matching studio wall and desktop calendar editions crafted in deep forest green and warm archival paper tones.',
    image: SITE_ASSETS.heroShowcase.src,
    alt: SITE_ASSETS.heroShowcase.alt,
    aspect: 'wide',
    relatedCalendarType: 'Wall Calendars',
  },
];
