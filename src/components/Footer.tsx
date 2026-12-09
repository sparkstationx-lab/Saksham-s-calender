import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import {
  SITE_CONFIG,
  buildGeneralWhatsAppMessage,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import { PRODUCT_CATEGORIES } from '../data/products';

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage());

  return (
    <footer className="border-t border-[#242824]/10 bg-[#183D35] text-[#F5F3ED]">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="font-display text-xl font-bold tracking-tight text-[#F5F3ED]"
            >
              {SITE_CONFIG.brandName}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F5F3ED]/80">
              Printed calendar manufacturing and customised calendar printing designed to keep everyday schedules clear and workspaces inspired.
            </p>
            <div className="mt-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#D5B77A]/50 px-4 py-2.5 text-sm font-medium text-[#D5B77A] transition-colors hover:bg-[#D5B77A] hover:text-[#183D35] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold tracking-wide text-[#D5B77A]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F3ED]/80">
              <li>
                <Link to="/" className="transition-colors hover:text-[#F5F3ED]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#F5F3ED]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition-colors hover:text-[#F5F3ED]">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition-colors hover:text-[#F5F3ED]">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#F5F3ED]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Collections */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold tracking-wide text-[#D5B77A]">
              Calendar Collections
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F3ED]/80">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    to={`/products?category=${encodeURIComponent(category)}`}
                    className="transition-colors hover:text-[#F5F3ED]"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold tracking-wide text-[#D5B77A]">
              Contact Details
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm text-[#F5F3ED]/80">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D5B77A]" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="tabular-nums transition-colors hover:text-[#F5F3ED]"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D5B77A]" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="break-all transition-colors hover:text-[#F5F3ED]"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D5B77A]" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#F5F3ED]/15 pt-8 text-xs text-[#F5F3ED]/65 sm:flex-row sm:items-center">
          <p>
            © {year} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p>
            Business showcase &amp; custom calendar enquiry portal.
          </p>
        </div>
      </div>
    </footer>
  );
}
