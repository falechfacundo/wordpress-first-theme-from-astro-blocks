'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X, ArrowLeft, MessageCircle, Check, User, Phone, MapPin, MessageSquare } from 'lucide-react';
import {
  cartStore,
  useCartStore,
  selectItems,
  selectIsCheckoutOpen,
  selectSubtotal,
  formatUYU,
} from '@lib/cart';
import { buildOrderMessage, buildWhatsAppLink } from '@lib/whatsapp';
import { SITE } from '@config/site';

export function CheckoutModal() {
  const isOpen = useCartStore(selectIsCheckoutOpen);
  const items = useCartStore(selectItems);
  const subtotal = useCartStore(selectSubtotal);
  const [data, setData] = useState({ name: '', phone: '', address: '', notes: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const handleChange = (k: keyof typeof data) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setData((d) => ({ ...d, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: '' }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (data.name.trim().length < 2) e.name = 'Ingresá tu nombre';
    if (data.phone.replace(/\D/g, '').length < 7) e.phone = 'Ingresá un celular válido';
    if (data.address.trim().length < 4) e.address = 'Ingresá tu dirección';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    const message = buildOrderMessage(items, data);
    const link = buildWhatsAppLink(message);
    setSent(true);
    setTimeout(() => {
      window.open(link, '_blank', 'noopener,noreferrer');
    }, 200);
  };

  const close = () => {
    cartStore.closeCheckout();
    setTimeout(() => {
      setSent(false);
      setData({ name: '', phone: '', address: '', notes: '' });
      setErrors({});
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(27, 42, 31, 0.45)',
              backdropFilter: 'blur(4px)',
              zIndex: 95,
            }}
          />
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1rem',
              pointerEvents: 'none',
            }}
          >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 240, damping: 26 }}
            role="dialog"
            aria-label="Datos de entrega"
            style={{
              width: 'min(540px, 100%)',
              maxHeight: '90vh',
              overflowY: 'auto',
              background: 'var(--bg-primary)',
              borderRadius: 'var(--radius-lg)',
              boxShadow: '0 30px 80px -20px rgba(0,0,0,0.30)',
              border: '1px solid var(--bg-border)',
              pointerEvents: 'auto',
            }}
          >
            <header
              style={{
                padding: '1.25rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid var(--bg-border)',
                position: 'sticky',
                top: 0,
                background: 'var(--bg-primary)',
                zIndex: 1,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button
                  onClick={() => cartStore.goBackToCart()}
                  aria-label="Volver al carrito"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-secondary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: '0.82rem',
                    padding: 4,
                  }}
                >
                  <ArrowLeft size={16} /> Volver
                </button>
              </div>
              <button
                onClick={close}
                aria-label="Cerrar"
                style={{
                  width: 34, height: 34, borderRadius: 10,
                  border: '1px solid var(--bg-border)',
                  background: 'var(--bg-surface)',
                  cursor: 'pointer',
                  display: 'grid', placeItems: 'center',
                  color: 'var(--text-secondary)',
                }}
              >
                <X size={16} />
              </button>
            </header>

            <div style={{ padding: '1.5rem' }}>
              {sent ? (
                <SuccessState subtotal={subtotal} itemCount={items.length} />
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <h2 style={{ margin: 0, fontSize: '1.6rem' }}>Datos de entrega</h2>
                    <p style={{ margin: '0.25rem 0 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      Te contactamos por WhatsApp para confirmar pago y horario.
                    </p>
                  </div>

                  <Field
                    label="Nombre"
                    name="name"
                    icon={<User size={16} />}
                    value={data.name}
                    onChange={handleChange('name')}
                    placeholder="Tu nombre"
                    error={errors.name}
                    autoComplete="name"
                  />
                  <Field
                    label="Celular"
                    name="phone"
                    icon={<Phone size={16} />}
                    value={data.phone}
                    onChange={handleChange('phone')}
                    placeholder="099 123 456"
                    inputMode="tel"
                    error={errors.phone}
                    autoComplete="tel"
                  />
                  <Field
                    label="Dirección"
                    name="address"
                    icon={<MapPin size={16} />}
                    value={data.address}
                    onChange={handleChange('address')}
                    placeholder="Calle, número, referencia"
                    error={errors.address}
                    autoComplete="street-address"
                  />
                  <Field
                    label="Observaciones (opcional)"
                    name="notes"
                    icon={<MessageSquare size={16} />}
                    value={data.notes}
                    onChange={handleChange('notes')}
                    placeholder="Punto de referencia, hora preferida, etc."
                    textarea
                  />

                  <div
                    style={{
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--bg-border)',
                      borderRadius: 'var(--radius-md)',
                      padding: '0.85rem 1rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      {items.length} {items.length === 1 ? 'producto' : 'productos'}
                    </span>
                    <strong style={{ color: 'var(--text-primary)', fontSize: '1.05rem' }}>
                      {formatUYU(subtotal)}
                    </strong>
                  </div>

                  <button
                    type="submit"
                    className="btn-fruit"
                    style={{
                      padding: '1rem 1.25rem',
                      borderRadius: 'var(--radius-md)',
                      border: 'none',
                      fontWeight: 700,
                      fontSize: '1rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.6rem',
                      marginTop: '0.25rem',
                    }}
                  >
                    <MessageCircle size={20} /> Enviar pedido por WhatsApp
                  </button>
                  <p style={{ margin: 0, textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                    Se abrirá WhatsApp con tu pedido listo. Respondemos en minutos.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

function Field({
  label, name, icon, value, onChange, placeholder, error, textarea, inputMode, autoComplete,
}: {
  label: string;
  name: string;
  icon: React.ReactNode;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder?: string;
  error?: string;
  textarea?: boolean;
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
  autoComplete?: string;
}) {
  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.7rem 0.95rem 0.7rem 2.4rem',
    background: 'var(--bg-surface)',
    border: `1px solid ${error ? '#E11D48' : 'var(--bg-border)'}`,
    borderRadius: 'var(--radius-md)',
    color: 'var(--text-primary)',
    fontSize: '0.92rem',
    fontFamily: 'var(--font-body)',
    outline: 'none',
    transition: 'border-color 0.2s',
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
      <label htmlFor={name} style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', fontWeight: 500 }}>
        {label}
      </label>
      <div style={{ position: 'relative' }}>
        <span
          style={{
            position: 'absolute',
            top: textarea ? 14 : '50%',
            transform: textarea ? 'none' : 'translateY(-50%)',
            left: 12,
            color: 'var(--text-muted)',
            pointerEvents: 'none',
            display: 'inline-flex',
          }}
        >
          {icon}
        </span>
        {textarea ? (
          <textarea
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={3}
            style={{ ...inputStyle, resize: 'vertical', paddingLeft: '2.4rem' }}
          />
        ) : (
          <input
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            inputMode={inputMode}
            autoComplete={autoComplete}
            style={inputStyle}
          />
        )}
      </div>
      {error && (
        <span style={{ color: '#E11D48', fontSize: '0.75rem' }}>{error}</span>
      )}
    </div>
  );
}

function SuccessState({ subtotal, itemCount }: { subtotal: number; itemCount: number }) {
  return (
    <div style={{ textAlign: 'center', padding: '1rem 0 1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.85rem' }}>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 16 }}
        style={{
          width: 72, height: 72, borderRadius: 999,
          background: 'var(--gradient-fruit)',
          display: 'grid', placeItems: 'center',
          color: '#1B2A1F',
        }}
      >
        <Check size={36} />
      </motion.div>
      <h2 style={{ margin: 0, fontSize: '1.5rem' }}>¡Pedido listo!</h2>
      <p style={{ margin: 0, color: 'var(--text-muted)', maxWidth: 360 }}>
        Estamos abriendo WhatsApp con tu pedido de {itemCount} {itemCount === 1 ? 'producto' : 'productos'} por {formatUYU(subtotal)}.
      </p>
      <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
        Si no se abre automáticamente, escribinos al{' '}
        <a href={`https://wa.me/${SITE.whatsappNumber}`} style={{ color: 'var(--accent-hover)', fontWeight: 600 }}>
          {SITE.whatsappDisplay}
        </a>
      </p>
    </div>
  );
}
