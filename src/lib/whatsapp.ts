import { SITE } from '@config/site';
import type { CartItem } from './cart';
import { formatUYU } from './cart';
import { getSweetenerLabel, CATEGORIES } from '@data/products';

export interface CheckoutData {
  name: string;
  phone: string;
  address: string;
  notes?: string;
}

export function buildOrderMessage(items: CartItem[], data: CheckoutData): string {
  const lines: string[] = [];

  lines.push(`Hola ${SITE.name}! Quiero hacer un pedido:`);
  lines.push('');

  // Agrupar por categoría
  const grouped = items.reduce<Record<string, CartItem[]>>((acc, item) => {
    (acc[item.category] ??= []).push(item);
    return acc;
  }, {});

  for (const cat of Object.keys(grouped)) {
    const catLabel = CATEGORIES.find((c) => c.key === cat)?.label ?? cat;
    lines.push(`*${catLabel}*`);
    for (const it of grouped[cat]) {
      const variants: string[] = [`Tamaño: ${it.sizeLabel}`];
      if (it.sweetener) variants.push(`Endulzante: ${getSweetenerLabel(it.sweetener)}`);
      lines.push(`• ${it.qty} x ${it.emoji} ${it.name} (${variants.join(' · ')}) — ${formatUYU(it.price * it.qty)}`);
    }
    lines.push('');
  }

  const subtotal = items.reduce((acc, i) => acc + i.qty * i.price, 0);
  lines.push(`*Total estimado:* ${formatUYU(subtotal)}`);
  lines.push('');
  lines.push('*Datos de entrega*');
  lines.push(`• Nombre: ${data.name}`);
  lines.push(`• Celular: ${data.phone}`);
  lines.push(`• Dirección: ${data.address}`);
  if (data.notes) lines.push(`• Observaciones: ${data.notes}`);
  lines.push('');
  lines.push('¡Gracias!');

  return lines.join('\n');
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
