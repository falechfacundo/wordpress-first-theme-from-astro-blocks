export type Category = 'jugos' | 'batidos' | 'helados' | 'postres';

export type SizeKey = 'chico' | 'mediano' | 'grande';

export interface SizeOption {
  key: SizeKey;
  label: string;
  ml?: number;
  price: number;
}

export type SweetenerKey = 'natural' | 'azucar' | 'edulcorante';

export interface SweetenerOption {
  key: SweetenerKey;
  label: string;
  description?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: Category;
  /** Emoji o tag usado como placeholder visual */
  emoji: string;
  /** Tono frutal asociado (para gradientes) */
  tone: 'lime' | 'mango' | 'passion' | 'berry' | 'mint' | 'cream';
  /** Variantes de tamaño disponibles */
  sizes: SizeOption[];
  /** Si admite endulzante */
  hasSweetener?: boolean;
  /** Etiquetas destacadas */
  tags?: string[];
  /** Destacado en el menú */
  featured?: boolean;
}

export const CATEGORIES: { key: Category; label: string; tagline: string; emoji: string }[] = [
  { key: 'jugos',   label: 'Jugos Naturales',  tagline: 'Prensados al momento',     emoji: '🥤' },
  { key: 'batidos', label: 'Batidos',          tagline: 'Cremosos y energéticos',    emoji: '🥛' },
  { key: 'helados', label: 'Helados Premium',  tagline: 'Artesanales, sin apuro',    emoji: '🍦' },
  { key: 'postres', label: 'Postres Fríos',    tagline: 'Frescos y de estación',     emoji: '🍧' },
];

export const SWEETENERS: SweetenerOption[] = [
  { key: 'natural',    label: 'Natural',     description: 'Sin azúcar agregada' },
  { key: 'azucar',     label: 'Con azúcar',  description: 'Azúcar de caña' },
  { key: 'edulcorante', label: 'Edulcorante', description: 'Stevia / sucralosa' },
];

const sizesBebida: SizeOption[] = [
  { key: 'chico',   label: 'Chico',   ml: 350, price: 180 },
  { key: 'mediano', label: 'Mediano', ml: 500, price: 240 },
  { key: 'grande',  label: 'Grande',  ml: 700, price: 320 },
];

const sizesHelado: SizeOption[] = [
  { key: 'chico',   label: '1 bocha',    price: 220 },
  { key: 'mediano', label: '2 bochas',   price: 340 },
  { key: 'grande',  label: '3 bochas',   price: 450 },
];

const sizesPostre: SizeOption[] = [
  { key: 'chico',   label: 'Individual', price: 290 },
  { key: 'mediano', label: 'Para dos',   price: 520 },
];

export const PRODUCTS: Product[] = [
  /* ============================ JUGOS ============================ */
  {
    id: 'j-naranja',
    name: 'Naranja Clásica',
    description: 'Naranjas exprimidas al momento, con toda su pulpa y frescura.',
    category: 'jugos',
    emoji: '🍊',
    tone: 'mango',
    sizes: sizesBebida,
    hasSweetener: true,
    featured: true,
    tags: ['Más pedido'],
  },
  {
    id: 'j-uva',
    name: 'Uva Roja',
    description: 'Uvas rojas frescas, prensa fría. Antioxidante y dulce natural.',
    category: 'jugos',
    emoji: '🍇',
    tone: 'berry',
    sizes: sizesBebida,
    hasSweetener: true,
  },
  {
    id: 'j-manzana',
    name: 'Manzana Verde',
    description: 'Manzana verde y un toque de limón. Refrescante y liviano.',
    category: 'jugos',
    emoji: '🍏',
    tone: 'lime',
    sizes: sizesBebida,
    hasSweetener: true,
  },
  {
    id: 'j-zanahoria',
    name: 'Zanahoria & Naranja',
    description: 'Zanahoria fresca, naranja y un toque de jengibre. Energía pura.',
    category: 'jugos',
    emoji: '🥕',
    tone: 'mango',
    sizes: sizesBebida,
    hasSweetener: true,
    featured: true,
  },
  {
    id: 'j-kiwi',
    name: 'Kiwi & Limón',
    description: 'Kiwi maduro, lima y menta. Explosión de vitamina C.',
    category: 'jugos',
    emoji: '🥝',
    tone: 'lime',
    sizes: sizesBebida,
    hasSweetener: true,
  },
  {
    id: 'j-frutilla',
    name: 'Frutilla',
    description: 'Frutillas frescas, prensa fría. Dulce, aromático y muy natural.',
    category: 'jugos',
    emoji: '🍓',
    tone: 'berry',
    sizes: sizesBebida,
    hasSweetener: true,
  },
  {
    id: 'j-anana',
    name: 'Piña Tropical',
    description: 'Piña fresca y un toque de menta. Digestivo y muy fresco.',
    category: 'jugos',
    emoji: '🍍',
    tone: 'mango',
    sizes: sizesBebida,
    hasSweetener: true,
  },
  {
    id: 'j-aranja-lima',
    name: 'Naranja & Lima',
    description: 'Naranja sanguina y lima. Cítricos intensos para arrancar el día.',
    category: 'jugos',
    emoji: '🍋',
    tone: 'mango',
    sizes: sizesBebida,
    hasSweetener: true,
  },
  {
    id: 'j-detox',
    name: 'Detox Verde',
    description: 'Manzana, pepino, apio, espinaca, jengibre y limón. Reset total.',
    category: 'jugos',
    emoji: '🥬',
    tone: 'lime',
    sizes: sizesBebida,
    hasSweetener: false,
    featured: true,
    tags: ['Detox'],
  },
  {
    id: 'j-remolache',
    name: 'Remolacha & Frutilla',
    description: 'Remolacha, frutilla y manzana roja. Energía y color en un vaso.',
    category: 'jugos',
    emoji: '🍠',
    tone: 'passion',
    sizes: sizesBebida,
    hasSweetener: true,
  },
  {
    id: 'j-sandia',
    name: 'Sandía & Menta',
    description: 'Sandía fresca, gotas de lima y menta. Hidratación máxima.',
    category: 'jugos',
    emoji: '🍉',
    tone: 'berry',
    sizes: sizesBebida,
    hasSweetener: false,
  },
  {
    id: 'j-papaya',
    name: 'Papaya & Naranja',
    description: 'Papaya madura con naranja. Digestivo, dulce y muy suave.',
    category: 'jugos',
    emoji: '🥭',
    tone: 'mango',
    sizes: sizesBebida,
    hasSweetener: true,
  },
  {
    id: 'j-energia',
    name: 'Energía Total',
    description: 'Banana, café frío, cacao y almendras. El kick del día.',
    category: 'jugos',
    emoji: '⚡',
    tone: 'passion',
    sizes: sizesBebida,
    hasSweetener: true,
    tags: ['Energía'],
  },

  /* ============================ BATIDOS ============================ */
  {
    id: 'b-frutilla',
    name: 'Frutilla & Banana',
    description: 'Frutillas, banana, yogur natural y un toque de vainilla.',
    category: 'batidos',
    emoji: '🍓',
    tone: 'berry',
    sizes: sizesBebida,
    hasSweetener: true,
    featured: true,
  },
  {
    id: 'b-mango',
    name: 'Mango & Maracuyá',
    description: 'Mango maduro, maracuyá y leche. Cremoso, tropical, irresistible.',
    category: 'batidos',
    emoji: '🥭',
    tone: 'mango',
    sizes: sizesBebida,
    hasSweetener: true,
    featured: true,
  },
  {
    id: 'b-banana',
    name: 'Banana & Cacao',
    description: 'Banana, cacao puro, leche y un toque de canela. Postre líquido.',
    category: 'batidos',
    emoji: '🍫',
    tone: 'passion',
    sizes: sizesBebida,
    hasSweetener: true,
  },
  {
    id: 'b-verde',
    name: 'Verde Tropical',
    description: 'Espinaca, piña, manzana y jengibre. Liviano y nutritivo.',
    category: 'batidos',
    emoji: '🥬',
    tone: 'lime',
    sizes: sizesBebida,
    hasSweetener: true,
  },
  {
    id: 'b-frutos-rojos',
    name: 'Frutos Rojos',
    description: 'Frutilla, arándanos, frambuesa y yogur. Antioxidante top.',
    category: 'batidos',
    emoji: '🫐',
    tone: 'berry',
    sizes: sizesBebida,
    hasSweetener: true,
  },
  {
    id: 'b-pina-coco',
    name: 'Piña & Coco',
    description: 'Piña fresca, leche de coco y un toque de lima. Sabe a playa.',
    category: 'batidos',
    emoji: '🍍',
    tone: 'mango',
    sizes: sizesBebida,
    hasSweetener: true,
    featured: true,
  },
  {
    id: 'b-proteico',
    name: 'Proteico',
    description: 'Banana, avena, mantequilla de maní, leche y proteína.',
    category: 'batidos',
    emoji: '💪',
    tone: 'passion',
    sizes: sizesBebida,
    hasSweetener: true,
    tags: ['Proteínas'],
  },
  {
    id: 'b-cafe',
    name: 'Café Helado',
    description: 'Café de filtro, leche, hielo y un toque de caramelo.',
    category: 'batidos',
    emoji: '☕',
    tone: 'passion',
    sizes: sizesBebida,
    hasSweetener: true,
  },

  /* ============================ HELADOS ============================ */
  {
    id: 'h-frutilla-helado',
    name: 'Frutilla a la crema',
    description: 'Helado artesanal de frutilla natural con trocitos reales.',
    category: 'helados',
    emoji: '🍓',
    tone: 'berry',
    sizes: sizesHelado,
    featured: true,
  },
  {
    id: 'h-dulce-leche',
    name: 'Dulce de leche',
    description: 'Nuestro clásico. Dulce de leche premium, textura bien cremosa.',
    category: 'helados',
    emoji: '🍮',
    tone: 'cream',
    sizes: sizesHelado,
    featured: true,
  },
  {
    id: 'h-limon',
    name: 'Limón & Menta',
    description: 'Helado de limón bien ácido, con menta fresca y crocante de merengue.',
    category: 'helados',
    emoji: '🍋',
    tone: 'mint',
    sizes: sizesHelado,
  },
  {
    id: 'h-mango-helado',
    name: 'Mango & Maracuyá',
    description: 'Helado de mango maduro con swirl de maracuyá.',
    category: 'helados',
    emoji: '🥭',
    tone: 'mango',
    sizes: sizesHelado,
  },
  {
    id: 'h-chocolate',
    name: 'Chocolate 70%',
    description: 'Helado de chocolate amargo al 70%. Intenso y elegante.',
    category: 'helados',
    emoji: '🍫',
    tone: 'passion',
    sizes: sizesHelado,
  },
  {
    id: 'h-pasta-amendola',
    name: 'Pasta de Almendra',
    description: 'Helado de pasta de almendra tostada, vegano y sin lactosa.',
    category: 'helados',
    emoji: '🌰',
    tone: 'cream',
    sizes: sizesHelado,
    tags: ['Vegano'],
  },

  /* ============================ POSTRES ============================ */
  {
    id: 'p-bano-maracuya',
    name: 'Baño de Maracuyá',
    description: 'Bizcochuelo húmedo, crema pastelera y maracuyá fresca.',
    category: 'postres',
    emoji: '🥮',
    tone: 'mango',
    sizes: sizesPostre,
    featured: true,
  },
  {
    id: 'p-tiramisu-frio',
    name: 'Tiramisú Frío',
    description: 'Clásico tiramisú, versión helada. Café, mascarpone y cacao.',
    category: 'postres',
    emoji: '🍰',
    tone: 'cream',
    sizes: sizesPostre,
    featured: true,
  },
  {
    id: 'p-cheesecake-frutilla',
    name: 'Cheesecake de Frutilla',
    description: 'Base de galletas, crema de queso y coulis de frutilla.',
    category: 'postres',
    emoji: '🍓',
    tone: 'berry',
    sizes: sizesPostre,
  },
  {
    id: 'p-mousse-limon',
    name: 'Mousse de Limón',
    description: 'Mousse bien aireada, con merengue italiano y ralladura de limón.',
    category: 'postres',
    emoji: '🍋',
    tone: 'mint',
    sizes: sizesPostre,
  },
  {
    id: 'p-flan-helado',
    name: 'Flan Helado',
    description: 'Flan casero con caramelo y un centro bien cremoso.',
    category: 'postres',
    emoji: '🍮',
    tone: 'cream',
    sizes: sizesPostre,
  },
  {
    id: 'p-brownie-helado',
    name: 'Brownie con Helado',
    description: 'Brownie tibio de chocolate con bocha de helado de vainilla.',
    category: 'postres',
    emoji: '🍫',
    tone: 'passion',
    sizes: sizesPostre,
    tags: ['Nuevo'],
  },
];

export const getProductsByCategory = (cat: Category) =>
  PRODUCTS.filter((p) => p.category === cat);

export const getProductById = (id: string) =>
  PRODUCTS.find((p) => p.id === id);

export const getSweetenerLabel = (key: SweetenerKey | null | undefined) =>
  SWEETENERS.find((s) => s.key === key)?.label ?? '—';
