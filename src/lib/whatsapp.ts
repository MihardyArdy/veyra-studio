import { SITE_CONFIG } from '../data/veyra-content';

export type WhatsAppContext =
  | { type: 'general'; label?: string }
  | { type: 'service'; name: string }
  | { type: 'concept'; name: string; code?: string };

export interface WhatsAppIntent {
  mode: 'demo' | 'live';
  contextLabel: string;
  message: string;
  encodedMessage: string;
  href: string | null;
}

const VALID_WHATSAPP_NUMBER = /^628\d{7,12}$/;

function getConfiguredNumber(): string | null {
  const raw =
    typeof import.meta !== 'undefined' && import.meta.env
      ? (import.meta.env.PUBLIC_WHATSAPP_NUMBER as string | undefined)
      : undefined;
  if (!raw) return null;
  const cleaned = raw.replace(/\D+/g, '');
  return VALID_WHATSAPP_NUMBER.test(cleaned) ? cleaned : null;
}

export function buildWhatsAppMessage(context: WhatsAppContext): string {
  switch (context.type) {
    case 'service':
      return SITE_CONFIG.whatsappTemplates.service(context.name);
    case 'concept':
      return SITE_CONFIG.whatsappTemplates.concept(context.name);
    case 'general':
    default:
      return SITE_CONFIG.whatsappTemplates.general;
  }
}

export function buildWhatsAppContextLabel(context: WhatsAppContext): string {
  switch (context.type) {
    case 'service':
      return `Layanan · ${context.name}`;
    case 'concept':
      return context.code
        ? `Studi Konsep · ${context.code} ${context.name}`
        : `Studi Konsep · ${context.name}`;
    case 'general':
    default:
      return context.label ?? 'Konsultasi Umum';
  }
}

export function createWhatsAppIntent(context: WhatsAppContext): WhatsAppIntent {
  const message = buildWhatsAppMessage(context);
  const encodedMessage = encodeURIComponent(message);
  const liveNumber = !SITE_CONFIG.isDemoMode ? getConfiguredNumber() : null;

  return {
    mode: liveNumber ? 'live' : 'demo',
    contextLabel: buildWhatsAppContextLabel(context),
    message,
    encodedMessage,
    href: liveNumber ? `https://wa.me/${liveNumber}?text=${encodedMessage}` : null,
  };
}
