'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, MessageCircle, Sparkles, Star } from 'lucide-react';
import gsap from 'gsap';
import { SITE, WA_LINK } from '@config/site';

const FLOATING_FRUITS = [
  { emoji: '🍊', size: 84, x: '8%',  y: '20%', delay: 0,    dur: 7 },
  { emoji: '🥭', size: 64, x: '88%', y: '12%', delay: 0.6,  dur: 9 },
  { emoji: '🍓', size: 70, x: '78%', y: '60%', delay: 1.2,  dur: 8 },
  { emoji: '🥥', size: 58, x: '6%',  y: '68%', delay: 0.4,  dur: 10 },
  { emoji: '🍋', size: 50, x: '92%', y: '40%', delay: 1.8,  dur: 8.5 },
  { emoji: '🍇', size: 54, x: '15%', y: '88%', delay: 2.2,  dur: 9.5 },
  { emoji: '🥝', size: 48, x: '48%', y: '8%',  delay: 0.8,  dur: 7.5 },
  { emoji: '🍍', size: 76, x: '60%', y: '78%', delay: 1.4,  dur: 8.8 },
];

export default function HeroSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '#hero-root',
        { opacity: 0 },
        { opacity: 1, duration: 0.4 }
      );

      // Title words stagger
      if (titleRef.current) {
        const words = titleRef.current.querySelectorAll('.word');
        gsap.fromTo(
          words,
          { y: 60, opacity: 0, rotateX: -40 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.7,
            stagger: 0.08,
            delay: 0.15,
            ease: 'expo.out',
          }
        );
      }

      gsap.fromTo(
        '.hero-fade',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, delay: 0.7, ease: 'power3.out' }
      );

      gsap.fromTo(
        '.hero-fruit',
        { scale: 0, opacity: 0, rotate: -30 },
        { scale: 1, opacity: 1, rotate: 0, duration: 0.9, stagger: 0.1, delay: 0.4, ease: 'back.out(1.5)' }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setMouse({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  const titleWords = [
    'Jugos', 'naturales,', 'batidos', 'y', 'postres', 'frescos', 'a', 'tu', 'puerta',
  ];

  return (
    <>
      <style>{`
        .hero-fruit { will-change: transform; }
        .hero-title-word { display: inline-block; }
        @keyframes fruit-bobble {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-14px) rotate(6deg); }
        }
        .fruit-bobble { animation: fruit-bobble 6s ease-in-out infinite; }
      `}</style>

      <section
        id="hero"
        ref={containerRef}
        onMouseMove={handleMouseMove}
        style={{
          position: 'relative',
          minHeight: '100vh',
          overflow: 'hidden',
          background: 'var(--gradient-hero)',
          paddingTop: '5rem',
        }}
      >
        {/* Decorative blobs */}
        <motion.div style={{ position: 'absolute', inset: 0, y: bgY, pointerEvents: 'none' }}>
          <div className="blob" style={{ width: 480, height: 480, left: '-10%', top: '-5%', background: '#D9F99D' }} />
          <div className="blob" style={{ width: 420, height: 420, right: '-8%', top: '20%', background: '#FED7AA' }} />
          <div className="blob" style={{ width: 360, height: 360, left: '40%', top: '60%', background: '#FEF3C7' }} />
        </motion.div>

        {/* Floating fruits */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} aria-hidden>
          {FLOATING_FRUITS.map((f, i) => (
            <motion.div
              key={i}
              className="hero-fruit fruit-bobble"
              style={{
                position: 'absolute',
                left: f.x,
                top: f.y,
                fontSize: f.size,
                animationDelay: `${f.delay}s`,
                animationDuration: `${f.dur}s`,
                transform: `translate(${mouse.x * (i + 1) * -10}px, ${mouse.y * (i + 1) * -10}px)`,
                filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.08))',
              }}
            >
              {f.emoji}
            </motion.div>
          ))}
        </div>

        <div
          id="hero-root"
          style={{
            position: 'relative',
            maxWidth: '76rem',
            margin: '0 auto',
            padding: '4rem 1.5rem 5rem',
            minHeight: 'calc(100vh - 5rem)',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <motion.div
            style={{ y: titleY, maxWidth: '60rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <motion.div
              className="hero-fade"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                alignSelf: 'flex-start',
                padding: '0.45rem 0.9rem',
                background: 'rgba(255,255,255,0.7)',
                border: '1px solid var(--bg-border)',
                borderRadius: 999,
                backdropFilter: 'blur(6px)',
              }}
            >
              <Sparkles size={14} style={{ color: 'var(--accent-hover)' }} />
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                Recién hechos · Delivery en Costa de Oro
              </span>
            </motion.div>

            <h1
              ref={titleRef}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.4rem, 6.5vw, 5rem)',
                lineHeight: 1.02,
                margin: 0,
                letterSpacing: '-0.02em',
                fontWeight: 700,
                perspective: '800px',
              }}
            >
              {titleWords.map((w, i) => (
                <span key={i} className="word hero-title-word" style={{ marginRight: '0.3ch' }}>
                  {w === 'frescos' ? (
                    <span className="text-gradient-fresh">{w}</span>
                  ) : (
                    w
                  )}
                </span>
              ))}
            </h1>

            <p
              className="hero-fade"
              style={{
                color: 'var(--text-secondary)',
                fontSize: 'clamp(1rem, 1.6vw, 1.2rem)',
                lineHeight: 1.65,
                maxWidth: '40rem',
                margin: 0,
              }}
            >
              {SITE.tagline}. Ingredientes seleccionados, sabores reales y entrega
              rápida en {SITE.brandLocation}.
            </p>

            <div className="hero-fade" style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
              <a
                href={WA_LINK('Hola Costa Frutal, quiero hacer un pedido')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fruit"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.95rem 1.4rem',
                  borderRadius: 999,
                  textDecoration: 'none',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  border: 'none',
                }}
              >
                <MessageCircle size={18} /> Pedir por WhatsApp
              </a>
              <a
                href="#menu"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.9rem 1.3rem',
                  borderRadius: 999,
                  border: '1px solid var(--bg-border)',
                  color: 'var(--text-primary)',
                  background: 'rgba(255,255,255,0.55)',
                  backdropFilter: 'blur(6px)',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                }}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Ver menú <ArrowRight size={16} />
              </a>
            </div>

            <div
              className="hero-fade"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
                flexWrap: 'wrap',
                marginTop: '1.5rem',
                color: 'var(--text-muted)',
                fontSize: '0.82rem',
              }}
            >
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <div style={{ display: 'inline-flex' }}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} size={14} fill="#F59E0B" stroke="#F59E0B" />
                  ))}
                </div>
                <span>4.9 · +500 pedidos</span>
              </div>
              <span>·</span>
              <span>{SITE.deliveryZone}</span>
              <span>·</span>
              <span>Hecho al momento</span>
            </div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          style={{
            position: 'absolute',
            bottom: '1.5rem',
            left: '50%',
            transform: 'translateX(-50%)',
            color: 'var(--text-muted)',
            fontSize: '0.7rem',
            letterSpacing: '0.1em',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <span>SCROLL</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ width: 2, height: 24, background: 'var(--text-muted)', borderRadius: 2, opacity: 0.6 }}
          />
        </motion.div>
      </section>
    </>
  );
}
