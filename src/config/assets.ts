/**
 * Centralized visual asset registry for Saksham Calendars.
 *
 * All product and manufacturing photographs are imported from one place so
 * temporary showcase imagery can be replaced with actual company photographs
 * without touching individual page components.
 */

export const SITE_ASSETS = {
  heroShowcase: {
    src: '/src/assets/images/hero_calendar_showcase_1796804146261.jpg',
    alt: 'Open wire-bound wall calendar and standing desk calendar with deep forest green covers on a warm travertine desk',
  },
  wallCalendars: {
    src: '/src/assets/images/wall_calendar_collection_1796804146893.jpg',
    alt: 'Hanging multi-sheet printed wall calendar with brass wire-o binding on a warm textured wall',
  },
  deskCalendars: {
    src: '/src/assets/images/desk_calendar_collection_1796804146955.jpg',
    alt: 'Standing tent-style desk calendar with forest green linen easel base and crisp monthly cards',
  },
  pocketCalendars: {
    src: '/src/assets/images/pocket_calendar_collection_1796804147708.jpg',
    alt: 'Flat-lay arrangement of printed pocket calendars and slim folded yearly calendar cards',
  },
  customCalendars: {
    src: '/src/assets/images/custom_branded_calendars_1796804148756.jpg',
    alt: 'Custom corporate calendar samples arranged with paper stock swatches, colour guides, and foil stamping details',
  },
  printingPress: {
    src: '/src/assets/images/printing_press_production_1796804150484.jpg',
    alt: 'Commercial offset printing press facility with stacked freshly printed calendar sheets and colour proof charts',
  },
} as const;
