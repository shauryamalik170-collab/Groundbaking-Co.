import React, { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import type { PageId } from '../data/gbcData';
import { BotanicalSprig } from './BotanicalFlourish';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menus & Order' },
  { id: 'story', label: 'Our Story' },
  { id: 'catering', label: 'Catering' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  cartCount,
  onOpenCart,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-40 h-[72px] bg-[#F7F3EB]/95 backdrop-blur-sm transition-colors duration-200 ${
        scrolled ? 'border-b border-[#1C1C1C]/10 shadow-[0_2px_12px_rgba(28,28,28,0.04)]' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto h-full px-3.5 sm:px-6 md:px-10 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#1C1C1C] hover:text-[#D9381E] transition-colors shrink-0"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Zone 1: Official Logo Stamp + Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="inline-flex items-center gap-2 sm:gap-3 text-[#1C1C1C] hover:text-[#2E5A36] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <img
            src="/assets/aistudio/logoo_9db483e6.jpg"
            alt="The Groundbaking Co. official logo"
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-[5px] object-cover border border-[#1C1C1C]/10 shadow-xs shrink-0"
          />
          <span className="font-editorial italic text-[18px] sm:text-[25px] md:text-[28px] font-semibold tracking-tight leading-none">
            The Groundbaking Co.
          </span>
        </button>

        {/* Zone 2: Clean 4-item Single-line Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`gbc-flourish-trigger inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.16em] whitespace-nowrap shrink-0 py-1.5 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#D9381E] border-b border-[#D9381E]'
                    : 'text-[#1C1C1C]/85 hover:text-[#1C1C1C]'
                }`}
              >
                <BotanicalSprig />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Order Direct Bag (${cartCount} items)`}
            className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#D9381E] hover:bg-[#B62C15] text-[#F7F3EB] text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.16em] px-3 sm:px-5 py-2 sm:py-2.5 rounded-[5px] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1C1C]"
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">Order</span>
            <span className="hidden sm:inline">Order Direct</span>
            {cartCount > 0 && (
              <span className="tabular-nums font-bold pl-1 border-l border-[#F7F3EB]/35">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#F7F3EB] border-b border-[#1C1C1C]/15 px-6 py-5 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`text-left py-2.5 px-2 text-sm font-medium uppercase tracking-[0.14em] border-b border-[#1C1C1C]/8 ${
                    isActive ? 'text-[#D9381E]' : 'text-[#1C1C1C]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
