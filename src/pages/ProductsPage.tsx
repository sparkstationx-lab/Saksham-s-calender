import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MessageCircle, ArrowRight } from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategory,
} from '../data/products';
import {
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import { SafeImage } from '../components/SafeImage';
import { usePageMeta } from '../hooks/usePageMeta';

type FilterValue = 'All' | ProductCategory;

const FILTER_OPTIONS: FilterValue[] = ['All', ...PRODUCT_CATEGORIES];

export function ProductsPage() {
  usePageMeta({
    title: 'Products — Saksham Calendars | Wall, Desk, Pocket & Customised Calendars',
    description:
      'Browse Saksham Calendars collections: Wall Calendars, Desk Calendars, Pocket Calendars, and Customised Calendars. Enquire directly on WhatsApp.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');

  const activeCategory: FilterValue = PRODUCT_CATEGORIES.includes(
    categoryParam as ProductCategory
  )
    ? (categoryParam as ProductCategory)
    : 'All';

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') {
      return PRODUCTS;
    }
    return PRODUCTS.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  const handleCategoryChange = (category: FilterValue) => {
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-[#242824]/10 bg-[#F5F3ED]">
        <div className="mx-auto max-w-[1280px] px-6 py-16 md:py-20 lg:px-10">
          <p className="text-sm font-medium text-[#183D35]">Product Catalogue</p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-[#242824]">
            Printed Calendar Collections
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#565B56] md:text-lg">
            Explore our range of wall, desk, pocket, and customised calendars. Select any product to start a pre-filled WhatsApp enquiry or request a tailored quote.
          </p>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter calendars by category"
            className="mt-9 flex flex-wrap items-center gap-2 border-t border-[#242824]/10 pt-6"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeCategory === option;
              const label = option === 'All' ? 'All Calendars' : option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(option)}
                  className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35] ${
                    isSelected
                      ? 'bg-[#183D35] text-[#F5F3ED]'
                      : 'border border-[#242824]/15 bg-[#FCFBF8] text-[#242824] hover:border-[#183D35]/40 hover:text-[#183D35]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="bg-[#FCFBF8]">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="mb-8 flex items-center justify-between gap-4 text-sm text-[#565B56]">
            <p className="tabular-nums">
              Showing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'calendar style' : 'calendar styles'}
              {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const whatsappHref = buildWhatsAppUrl(
                buildProductWhatsAppMessage(product.name, product.category)
              );
              const quoteHref = `/contact?type=${encodeURIComponent(
                product.category
              )}&product=${encodeURIComponent(product.name)}#enquiry-form`;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-lg border border-[#242824]/10 bg-[#F5F3ED] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* Product Photograph */}
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE6DC]">
                    <SafeImage
                      src={product.image}
                      alt={product.imageAlt}
                      fallbackTitle={product.name}
                      className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                        product.imagePosition || 'object-center'
                      }`}
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs text-[#565B56]">
                      <span className="font-medium text-[#183D35]">
                        {product.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Customisable</span>
                    </div>

                    <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#242824]">
                      {product.name}
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#565B56]">
                      {product.description}
                    </p>

                    {/* Specifications */}
                    <div className="mt-5 border-t border-[#242824]/10 pt-4">
                      <h3 className="text-xs font-semibold text-[#242824]">
                        Specifications
                      </h3>
                      <dl className="mt-2 space-y-1.5 text-xs">
                        {product.specifications.map((spec) => (
                          <div
                            key={spec.label}
                            className="flex items-baseline justify-between gap-3"
                          >
                            <dt className="text-[#565B56] shrink-0">{spec.label}</dt>
                            <dd className="text-right text-[#242824]">
                              {spec.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    {/* Customisation Availability */}
                    <div className="mt-4 border-t border-[#242824]/10 pt-4">
                      <p className="text-xs leading-relaxed text-[#565B56]">
                        <span className="font-semibold text-[#242824]">
                          Customisation:{' '}
                        </span>
                        {product.customisationAvailability}
                      </p>
                    </div>

                    {/* Enquiry Actions */}
                    <div className="mt-6 flex flex-col gap-2.5 pt-2 sm:flex-row">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-[#183D35] px-4 py-2.5 text-sm font-medium text-[#F5F3ED] transition-colors duration-150 hover:bg-[#122F29] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        Enquire on WhatsApp
                      </a>
                      <Link
                        to={quoteHref}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#242824]/20 bg-[#FCFBF8] px-4 py-2.5 text-sm font-medium text-[#242824] transition-colors duration-150 hover:border-[#183D35] hover:text-[#183D35] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
                      >
                        Quote Form
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Custom Printing Consultation Band */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-lg border border-[#242824]/10 bg-[#183D35] p-8 text-[#F5F3ED] md:p-10 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#D5B77A]">
                Custom Requirements
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#F5F3ED]">
                Need a Bespoke Size, Layout, or Corporate Branded Edition?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F5F3ED]/80">
                Tell us your desired calendar type, quantity, and branding preferences. Our team will share suitable options directly.
              </p>
            </div>
            <Link
              to="/contact?type=Customised+Calendars#enquiry-form"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#D5B77A] px-6 py-3 text-sm font-semibold text-[#183D35] transition-colors hover:bg-[#DFC58F] whitespace-nowrap shrink-0"
            >
              Request Custom Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
