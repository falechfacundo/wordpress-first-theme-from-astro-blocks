'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Search, ShoppingBag, MessageCircle, Truck } from 'lucide-react';

const STEPS = [
  {
    icon: Search,
    title: 'Elegís tus productos',
    text: 'Recorré el menú, elegí tamaños, endulzantes y agregá al pedido.',
    color: 'lime',
    emoji: '🥤',
  },
  {
    icon: ShoppingBag,
    title: 'Armás tu pedido',
    text: 'Revisá el carrito, ajustá cantidades y dejá tus datos de entrega.',
    color: 'mango',
    emoji: '🛒',
  },
  {
    icon: MessageCircle,
    title: 'Lo enviás por WhatsApp',
    text: 'Con un solo click se abre WhatsApp con el pedido completo y listo.',
    color: 'passion',
    emoji: '💬',
  },
  {
    icon: Truck,
    title: 'Coordinamos entrega y pago',
    text: 'Te confirmamos el horario y la forma de pago. Delivery en 30–45 min.',
    color: 'berry',
    emoji: '🛵',
  },
];

const colorMap: Record<string, { bg: string; fg: string; ring: string }> = {
  lime:    { bg: '#ECFCCB', fg: '#3F6212', ring: '#84CC16' },
  mango:   { bg: '#FED7AA', fg: '#9A3412', ring: '#F97316' },
  passion: { bg: '#FEF3C7', fg: '#92400E', ring: '#F59E0B' },
  berry:   { bg: '#FCE7F3', fg: '#9D174D', ring: '#EC4899' },
};

export default function HowItWorksSection() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.step-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: undefined as never,
        }
      );
    }, ref);

    // Simple scroll trigger via IntersectionObserver
    const el = ref.current;
    if (!el) return () => ctx.revert();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            ctx.revert();
            gsap.fromTo(
              '.step-card',
              { y: 30, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.55,
                stagger: 0.12,
                ease: 'power3.out',
              }
            );
            io.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="como-funciona"
      ref={ref}
      style={{
        position: 'relative',
        padding: '5rem 0',
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--bg-border)',
        borderBottom: '1px solid var(--bg-border)',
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
            CÓMO FUNCIONA
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', margin: 0, lineHeight: 1.1 }}>
            Pedir es <span className="text-gradient-fresh">así de fácil</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.8rem', fontSize: '1.05rem' }}>
            Cuatro pasos. Sin registrarte, sin apps. Todo por WhatsApp.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1rem',
            position: 'relative',
          }}
        >
          {STEPS.map((step, i) => {
            const c = colorMap[step.color];
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="step-card"
                style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--bg-border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.5rem 1.25rem',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: -16,
                    left: 20,
                    width: 32,
                    height: 32,
                    borderRadius: 999,
                    background: 'var(--text-primary)',
                    color: 'var(--bg-primary)',
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: '0.85rem',
                    fontWeight: 800,
                    border: '3px solid var(--bg-secondary)',
                  }}
                >
                  {i + 1}
                </div>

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
                <h3 style={{ fontSize: '1.05rem', margin: '0 0 0.3rem' }}>{step.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.55, margin: 0 }}>
                  {step.text}
                </p>
                <div
                  aria-hidden
                  style={{
                    position: 'absolute',
                    right: 14,
                    bottom: 10,
                    fontSize: '2.5rem',
                    opacity: 0.15,
                  }}
                >
                  {step.emoji}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
