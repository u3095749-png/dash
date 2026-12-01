import React, { useRef, useState } from 'react';
import { MapPin, Phone, Send, CheckCircle2, MessageCircle, AlertCircle, Loader2, ExternalLink } from 'lucide-react';

/**
 * ============================================================================
 * WHATSAPP CONFIGURATION
 * ============================================================================
 * Configure VITE_WHATSAPP_NUMBER in .env.local using international format:
 * country code and phone number as digits only, without '+', spaces, or punctuation.
 */
export const WHATSAPP_PHONE_NUMBER: string =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_WHATSAPP_NUMBER) ||
  'YOUR_WHATSAPP_NUMBER';
const WHATSAPP_NUMBER_DIGITS = WHATSAPP_PHONE_NUMBER.replace(/\D/g, '');

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Watch Sourcing Request');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);
  const [submitted, setSubmitted] = useState(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState('');
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const isWhatsAppConfigured = /^[1-9]\d{6,14}$/.test(WHATSAPP_NUMBER_DIGITS);

  // Validate all required form fields
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Customer Name validation (Required, min 2 characters)
    if (!name.trim()) {
      newErrors.name = 'Please provide your full name.';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Full name must be at least 2 characters.';
    }

    // Customer Email validation (Required, valid email format)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address (e.g. name@domain.com).';
    }

    // Inquiry Subject validation (Required)
    if (!subject.trim()) {
      newErrors.subject = 'Please select an inquiry subject.';
    }

    // Message Details validation (Required, min 10 characters)
    if (!message.trim()) {
      newErrors.message = 'Please provide your inquiry details or question.';
    } else if (message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters so our specialists can assist you.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Constructs the WhatsApp message according to the required template:
   * 
   * New Customer Inquiry – Chronos Luxury Watches
   * 
   * Customer Name: [Customer Name]
   * Email: [Customer Email]
   * Inquiry Subject: [Selected Subject]
   * 
   * Message:
   * [Customer Message]
   * 
   * Website: Chronos Luxury Watches
   */
  const buildWhatsAppMessage = (): string => {
    return [
      'New Customer Inquiry – Chronos Luxury Watches',
      '',
      `Customer Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Inquiry Subject: ${subject.trim()}`,
      '',
      'Message:',
      message.trim(),
      '',
      'Website: Chronos Luxury Watches'
    ].join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Prevent duplicate clicks
    if (isSubmittingRef.current) return;

    setSubmissionError('');
    if (!validateForm()) {
      return;
    }

    if (!isWhatsAppConfigured) {
      setSubmissionError('WhatsApp number is missing or invalid. Set VITE_WHATSAPP_NUMBER in .env.local using country code and number digits only, then restart the dev server.');
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setPopupBlocked(false);

    try {
      const formattedMessage = buildWhatsAppMessage();
      const encodedMessage = encodeURIComponent(formattedMessage);

      // Construct official WhatsApp click-to-chat URL: https://wa.me/<number>?text=<encoded_text>
      const generatedUrl = `https://wa.me/${WHATSAPP_NUMBER_DIGITS}?text=${encodedMessage}`;
      setWhatsAppUrl(generatedUrl);

      // Reserve a tab during the click gesture so browser pop-up blockers allow the later redirect.
      const newWindow = window.open('about:blank', '_blank');
      if (!newWindow || newWindow.closed) {
        setPopupBlocked(true);
        setSubmitted(true);
        setIsSubmitting(false);
        isSubmittingRef.current = false;
        return;
      }

      newWindow.opener = null;
      window.setTimeout(() => {
        try {
          if (newWindow.closed) {
            setPopupBlocked(true);
          } else {
            newWindow.location.href = generatedUrl;
          }
        } catch (err) {
          console.error('Error opening WhatsApp inquiry:', err);
          setPopupBlocked(true);
        } finally {
          setSubmitted(true);
          setIsSubmitting(false);
          isSubmittingRef.current = false;
        }
      }, 100);
    } catch (err) {
      console.error('Error generating WhatsApp inquiry:', err);
      setPopupBlocked(true);
      setSubmitted(true);
      setIsSubmitting(false);
      isSubmittingRef.current = false;
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubject('Watch Sourcing Request');
    setErrors({});
    setSubmitted(false);
    setWhatsAppUrl('');
    setPopupBlocked(false);
    setSubmissionError('');
    isSubmittingRef.current = false;
  };

  const boutiques = [
    { city: "Geneva Boutique", address: "Rue du Rhône 42, 1204 Geneva", phone: "+41 22 819 9000" },
    { city: "New York Flagship", address: "Fifth Avenue 745, NY 10022", phone: "+1 212 555 0199" },
    { city: "London Salon", address: "New Bond Street 160, London", phone: "+44 20 7946 0912" },
    { city: "Pakistan ", address: "Malir Karachi", phone: "+03778822991" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#1264D8]">GLOBAL HOROLOGY CONCIERGE</span>
        <h1 className="text-3xl font-extrabold text-[#082B59]">Contact Our Boutique Specialists</h1>
        <p className="text-xs text-slate-600">Have questions about reference availability, custom sizing, or private viewing appointments?</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

        {/* Contact Form (7 cols) */}
        <section aria-label="Inquiry Form" className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-lg font-bold text-[#082B59]">Send Private Inquiry</h2>
              <p className="text-xs text-slate-500 mt-0.5">Your inquiry will be transmitted directly via official WhatsApp concierge.</p>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full text-[11px] font-semibold border border-emerald-200">
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp Direct</span>
            </div>
          </div>

          {/* Config notification if placeholder is active */}
          {!isWhatsAppConfigured && (
            <div className="bg-blue-50/80 border border-blue-200 text-[#082B59] px-3.5 py-2.5 rounded-xl text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-[#1264D8] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>WhatsApp setup required:</strong> Set <code className="bg-white px-1.5 py-0.5 rounded font-mono text-[11px] border border-blue-200">VITE_WHATSAPP_NUMBER</code> in <code className="font-mono text-[11px]">.env.local</code> to your international phone number using digits only, then restart the dev server.
              </span>
            </div>
          )}

          {submitted ? (
            <div className="space-y-4 py-2" role="alert">
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-5 rounded-xl space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <h3 className="font-bold text-sm text-emerald-950">Inquiry Prepared for WhatsApp</h3>
                    <p className="text-xs text-emerald-800 leading-relaxed">
                      Your inquiry details have been packaged and WhatsApp should have opened in a new tab. Confirm sending in WhatsApp to deliver your message.
                    </p>
                  </div>
                </div>

                {popupBlocked && (
                  <div className="bg-amber-50 border border-amber-200 p-3 rounded-lg text-xs text-amber-900 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Your browser may have blocked the automatic pop-up window. Please click the button below to open WhatsApp directly.
                    </span>
                  </div>
                )}

                {/* Direct Action Buttons */}
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-xs transition-colors min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Continue to WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-semibold text-xs px-4 py-3 rounded-xl transition-colors min-h-[44px]"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>

              {/* Inquiry Summary Preview */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-700 block uppercase tracking-wider text-[10px]">Formatted WhatsApp Message:</span>
                  <span className="text-[10px] text-slate-500 font-mono">
                    Target: +{WHATSAPP_NUMBER_DIGITS}
                  </span>
                </div>
                <pre className="font-mono text-[11px] text-slate-600 bg-white p-3 rounded-lg border border-slate-200 whitespace-pre-wrap leading-relaxed">
                  {buildWhatsAppMessage()}
                </pre>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4 text-xs">
              {submissionError && (
                <p className="bg-amber-50 border border-amber-200 text-amber-900 p-3 rounded-lg" role="alert">
                  {submissionError}
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name Field */}
                <div>
                  <label htmlFor="contact-full-name" className="font-semibold text-slate-700 block mb-1">
                    Your Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-full-name"
                    type="text"
                    required
                    placeholder="e.g. Lord Sterling"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors(prev => ({ ...prev, name: undefined }));
                    }}
                    className={`w-full border rounded-lg p-2.5 min-h-[44px] bg-slate-50 focus:bg-white focus:outline-none transition-colors ${errors.name
                        ? 'border-rose-400 focus:ring-2 focus:ring-rose-400 bg-rose-50/30'
                        : 'border-slate-300 focus:ring-2 focus:ring-[#1264D8]'
                      }`}
                  />
                  {errors.name && (
                    <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Email Address Field */}
                <div>
                  <label htmlFor="contact-email-addr" className="font-semibold text-slate-700 block mb-1">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-email-addr"
                    type="email"
                    required
                    placeholder="sterling@genevacollection.ch"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors(prev => ({ ...prev, email: undefined }));
                    }}
                    className={`w-full border rounded-lg p-2.5 min-h-[44px] bg-slate-50 focus:bg-white focus:outline-none transition-colors ${errors.email
                        ? 'border-rose-400 focus:ring-2 focus:ring-rose-400 bg-rose-50/30'
                        : 'border-slate-300 focus:ring-2 focus:ring-[#1264D8]'
                      }`}
                  />
                  {errors.email && (
                    <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Inquiry Subject */}
              <div>
                <label htmlFor="contact-subject-select" className="font-semibold text-slate-700 block mb-1">
                  Inquiry Subject <span className="text-rose-500">*</span>
                </label>
                <select
                  id="contact-subject-select"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (errors.subject) setErrors(prev => ({ ...prev, subject: undefined }));
                  }}
                  className={`w-full border rounded-lg p-2.5 min-h-[44px] bg-slate-50 focus:bg-white focus:outline-none transition-colors ${errors.subject
                      ? 'border-rose-400 focus:ring-2 focus:ring-rose-400'
                      : 'border-slate-300 focus:ring-2 focus:ring-[#1264D8]'
                    }`}
                >
                  <option value="Watch Sourcing Request">Rare Reference Sourcing Request</option>
                  <option value="Boutique Appointment">Boutique Appointment Booking</option>
                  <option value="Order Tracking">Order &amp; Delivery Assistance</option>
                  <option value="Warranty & Service">Warranty &amp; Mechanical Care</option>
                  <option value="General Horology Inquiry">General Horology &amp; Pricing Inquiry</option>
                </select>
                {errors.subject && (
                  <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              {/* Message Details */}
              <div>
                <label htmlFor="contact-message-body" className="font-semibold text-slate-700 block mb-1">
                  Message Details <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="contact-message-body"
                  required
                  rows={4}
                  placeholder="Specify watch reference, wrist size, preferred delivery timeframe, or questions for our specialists..."
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors(prev => ({ ...prev, message: undefined }));
                  }}
                  className={`w-full border rounded-lg p-3 bg-slate-50 focus:bg-white focus:outline-none transition-colors ${errors.message
                      ? 'border-rose-400 focus:ring-2 focus:ring-rose-400 bg-rose-50/30'
                      : 'border-slate-300 focus:ring-2 focus:ring-[#1264D8]'
                    }`}
                />
                {errors.message && (
                  <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-label="Submit private inquiry to WhatsApp"
                  className="bg-[#1264D8] hover:bg-[#082B59] disabled:bg-slate-400 disabled:cursor-not-allowed text-white text-xs font-bold px-7 py-3.5 rounded-xl transition-all shadow-xs flex items-center gap-2 min-h-[44px]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Opening WhatsApp...</span>
                    </>
                  ) : (
                    <>
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Submit Inquiry to WhatsApp</span>
                      <Send className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                    </>
                  )}
                </button>
                <p className="text-[10px] text-slate-500 mt-2">
                  Clicking will open WhatsApp with your pre-filled inquiry. You can review the message before sending.
                </p>
              </div>
            </form>
          )}
        </section>

        {/* Boutique Locations (5 cols) */}
        <section aria-label="Physical Boutiques" className="lg:col-span-5 space-y-4">
          <h2 className="text-lg font-bold text-[#082B59]">Boutique Locations</h2>
          <div className="space-y-3">
            {boutiques.map(b => (
              <div key={b.city} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1 text-xs">
                <strong className="text-slate-900 block font-bold text-sm text-[#082B59]">{b.city}</strong>
                <div className="flex items-center gap-1.5 text-slate-700">
                  <MapPin className="w-3.5 h-3.5 text-[#1264D8]" aria-hidden="true" />
                  <span>{b.address}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-700">
                  <Phone className="w-3.5 h-3.5 text-[#1264D8]" aria-hidden="true" />
                  <span>{b.phone}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
