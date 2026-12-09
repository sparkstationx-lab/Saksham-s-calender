import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SITE_ASSETS } from '../config/assets';
import {
  buildGeneralWhatsAppMessage,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import { SafeImage } from '../components/SafeImage';
import { usePageMeta } from '../hooks/usePageMeta';

const PRINTING_EXPERTISE = [
  {
    number: '01.',
    title: 'Colour & Typography Clarity',
    detail:
      'Consistent ink density, clean line weights, and balanced date grids so every month reads effortlessly from across a room or desk.',
  },
  {
    number: '02.',
    title: 'Paper & Board Selection',
    detail:
      'Careful pairing of sheet paper stocks and sturdy easel or hanger boards suited to wall, tabletop, and pocket formats.',
  },
  {
    number: '03.',
    title: 'Binding & Finishing Precision',
    detail:
      'Neat wire-o punching, folding, trimming, and lamination finishing designed to hold up cleanly across twelve months of use.',
  },
];

const MANUFACTURING_CAPABILITIES = [
  {
    label: 'Product Formats Produced',
    value: 'Wall calendars, desk calendars, pocket calendars, and customised branded editions.',
  },
  {
    label: 'Customisation Support',
    value: 'Logo integration, bespoke page layouts, brand colour palettes, and tailored covers.',
  },
  {
    label: 'Production Capacity',
    value: '[Placeholder: Insert actual monthly/annual production capacity and turnaround times]',
  },
  {
    label: 'Machinery & Facilities',
    value: '[Placeholder: Insert actual offset/digital press equipment and finishing setup details]',
  },
];

const QUALITY_CHECKS = [
  {
    title: 'Pre-Press Proof Verification',
    description:
      'Reviewing date accuracy, holiday listings, typography alignment, and brand artwork prior to full production.',
  },
  {
    title: 'In-Process Registration & Colour Check',
    description:
      'Monitoring sheet alignment and print consistency throughout the press run to maintain uniform output.',
  },
  {
    title: 'Binding & Final Inspection',
    description:
      'Checking page sequencing, wire-o binding or fold durability, and protective packing before dispatch.',
  },
  {
    title: 'Standards & Certifications',
    description:
      '[Placeholder: Add applicable quality standards, paper sourcing credentials, or certifications if held by the business.]',
  },
];

export function AboutPage() {
  usePageMeta({
    title: 'About Us — Saksham Calendars | Calendar Printing & Manufacturing',
    description:
      'Learn about Saksham Calendars, our mission and vision, printing expertise, manufacturing capabilities, and quality assurance approach.',
  });

  const whatsappUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage());

  return (
    <div>
      {/* Page Introduction */}
      <section className="border-b border-[#242824]/10 bg-[#F5F3ED]">
        <div className="mx-auto max-w-[1280px] px-6 py-16 md:py-20 lg:px-10">
          <p className="text-sm font-medium text-[#183D35]">About Saksham Calendars</p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-[#242824]">
            Dedicated to Practical, Well-Printed Calendars
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#565B56] md:text-lg">
            Saksham Calendars manufactures and sells printed calendars for retail buyers alongside customised calendar printing for organisations, businesses, and institutions.
          </p>
        </div>
      </section>

      {/* Our Story + Production Photo */}
      <section className="border-b border-[#242824]/10 bg-[#FCFBF8]">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="text-sm font-medium text-[#183D35]">Our Story</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#242824] md:text-3xl">
                Built Around Everyday Utility and Print Craft
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#565B56]">
                A calendar is one of the few printed items people rely on every single day of the year. Saksham Calendars focuses on manufacturing printed wall, desk, pocket, and customised calendars that combine dependable legibility with clean presentation.
              </p>
              <div className="mt-6 rounded-md border border-[#242824]/15 bg-[#F5F3ED] p-5">
                <p className="text-xs font-medium text-[#183D35]">
                  Company History Placeholder
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#565B56]">
                  [Replace this section with Saksham Calendars’ actual founding background, year of establishment, leadership note, and key company milestones.]
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="h-full overflow-hidden rounded-lg border border-[#242824]/10 bg-[#EAE6DC]">
                <SafeImage
                  src={SITE_ASSETS.printingPress.src}
                  alt={SITE_ASSETS.printingPress.alt}
                  className="aspect-[16/10] w-full object-cover lg:h-full lg:aspect-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="border-b border-[#242824]/10 bg-[#F5F3ED]">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-14">
            <div className="border-t border-[#183D35]/30 pt-6">
              <p className="text-sm font-medium text-[#183D35]">Our Mission</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#242824]">
                Reliable Print Quality in Every Calendar
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#565B56]">
                To manufacture crisp, durable, and thoughtfully designed printed calendars that help individuals stay organised and enable businesses to stay meaningfully present with their audiences year-round.
              </p>
            </div>

            <div className="border-t border-[#183D35]/30 pt-6">
              <p className="text-sm font-medium text-[#183D35]">Our Vision</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#242824]">
                A Trusted Partner for Retail &amp; Custom Calendars
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#565B56]">
                To be recognised for dependable calendar manufacturing, transparent communication, and adaptable custom printing that delivers consistent value season after season.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Printing Expertise */}
      <section className="border-b border-[#242824]/10 bg-[#FCFBF8]">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#183D35]">Our Printing Expertise</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#242824] md:text-3xl">
              Attention to Paper, Colour, and Structure
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#242824]/10 pt-10 md:grid-cols-3">
            {PRINTING_EXPERTISE.map((item) => (
              <div key={item.title}>
                <span className="font-display text-sm font-semibold tabular-nums text-[#183D35]">
                  {item.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#242824]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#565B56]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing Capabilities */}
      <section className="border-b border-[#242824]/10 bg-[#F5F3ED]">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-lg border border-[#242824]/10 bg-[#EAE6DC]">
                <SafeImage
                  src={SITE_ASSETS.customCalendars.src}
                  alt={SITE_ASSETS.customCalendars.alt}
                  className="aspect-[4/3] w-full object-cover lg:h-full lg:aspect-auto"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm font-medium text-[#183D35]">
                Manufacturing Capabilities
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#242824] md:text-3xl">
                Structured Production for Standard &amp; Custom Editions
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#565B56]">
                From ready-to-order seasonal ranges to bespoke corporate calendar print runs, our manufacturing setup handles format preparation, printing, binding, and dispatch coordination.
              </p>

              <dl className="mt-8 divide-y divide-[#242824]/10 border-y border-[#242824]/10">
                {MANUFACTURING_CAPABILITIES.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-6"
                  >
                    <dt className="text-sm font-semibold text-[#242824] sm:col-span-4">
                      {row.label}
                    </dt>
                    <dd className="text-sm leading-relaxed text-[#565B56] sm:col-span-8">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="border-b border-[#242824]/10 bg-[#FCFBF8]">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#183D35]">Quality Assurance</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#242824] md:text-3xl">
              Checked at Every Stage of Production
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {QUALITY_CHECKS.map((check) => (
              <div
                key={check.title}
                className="rounded-lg border border-[#242824]/10 bg-[#F5F3ED] p-6"
              >
                <h3 className="font-display text-base font-semibold text-[#242824]">
                  {check.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#565B56]">
                  {check.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#183D35] text-[#F5F3ED]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-6 py-16 lg:flex-row lg:items-center lg:px-10">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#F5F3ED] md:text-3xl">
              Have a Calendar Requirement in Mind?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#F5F3ED]/80 md:text-base">
              Explore our calendar formats or reach out directly to discuss printing options and customisation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/products"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#D5B77A] px-6 py-2.5 text-sm font-semibold text-[#183D35] transition-colors hover:bg-[#DFC58F] whitespace-nowrap"
            >
              Explore Products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#F5F3ED]/30 px-6 py-2.5 text-sm font-medium text-[#F5F3ED] transition-colors hover:bg-[#F5F3ED]/10 whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
