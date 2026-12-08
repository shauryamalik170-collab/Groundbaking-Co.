/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CateringPage } from './components/CateringPage';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { MenuPage } from './components/MenuPage';
import { Navbar } from './components/Navbar';
import { StoryPage } from './components/StoryPage';
import type { OutletId, PageId, PizzaSize } from './data/gbcData';
import type { CartItem } from './utils/pizzaLogic';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [selectedOutlet, setSelectedOutlet] = useState<OutletId>('vijay-nagar');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuCategoryIntent, setMenuCategoryIntent] = useState<string | undefined>(undefined);
  const [menuHalfIntent, setMenuHalfIntent] = useState<PizzaSize | undefined>(undefined);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (['home', 'menu', 'story', 'catering'].includes(hash)) {
        setActivePage(hash);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleNavigate = (
    page: PageId,
    options?: { openHalfBuilder?: PizzaSize; category?: string }
  ) => {
    setMenuCategoryIntent(options?.category);
    setMenuHalfIntent(options?.openHalfBuilder);
    setActivePage(page);
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (newItem: CartItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.cartKey === newItem.cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === newItem.cartKey
            ? { ...i, quantity: i.quantity + newItem.quantity }
            : i
        );
      }
      return [...prev, newItem];
    });
    setToastMessage(`Added ${newItem.title} to Direct Order`);
    setTimeout(() => setToastMessage(null), 2400);
  };

  const handleUpdateQty = (cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const totalBagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EB] text-[#1C1C1C] overflow-x-clip">
      <Navbar
        activePage={activePage}
        onNavigate={(page) => handleNavigate(page)}
        cartCount={totalBagCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage onNavigate={handleNavigate} onAddToCart={handleAddToCart} />
        )}
        {activePage === 'menu' && (
          <MenuPage
            outlet={selectedOutlet}
            onChangeOutlet={setSelectedOutlet}
            onAddToCart={handleAddToCart}
            initialCategory={menuCategoryIntent}
            initialHalfSize={menuHalfIntent}
          />
        )}
        {activePage === 'story' && <StoryPage onNavigate={(p) => handleNavigate(p)} />}
        {activePage === 'catering' && <CateringPage />}
      </main>

      <Footer
        onNavigate={(page) => handleNavigate(page)}
        onOpenCart={() => setCartOpen(true)}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        outlet={selectedOutlet}
        onChangeOutlet={setSelectedOutlet}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 bg-[#1C1C1C] text-[#F7F3EB] px-5 py-3 rounded-[5px] shadow-xl border border-[#F7F3EB]/15 flex items-center gap-4 text-xs font-medium"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="text-[#D9381E] font-bold uppercase tracking-[0.14em] hover:underline cursor-pointer"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
