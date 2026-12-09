import { useEffect, useMemo, useState, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
} from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../data/gallery';
import {
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import { SafeImage } from '../components/SafeImage';
import { usePageMeta } from '../hooks/usePageMeta';

type GalleryFilter = 'All' | GalleryCategory;

const GALLERY_FILTERS: GalleryFilter[] = ['All', ...GALLERY_CATEGORIES];

export function GalleryPage() {
  usePageMeta({
    title: 'Gallery — Saksham Calendars | Calendar Designs & Printing Studio',
    description:
      'Explore Saksham Calendars gallery featuring wall calendars, desk calendars, pocket calendars, customised calendar designs, and printing production.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<GalleryFilter>('All');
  const [lightboxId, setLightboxId] = useState<string | null>(
    () => searchParams.get('item') || null
  );

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') {
      return GALLERY_ITEMS;
    }
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeLightboxIndex = useMemo(() => {
    if (!lightboxId) return -1;
    return filteredItems.findIndex((item) => item.id === lightboxId);
  }, [filteredItems, lightboxId]);

  const activeLightboxItem =
    activeLightboxIndex >= 0 ? filteredItems[activeLightboxIndex] : null;

  const closeLightbox = useCallback(() => {
    setLightboxId(null);
    if (searchParams.has('item')) {
      const next = new URLSearchParams(searchParams);
      next.delete('item');
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const showPrevious = useCallback(() => {
    if (filteredItems.length <= 1 || activeLightboxIndex < 0) return;
    const prevIndex =
      (activeLightboxIndex - 1 + filteredItems.length) % filteredItems.length;
    setLightboxId(filteredItems[prevIndex].id);
  }, [filteredItems, activeLightboxIndex]);

  const showNext = useCallback(() => {
    if (filteredItems.length <= 1 || activeLightboxIndex < 0) return;
    const nextIndex = (activeLightboxIndex + 1) % filteredItems.length;
    setLightboxId(filteredItems[nextIndex].id);
  }, [filteredItems, activeLightboxIndex]);

  useEffect(() => {
    if (!activeLightboxItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrevious();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeLightboxItem, closeLightbox, showPrevious, showNext]);

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-[#242824]/10 bg-[#F5F3ED]">
        <div className="mx-auto max-w-[1280px] px-6 py-16 md:py-20 lg:px-10">
          <p className="text-sm font-medium text-[#183D35]">Visual Showcase</p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-[#242824]">
            Calendar Designs &amp; Print Studio Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#565B56] md:text-lg">
            Browse selected wall, desk, pocket, and customised calendar formats alongside our printing and finishing process. Select any photograph to inspect it in full view.
          </p>

          {/* Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="mt-9 flex flex-wrap items-center gap-2 border-t border-[#242824]/10 pt-6"
          >
            {GALLERY_FILTERS.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxId(null);
                  }}
                  className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35] ${
                    isSelected
                      ? 'bg-[#183D35] text-[#F5F3ED]'
                      : 'border border-[#242824]/15 bg-[#FCFBF8] text-[#242824] hover:border-[#183D35]/40 hover:text-[#183D35]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Responsive Image Grid */}
      <section className="bg-[#FCFBF8]">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <figure
                key={item.id}
                className="group overflow-hidden rounded-lg border border-[#242824]/10 bg-[#F5F3ED]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxId(item.id)}
                  aria-label={`Expand image: ${item.title}`}
                  className="relative block w-full overflow-hidden bg-[#EAE6DC] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#183D35]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <SafeImage
                      src={item.image}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#242824]/75 text-[#F5F3ED] opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>
                <figcaption className="p-5">
                  <p className="text-xs font-medium text-[#183D35]">
                    {item.category}
                  </p>
                  <h2 className="mt-1 font-display text-base font-semibold text-[#242824]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#565B56]">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Click-to-Expand Lightbox Modal */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#242824]/90 p-4 backdrop-blur-xs sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-[#F5F3ED]/15 bg-[#FCFBF8]"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#242824]/10 px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-[#183D35]">
                  {activeLightboxItem.category}
                  <span aria-hidden="true"> · </span>
                  <span className="tabular-nums text-[#565B56]">
                    {activeLightboxIndex + 1} / {filteredItems.length}
                  </span>
                </p>
                <h2 className="truncate font-display text-base font-semibold text-[#242824]">
                  {activeLightboxItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#242824]/15 text-[#242824] transition-colors hover:bg-[#F5F3ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#242824]">
              <SafeImage
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                fallbackTitle={activeLightboxItem.title}
                className="max-h-[65vh] w-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md bg-[#FCFBF8]/90 text-[#242824] transition-colors hover:bg-[#FCFBF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md bg-[#FCFBF8]/90 text-[#242824] transition-colors hover:bg-[#FCFBF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Caption & Enquiry Action */}
            <div className="flex flex-col items-start justify-between gap-4 border-t border-[#242824]/10 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-sm leading-relaxed text-[#565B56]">
                {activeLightboxItem.caption}
              </p>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={buildWhatsAppUrl(
                    buildProductWhatsAppMessage(
                      activeLightboxItem.title,
                      activeLightboxItem.relatedCalendarType
                    )
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md bg-[#183D35] px-4 py-2 text-sm font-medium text-[#F5F3ED] transition-colors hover:bg-[#122F29] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Enquire on WhatsApp
                </a>
                <Link
                  to={`/contact?type=${encodeURIComponent(
                    activeLightboxItem.relatedCalendarType
                  )}&product=${encodeURIComponent(
                    activeLightboxItem.title
                  )}#enquiry-form`}
                  onClick={closeLightbox}
                  className="inline-flex min-h-[40px] items-center justify-center rounded-md border border-[#242824]/20 bg-[#F5F3ED] px-4 py-2 text-sm font-medium text-[#242824] transition-colors hover:border-[#183D35] hover:text-[#183D35] whitespace-nowrap"
                >
                  Request Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
