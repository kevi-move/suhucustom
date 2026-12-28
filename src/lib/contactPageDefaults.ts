import {
  SITE_COMPANY_ADDRESS,
  SITE_COMPANY_LEGAL_NAME,
  SITE_EMAIL,
  SITE_WHATSAPP_DISPLAY,
  SITE_WHATSAPP_URL,
} from "@/lib/siteContact";

export const CONTACT_FORM_DEFAULTS = {
  nameLabel: "Name *",
  emailLabel: "Email *",
  companyLabel: "Company",
  phoneLabel: "Phone / WhatsApp",
  phonePlaceholder: "Include country code, e.g. +1 555 123 4567",
  categoryLabel: "Product Category",
  categoryPlaceholder: "e.g. Hoodies, T-shirts",
  quantityLabel: "Estimated Quantity",
  quantityPlaceholder: "e.g. 500 pcs",
  messageLabel: "Message *",
  messagePlaceholder: "Tell us about your project, MOQ, and timeline.",
  submitText: "Send Inquiry",
  sendingText: "Sending...",
  successTitle: "Message sent!",
  successMessage: "We received your inquiry and will get back to you shortly.",
  errorMessage: "Failed to send. Please try again.",
};

export const CONTACT_PAGE_DEFAULTS = {
  hero: {
    eyebrow: "Contact Us",
    title: "Let's talk about your next collection",
    subtitle:
      "Share your product ideas, quantities, and timeline. Our team will respond with a clear manufacturing plan.",
  },
  inquiry: {
    title: "Send us a message",
    description: "Share your requirements and target delivery date. We will review your project and respond promptly.",
  },
  trust: {
    title: "Why brands choose us",
    moq: "MOQ from 30 pcs",
    sampling: "Affordable paid sampling",
    response: "Fast turnaround; timing confirmed in your quote",
    certification: "100 m² own factory + established supplier network",
  },
  directContact: {
    title: "Direct contact",
    companyName: SITE_COMPANY_LEGAL_NAME,
    address: SITE_COMPANY_ADDRESS,
    email: SITE_EMAIL,
    whatsappText: `WhatsApp ${SITE_WHATSAPP_DISPLAY}`,
    whatsappHref: SITE_WHATSAPP_URL,
  },
  requirements: {
    title: "What to include",
    description:
      "Product type, target quantity, fabric or print requirements, destination market, and expected launch date. Attachments can be shared after we reply.",
  },
  form: CONTACT_FORM_DEFAULTS,
};
