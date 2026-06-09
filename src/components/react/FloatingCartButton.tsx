'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { cartStore, useCartStore, selectCount, selectIsOpen } from '@lib/cart';

export function FloatingCartButton() {
  const count = useCartStore(selectCount);
  const isOpen = useCartStore(selectIsOpen);

  return (
    <AnimatePresence>
      {count > 0 && !isOpen && (
        <motion.button
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          onClick={() => cartStore.openCart()}
          aria-label={`Ver pedido (${count})`}
          className="btn-fruit animate-pulse-glow"
          style={{
            position: 'fixed',
            right: '1.25rem',
            bottom: '1.25rem',
            zIndex: 70,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.85rem 1.25rem',
            borderRadius: 999,
            border: 'none',
            fontWeight: 700,
            fontSize: '0.92rem',
            cursor: 'pointer',
          }}
        >
          <ShoppingBag size={20} />
          Ver pedido
          <span
            style={{
              display: 'inline-grid',
              placeItems: 'center',
              minWidth: 26,
              height: 26,
              padding: '0 8px',
              borderRadius: 999,
              background: 'rgba(27,42,31,0.12)',
              color: '#1B2A1F',
              fontSize: '0.78rem',
              fontWeight: 800,
            }}
          >
            {count}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
