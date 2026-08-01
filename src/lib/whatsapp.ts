// WhatsApp Meta Cloud API & Deep Link Helper Suite

import { brand } from "@/lib/brand";
export const PHONE_WHATSAPP = "910000000000";

export function getWhatsappPropertyLink(property: { name: string; locality: string; city: string; priceString: string; id: number }) {
  const text = `Hi ${brand.name}, I am interested in property: *${property.name}* (${property.locality}, ${property.city}) listed at *${property.priceString}*. Please share brochure PDF and schedule a visit. ${brand.domain}/property/${property.id}`;
  return `https://wa.me/${PHONE_WHATSAPP}?text=${encodeURIComponent(text)}`;
}

export function getWhatsappGeneralLink(customMessage?: string) {
  const defaultText = `Hi ${brand.name}, I am looking for verified properties in Ahmedabad / Gandhinagar. Please guide me.`;
  const text = customMessage || defaultText;
  return `https://wa.me/${PHONE_WHATSAPP}?text=${encodeURIComponent(text)}`;
}

export function getWhatsappRequirementLink(req: { purpose: string; city: string; bhk: string; budget: string }) {
  const text = `Hi ${brand.name}, I want to ${req.purpose} a ${req.bhk} property in ${req.city} within budget ₹${req.budget}. Please send matching verified listings.`;
  return `https://wa.me/${PHONE_WHATSAPP}?text=${encodeURIComponent(text)}`;
}

export async function sendMetaWhatsappCloudApi(toPhone: string, templateName: string, parameters: any[]) {
  // Meta Cloud API simulation for automated PDF brochure & site visit dispatch
  console.log(`[Meta Cloud API WhatsApp] Dispatching template "${templateName}" to ${toPhone}...`, parameters);
  return {
    success: true,
    messageId: `wamid.HBgL${Date.now()}`,
    status: "DISPATCHED_TO_WHATSAPP"
  };
}
