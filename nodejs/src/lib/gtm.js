// lib/gtm.js
// ─────────────────────────────────────────────────────────────
// Central place for all GTM/dataLayer interactions.
// Import { gtmPageview, gtmEvent } wherever you need tracking.
// ─────────────────────────────────────────────────────────────

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "G-T33BSPH0Z0"; // Google Tag ID
export const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-411107602";
// Form, call and WhatsApp clicks all report to the "contact form submissiom" conversion action;
// GA4 events (form_submit / phone_click / whatsapp_click) still tell them apart.
const DEFAULT_ADS_LABEL = "5rncCODR8OcZEJKChMQB";
export const GOOGLE_ADS_LEAD_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL || DEFAULT_ADS_LABEL;
export const GOOGLE_ADS_CALL_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL || DEFAULT_ADS_LABEL;
export const GOOGLE_ADS_WHATSAPP_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL || DEFAULT_ADS_LABEL;

// Sends a Google Ads conversion only when both the Ads ID and the label are configured.
function adsConversion(label) {
  if (GOOGLE_ADS_ID && label) {
    gtag("event", "conversion", { send_to: `${GOOGLE_ADS_ID}/${label}` });
  }
}

// ── Base gtag function ────────────────────────────────────────
export function gtag() {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag.apply(window, arguments);
    return;
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(arguments);
}

export function dataLayerPush(payload) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

// ── Virtual pageview ──────────────────────────────────────────
// Call this on every Next.js route change (see GTMProvider below).
export function gtmPageview(url) {
  gtag('config', GTM_ID, {
    page_path: url,
    page_title: document.title,
  });
}

// ── Generic event ─────────────────────────────────────────────
// Use for any custom interaction.
// e.g. gtmEvent("form_submit", { form_id: "appointment" })
export function gtmEvent(eventName, params = {}) {
  gtag('event', eventName, params);
}

// ── Pre-built events for this site ───────────────────────────
// Keeps event names consistent across the codebase.

export const GTMEvents = {
  // Appointment form
  formStart: (location, problem) =>
    gtmEvent("form_start", {
      form_id: "appointment",
      clinic_location: location,
      condition: problem,
    }),

  formSubmit: (location, problem, department) => {
    gtmEvent("form_submit", {
      form_id: "appointment",
      clinic_location: location,
      condition: problem,
      department,
    });
    gtmEvent("generate_lead", {
      currency: "INR",
      value: 1,
      form_id: "appointment",
      clinic_location: location,
      department,
    });
    adsConversion(GOOGLE_ADS_LEAD_LABEL);
  },

  formError: (location, errorMsg) =>
    gtmEvent("form_error", {
      form_id: "appointment",
      clinic_location: location,
      error_message: errorMsg,
    }),

  // CTA clicks
  phoneClick: (location, source) => {
    gtmEvent("phone_click", {
      phone_number: "+91-9311449825",
      clinic_location: location,
      click_source: source, // "header" | "cta_block" | "footer"
    });
    adsConversion(GOOGLE_ADS_CALL_LABEL);
  },

  whatsappClick: (location) => {
    gtmEvent("whatsapp_click", {
      clinic_location: location,
    });
    adsConversion(GOOGLE_ADS_WHATSAPP_LABEL);
  },

  ctaClick: (label, destination) =>
    gtmEvent("cta_click", {
      cta_label: label,
      destination_url: destination,
    }),

  // SEO page tracking
  intentPageView: (location, problem, intent) =>
    gtmEvent("intent_page_view", {
      clinic_location: location,
      condition: problem,
      intent_type: intent, // "treatment" | "cost" | "best-doctor" etc.
    }),

  // FAQ interaction
  faqOpen: (question, problem) =>
    gtmEvent("faq_open", {
      faq_question: question,
      condition: problem,
    }),
};