'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@data/testimonials';

export default function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(1);

  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      if (w >= 1024) setPerView(3);
      else if (w >= 700) setPerView(2);
      else setPerView(1);
    };
    compute();
    window.addEventListener('resize', compute);
    return () => window.removeEventListener('resize', compute);
  }, []);

  const maxIndex = Math.max(0, TESTIMONIALS.length - perView);

  const goTo = (i: number) => {
    const target = Math.max(0, Math.min(i, maxIndex));
    setIndex(target);
    if (!trackRef.current) return;
    const slide = trackRef.current.querySelector<HTMLElement>('.t-slide');
    if (!slide) return;
    const slideW = slide.offsetWidth + 16; // gap
    gsap.to(trackRef.current, {
      x: -target * slideW,
      duration: 0.7,
      ease: 'power3.out',
    });
  };

  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  return (
    <section
      id="testimonios"
      style={{
        position: 'relative',
        padding: '5rem 0',
        background: 'var(--bg-primary)',
      }}
    >
      <div style={{ maxWidth: '76rem', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', maxWidth: '40rem', margin: '0 auto 2.5rem' }}>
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
            TESTIMONIOS
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', margin: 0, lineHeight: 1.1 }}>
            Lo que dicen <span className="text-gradient-fresh">nuestros clientes</span>
          </h2>
        </div>

        <div style={{ position: 'relative' }}>
          <div
            ref={trackRef}
            style={{
              display: 'flex',
              gap: '1rem',
              willChange: 'transform',
            }}
          >
            {TESTIMONIALS.map((t) => (
              <article
                key={t.id}
                className="t-slide"
                style={{
                  flex: `0 0 calc((100% - ${(perView - 1) * 16}px) / ${perView})`,
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--bg-border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.5rem 1.4rem',
                  position: 'relative',
                }}
              >
                <Quote
                  size={28}
                  style={{
                    position: 'absolute',
                    top: 16,
                    right: 18,
                    color: 'var(--accent)',
                    opacity: 0.25,
                  }}
                />
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    marginBottom: '0.85rem',
                  }}
                >
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="#F59E0B" stroke="#F59E0B" />
                  ))}
                </div>
                <p
                  style={{
                    margin: '0 0 1.2rem',
                    color: 'var(--text-primary)',
                    fontSize: '0.98rem',
                    lineHeight: 1.6,
                    fontFamily: 'var(--font-display)',
                    fontWeight: 500,
                  }}
                >
                  "{t.quote}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 999,
                      background: 'var(--gradient-fruit)',
                      display: 'grid',
                      placeItems: 'center',
                      fontSize: '1.3rem',
                    }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{t.name}</strong>
                    <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                      {t.location}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Controls */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '0.75rem',
              marginTop: '2rem',
            }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={prev}
              disabled={index === 0}
              aria-label="Anterior"
              style={{
                width: 44,
                height: 44,
                borderRadius: 999,
                border: '1px solid var(--bg-border)',
                background: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                cursor: index === 0 ? 'not-allowed' : 'pointer',
                opacity: index === 0 ? 0.5 : 1,
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <ChevronLeft size={20} />
            </motion.button>

            <div style={{ display: 'flex', gap: 6 }}>
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Ir al testimonio ${i + 1}`}
                  style={{
                    width: i === index ? 28 : 8,
                    height: 8,
                    borderRadius: 999,
                    border: 'none',
                    background: i === index ? 'var(--gradient-fruit)' : 'var(--bg-border)',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    padding: 0,
                  }}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={next}
              disabled={index === maxIndex}
              aria-label="Siguiente"
              style={{
                width: 44,
                height: 44,
                borderRadius: 999,
                border: '1px solid var(--bg-border)',
                background: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                cursor: index === maxIndex ? 'not-allowed' : 'pointer',
                opacity: index === maxIndex ? 0.5 : 1,
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <ChevronRight size={20} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
