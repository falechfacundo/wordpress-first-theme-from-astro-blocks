'use client';

import { useEffect } from 'react';
import { cartStore } from '@lib/cart';
import { CartDrawer } from './CartDrawer';
import { CheckoutModal } from './CheckoutModal';
import { FloatingCartButton } from './FloatingCartButton';

export default function CartIsland() {
  useEffect(() => {
    cartStore.hydrate();
  }, []);

  return (
    <>
      <CartDrawer />
      <CheckoutModal />
      <FloatingCartButton />
    </>
  );
}
