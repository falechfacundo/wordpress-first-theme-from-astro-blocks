'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle, ArrowRight } from 'lucide-react';
import {
  cartStore,
  useCartStore,
  selectItems,
  selectIsOpen,
  selectSubtotal,
  selectCount,
  formatUYU,
} from '@lib/cart';
import { getSweetenerLabel } from '@data/products';

export function CartDrawer() {
  const isOpen = useCartStore(selectIsOpen);
  const items = useCartStore(selectItems);
  const count = useCartStore(selectCount);
  const subtotal = useCartStore(selectSubtotal);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => cartStore.closeCart()}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(27, 42, 31, 0.45)',
              backdropFilter: 'blur(4px)',
              zIndex: 80,
            }}
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            role="dialog"
            aria-label="Tu pedido"
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: 'min(420px, 100%)',
              background: 'var(--bg-primary)',
              zIndex: 90,
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '-20px 0 60px -10px rgba(0,0,0,0.18)',
            }}
          >
            <header
              style={{
                padding: '1.25rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid var(--bg-border)',
                background: 'var(--bg-surface)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    display: 'grid',
                    placeItems: 'center',
                    background: 'var(--gradient-fruit)',
                    color: '#1B2A1F',
                  }}
                >
                  <ShoppingBag size={20} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Tu pedido</h3>
                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                    {count} {count === 1 ? 'producto' : 'productos'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => cartStore.closeCart()}
                aria-label="Cerrar"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  border: '1px solid var(--bg-border)',
                  background: 'var(--bg-primary)',
                  cursor: 'pointer',
                  display: 'grid',
                  placeItems: 'center',
                  color: 'var(--text-secondary)',
                }}
              >
                <X size={18} />
              </button>
            </header>

            <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 1.25rem' }}>
              {items.length === 0 ? (
                <EmptyState />
              ) : (
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {items.map((it) => (
                    <li
                      key={it.lineId}
                      style={{
                        display: 'flex',
                        gap: '0.85rem',
                        padding: '0.9rem',
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--bg-border)',
                        borderRadius: 'var(--radius-md)',
                      }}
                    >
                      <div
                        style={{
                          width: 56,
                          height: 56,
                          borderRadius: 12,
                          background: 'var(--bg-secondary)',
                          display: 'grid',
                          placeItems: 'center',
                          fontSize: '1.8rem',
                          flexShrink: 0,
                        }}
                      >
                        {it.emoji}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                          <strong style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                            {it.name}
                          </strong>
                          <span style={{ fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
                            {formatUYU(it.price * it.qty)}
                          </span>
                        </div>
                        <p style={{ margin: '0.15rem 0 0.4rem', color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                          {it.sizeLabel}
                          {it.sweetener ? ` · ${getSweetenerLabel(it.sweetener)}` : ''}
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 4,
                              background: 'var(--bg-primary)',
                              border: '1px solid var(--bg-border)',
                              borderRadius: 999,
                              padding: 2,
                            }}
                          >
                            <button
                              onClick={() => cartStore.updateQty(it.lineId, it.qty - 1)}
                              aria-label="Restar"
                              style={qtyBtnStyle}
                            >
                              <Minus size={14} />
                            </button>
                            <span style={{ minWidth: 22, textAlign: 'center', fontSize: '0.85rem', fontWeight: 600 }}>
                              {it.qty}
                            </span>
                            <button
                              onClick={() => cartStore.updateQty(it.lineId, it.qty + 1)}
                              aria-label="Sumar"
                              style={qtyBtnStyle}
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <button
                            onClick={() => cartStore.removeItem(it.lineId)}
                            aria-label="Eliminar"
                            style={{
                              background: 'transparent',
                              border: 'none',
                              color: 'var(--text-muted)',
                              cursor: 'pointer',
                              padding: 4,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 4,
                              fontSize: '0.78rem',
                            }}
                          >
                            <Trash2 size={14} /> Quitar
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <footer
                style={{
                  padding: '1.25rem 1.5rem 1.5rem',
                  borderTop: '1px solid var(--bg-border)',
                  background: 'var(--bg-surface)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Subtotal estimado</span>
                  <span style={{ fontWeight: 800, fontSize: '1.35rem', color: 'var(--text-primary)' }}>
                    {formatUYU(subtotal)}
                  </span>
                </div>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                  El total final se confirma por WhatsApp según entrega.
                </p>
                <button
                  onClick={() => cartStore.openCheckout()}
                  className="btn-fruit"
                  style={{
                    width: '100%',
                    padding: '0.95rem 1.25rem',
                    borderRadius: 'var(--radius-md)',
                    border: 'none',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <MessageCircle size={18} /> Continuar pedido
                  <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => cartStore.clear()}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                  }}
                >
                  Vaciar carrito
                </button>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

const qtyBtnStyle: React.CSSProperties = {
  width: 28,
  height: 28,
  borderRadius: 999,
  border: 'none',
  background: 'var(--bg-primary)',
  color: 'var(--text-primary)',
  cursor: 'pointer',
  display: 'grid',
  placeItems: 'center',
};

function EmptyState() {
  return (
    <div
      style={{
        textAlign: 'center',
        padding: '3rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.6rem',
      }}
    >
      <div style={{ fontSize: '3.5rem' }}>🍊</div>
      <h4 style={{ margin: 0 }}>Tu carrito está vacío</h4>
      <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: 260 }}>
        Sumá jugos, batidos, helados o postres frescos y armá tu pedido.
      </p>
    </div>
  );
}
