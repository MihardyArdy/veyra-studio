import { SITE_CONFIG } from '../data/veyra-content';

export function buildWhatsAppLink(message: string = SITE_CONFIG.whatsappTemplates.general): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
