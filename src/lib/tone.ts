import type { Product } from '@data/products';

export type Tone = Product['tone'];

interface ToneStyle {
  /** Background color principal */
  bg: string;
  /** Color de acento */
  accent: string;
  /** Color de texto sobre el fondo */
  fg: string;
  /** Emojis/visual */
  emoji: string;
  /** Label */
  label: string;
}

export const TONE_STYLES: Record<Tone, ToneStyle> = {
  lime:    { bg: 'linear-gradient(135deg, #ECFCCB 0%, #D9F99D 100%)', accent: '#65A30D', fg: '#3F6212', emoji: '🍃', label: 'Lima' },
  mango:   { bg: 'linear-gradient(135deg, #FED7AA 0%, #FB923C 100%)', accent: '#EA580C', fg: '#9A3412', emoji: '🥭', label: 'Mango' },
  passion: { bg: 'linear-gradient(135deg, #FDE68A 0%, #F59E0B 100%)', accent: '#D97706', fg: '#92400E', emoji: '🌺', label: 'Maracuyá' },
  berry:   { bg: 'linear-gradient(135deg, #FECDD3 0%, #F43F5E 100%)', accent: '#E11D48', fg: '#9D174D', emoji: '🍓', label: 'Frutos rojos' },
  mint:    { bg: 'linear-gradient(135deg, #CCFBF1 0%, #5EEAD4 100%)', accent: '#0D9488', fg: '#115E59', emoji: '🌿', label: 'Menta' },
  cream:   { bg: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)', accent: '#CA8A04', fg: '#854D0E', emoji: '🍯', label: 'Crema' },
};
