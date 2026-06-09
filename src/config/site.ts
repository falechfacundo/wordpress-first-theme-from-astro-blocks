export const SITE = {
  name: 'Costa Frutal',
  tagline: 'Jugos naturales, batidos y postres frescos directo a tu puerta',
  description:
    'Jugos prensados al momento, batidos cremosos, helados artesanales y postres fríos. Delivery en Costa de Oro, Uruguay.',
  url: 'https://costafrutal.com.uy',
  brandLocation: 'Costa de Oro, Uruguay',

  whatsappNumber: '59899778899',
  whatsappDisplay: '+598 99 778 899',

  instagram: 'https://instagram.com/costafrutal',
  instagramHandle: '@costafrutal',
  facebook: 'https://facebook.com/costafrutal',

  deliveryZone: 'Costa de Oro y zonas cercanas',
  hours: 'Mar–Dom · 10:00 a 21:00 hs',
  email: 'hola@costafrutal.com.uy',
} as const;

export const WA_LINK = (msg: string) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(msg)}`;
