export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  quote: string;
  location: string;
  avatar: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Camila R.',
    rating: 5,
    quote:
      'Pedí un detox verde y el mango con maracuyá. Llegaron en 25 minutos y el sabor es brutal, se nota que la fruta es real.',
    location: 'Costa de Oro',
    avatar: '🥑',
  },
  {
    id: 't2',
    name: 'Federico S.',
    rating: 5,
    quote:
      'Probé el brownie con helado de chocolate. Para mí es el mejor postre de la zona. El delivery super prolijo.',
    location: 'Solanas',
    avatar: '🍫',
  },
  {
    id: 't3',
    name: 'Lucía M.',
    rating: 5,
    quote:
      'Hago pedidos todas las semanas para el desayuno de la familia. Mis hijos aman el de banana y cacao.',
    location: 'Pueblo Mio',
    avatar: '🍌',
  },
  {
    id: 't4',
    name: 'Martín O.',
    rating: 5,
    quote:
      'Probé el helado de dulce de leche y me volví fan. Cremoso, intenso, casero. Una joyita.',
    location: 'Costa de Oro',
    avatar: '🍨',
  },
  {
    id: 't5',
    name: 'Sofía P.',
    rating: 5,
    quote:
      'Lo que más me gusta es que se puede elegir si lo querés con azúcar, edulcorante o natural. Pensado en todo.',
    location: 'Laguna del Sauce',
    avatar: '🍓',
  },
  {
    id: 't6',
    name: 'Diego T.',
    rating: 5,
    quote:
      'Pedido por WhatsApp en 30 segundos, me contestaron al toque y llegó todo perfecto. Muy buena atención.',
    location: 'Manantiales',
    avatar: '🍍',
  },
];
