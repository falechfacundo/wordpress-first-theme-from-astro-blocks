'use client';

import { MessageCircle, MapPin, Clock, Mail, Heart } from 'lucide-react';
import { InstagramIcon, FacebookIcon } from '@lib/social-icons';
import { SITE, WA_LINK } from '@config/site';

const NAV = [
  { label: 'Menú',        href: '#menu' },
  { label: 'Beneficios',  href: '#beneficios' },
  { label: 'Cómo pedir',  href: '#como-funciona' },
  { label: 'Testimonios', href: '#testimonios' },
];

export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--text-primary)',
        color: 'var(--bg-primary)',
        padding: '4rem 1.5rem 2rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: -120,
          right: -120,
          width: 320,
          height: 320,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(132,204,22,0.25) 0%, transparent 70%)',
        }}
      />
      <div
        aria-hidden
        style={{
          position: 'absolute',
          bottom: -150,
          left: -100,
          width: 360,
          height: 360,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(249,115,22,0.20) 0%, transparent 70%)',
        }}
      />

      <div
        style={{
          position: 'relative',
          maxWidth: '76rem',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '2.5rem',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '2.5rem',
          }}
        >
          <div>
            <a
              href="#hero"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                textDecoration: 'none',
                color: 'inherit',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.4rem',
                marginBottom: '0.8rem',
              }}
            >
              <span
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 14,
                  background: 'var(--gradient-fruit)',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: '1.3rem',
                }}
              >
                🍊
              </span>
              Costa Frutal
            </a>
            <p style={{ margin: 0, opacity: 0.7, fontSize: '0.92rem', lineHeight: 1.6, maxWidth: 280 }}>
              Jugos, batidos, helados y postres frescos directo a tu puerta en Costa de Oro.
            </p>
            <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1.2rem' }}>
              <SocialIcon href={WA_LINK('Hola Costa Frutal')} label="WhatsApp">
                <MessageCircle size={18} />
              </SocialIcon>
              <SocialIcon href={SITE.instagram} label="Instagram">
                <InstagramIcon size={18} />
              </SocialIcon>
              <SocialIcon href={SITE.facebook} label="Facebook">
                <FacebookIcon size={18} />
              </SocialIcon>
            </div>
          </div>

          <FooterCol title="Navegación">
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    style={{ color: 'inherit', textDecoration: 'none', opacity: 0.75, fontSize: '0.92rem' }}
                    onMouseOver={(e) => e.currentTarget.style.opacity = '1'}
                    onMouseOut={(e) => e.currentTarget.style.opacity = '0.75'}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </FooterCol>

          <FooterCol title="Contacto">
            <FooterItem icon={<MessageCircle size={16} />}>
              <a
                href={`https://wa.me/${SITE.whatsappNumber}`}
                style={{ color: 'inherit', textDecoration: 'none' }}
              >
                {SITE.whatsappDisplay}
              </a>
            </FooterItem>
            <FooterItem icon={<Mail size={16} />}>
              <a href={`mailto:${SITE.email}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                {SITE.email}
              </a>
            </FooterItem>
          </FooterCol>

          <FooterCol title="Zona & horarios">
            <FooterItem icon={<MapPin size={16} />}>
              {SITE.deliveryZone}
            </FooterItem>
            <FooterItem icon={<Clock size={16} />}>
              {SITE.hours}
            </FooterItem>
          </FooterCol>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '1.5rem',
            borderTop: '1px solid rgba(250, 247, 240, 0.12)',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}
        >
          <span style={{ fontSize: '0.78rem', opacity: 0.6 }}>
            © {new Date().getFullYear()} {SITE.name}. Hecho con <Heart size={12} style={{ display: 'inline', verticalAlign: 'middle', color: 'var(--mango-500)' }} /> en {SITE.brandLocation}.
          </span>
          <span style={{ fontSize: '0.7rem', opacity: 0.5 }}>
            Pedidos sólo por WhatsApp · Delivery local
          </span>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      style={{
        width: 40,
        height: 40,
        borderRadius: 12,
        background: 'rgba(250, 247, 240, 0.1)',
        display: 'grid',
        placeItems: 'center',
        color: 'inherit',
        textDecoration: 'none',
        transition: 'background 0.2s, transform 0.2s',
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.background = 'rgba(250, 247, 240, 0.18)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.background = 'rgba(250, 247, 240, 0.1)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {children}
    </a>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4
        style={{
          margin: '0 0 0.85rem',
          fontSize: '0.78rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          opacity: 0.55,
          fontFamily: 'var(--font-body)',
          fontWeight: 700,
        }}
      >
        {title}
      </h4>
      {children}
    </div>
  );
}

function FooterItem({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        marginBottom: '0.55rem',
        fontSize: '0.92rem',
        opacity: 0.85,
      }}
    >
      <span style={{ color: 'var(--lime-300)' }}>{icon}</span>
      <span>{children}</span>
    </div>
  );
}
