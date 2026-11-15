export const OPENING_HOURS = "Every day, 8:00 am to 10:00 pm";
export const PAYMENT_METHODS = ["cash", "MTN Mobile Money", "Airtel Money"] as const;
export const CLINIC_CONTACTS = {
  assistant: { label: "WhatsApp assistant (24 hours)", number: "+256 704 179 650", href: "https://wa.me/256704179650" },
  frontDesk: { label: "Front desk (call or WhatsApp)", number: "+256 741 008 049", href: "tel:+256741008049" },
  emergencies: { label: "Emergencies", number: "+256 772 590 967", href: "tel:+256772590967" },
} as const;
