'use client';

import { useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';
import gsap from 'gsap';
import { Leaf, Droplet, Truck, Sparkles } from 'lucide-react';

const BENEFITS = [
  {
    icon: Leaf,
    title: 'Fruta natural',
    text: 'Frutas frescas seleccionadas, sin pulpas artificiales ni conservantes.',
    color: 'lime',
    emoji: '🍊',
  },
  {
    icon: Sparkles,
    title: 'Con o sin azúcar',
    text: 'Elegí cómo lo querés: natural, con azúcar o con edulcorante. Vos decidís.',
    color: 'mango',
    emoji: '✨',
  },
  {
    icon: Truck,
    title: 'Entrega rápida',
    text: 'Delivery en Costa de Oro y zonas cercanas. Llega en 30 a 45 minutos.',
    color: 'passion',
    emoji: '🛵',
  },
  {
    icon: Droplet,
    title: 'Preparado al momento',
    text: 'Cada pedido se arma al recibirlo. Nada de stock, todo bien fresco.',
    color: 'berry',
    emoji: '🥤',
  },
];

const colorMap: Record<string, { bg: string; ring: string; fg: string }> = {
  lime:    { bg: '#ECFCCB', ring: '#84CC16', fg: '#3F6212' },
  mango:   { bg: '#FED7AA', ring: '#F97316', fg: '#9A3412' },
  passion: { bg: '#FEF3C7', ring: '#F59E0B', fg: '#92400E' },
  berry:   { bg: '#FCE7F3', ring: '#EC4899', fg: '#9D174D' },
};

export default function BenefitsSection() {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!inView) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.benefit-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power3.out',
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [inView]);

  return (
    <section
      id="beneficios"
      ref={ref}
      style={{
        position: 'relative',
        padding: '5rem 0 3rem',
        background: 'var(--bg-primary)',
      }}
    >
      <div style={{ maxWidth: '76rem', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', maxWidth: '40rem', margin: '0 auto 3rem' }}>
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
            POR QUÉ COSTA FRUTAL
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', margin: 0, lineHeight: 1.1 }}>
            Hecho como <span className="text-gradient-fresh">en casa</span>, pero con onda
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.8rem', fontSize: '1.05rem' }}>
            Cuidamos cada detalle: desde la fruta hasta que llega a tu puerta.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.1rem',
          }}
        >
          {BENEFITS.map((b) => {
            const c = colorMap[b.color];
            const Icon = b.icon;
            return (
              <div
                key={b.title}
                className="benefit-card card-hover"
                style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--bg-border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.5rem',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 16,
                    background: c.bg,
                    color: c.fg,
                    display: 'grid',
                    placeItems: 'center',
                    marginBottom: '1rem',
                    border: `1px solid ${c.ring}33`,
                  }}
                >
                  <Icon size={24} />
                </div>
                <h3 style={{ fontSize: '1.1rem', margin: '0 0 0.4rem' }}>{b.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.55, margin: 0 }}>
                  {b.text}
                </p>
                <div
                  aria-hidden
                  style={{
                    position: 'absolute',
                    right: -10,
                    top: -10,
                    fontSize: '3.5rem',
                    opacity: 0.18,
                    transform: 'rotate(15deg)',
                  }}
                >
                  {b.emoji}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
