'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Check } from 'lucide-react';
import gsap from 'gsap';
import {
  type Product,
  type SizeKey,
  type SweetenerKey,
  SWEETENERS,
  CATEGORIES,
} from '@data/products';
import { TONE_STYLES } from '@lib/tone';
import { cartStore, formatUYU } from '@lib/cart';

interface Props {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: Props) {
  const [size, setSize] = useState<SizeKey>('mediano');
  const [sweetener, setSweetener] = useState<SweetenerKey>('natural');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (product) {
      setSize(product.sizes[0]?.key ?? 'mediano');
      setSweetener(product.hasSweetener ? 'natural' : 'azucar');
      setQty(1);
      setAdded(false);
    }
  }, [product?.id]);

  useEffect(() => {
    if (product && innerRef.current) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.pm-elem',
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: 'power2.out', delay: 0.1 }
        );
      }, innerRef);
      return () => ctx.revert();
    }
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handler);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handler);
    };
  }, [product, onClose]);

  if (!product) return null;

  const tone = TONE_STYLES[product.tone];
  const cat = CATEGORIES.find((c) => c.key === product.category);
  const selectedSize = product.sizes.find((s) => s.key === size) ?? product.sizes[0];
  const unitPrice = selectedSize.price;
  const total = unitPrice * qty;

  const handleAdd = () => {
    cartStore.addItem({
      productId: product.id,
      name: product.name,
      emoji: product.emoji,
      category: product.category,
      sizeKey: size,
      sizeLabel: selectedSize.label + (selectedSize.ml ? ` · ${selectedSize.ml}ml` : ''),
      sweetener: product.hasSweetener ? sweetener : null,
      price: unitPrice,
    });
    if (qty > 1) {
      for (let i = 1; i < qty; i++) {
        cartStore.addItem({
          productId: product.id,
          name: product.name,
          emoji: product.emoji,
          category: product.category,
          sizeKey: size,
          sizeLabel: selectedSize.label + (selectedSize.ml ? ` · ${selectedSize.ml}ml` : ''),
          sweetener: product.hasSweetener ? sweetener : null,
          price: unitPrice,
        });
      }
    }
    setAdded(true);
    setTimeout(() => onClose(), 850);
  };

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(27, 42, 31, 0.5)',
              backdropFilter: 'blur(6px)',
              zIndex: 90,
            }}
          />
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1rem',
              pointerEvents: 'none',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              role="dialog"
              aria-label={product.name}
              style={{
                width: 'min(560px, 100%)',
                maxHeight: '92vh',
                overflow: 'hidden',
                background: 'var(--bg-primary)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: '0 30px 80px -20px rgba(0,0,0,0.30)',
                display: 'flex',
                flexDirection: 'column',
                border: '1px solid var(--bg-border)',
                pointerEvents: 'auto',
              }}
            >
            <div
              ref={innerRef}
              style={{
                background: tone.bg,
                padding: '2rem 1.5rem 1.5rem',
                position: 'relative',
                textAlign: 'center',
              }}
            >
              <button
                onClick={onClose}
                aria-label="Cerrar"
                style={{
                  position: 'absolute',
                  top: 14,
                  right: 14,
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  border: '1px solid rgba(255,255,255,0.4)',
                  background: 'rgba(255,255,255,0.6)',
                  color: tone.fg,
                  cursor: 'pointer',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <X size={16} />
              </button>
              <div
                className="pm-elem"
                style={{
                  fontSize: '5.5rem',
                  lineHeight: 1,
                  filter: 'drop-shadow(0 8px 18px rgba(0,0,0,0.12))',
                }}
              >
                {product.emoji}
              </div>
              <div className="pm-elem" style={{ marginTop: '0.85rem' }}>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '0.25rem 0.65rem',
                    borderRadius: 999,
                    background: 'rgba(255,255,255,0.7)',
                    color: tone.fg,
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                  }}
                >
                  {cat?.label.toUpperCase()}
                </span>
              </div>
              <h2 className="pm-elem" style={{ fontSize: '1.7rem', margin: '0.4rem 0 0.25rem', color: tone.fg }}>
                {product.name}
              </h2>
              <p className="pm-elem" style={{ margin: 0, color: tone.fg, opacity: 0.85, fontSize: '0.92rem', maxWidth: 380, marginLeft: 'auto', marginRight: 'auto' }}>
                {product.description}
              </p>
            </div>

            <div style={{ padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              {/* Tamaño */}
              <div>
                <span style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.06em', marginBottom: '0.55rem' }}>
                  TAMAÑO
                </span>
                <div style={{ display: 'grid', gridTemplateColumns: `repeat(${product.sizes.length}, 1fr)`, gap: '0.5rem' }}>
                  {product.sizes.map((s) => (
                    <button
                      key={s.key}
                      onClick={() => setSize(s.key)}
                      className="ring-hover"
                      style={{
                        padding: '0.7rem 0.4rem',
                        background: size === s.key ? 'var(--text-primary)' : 'var(--bg-surface)',
                        color: size === s.key ? 'var(--bg-primary)' : 'var(--text-primary)',
                        border: `1px solid ${size === s.key ? 'var(--text-primary)' : 'var(--bg-border)'}`,
                        borderRadius: 'var(--radius-md)',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 4,
                        fontWeight: 600,
                        fontSize: '0.85rem',
                        transition: 'all 0.2s',
                      }}
                    >
                      <span>{s.label}</span>
                      <span style={{ fontSize: '0.7rem', opacity: 0.75 }}>
                        {s.ml ? `${s.ml}ml` : ''}
                      </span>
                      <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>
                        {formatUYU(s.price)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Endulzante */}
              {product.hasSweetener && (
                <div>
                  <span style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.06em', marginBottom: '0.55rem' }}>
                    ENDULZANTE
                  </span>
                  <div style={{ display: 'grid', gridTemplateColumns: `repeat(${SWEETENERS.length}, 1fr)`, gap: '0.5rem' }}>
                    {SWEETENERS.map((sw) => (
                      <button
                        key={sw.key}
                        onClick={() => setSweetener(sw.key)}
                        style={{
                          padding: '0.7rem 0.4rem',
                          background: sweetener === sw.key ? 'var(--accent-muted)' : 'var(--bg-surface)',
                          color: 'var(--text-primary)',
                          border: `1px solid ${sweetener === sw.key ? 'var(--accent)' : 'var(--bg-border)'}`,
                          borderRadius: 'var(--radius-md)',
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: 2,
                          fontWeight: 600,
                          fontSize: '0.82rem',
                          transition: 'all 0.2s',
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          {sweetener === sw.key && <Check size={12} />}
                          {sw.label}
                        </span>
                        <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                          {sw.description}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Cantidad */}
              <div>
                <span style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.06em', marginBottom: '0.55rem' }}>
                  CANTIDAD
                </span>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--bg-border)',
                    borderRadius: 999,
                    padding: 4,
                    gap: 4,
                  }}
                >
                  <QtyBtn onClick={() => setQty((q: number) => Math.max(1, q - 1))}>−</QtyBtn>
                  <span style={{ minWidth: 32, textAlign: 'center', fontWeight: 700, fontSize: '0.95rem' }}>
                    {qty}
                  </span>
                  <QtyBtn onClick={() => setQty((q: number) => Math.min(20, q + 1))}>+</QtyBtn>
                </div>
              </div>
            </div>

            <div
              style={{
                padding: '1.1rem 1.5rem 1.4rem',
                borderTop: '1px solid var(--bg-border)',
                background: 'var(--bg-surface)',
                display: 'flex',
                gap: '0.75rem',
                alignItems: 'center',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  Total
                </span>
                <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  {formatUYU(total)}
                </span>
              </div>
              <button
                onClick={handleAdd}
                className={added ? '' : 'btn-fruit'}
                style={{
                  flex: 1,
                  padding: '0.95rem 1.2rem',
                  borderRadius: 999,
                  border: 'none',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  background: added ? 'var(--success)' : undefined,
                  color: added ? '#fff' : undefined,
                  boxShadow: added ? '0 0 0 0 rgba(0,0,0,0)' : undefined,
                }}
              >
                {added ? (
                  <><Check size={18} /> ¡Sumado al pedido!</>
                ) : (
                  <><Plus size={18} /> Agregar al pedido</>
                )}
              </button>
            </div>
          </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

function QtyBtn({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 36,
        height: 36,
        borderRadius: 999,
        border: 'none',
        background: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        fontSize: '1.1rem',
        fontWeight: 700,
        cursor: 'pointer',
      }}
    >
      {children}
    </button>
  );
}
