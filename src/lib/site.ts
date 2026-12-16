export const SITE = {
  name: "Chavala Ventures",
  tagline: "Crafting Innovative Spaces",
  whatsappNumber: "919652936363",
  whatsappDisplay: "+91 96529 36363",
  phoneHref: "tel:+919652936363",
  officePhone: "800 800 8459",
  officePhoneHref: "tel:+918008008459",
  email: "contactus@chavalaventures.com",
  address:
    "Unit No. 201, Second Floor, Chavala Capitol, Plot No. 14/P & 15/P, Survey No. 60, Guttala Begumpet, Serilingampally, Hyderabad, Telangana – 500081",
  mapQuery: "Chavala Capitol, Guttala Begumpet, Hyderabad",
} as const;

/** WhatsApp chat link with a prefilled message. Opens the app on phones and WhatsApp Web on desktop. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function projectWhatsappMessage(projectName: string): string {
  return `Hi Chavala Ventures, I'm interested in ${projectName}. Please share the details.`;
}

export const GENERAL_WHATSAPP_MESSAGE =
  "Hi Chavala Ventures, I'd like to know more about your projects.";

export function mapsLink(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
