export const BUSINESS_PHONE = '+528134097847';

const whatsappNumber = BUSINESS_PHONE.replace(/\D/g, '');

export function createWhatsAppUrl(message: string): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
