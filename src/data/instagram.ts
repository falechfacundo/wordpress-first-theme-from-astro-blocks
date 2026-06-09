export interface InstagramPost {
  id: string;
  caption: string;
  emoji: string;
  tone: 'lime' | 'mango' | 'passion' | 'berry' | 'mint' | 'cream';
}

export const INSTAGRAM_POSTS: InstagramPost[] = [
  { id: 'ig1', caption: 'Detox verde listo para repartir 💚',     emoji: '🥬', tone: 'lime' },
  { id: 'ig2', caption: 'Mango & Maracuyá, nuestra obsesión',     emoji: '🥭', tone: 'mango' },
  { id: 'ig3', caption: 'Helado de dulce de leche, cremoso siempre', emoji: '🍮', tone: 'cream' },
  { id: 'ig4', caption: 'Frutillas a la crema, edición limitada',   emoji: '🍓', tone: 'berry' },
  { id: 'ig5', caption: 'Piña & coco sabe a playa 🏖️',             emoji: '🍍', tone: 'mango' },
  { id: 'ig6', caption: 'Tiramisú frío, top 3 de la casa',          emoji: '🍰', tone: 'passion' },
  { id: 'ig7', caption: 'Naranjas recién exprimidas 🍊',           emoji: '🍊', tone: 'mango' },
  { id: 'ig8', caption: 'Baño de maracuyá, recién hecho',           emoji: '🥮', tone: 'mango' },
];
