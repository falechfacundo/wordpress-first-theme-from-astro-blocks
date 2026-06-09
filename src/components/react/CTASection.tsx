'use client';

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { WA_LINK } from '@config/site';

export default function CTASection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: false, margin: '-100px' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--bg-primary)',
        padding: '5rem 0',
      }}
    >
      <motion.div
        style={{ position: 'absolute', inset: 0, y: bgY, pointerEvents: 'none' }}
      >
        <div className="blob" style={{ width: 500, height: 500, left: '-8%', top: '-20%', background: '#D9F99D' }} />
        <div className="blob" style={{ width: 400, height: 400, right: '-5%', bottom: '-10%', background: '#FED7AA' }} />
        <div className="blob" style={{ width: 320, height: 320, left: '40%', top: '40%', background: '#FEF3C7' }} />
      </motion.div>

      <div
        style={{
          position: 'relative',
          maxWidth: '48rem',
          margin: '0 auto',
          padding: '0 1.5rem',
          textAlign: 'center',
        }}
      >
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '0.4rem 0.9rem',
            background: 'rgba(255,255,255,0.7)',
            border: '1px solid var(--bg-border)',
            borderRadius: 999,
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.05em',
            color: 'var(--accent-hover)',
            marginBottom: '1.2rem',
          }}
        >
          <Sparkles size={14} /> ¿Antojo de algo fresco?
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1 }}
          style={{ margin: '0 0 1rem', fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', lineHeight: 1.05 }}
        >
          Pedí tu <span className="text-gradient-fresh">momento fresco</span> ahora
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.18 }}
          style={{
            margin: '0 auto 2rem',
            maxWidth: '34rem',
            color: 'var(--text-secondary)',
            fontSize: '1.1rem',
            lineHeight: 1.6,
          }}
        >
          Estamos a un WhatsApp de distancia. Te respondemos en minutos y en 30-45
          minutos tenés tu pedido en la puerta.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.26 }}
          style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}
        >
          <a
            href={WA_LINK('Hola Costa Frutal, quiero hacer un pedido')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-fruit"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '1rem 1.6rem',
              borderRadius: 999,
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '1rem',
              border: 'none',
            }}
          >
            <MessageCircle size={20} /> Pedir por WhatsApp
          </a>
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '1rem 1.4rem',
              borderRadius: 999,
              border: '1px solid var(--bg-border)',
              color: 'var(--text-primary)',
              background: 'rgba(255,255,255,0.6)',
              backdropFilter: 'blur(6px)',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '1rem',
            }}
          >
            Ver el menú <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
