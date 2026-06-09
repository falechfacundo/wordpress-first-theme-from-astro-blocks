'use client';

import { motion } from 'framer-motion';
import { Plus, Sparkles } from 'lucide-react';
import type { Product } from '@data/products';
import { TONE_STYLES } from '@lib/tone';
import { formatUYU } from '@lib/cart';

interface Props {
  product: Product;
  onSelect: (p: Product) => void;
}

export function ProductCard({ product, onSelect }: Props) {
  const tone = TONE_STYLES[product.tone];
  const fromPrice = Math.min(...product.sizes.map((s) => s.price));

  return (
    <motion.button
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      onClick={() => onSelect(product)}
      style={{
        textAlign: 'left',
        background: 'var(--bg-surface)',
        border: '1px solid var(--bg-border)',
        borderRadius: 'var(--radius-lg)',
        padding: 0,
        cursor: 'pointer',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        position: 'relative',
      }}
    >
      <div
        style={{
          background: tone.bg,
          padding: '1.4rem 1.2rem',
          display: 'grid',
          placeItems: 'center',
          position: 'relative',
          minHeight: 120,
        }}
      >
        <div style={{ fontSize: '3.2rem', lineHeight: 1, filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.10))' }}>
          {product.emoji}
        </div>
        {product.featured && (
          <span
            style={{
              position: 'absolute',
              top: 10,
              left: 10,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              padding: '0.2rem 0.55rem',
              background: 'rgba(255,255,255,0.85)',
              color: tone.fg,
              fontSize: '0.65rem',
              fontWeight: 800,
              letterSpacing: '0.05em',
              borderRadius: 999,
            }}
          >
            <Sparkles size={10} /> TOP
          </span>
        )}
        {product.tags?.map((t) => (
          <span
            key={t}
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              padding: '0.2rem 0.55rem',
              background: 'rgba(255,255,255,0.7)',
              color: tone.fg,
              fontSize: '0.65rem',
              fontWeight: 700,
              borderRadius: 999,
            }}
          >
            {t}
          </span>
        ))}
      </div>

      <div style={{ padding: '0.95rem 1rem 1.05rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: 1 }}>
        <h3 style={{ fontSize: '1.05rem', margin: 0, color: 'var(--text-primary)' }}>
          {product.name}
        </h3>
        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: '0.82rem',
            lineHeight: 1.5,
            margin: 0,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {product.description}
        </p>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 'auto',
            paddingTop: '0.6rem',
            borderTop: '1px dashed var(--bg-border)',
          }}
        >
          <div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.05em' }}>
              DESDE
            </div>
            <strong style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
              {formatUYU(fromPrice)}
            </strong>
          </div>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              padding: '0.45rem 0.7rem',
              background: 'var(--text-primary)',
              color: 'var(--bg-primary)',
              borderRadius: 999,
              fontSize: '0.75rem',
              fontWeight: 700,
            }}
          >
            <Plus size={14} /> Elegir
          </span>
        </div>
      </div>
    </motion.button>
  );
}
