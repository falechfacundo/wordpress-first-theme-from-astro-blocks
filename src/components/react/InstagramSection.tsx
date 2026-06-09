'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { InstagramIcon } from '@lib/social-icons';
import { INSTAGRAM_POSTS } from '@data/instagram';
import { TONE_STYLES } from '@lib/tone';
import { SITE } from '@config/site';

export default function InstagramSection() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          gsap.fromTo(
            '.ig-tile',
            { scale: 0.9, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.55, stagger: 0.07, ease: 'power3.out' }
          );
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="instagram"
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
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '2rem',
          }}
        >
          <div>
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
                marginBottom: '0.6rem',
              }}
            >
              INSTAGRAM
            </span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)', margin: 0 }}>
              Seguinos en <span className="text-gradient-fresh">{SITE.instagramHandle}</span>
            </h2>
          </div>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-fruit"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.2rem',
              borderRadius: 999,
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '0.88rem',
              border: 'none',
            }}
          >
            <InstagramIcon size={18} /> Seguinos
          </a>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gridAutoRows: '180px',
            gap: '0.75rem',
          }}
        >
          {/* Layout mosaico: pieza principal + secundarios */}
          {INSTAGRAM_POSTS.map((post, i) => {
            const tone = TONE_STYLES[post.tone];
            const layout = getMosaicLayout(i);
            return (
              <motion.a
                key={post.id}
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="ig-tile"
                whileHover={{ scale: 1.02 }}
                style={{
                  gridColumn: layout.col,
                  gridRow: layout.row,
                  background: tone.bg,
                  borderRadius: 'var(--radius-md)',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'grid',
                  placeItems: 'center',
                  textDecoration: 'none',
                  color: tone.fg,
                }}
              >
                <span
                  style={{
                    fontSize: layout.featured ? '5rem' : '3.5rem',
                    lineHeight: 1,
                    filter: 'drop-shadow(0 6px 16px rgba(0,0,0,0.12))',
                    transition: 'transform 0.4s ease',
                  }}
                  className="ig-emoji"
                >
                  {post.emoji}
                </span>
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '0.85rem',
                    background: 'linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.45) 100%)',
                    color: '#fff',
                    opacity: 0,
                    transition: 'opacity 0.3s',
                  }}
                  className="ig-overlay"
                >
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', fontWeight: 600 }}>
                    <InstagramIcon size={14} /> {SITE.instagramHandle}
                  </div>
                  <p style={{ margin: '0.3rem 0 0', fontSize: '0.82rem', lineHeight: 1.4, fontWeight: 500 }}>
                    {post.caption}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>

      <style>{`
        .ig-tile:hover .ig-overlay { opacity: 1 !important; }
        .ig-tile:hover .ig-emoji { transform: scale(1.1) rotate(-6deg); }
        @media (max-width: 900px) {
          #instagram div[style*="grid-auto-rows"] { grid-template-columns: repeat(2, 1fr) !important; grid-auto-rows: 160px !important; }
        }
        @media (max-width: 500px) {
          #instagram div[style*="grid-auto-rows"] { grid-template-columns: 1fr !important; grid-auto-rows: 200px !important; }
        }
      `}</style>
    </section>
  );
}

function getMosaicLayout(i: number) {
  // 8 piezas en grid 4x2 con variaciones
  const layouts = [
    { col: 'span 2', row: 'span 2', featured: true },   // 0 - principal
    { col: 'span 2', row: 'span 1', featured: false },  // 1
    { col: 'span 1', row: 'span 1', featured: false },  // 2
    { col: 'span 1', row: 'span 1', featured: false },  // 3
    { col: 'span 1', row: 'span 1', featured: false },  // 4
    { col: 'span 1', row: 'span 1', featured: false },  // 5
    { col: 'span 2', row: 'span 1', featured: false },  // 6
    { col: 'span 2', row: 'span 1', featured: false },  // 7
  ];
  return layouts[i] ?? layouts[0];
}
