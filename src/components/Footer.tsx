import React from 'react';
import { Instagram, MapPin, Phone } from 'lucide-react';
import { OUTLETS, type PageId } from '../data/gbcData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenCart: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenCart }) => {
  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1C1C1C] text-[#F7F3EB] pt-20 pb-10">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#F7F3EB]/12">
          {/* Col 1: Official Brand Logo */}
          <div className="md:col-span-3 flex flex-col justify-between items-start gap-6">
            <img
              src="/assets/aistudio/logoo_9db483e6.jpg"
              alt="The Groundbaking Co. official logo"
              className="w-24 h-24 rounded-[5px] object-cover border border-[#F7F3EB]/15 shadow-sm"
            />
            <p className="text-xs text-[#F7F3EB]/65 leading-relaxed max-w-[22ch]">
              Indore’s original New York-style pizzeria. Hand-stretched 12", 16" &amp; 20" pies daily.
            </p>
          </div>

          {/* Col 2: Large Serif Navigation Links (Blanchette signature footer nav) */}
          <div className="md:col-span-3 flex flex-col gap-2.5">
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#F7F3EB]/50 mb-1">
              Explore
            </span>
            {[
              { id: 'home' as PageId, label: 'Home' },
              { id: 'menu' as PageId, label: 'Menus & Ordering' },
              { id: 'story' as PageId, label: 'Our Story & Craft' },
              { id: 'catering' as PageId, label: 'Catering & Parties' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className="text-left font-editorial text-[28px] leading-[1.2] text-[#F7F3EB]/90 hover:text-[#D9381E] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Col 3: Outlets & Hours */}
          <div className="md:col-span-4 space-y-6 text-sm">
            {OUTLETS.map((outlet) => (
              <div key={outlet.id} className="space-y-1.5">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#F7F3EB]/55 font-semibold">
                  {outlet.name}
                </p>
                <p className="text-[#F7F3EB]/85 text-xs leading-relaxed flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#D9381E]" aria-hidden="true" />
                  <span>{outlet.address}</span>
                </p>
                <p className="text-[#F7F3EB]/85 text-xs flex items-center gap-2 tabular-nums">
                  <Phone className="w-3.5 h-3.5 shrink-0 text-[#2E5A36]" aria-hidden="true" />
                  <span>{outlet.phones.join(' / ')}</span>
                </p>
              </div>
            ))}
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#F7F3EB]/55 font-semibold">
                Opening Hours
              </p>
              <p className="text-xs text-[#F7F3EB]/85 mt-1">12:30 PM – 11:00 PM Daily (Both Outlets)</p>
            </div>
          </div>

          {/* Col 4: Social & Stacked Actions */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#F7F3EB]/50">
              Follow &amp; Order
            </span>
            <a
              href="https://www.instagram.com/thegroundbakingco/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs text-[#F7F3EB]/85 hover:text-white py-1"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              <span>@thegroundbakingco</span>
            </a>
            <button
              type="button"
              onClick={onOpenCart}
              className="w-full bg-[#F7F3EB] text-[#1C1C1C] hover:bg-[#D9381E] hover:text-[#F7F3EB] text-[11px] font-semibold uppercase tracking-[0.16em] py-3 px-4 rounded-[5px] transition-colors cursor-pointer text-center"
            >
              Order Direct
            </button>
            <button
              type="button"
              onClick={() => go('menu')}
              className="w-full bg-[#2E5A36] text-[#F7F3EB] hover:bg-[#234729] text-[11px] font-semibold uppercase tracking-[0.16em] py-3 px-4 rounded-[5px] transition-colors cursor-pointer text-center"
            >
              Half &amp; Half Builder
            </button>
            <button
              type="button"
              onClick={() => go('catering')}
              className="w-full bg-white/10 text-[#F7F3EB] hover:bg-white/20 text-[11px] font-semibold uppercase tracking-[0.16em] py-3 px-4 rounded-[5px] transition-colors cursor-pointer text-center"
            >
              Party Catering
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F3EB]/55">
          <p>© {new Date().getFullYear()} The Groundbaking Co. · Vijay Nagar &amp; Greater Brajeshwari, Indore.</p>
          <p>Zomato Best Pizzeria Winner (2023, 2024, 2025) · 4.3★ Rated</p>
        </div>
      </div>
    </footer>
  );
};
