import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  SITE_CONFIG,
  buildEnquirySummaryWhatsAppMessage,
  buildGeneralWhatsAppMessage,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import { PRODUCT_CATEGORIES } from '../data/products';
import { LocationMap } from '../components/LocationMap';
import { usePageMeta } from '../hooks/usePageMeta';

const CALENDAR_TYPE_OPTIONS = [
  ...PRODUCT_CATEGORIES,
  'Multiple / Mixed Requirement',
];

interface EnquiryFormState {
  fullName: string;
  phone: string;
  email: string;
  calendarType: string;
  quantity: string;
  customisation: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  calendarType?: string;
  quantity?: string;
}

interface ContactPageProps {
  mapsQuotaExceeded?: boolean;
}

export function ContactPage({ mapsQuotaExceeded = false }: ContactPageProps) {
  usePageMeta({
    title: 'Contact Us — Saksham Calendars | Request a Quote or Enquire',
    description:
      'Contact Saksham Calendars by phone, WhatsApp, or enquiry form for wall, desk, pocket, and customised printed calendars.',
  });

  const [searchParams] = useSearchParams();
  const initialTypeParam = searchParams.get('type') || '';
  const initialProductParam = searchParams.get('product') || '';

  const resolvedInitialType = CALENDAR_TYPE_OPTIONS.includes(initialTypeParam)
    ? initialTypeParam
    : 'Wall Calendars';

  const [formState, setFormState] = useState<EnquiryFormState>({
    fullName: '',
    phone: '',
    email: '',
    calendarType: resolvedInitialType,
    quantity: '',
    customisation: '',
    message: initialProductParam
      ? `Interested in: ${initialProductParam}. Please share available options and pricing.`
      : '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedEnquiry, setSubmittedEnquiry] =
    useState<EnquiryFormState | null>(null);

  useEffect(() => {
    if (initialTypeParam && CALENDAR_TYPE_OPTIONS.includes(initialTypeParam)) {
      setFormState((prev) => ({ ...prev, calendarType: initialTypeParam }));
    }
    if (initialProductParam) {
      setFormState((prev) => ({
        ...prev,
        message: prev.message
          ? prev.message
          : `Interested in: ${initialProductParam}. Please share available options and pricing.`,
      }));
    }
  }, [initialTypeParam, initialProductParam]);

  const validate = (state: EnquiryFormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!state.fullName.trim() || state.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const phoneDigits = state.phone.replace(/\D/g, '');
    if (!state.phone.trim() || phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }

    if (
      state.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())
    ) {
      nextErrors.email = 'Please enter a valid email address or leave this blank.';
    }

    if (!state.calendarType.trim()) {
      nextErrors.calendarType = 'Please select a calendar type.';
    }

    if (!state.quantity.trim()) {
      nextErrors.quantity = 'Please enter an estimated quantity.';
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validate(formState);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      if (SITE_CONFIG.enquiryForm.isEndpointConfigured) {
        const response = await fetch(SITE_CONFIG.enquiryForm.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            ...formState,
            submittedAt: new Date().toISOString(),
            source: 'Saksham Calendars Website',
          }),
        });

        if (!response.ok) {
          throw new Error(
            'Unable to deliver your enquiry right now. Please try again or reach us directly on WhatsApp.'
          );
        }
      }

      setSubmittedEnquiry({ ...formState });
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to submit the form. Please try again or contact us on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setSubmittedEnquiry(null);
    setSubmitError(null);
    setFormState({
      fullName: '',
      phone: '',
      email: '',
      calendarType: 'Wall Calendars',
      quantity: '',
      customisation: '',
      message: '',
    });
  };

  const directWhatsAppUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage());

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-[#242824]/10 bg-[#F5F3ED]">
        <div className="mx-auto max-w-[1280px] px-6 py-16 md:py-20 lg:px-10">
          <p className="text-sm font-medium text-[#183D35]">Contact Us</p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-[#242824]">
            Request a Quote or Connect With Our Team
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#565B56] md:text-lg">
            Reach out by phone, WhatsApp, or the enquiry form below for retail calendar collections, bulk printing, or customised calendar requirements.
          </p>
        </div>
      </section>

      {/* Main Content Split: Contact Details + Enquiry Form */}
      <section className="border-b border-[#242824]/10 bg-[#FCFBF8]">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Contact Information */}
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#242824]">
                Direct Contact Information
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#565B56]">
                Speak directly with Saksham Calendars regarding available calendar designs, customisation options, and order timelines.
              </p>

              <dl className="mt-8 divide-y divide-[#242824]/10 border-y border-[#242824]/10">
                <div className="flex items-start gap-4 py-5">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#183D35]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-[#565B56]">
                      Phone Number
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={SITE_CONFIG.contact.phoneHref}
                        className="text-base font-medium tabular-nums text-[#242824] transition-colors hover:text-[#183D35]"
                      >
                        {SITE_CONFIG.contact.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <MessageCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#183D35]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-[#565B56]">
                      WhatsApp Enquiries
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={directWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-medium tabular-nums text-[#242824] transition-colors hover:text-[#183D35]"
                      >
                        {SITE_CONFIG.contact.whatsappDisplay}
                      </a>
                      <div className="mt-2">
                        <a
                          href={directWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md bg-[#183D35] px-4 py-2 text-xs font-medium text-[#F5F3ED] transition-colors hover:bg-[#122F29] whitespace-nowrap"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          Start WhatsApp Chat
                        </a>
                      </div>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#183D35]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-[#565B56]">
                      Business Email
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={SITE_CONFIG.contact.emailHref}
                        className="break-all text-base font-medium text-[#242824] transition-colors hover:text-[#183D35]"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#183D35]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-[#565B56]">
                      Business Address
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-[#242824]">
                      {SITE_CONFIG.contact.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#183D35]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-[#565B56]">
                      Business Hours
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed tabular-nums text-[#242824]">
                      {SITE_CONFIG.contact.businessHours}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Right Column: Customer Enquiry Form */}
            <div id="enquiry-form" className="scroll-mt-24 lg:col-span-7">
              <div className="rounded-lg border border-[#242824]/10 bg-[#F5F3ED] p-6 sm:p-8 lg:p-10">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#242824]">
                  Customer Enquiry Form
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#565B56]">
                  Share your calendar preferences and approximate quantity. Fields marked with an asterisk (*) are required.
                </p>

                {submittedEnquiry ? (
                  <div
                    role="status"
                    className="mt-8 rounded-lg border border-[#183D35]/20 bg-[#FCFBF8] p-6 sm:p-8"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0 text-[#183D35]"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#242824]">
                          Enquiry Recorded
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#565B56]">
                          Thank you, {submittedEnquiry.fullName}.{' '}
                          {SITE_CONFIG.enquiryForm.isEndpointConfigured
                            ? 'Your enquiry has been sent to Saksham Calendars and our team will follow up shortly.'
                            : 'Your enquiry summary is ready below. To receive an immediate response, send these details directly on WhatsApp or configure VITE_ENQUIRY_FORM_ENDPOINT for automated email/webhook delivery.'}
                        </p>
                      </div>
                    </div>

                    <dl className="mt-6 divide-y divide-[#242824]/10 border-y border-[#242824]/10 text-sm">
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-[#565B56]">Phone</dt>
                        <dd className="font-medium tabular-nums text-[#242824]">
                          {submittedEnquiry.phone}
                        </dd>
                      </div>
                      {submittedEnquiry.email && (
                        <div className="flex justify-between gap-4 py-2.5">
                          <dt className="text-[#565B56]">Email</dt>
                          <dd className="font-medium text-[#242824]">
                            {submittedEnquiry.email}
                          </dd>
                        </div>
                      )}
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-[#565B56]">Calendar Type</dt>
                        <dd className="font-medium text-[#242824]">
                          {submittedEnquiry.calendarType}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-[#565B56]">Quantity Required</dt>
                        <dd className="font-medium tabular-nums text-[#242824]">
                          {submittedEnquiry.quantity}
                        </dd>
                      </div>
                      {submittedEnquiry.customisation && (
                        <div className="flex justify-between gap-4 py-2.5">
                          <dt className="text-[#565B56]">Customisation</dt>
                          <dd className="text-right font-medium text-[#242824]">
                            {submittedEnquiry.customisation}
                          </dd>
                        </div>
                      )}
                    </dl>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsAppUrl(
                          buildEnquirySummaryWhatsAppMessage(submittedEnquiry)
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#183D35] px-5 py-2.5 text-sm font-medium text-[#F5F3ED] transition-colors hover:bg-[#122F29] whitespace-nowrap"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Send Summary on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#242824]/20 bg-[#F5F3ED] px-5 py-2.5 text-sm font-medium text-[#242824] transition-colors hover:border-[#183D35] hover:text-[#183D35] whitespace-nowrap"
                      >
                        Submit Another Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-8 space-y-5"
                  >
                    {submitError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-md border border-red-800/20 bg-red-50 px-4 py-3 text-sm text-red-900"
                      >
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-sm font-medium text-[#242824]"
                        >
                          Full Name <span className="text-[#183D35]">*</span>
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          value={formState.fullName}
                          onChange={(e) => {
                            setFormState((prev) => ({
                              ...prev,
                              fullName: e.target.value,
                            }));
                            if (errors.fullName) {
                              setErrors((prev) => ({
                                ...prev,
                                fullName: undefined,
                              }));
                            }
                          }}
                          placeholder="Your full name"
                          className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#242824]/20 bg-[#FCFBF8] px-3.5 py-2.5 text-sm text-[#242824] placeholder:text-[#565B56]/60 focus:border-[#183D35] focus:outline-none focus:ring-1 focus:ring-[#183D35]"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-red-800">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-[#242824]"
                        >
                          Phone Number <span className="text-[#183D35]">*</span>
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={formState.phone}
                          onChange={(e) => {
                            setFormState((prev) => ({
                              ...prev,
                              phone: e.target.value,
                            }));
                            if (errors.phone) {
                              setErrors((prev) => ({ ...prev, phone: undefined }));
                            }
                          }}
                          placeholder="+91 00000 00000"
                          className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#242824]/20 bg-[#FCFBF8] px-3.5 py-2.5 text-sm tabular-nums text-[#242824] placeholder:text-[#565B56]/60 focus:border-[#183D35] focus:outline-none focus:ring-1 focus:ring-[#183D35]"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-red-800">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-[#242824]"
                        >
                          Email Address{' '}
                          <span className="text-xs font-normal text-[#565B56]">
                            (Optional)
                          </span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={formState.email}
                          onChange={(e) => {
                            setFormState((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }));
                            if (errors.email) {
                              setErrors((prev) => ({ ...prev, email: undefined }));
                            }
                          }}
                          placeholder="name@company.com"
                          className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#242824]/20 bg-[#FCFBF8] px-3.5 py-2.5 text-sm text-[#242824] placeholder:text-[#565B56]/60 focus:border-[#183D35] focus:outline-none focus:ring-1 focus:ring-[#183D35]"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-800">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="calendarType"
                          className="block text-sm font-medium text-[#242824]"
                        >
                          Calendar Type <span className="text-[#183D35]">*</span>
                        </label>
                        <select
                          id="calendarType"
                          name="calendarType"
                          required
                          value={formState.calendarType}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              calendarType: e.target.value,
                            }))
                          }
                          className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#242824]/20 bg-[#FCFBF8] px-3.5 py-2.5 text-sm text-[#242824] focus:border-[#183D35] focus:outline-none focus:ring-1 focus:ring-[#183D35]"
                        >
                          {CALENDAR_TYPE_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        {errors.calendarType && (
                          <p className="mt-1 text-xs text-red-800">
                            {errors.calendarType}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="quantity"
                          className="block text-sm font-medium text-[#242824]"
                        >
                          Quantity Required{' '}
                          <span className="text-[#183D35]">*</span>
                        </label>
                        <input
                          id="quantity"
                          name="quantity"
                          type="text"
                          required
                          value={formState.quantity}
                          onChange={(e) => {
                            setFormState((prev) => ({
                              ...prev,
                              quantity: e.target.value,
                            }));
                            if (errors.quantity) {
                              setErrors((prev) => ({
                                ...prev,
                                quantity: undefined,
                              }));
                            }
                          }}
                          placeholder="e.g. 250 units"
                          className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#242824]/20 bg-[#FCFBF8] px-3.5 py-2.5 text-sm tabular-nums text-[#242824] placeholder:text-[#565B56]/60 focus:border-[#183D35] focus:outline-none focus:ring-1 focus:ring-[#183D35]"
                        />
                        {errors.quantity && (
                          <p className="mt-1 text-xs text-red-800">
                            {errors.quantity}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="customisation"
                          className="block text-sm font-medium text-[#242824]"
                        >
                          Customisation Requirements
                        </label>
                        <input
                          id="customisation"
                          name="customisation"
                          type="text"
                          value={formState.customisation}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              customisation: e.target.value,
                            }))
                          }
                          placeholder="Logo print, custom cover, brand colours..."
                          className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#242824]/20 bg-[#FCFBF8] px-3.5 py-2.5 text-sm text-[#242824] placeholder:text-[#565B56]/60 focus:border-[#183D35] focus:outline-none focus:ring-1 focus:ring-[#183D35]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-[#242824]"
                      >
                        Additional Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formState.message}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            message: e.target.value,
                          }))
                        }
                        placeholder="Share preferred delivery timeline, paper preferences, or any questions..."
                        className="mt-1.5 block w-full rounded-md border border-[#242824]/20 bg-[#FCFBF8] px-3.5 py-2.5 text-sm text-[#242824] placeholder:text-[#565B56]/60 focus:border-[#183D35] focus:outline-none focus:ring-1 focus:ring-[#183D35]"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#183D35] px-6 py-3 text-sm font-medium text-[#F5F3ED] transition-colors duration-150 hover:bg-[#122F29] disabled:opacity-60 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
                      >
                        {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="bg-[#F5F3ED]">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
          <LocationMap quotaExceeded={mapsQuotaExceeded} />
        </div>
      </section>
    </div>
  );
}
