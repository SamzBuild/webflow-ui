export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER;
export const DEFAULT_MESSAGE = "Hi FasterUI, I'd like to book a call.";

export function whatsappLink(message = DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}