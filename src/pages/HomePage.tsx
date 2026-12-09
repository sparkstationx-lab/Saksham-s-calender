import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SITE_ASSETS } from '../config/assets';
import {
  buildGeneralWhatsAppMessage,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import { CATEGORY_OVERVIEWS } from '../data/products';
import { GALLERY_ITEMS } from '../data/gallery';
import { SafeImage } from '../components/SafeImage';
import { usePageMeta } from '../hooks/usePageMeta';

const WHY_CHOOSE_US = [
  {
    number: '01.',
    title: 'Quality Printing',
    description:
      'Sharp typography, balanced ink reproduction, and clean paper finishing built for crisp daily readability throughout the year.',
  },
  {
    number: '02.',
    title: 'Multiple Designs',
    description:
      'A thoughtfully structured range spanning wall, desk, pocket, and bespoke formats suited to homes, offices, and retail distribution.',
  },
  {
    number: '03.',
    title: 'Customisation Options',
    description:
      'Tailor covers, page artwork, colour accents, and logo placement so every printed calendar reflects your organisation accurately.',
  },
  {
    number: '04.',
    title: 'Customer Support',
    description:
      'Direct guidance from initial format selection and proof review through printing and final delivery via WhatsApp or enquiry form.',
  },
];

const CUSTOMISATION_HIGHLIGHTS = [
  {
    title: 'Brand Identity & Logo Placement',
    detail:
      'Integrate your company logo, contact details, and brand messaging naturally across headers, easels, or monthly leaves.',
  },
  {
    title: 'Personalised Artwork & Layouts',
    detail:
      'Choose from curated calendar grids or supply custom photography, corporate themes, and regional date highlights.',
  },
  {
    title: 'Paper, Binding & Finishing Options',
    detail:
      'Select paper weights, matte or gloss finishes, and wire-o or folded formats matched to your distribution goals.',
  },
];

export function HomePage() {
  usePageMeta({
    title: 'Saksham Calendars — Make Every Day Count | Printed Calendars',
    description:
      'Discover quality printed wall, desk, pocket, and customised calendars manufactured by Saksham Calendars. Explore collections or enquire on WhatsApp.',
  });

  const previewGallery = GALLERY_ITEMS.slice(0, 4);
  const whatsappUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage());

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="border-b border-[#242824]/10 bg-[#F5F3ED]">
        <div className="mx-auto max-w-[1280px] px-6 py-14 md:py-20 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="text-sm font-medium text-[#183D35]">
                Saksham Calendars · Printed Calendar Manufacturing
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.5rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#242824]">
                Make Every Day Count.
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-[#565B56] md:text-lg">
                Discover quality printed calendars designed to keep your days organised and your spaces inspired.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/products"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#183D35] px-6 py-3 text-sm font-medium text-[#F5F3ED] transition-colors duration-150 hover:bg-[#122F29] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
                >
                  Explore Products
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#242824]/25 bg-transparent px-6 py-3 text-sm font-medium text-[#242824] transition-colors duration-150 hover:border-[#183D35] hover:text-[#183D35] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="h-full overflow-hidden rounded-lg border border-[#242824]/10 bg-[#EAE6DC]">
                <SafeImage
                  src={SITE_ASSETS.heroShowcase.src}
                  alt={SITE_ASSETS.heroShowcase.alt}
                  loading="eager"
                  className="aspect-[16/10] w-full object-cover lg:h-full lg:aspect-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Products */}
      <section className="border-b border-[#242824]/10 bg-[#FCFBF8]">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#183D35]">Collections</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#242824] md:text-4xl">
                Calendars Crafted for Every Space
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#183D35] transition-colors hover:text-[#122F29] whitespace-nowrap"
            >
              View full catalogue
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORY_OVERVIEWS.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${encodeURIComponent(category.id)}`}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#242824]/10 bg-[#F5F3ED] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#183D35]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE6DC]">
                  <SafeImage
                    src={category.image}
                    alt={category.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-[#242824] group-hover:text-[#183D35]">
                      {category.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#565B56]">
                      {category.summary}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#183D35]">
                    Explore range
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Saksham Calendars */}
      <section className="border-b border-[#242824]/10 bg-[#F5F3ED]">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-lg border border-[#242824]/10 bg-[#EAE6DC]">
                <SafeImage
                  src={SITE_ASSETS.printingPress.src}
                  alt={SITE_ASSETS.printingPress.alt}
                  className="aspect-[16/10] w-full object-cover lg:h-full lg:aspect-auto"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-[#183D35]">About Saksham Calendars</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#242824] md:text-4xl">
                Focused Print Craftsmanship for Retail &amp; Custom Calendars
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#565B56]">
                Saksham Calendars manufactures and supplies printed calendars tailored for both retail buyers and organisations seeking branded annual stationery. From crisp date typography to dependable binding, every edition is produced with attention to clarity, durability, and practical daily use.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#565B56]">
                Whether you are selecting ready-made wall, desk, and pocket formats or commissioning custom-printed calendars for clients and teams, our production workflow keeps enquiries straightforward and responsive.
              </p>
              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#183D35] px-6 py-2.5 text-sm font-medium text-[#183D35] transition-colors duration-150 hover:bg-[#183D35] hover:text-[#F5F3ED] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
                >
                  Read More
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Custom Calendar Printing */}
      <section className="bg-[#183D35] text-[#F5F3ED]">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-[#D5B77A]">
                Custom Calendar Printing
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F3ED] md:text-4xl">
                Personalised Designs That Keep Your Brand Visible All Year
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#F5F3ED]/80">
                Put your brand at the centre of every desk and wall. We print custom calendars aligned with your visual identity, offering flexible design layouts, logo placement, and tailored finishes for corporate gifting, retail distribution, and promotional campaigns.
              </p>

              <div className="mt-8 divide-y divide-[#F5F3ED]/15 border-y border-[#F5F3ED]/15">
                {CUSTOMISATION_HIGHLIGHTS.map((item) => (
                  <div key={item.title} className="py-4">
                    <h3 className="font-display text-base font-semibold text-[#F5F3ED]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#F5F3ED]/75">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact?type=Customised+Calendars#enquiry-form"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#D5B77A] px-6 py-3 text-sm font-semibold text-[#183D35] transition-colors duration-150 hover:bg-[#DFC58F] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D5B77A]"
                >
                  Enquire About Custom Printing
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-lg border border-[#F5F3ED]/15 bg-[#122F29]">
                <SafeImage
                  src={SITE_ASSETS.customCalendars.src}
                  alt={SITE_ASSETS.customCalendars.alt}
                  className="aspect-[4/3] w-full object-cover lg:h-full lg:aspect-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="border-b border-[#242824]/10 bg-[#FCFBF8]">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#183D35]">Why Choose Us</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#242824] md:text-4xl">
              Built Around Print Clarity and Dependable Service
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 border-t border-[#242824]/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((pillar) => (
              <div key={pillar.title} className="flex flex-col">
                <span className="font-display text-sm font-semibold tabular-nums text-[#183D35]">
                  {pillar.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-[#242824]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#565B56]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Gallery Preview */}
      <section className="border-b border-[#242824]/10 bg-[#F5F3ED]">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#183D35]">Gallery Preview</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#242824] md:text-4xl">
                A Closer Look at Our Calendar Designs &amp; Print Finish
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#242824]/20 bg-[#FCFBF8] px-5 py-2.5 text-sm font-medium text-[#242824] transition-colors hover:border-[#183D35] hover:text-[#183D35] whitespace-nowrap"
            >
              View Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
            {previewGallery.map((item, index) => {
              const spanClass =
                index === 0 || index === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              return (
                <Link
                  key={item.id}
                  to={`/gallery?item=${encodeURIComponent(item.id)}`}
                  className={`group overflow-hidden rounded-lg border border-[#242824]/10 bg-[#FCFBF8] ${spanClass}`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAE6DC]">
                    <SafeImage
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-4 px-5 py-4">
                    <div>
                      <p className="text-xs text-[#565B56]">{item.category}</p>
                      <h3 className="mt-0.5 font-display text-base font-semibold text-[#242824] group-hover:text-[#183D35]">
                        {item.title}
                      </h3>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#565B56] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#183D35]"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Final Call to Action */}
      <section className="bg-[#FCFBF8]">
        <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="flex flex-col items-start justify-between gap-8 rounded-lg border border-[#242824]/10 bg-[#F5F3ED] p-8 md:p-12 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#183D35]">Start Your Enquiry</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#242824] md:text-4xl">
                Looking for the Perfect Calendar?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#565B56]">
                Share your preferred calendar format, approximate quantity, or custom branding ideas. We will respond with suitable options and next steps.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#183D35] px-6 py-3 text-sm font-medium text-[#F5F3ED] transition-colors duration-150 hover:bg-[#122F29] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
              <Link
                to="/contact#enquiry-form"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#242824]/25 bg-[#FCFBF8] px-6 py-3 text-sm font-medium text-[#242824] transition-colors duration-150 hover:border-[#183D35] hover:text-[#183D35] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
              >
                Send an Enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
