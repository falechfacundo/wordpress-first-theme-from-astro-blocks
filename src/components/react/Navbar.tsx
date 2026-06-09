'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { SITE } from '@config/site';
import { WA_LINK } from '@config/site';
import { cartStore, useCartStore, selectCount } from '@lib/cart';

const LINKS = [
  { label: 'Menú',        href: '#menu' },
  { label: 'Beneficios',  href: '#beneficios' },
  { label: 'Cómo pedir',  href: '#como-funciona' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Instagram',   href: '#instagram' },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const count = useCartStore(selectCount);

  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [50, 200], [0.6, 0.96]);
  const blur = useTransform(scrollY, [50, 200], [6, 14]);
  const visible = useTransform(scrollY, [40, 160], [0, 1]);

  // Cerrar el menu mobile al hacer resize
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener('resize', close);
    return () => window.removeEventListener('resize', close);
  }, []);

  return (
    <motion.nav
      ref={navRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 60,
        padding: '0 1.25rem',
      }}
    >
      <motion.div
        style={{
          opacity: visible,
          position: 'absolute',
          inset: 0,
          background: bgOpacity.get() ? 'var(--bg-primary)' : 'var(--bg-primary)',
          backdropFilter: useTransform(blur, (b) => `blur(${b}px)`),
          borderBottom: '1px solid var(--bg-border)',
        }}
      />

      <div
        style={{
          position: 'relative',
          maxWidth: '76rem',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 64,
        }}
      >
        <a
          href="#hero"
          aria-label={SITE.name}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            textDecoration: 'none',
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '1.2rem',
            letterSpacing: '-0.01em',
          }}
        >
          <span
            style={{
              width: 36,
              height: 36,
              borderRadius: 12,
              background: 'var(--gradient-fruit)',
              display: 'grid',
              placeItems: 'center',
              fontSize: '1.1rem',
              boxShadow: '0 6px 18px -6px rgba(132, 204, 22, 0.4)',
            }}
          >
            🍊
          </span>
          <span>
            Costa <span style={{ color: 'var(--accent-hover)' }}>Frutal</span>
          </span>
        </a>

        <div
          className="nav-links"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem',
          }}
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              style={{
                color: 'var(--text-secondary)',
                textDecoration: 'none',
                fontSize: '0.86rem',
                fontWeight: 500,
                transition: 'color 0.2s',
              }}
              onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
              onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div
          className="nav-cta"
          style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}
        >
          <button
            onClick={() => cartStore.openCart()}
            aria-label="Ver pedido"
            style={{
              position: 'relative',
              width: 40,
              height: 40,
              borderRadius: 12,
              border: '1px solid var(--bg-border)',
              background: 'var(--bg-surface)',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {count > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: -4,
                  right: -4,
                  minWidth: 18,
                  height: 18,
                  padding: '0 4px',
                  borderRadius: 999,
                  background: 'var(--gradient-fruit)',
                  color: '#1B2A1F',
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  display: 'grid',
                  placeItems: 'center',
                  border: '2px solid var(--bg-primary)',
                }}
              >
                {count}
              </span>
            )}
          </button>

          <a
            href={WA_LINK('Hola Costa Frutal, quiero hacer un pedido')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-fruit nav-wa"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.55rem 1.1rem',
              borderRadius: 999,
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '0.85rem',
              border: 'none',
            }}
          >
            <MessageCircle size={16} /> Pedir ya
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menú"
            className="nav-burger"
            style={{
              display: 'none',
              width: 40,
              height: 40,
              borderRadius: 12,
              border: '1px solid var(--bg-border)',
              background: 'var(--bg-surface)',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              placeItems: 'center',
            }}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        style={{
          overflow: 'hidden',
          position: 'relative',
          maxWidth: '76rem',
          margin: '0 auto',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            padding: '0.5rem 0 1rem',
            gap: '0.4rem',
            background: 'var(--bg-surface)',
            border: '1px solid var(--bg-border)',
            borderRadius: 'var(--radius-md)',
            marginTop: 4,
            paddingLeft: 8,
            paddingRight: 8,
            paddingTop: 8,
            paddingBottom: 8,
          }}
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{
                padding: '0.7rem 0.85rem',
                color: 'var(--text-primary)',
                textDecoration: 'none',
                fontSize: '0.95rem',
                fontWeight: 600,
                borderRadius: 10,
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </motion.div>

      <style>{`
        @media (max-width: 880px) {
          .nav-links { display: none !important; }
          .nav-wa { display: none !important; }
          .nav-burger { display: grid !important; }
        }
      `}</style>
    </motion.nav>
  );
}
