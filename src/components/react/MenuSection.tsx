'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import { CATEGORIES, getProductsByCategory, type Category, type Product } from '@data/products';
import { ProductCard } from './ProductCard';
import { ProductModal } from './ProductModal';

export default function MenuSection() {
  const [active, setActive] = useState<Category>('jugos');
  const [selected, setSelected] = useState<Product | null>(null);
  const [query, setQuery] = useState('');

  const visibleProducts = getProductsByCategory(active).filter((p) =>
    query.trim()
      ? p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      : true
  );

  return (
    <section
      id="menu"
      style={{
        position: 'relative',
        padding: '4rem 0 5rem',
        background: 'var(--bg-primary)',
      }}
    >
      <div style={{ maxWidth: '76rem', margin: '0 auto', padding: '0 1.5rem' }}>
        <div
          className="menu-section-title"
          style={{ textAlign: 'center', maxWidth: '40rem', margin: '0 auto 1.5rem' }}
        >
          <span
            style={{
              display: 'inline-block',
              padding: '0.35rem 0.85rem',
              borderRadius: 999,
              background: 'var(--accent-muted)',
              color: 'var(--accent-hover)',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.04em',
              marginBottom: '0.9rem',
            }}
          >
            NUESTRO MENÚ
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', margin: 0, lineHeight: 1.1 }}>
            Elegí tus <span className="text-gradient-fresh">favoritos</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.8rem', fontSize: '1.05rem' }}>
            Más de 30 opciones entre jugos, batidos, helados y postres frescos.
          </p>
        </div>

        {/* Search */}
        <div
          style={{
            maxWidth: 420,
            margin: '0 auto 1.5rem',
            position: 'relative',
          }}
        >
          <Search
            size={18}
            style={{
              position: 'absolute',
              left: 16,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
            }}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar en el menú..."
            style={{
              width: '100%',
              padding: '0.85rem 1rem 0.85rem 2.6rem',
              background: 'var(--bg-surface)',
              border: '1px solid var(--bg-border)',
              borderRadius: 999,
              color: 'var(--text-primary)',
              fontSize: '0.92rem',
              fontFamily: 'var(--font-body)',
              outline: 'none',
              transition: 'border-color 0.2s',
            }}
            onFocus={(e) => e.currentTarget.style.borderColor = 'var(--accent)'}
            onBlur={(e) => e.currentTarget.style.borderColor = 'var(--bg-border)'}
          />
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          style={{
            display: 'flex',
            gap: '0.5rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: '2rem',
          }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              role="tab"
              aria-selected={active === cat.key}
              data-active={active === cat.key}
              className="pill"
              onClick={() => setActive(cat.key)}
              style={{
                padding: '0.6rem 1.1rem',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <span style={{ fontSize: '1rem' }}>{cat.emoji}</span>
              {cat.label}
              <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem', fontWeight: 600 }}>
                {getProductsByCategory(cat.key).length}
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: '1rem',
                color: 'var(--text-muted)',
                fontSize: '0.85rem',
              }}
            >
              <span>
                {CATEGORIES.find((c) => c.key === active)?.tagline}
              </span>
              <span>{visibleProducts.length} productos</span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                gap: '1rem',
              }}
            >
              {visibleProducts.map((p) => (
                <ProductCard key={p.id} product={p} onSelect={setSelected} />
              ))}
            </div>

            {visibleProducts.length === 0 && (
              <div
                style={{
                  textAlign: 'center',
                  padding: '3rem 1rem',
                  color: 'var(--text-muted)',
                }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🔍</div>
                <p>No encontramos productos con "{query}"</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* WhatsApp CTA below menu */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '3rem',
            padding: '1.5rem',
            background: 'var(--bg-secondary)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--bg-border)',
          }}
        >
          <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.95rem' }}>
            ¿No encontrás lo que buscás? Pedinos por WhatsApp y te armamos algo a medida.
          </p>
        </div>
      </div>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
