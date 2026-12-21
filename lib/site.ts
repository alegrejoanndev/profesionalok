export const SITE = {
  // Cambiá el nombre acá y se actualiza en todo el sitio (el logotipo está en components/Wordmark.tsx).
  name: 'ProfesionalesOk',
  domain: 'profesionalesok.com.ar',
  tagline: 'Todos en un mismo lugar.',
  url: process.env.NEXT_PUBLIC_APP_URL ?? 'https://profesionalesok.com.ar',
  /** Casilla pública de contacto (la que se muestra en el sitio). Cambiala por la real si es otra. */
  contactEmail: 'profesionalesok.rqta@gmail.com',
  /** Teléfono / WhatsApp de contacto del sitio. */
  phone: '3482204388',
  phoneDisplay: '3482 204388',
  phoneWhatsapp: 'https://wa.me/5493482204388',
  /** Link de suscripción de Mercado Pago (se usa con MP_SUBSCRIPTION_LINK en el entorno; ver README). */
  paymentLink: 'https://mpago.la/1TeHYiV',
} as const;

/** Versión de los términos que acepta el profesional. Subila cuando cambies el texto legal. */
export const TERMS_VERSION = '2026-12-18';
/** Fecha que se muestra como "Última actualización" en los términos (cambiala junto con TERMS_VERSION). */
export const TERMS_UPDATED = '18 de diciembre de 2026';

export const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/profesionales', label: 'Psicólogos' },
  { href: '/quienes-somos', label: 'Quiénes somos' },
  { href: '/preguntas-frecuentes', label: 'Preguntas frecuentes' },
  { href: '/terminos', label: 'Términos legales' },
] as const;

export const CTA = { href: '/asociar', label: 'Sumá tu perfil' } as const;
