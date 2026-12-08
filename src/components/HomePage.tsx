import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Instagram, MapPin, Phone, Plus, Star } from 'lucide-react';
import {
  CATERING_PACKAGES,
  GUEST_REVIEWS,
  IMAGES,
  INSTAGRAM_GALLERY,
  MENU_ITEMS,
  OUTLETS,
  type MenuItem,
  type PageId,
  type PizzaSize,
} from '../data/gbcData';
import { getOutletOpenStatus, getWeekendNeapolitanStatus, type CartItem } from '../utils/pizzaLogic';
import { BotanicalSprig } from './BotanicalFlourish';
import { RevealSection } from './RevealSection';
import { SizeVisualizer } from './SizeVisualizer';

interface HomePageProps {
  onNavigate: (page: PageId, options?: { openHalfBuilder?: PizzaSize; category?: string }) => void;
  onAddToCart: (item: CartItem) => void;
}

type ShowcaseTab = 'favorites' | 'sizes' | 'ny-classics' | 'neapolitan' | 'desserts';

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onAddToCart }) => {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('favorites');
  const [carouselIdx, setCarouselIdx] = useState(0);

  const weekendStatus = useMemo(() => getWeekendNeapolitanStatus(), []);
  const outletOpenStatus = useMemo(() => getOutletOpenStatus(), []);

  const fanFavorites = useMemo(
    () =>
      MENU_ITEMS.filter((m) =>
        ['ny-the-works', 'gourmet-trio-mushrooms', 'des-tiramisu', 'des-ny-cheesecake'].includes(
          m.id
        )
      ),
    []
  );

  const tabItems = useMemo(() => {
    switch (activeTab) {
      case 'favorites':
        return fanFavorites;
      case 'ny-classics':
        return MENU_ITEMS.filter((m) => m.category === 'Classic New York').slice(0, 6);
      case 'neapolitan':
        return MENU_ITEMS.filter((m) => m.category === 'Weekend Neapolitan');
      case 'desserts':
        return MENU_ITEMS.filter((m) => m.category === 'Desserts & Beverages').slice(0, 4);
      default:
        return fanFavorites;
    }
  }, [activeTab, fanFavorites]);

  const handleQuickAdd = (item: MenuItem) => {
    const unitPrice = item.prices ? item.prices['16"'] : item.price ?? 350;
    const sizeLabel = item.prices ? '16" Large (8 Slices)' : item.weekendOnly ? '11" Sourdough' : 'Standard';
    onAddToCart({
      cartKey: `${item.id}-${sizeLabel}`,
      title: item.name,
      subtitle: sizeLabel,
      unitPrice,
      quantity: 1,
      dietary: item.dietary,
      image: item.image,
    });
  };

  const maxStart = Math.max(0, tabItems.length - 3);
  const clampedStart = Math.min(carouselIdx, maxStart);

  return (
    <div>
      {/* SECTION 1: HERO (Blanchette Centered Editorial Composition) */}
      <RevealSection immediate className="pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="max-w-[1140px] mx-auto px-6 md:px-10 text-center">
          <p className="font-editorial italic text-[14px] md:text-[15px] tracking-[0.14em] uppercase text-[#2E5A36]">
            New York Pizzeria · Vijay Nagar &amp; Scheme 140 · Indore
          </p>

          <h1
            className="font-editorial text-[40px] sm:text-[52px] md:text-[60px] font-medium leading-[1.03] tracking-[-0.02em] text-[#1C1C1C] mt-3 max-w-[18ch] mx-auto"
            style={{ textWrap: 'balance' }}
          >
            Indore’s Biggest Slice of New York.
          </h1>

          <p className="mt-4 text-xs md:text-[13px] tracking-[0.04em] text-[#1C1C1C]/75">
            Zomato Best Pizzeria Winner (&rsquo;23, &rsquo;24, &rsquo;25) · 4.3★ Rated by 3,400+ Indore Foodies
          </p>

          {/* Hero Framed Showcase Visual */}
          <div className="mt-8 md:mt-10 relative mx-auto max-w-[960px] rounded-[5px] overflow-hidden border border-[#1C1C1C]/12 shadow-[0_14px_40px_rgba(28,28,28,0.08)]">
            <img
              src={IMAGES.igHeroRealPizza}
              alt="Real stone-baked hand-stretched pizza served fresh on the wooden counter at The Groundbaking Co. in Indore"
              referrerPolicy="no-referrer"
              className="w-full aspect-[16/9] object-cover object-center"
            />
          </div>

          <p className="mt-7 font-editorial text-[19px] md:text-[21px] leading-[1.5] text-[#1C1C1C]/85 max-w-[60ch] mx-auto">
            Hand-stretched 12&quot;, 16&quot;, and massive 20&quot; thin-crust pizzas made daily with imported 00 flour, fresh herb tomato sauce, and artisanal cheeses—plus weekend-only sourdough Neapolitans.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="gbc-flourish-trigger inline-flex items-center gap-2 bg-[#D9381E] hover:bg-[#B62C15] text-[#F7F3EB] text-[12px] font-semibold uppercase tracking-[0.18em] px-6 py-3.5 rounded-[5px] transition-colors cursor-pointer"
            >
              <BotanicalSprig />
              <span>Order Direct &amp; Save</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="gbc-underline-link text-[12px] font-semibold uppercase tracking-[0.18em] text-[#1C1C1C] hover:text-[#D9381E] py-2 cursor-pointer transition-colors"
            >
              Explore the Menu
            </button>
          </div>
        </div>
      </RevealSection>

      {/* SECTION 2: 4-COLUMN "SCALE & CRAFT" STRIP (Blanchette 4-column quick links mirror) */}
      <RevealSection className="py-10 md:py-12 border-t border-b border-[#1C1C1C]/8">
        <div className="max-w-[1140px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              {
                title: 'Up to 20" Wide',
                sub: "central india's giant pies",
                action: () => {
                  setActiveTab('sizes');
                  document.getElementById('taste-showcase')?.scrollIntoView({ behavior: 'smooth' });
                },
              },
              {
                title: 'Pure Tomato',
                sub: 'onion & garlic free sauce',
                action: () => onNavigate('story'),
              },
              {
                title: '7 Artisanal Cheeses',
                sub: 'mozzarella to aged cheddar',
                action: () => onNavigate('story'),
              },
              {
                title: 'Weekend Drop',
                sub: 'fri–sun sourdough neapolitans',
                action: () =>
                  document.getElementById('weekend-drop')?.scrollIntoView({ behavior: 'smooth' }),
              },
            ].map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={item.action}
                className="group py-2 cursor-pointer text-center"
              >
                <p className="font-editorial text-[26px] md:text-[30px] font-medium text-[#1C1C1C] group-hover:text-[#D9381E] transition-colors">
                  {item.title}
                </p>
                <p className="font-editorial italic text-[15px] text-[#1C1C1C]/70 mt-0.5">
                  {item.sub}
                </p>
              </button>
            ))}
          </div>

          {/* Blanchette Three-Dot Divider */}
          <div className="flex items-center justify-center gap-2.5 mt-10" aria-hidden="true">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1C1C1C]/35" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#1C1C1C]/35" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#1C1C1C]/35" />
          </div>
        </div>
      </RevealSection>

      {/* SECTION 3: ASYMMETRIC 2-COLUMN EDITORIAL STORY ("Bienvenue à Blanchette" mirror) */}
      <RevealSection className="py-16 md:py-24">
        <div className="max-w-[1140px] mx-auto px-6 md:px-10">
          <h2 className="font-editorial text-[38px] md:text-[52px] font-medium leading-[1.05] tracking-[-0.02em] text-[#1C1C1C] mb-10">
            Crafted for Indore’s Table
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-start">
            <div className="md:col-span-6">
              <p className="font-editorial text-[20px] md:text-[22px] leading-[1.55] text-[#1C1C1C]/85">
                Since firing up our first cast-iron deck oven in Vijay Nagar, The Groundbaking Co. has been bringing the unmistakable snap and fold of a Manhattan corner slice to Indore. Every dough ball is slow-fermented with imported 00 flour so the crust blisters crisp on the base while staying airy at the rim.
              </p>
            </div>

            <div className="md:col-span-6 space-y-6">
              <p className="text-[15px] leading-[1.7] text-[#1C1C1C]/80">
                Our house tomato sauce is completely onion- and garlic-free—allowing bright crushed San Marzano acidity and fresh basil to sing—paired with a curated pantry of seven real cheeses instead of processed blends.
              </p>
              <blockquote className="font-editorial italic text-[24px] leading-[1.3] text-[#1C1C1C]">
                “Pizza is not fast food—it is patience, fermentation, bright tomato, and a 20-inch pie made to share.”
              </blockquote>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('story')}
                  className="bg-[#2E5A36] hover:bg-[#1A2E18] text-[#F7F3EB] text-[12px] font-semibold uppercase tracking-[0.16em] px-6 py-3.5 rounded-[5px] transition-colors cursor-pointer"
                >
                  Read Our Craft &amp; Story
                </button>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* SECTION 4: INTERACTIVE TABBED GALLERY & SIZE VISUALIZER ("A Taste of Blanchette" mirror) */}
      <RevealSection id="taste-showcase" className="py-16 md:py-24 border-t border-[#1C1C1C]/8">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="text-center max-w-[60ch] mx-auto">
            <h2 className="font-editorial text-[40px] md:text-[54px] font-medium leading-[1.05] tracking-[-0.02em] text-[#1C1C1C]">
              A Taste of Groundbaking
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#1C1C1C]/75">
              Compare our 12&quot;, 16&quot;, and 20&quot; New York sizes or quick-add Indore’s most ordered pies and handcrafted cheesecakes straight to your direct bag.
            </p>
          </div>

          {/* Blanchette-style Italic Serif Underline Tabs */}
          <div
            role="tablist"
            aria-label="Showcase views"
            className="mt-10 flex flex-wrap items-center justify-center gap-6 md:gap-10"
          >
            {[
              { id: 'favorites' as ShowcaseTab, label: 'fan favorites' },
              { id: 'sizes' as ShowcaseTab, label: 'pick your size' },
              { id: 'ny-classics' as ShowcaseTab, label: 'new york classics' },
              { id: 'neapolitan' as ShowcaseTab, label: 'weekend sourdough' },
              { id: 'desserts' as ShowcaseTab, label: 'tiramisu & cheesecakes' },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setCarouselIdx(0);
                  }}
                  className={`font-editorial italic text-[24px] md:text-[28px] pb-2 border-b transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'text-[#1C1C1C] border-[#1C1C1C]'
                      : 'text-[#1C1C1C]/50 border-transparent hover:text-[#1C1C1C]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Panel Content */}
          <div className="mt-10">
            {activeTab === 'sizes' ? (
              <SizeVisualizer
                onSelectSizeAction={(size) =>
                  onNavigate('menu', { openHalfBuilder: size === '12"' ? '16"' : size })
                }
              />
            ) : (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
                  {tabItems.slice(clampedStart, clampedStart + 3).map((item, idx) => {
                    const tiltClass = idx % 2 === 0 ? 'gbc-tilt-left' : 'gbc-tilt-right';
                    const displayPrice = item.prices ? item.prices['16"'] : item.price ?? 310;
                    return (
                      <article
                        key={item.id}
                        className={`${tiltClass} bg-white/75 border border-[#1C1C1C]/10 rounded-[5px] overflow-hidden flex flex-col`}
                      >
                        <div className="aspect-[4/3] overflow-hidden bg-[#ECE6D8]">
                          <img
                            src={item.image ?? IMAGES.heroPull}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full object-cover ${item.imageFocus ?? 'object-center'}`}
                          />
                        </div>
                        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                          <div>
                            <div className="flex items-baseline justify-between gap-3">
                              <h3 className="font-editorial text-[26px] leading-tight font-medium text-[#1C1C1C]">
                                {item.name}
                              </h3>
                              <span className="text-sm font-semibold tabular-nums text-[#1C1C1C] shrink-0">
                                ₹{displayPrice}
                              </span>
                            </div>
                            <p
                              className={`text-xs mt-1 font-medium ${
                                item.specialtyBadge ? 'text-[#D9381E]' : 'text-[#2E5A36]'
                              }`}
                            >
                              {item.specialtyBadge
                                ? `${item.specialtyBadge} · 100% Vegetarian`
                                : item.prices
                                  ? '12" / 16" / 20" · 100% Vegetarian'
                                  : item.weekendOnly
                                    ? 'Fri–Sun Sourdough · 100% Veg'
                                    : 'House Special · 100% Veg'}
                            </p>
                            <p className="text-sm text-[#1C1C1C]/75 mt-2.5 line-clamp-2 leading-relaxed">
                              {item.description}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleQuickAdd(item)}
                            className="w-full inline-flex items-center justify-center gap-2 bg-[#1C1C1C] hover:bg-[#D9381E] text-[#F7F3EB] text-[11px] font-semibold uppercase tracking-[0.16em] py-2.5 px-4 rounded-[5px] transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>
                              {item.prices ? `Quick Add 16" · ₹${displayPrice}` : `Quick Add · ₹${displayPrice}`}
                            </span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Carousel Controls + Bottom CTAs (Matching Blanchette bottom bar) */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() => onNavigate('menu')}
                      className="bg-[#2E5A36] hover:bg-[#1A2E18] text-[#F7F3EB] text-[12px] font-semibold uppercase tracking-[0.16em] px-6 py-3 rounded-[5px] transition-colors cursor-pointer"
                    >
                      Explore Full Menu
                    </button>
                    <a
                      href="https://www.instagram.com/thegroundbakingco/"
                      target="_blank"
                      rel="noreferrer"
                      className="gbc-underline-link text-[12px] font-semibold uppercase tracking-[0.16em] text-[#1C1C1C] hover:text-[#D9381E] py-1"
                    >
                      Find Us on Instagram
                    </a>
                  </div>

                  {tabItems.length > 3 && (
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setCarouselIdx((i) => Math.max(0, i - 1))}
                        disabled={clampedStart === 0}
                        aria-label="Previous dish"
                        className="w-10 h-10 rounded-full bg-[#D9381E] text-[#F7F3EB] disabled:opacity-35 hover:bg-[#B62C15] inline-flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setCarouselIdx((i) => Math.min(maxStart, i + 1))}
                        disabled={clampedStart >= maxStart}
                        aria-label="Next dish"
                        className="w-10 h-10 rounded-full bg-[#D9381E] text-[#F7F3EB] disabled:opacity-35 hover:bg-[#B62C15] inline-flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </RevealSection>

      {/* SECTION 5: ALTERNATING TINTED SPLIT SECTION ("Seasonal French Cooking" mirror -> Scale & Half-and-Half Craft) */}
      <RevealSection className="bg-[#E6EBE3] py-16 md:py-0">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 px-6 md:px-14 lg:py-20 flex flex-col justify-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2E5A36]">
              Direct Ordering · Zero App Markups
            </p>
            <h2 className="font-editorial text-[40px] md:text-[52px] font-medium leading-[1.06] tracking-[-0.02em] text-[#1C1C1C] mt-3">
              Hand-Stretched Daily
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#1C1C1C]/80 max-w-[54ch]">
              From our classic 12&quot; solo pies to our massive 20&quot; Giant GBC Monster, every crust is fermented with imported 00 flour, brushed with onion- and garlic-free crushed tomato sauce, and baked to order for dine-in or direct pickup.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-[#1C1C1C]/12">
              <div>
                <p className="font-editorial italic text-[20px] text-[#1C1C1C]">12&quot; Regular</p>
                <p className="text-xs text-[#1C1C1C]/75 mt-1 tabular-nums">6 Slices · Feeds 2</p>
              </div>
              <div>
                <p className="font-editorial italic text-[20px] text-[#1C1C1C]">16&quot; Large</p>
                <p className="text-xs text-[#1C1C1C]/75 mt-1 tabular-nums">8 Slices · Half &amp; Half</p>
              </div>
              <div>
                <p className="font-editorial italic text-[20px] text-[#1C1C1C]">20&quot; Monster</p>
                <p className="text-xs text-[#1C1C1C]/75 mt-1 tabular-nums">10 Slices · Feeds 6–8</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('menu', { openHalfBuilder: '20"' })}
                className="bg-[#2E5A36] hover:bg-[#1A2E18] text-[#F7F3EB] text-[12px] font-semibold uppercase tracking-[0.16em] px-6 py-3.5 rounded-[5px] transition-colors cursor-pointer"
              >
                Build Half &amp; Half Pie
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 mt-10 lg:mt-0">
            <img
              src={IMAGES.trioMushrooms}
              alt="Trio of Mushrooms pizza with house basil pesto swirl"
              referrerPolicy="no-referrer"
              className="w-full h-full min-h-[340px] lg:min-h-[540px] object-cover"
            />
          </div>
        </div>
      </RevealSection>

      {/* SECTION 6: DARK CHARCOAL SPOTLIGHT — THE WEEKEND NEAPOLITAN DROP */}
      <RevealSection id="weekend-drop" className="bg-[#1C1C1C] text-[#F7F3EB] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-[5px] overflow-hidden border border-[#F7F3EB]/15">
              <img
                src={IMAGES.weekendNeapolitan}
                alt="Naturally leavened sourdough Neapolitan Margherita pizza with charred cornicione"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="uppercase tracking-[0.2em] text-[#F7F3EB]/70 font-semibold">
                Friday – Sunday Exclusive
              </span>
              <span aria-hidden="true" className="text-[#F7F3EB]/40">
                ·
              </span>
              <span
                className={`font-semibold tracking-wide ${
                  weekendStatus.isOpenToday ? 'text-[#7BE08E]' : 'text-[#F6B28D]'
                }`}
              >
                {weekendStatus.statusLabel} ({weekendStatus.detailLabel})
              </span>
            </div>

            <h2 className="font-editorial text-[40px] md:text-[52px] font-medium leading-[1.05] tracking-[-0.02em] text-[#F7F3EB]">
              The Weekend Neapolitan Drop
            </h2>

            <p className="text-[15px] leading-[1.7] text-[#F7F3EB]/80 max-w-[54ch]">
              Every Friday through Sunday, we bake small-batch naturally leavened sourdough Neapolitan pizzas—airy, leopard-spotted cornicione rims topped with fior di latte, crushed San Marzano tomatoes, and seasonal kitchen toppings. Limited dough balls per evening.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('menu', { category: 'Weekend Neapolitan' })}
                className="bg-[#D9381E] hover:bg-[#B62C15] text-[#F7F3EB] text-[12px] font-semibold uppercase tracking-[0.16em] px-6 py-3.5 rounded-[5px] transition-colors cursor-pointer"
              >
                {weekendStatus.isOpenToday ? 'Order Sourdough Today' : 'Pre-order for Friday'}
              </button>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* SECTION 7: CATERING & PARTY ORDERS ("What's On at Blanchette" 3-card grid mirror) */}
      <RevealSection className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="text-center max-w-[60ch] mx-auto">
            <h2 className="font-editorial text-[40px] md:text-[54px] font-medium leading-[1.05] tracking-[-0.02em] text-[#1C1C1C]">
              House Parties &amp; Catering
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#1C1C1C]/75">
              From birthday gatherings around 20&quot; Giant GBC Monsters to corporate office lunches with garlic breads, pastas, and baked cheesecake platters.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {CATERING_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className="bg-white/75 border border-[#1C1C1C]/10 rounded-[5px] overflow-hidden flex flex-col hover:-translate-y-0.5 transition-transform duration-200"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E5A36]">
                      {pkg.dateLabel}
                    </p>
                    <h3 className="font-editorial text-[28px] font-medium text-[#1C1C1C] mt-1.5">
                      {pkg.title}
                    </h3>
                    <p className="text-sm text-[#1C1C1C]/75 mt-2 leading-relaxed">
                      {pkg.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('catering')}
                    className="self-start gbc-underline-link text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C1C1C] hover:text-[#D9381E] cursor-pointer"
                  >
                    Plan This Spread
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onNavigate('catering')}
              className="bg-[#2E5A36] hover:bg-[#1A2E18] text-[#F7F3EB] text-[12px] font-semibold uppercase tracking-[0.16em] px-6 py-3.5 rounded-[5px] transition-colors cursor-pointer"
            >
              Request Catering Quote
            </button>
          </div>
        </div>
      </RevealSection>

      {/* SECTION 8: LOVED BY INDORE PRESS & GUEST REVIEW MARQUEE (Blanchette Press Bar + Dual Marquee mirror) */}
      <RevealSection className="py-12 md:py-20 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 text-center mb-8">
          <h2 className="font-editorial text-[40px] md:text-[54px] font-medium leading-[1.05] tracking-[-0.02em] text-[#1C1C1C]">
            Loved by Indore
          </h2>
        </div>

        {/* Dark Charcoal Press & Awards Strip */}
        <div className="bg-[#1C1C1C] text-[#F7F3EB] py-5 mb-10">
          <div className="max-w-[1200px] mx-auto px-6 flex flex-wrap items-center justify-center md:justify-between gap-6 md:gap-8 text-center">
            {[
              'Zomato Best Pizzeria ’23',
              'Zomato Best Pizzeria ’24',
              'Zomato Best Pizzeria ’25',
              '4.3★ · 3,400+ Reviews',
              'Knocksense Indore Feature',
              'Swiggy Dineout Favourite',
            ].map((badge) => (
              <span
                key={badge}
                className="font-editorial italic text-[20px] md:text-[22px] text-[#F7F3EB]/90 whitespace-nowrap"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Dual Marquee Reviews */}
        <div className="gbc-marquee-wrap space-y-5">
          <div className="gbc-marquee-track-left gap-5 px-4">
            {[...GUEST_REVIEWS, ...GUEST_REVIEWS].map((rev, index) => (
              <div
                key={`row1-${rev.id}-${index}`}
                className="w-[340px] md:w-[390px] shrink-0 bg-white/80 border border-[#1C1C1C]/10 rounded-[5px] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#2E5A36] mb-3" aria-label="5 out of 5 stars">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-[#1C1C1C]/85">{rev.quote}</p>
                </div>
                <p className="text-xs font-semibold text-[#1C1C1C]">
                  {rev.author}{' '}
                  <span className="font-normal text-[#1C1C1C]/55">· {rev.neighborhood}</span>
                </p>
              </div>
            ))}
          </div>

          <div className="gbc-marquee-track-right gap-5 px-4">
            {[...GUEST_REVIEWS.slice().reverse(), ...GUEST_REVIEWS.slice().reverse()].map(
              (rev, index) => (
                <div
                  key={`row2-${rev.id}-${index}`}
                  className="w-[340px] md:w-[390px] shrink-0 bg-white/80 border border-[#1C1C1C]/10 rounded-[5px] p-6 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-1 text-[#2E5A36] mb-3" aria-label="5 out of 5 stars">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-[#1C1C1C]/85">{rev.quote}</p>
                  </div>
                  <p className="text-xs font-semibold text-[#1C1C1C]">
                    {rev.author}{' '}
                    <span className="font-normal text-[#1C1C1C]/55">· {rev.neighborhood}</span>
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </RevealSection>

      {/* SECTION 8B: DIRECT FROM @THEGROUNDBAKINGCO INSTAGRAM GALLERY */}
      <RevealSection className="py-16 md:py-24 bg-[#ECE6D8]/55 border-t border-[#1C1C1C]/8">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9381E]">
                Live From Our Indore Feed
              </p>
              <h2 className="font-editorial text-[40px] md:text-[52px] font-medium leading-[1.05] tracking-[-0.02em] text-[#1C1C1C] mt-2">
                Inside @thegroundbakingco
              </h2>
              <p className="text-[15px] leading-[1.65] text-[#1C1C1C]/75 mt-3 max-w-[56ch]">
                Straight from our deck ovens, red-tiled Vijay Nagar table, Arrabbiata bowls, and small-batch House Specialty Tiramisu boxes.
              </p>
            </div>
            <a
              href="https://www.instagram.com/thegroundbakingco/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#1C1C1C] hover:bg-[#D9381E] text-[#F7F3EB] text-[11px] font-semibold uppercase tracking-[0.16em] px-5 py-3 rounded-[5px] transition-colors self-start md:self-auto whitespace-nowrap"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              <span>Follow @thegroundbakingco</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INSTAGRAM_GALLERY.map((post, idx) => (
              <a
                key={post.id}
                href={post.url}
                target="_blank"
                rel="noreferrer"
                className={`${
                  idx % 2 === 0 ? 'gbc-tilt-left' : 'gbc-tilt-right'
                } group bg-[#F7F3EB] border border-[#1C1C1C]/10 rounded-[5px] overflow-hidden flex flex-col justify-between`}
              >
                <div className="aspect-[4/5] overflow-hidden bg-[#1C1C1C]/5">
                  <img
                    src={post.image}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2E5A36]">
                    <span>{post.tag}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#1C1C1C]/45 group-hover:text-[#D9381E] transition-colors" aria-hidden="true" />
                  </div>
                  <h3 className="font-editorial text-[24px] leading-tight font-medium text-[#1C1C1C] group-hover:text-[#D9381E] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-xs text-[#1C1C1C]/75 leading-relaxed line-clamp-2">
                    {post.caption}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* SECTION 9: TWO NEIGHBORHOODS, ONE OVEN ("Getting Here" split mirror) */}
      <RevealSection className="py-16 md:py-24 border-t border-[#1C1C1C]/8">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2E5A36]">
                Visit Us In Indore
              </p>
              <h2 className="font-editorial text-[40px] md:text-[54px] font-medium leading-[1.05] tracking-[-0.02em] text-[#1C1C1C] mt-2">
                Two Neighborhoods, One Oven
              </h2>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-end">
              <p className="text-[15px] leading-[1.7] text-[#1C1C1C]/80">
                Dine in around the warm brick and wood tables at our Vijay Nagar flagship, or swing by our Greater Brajeshwari / Scheme 140 express hub for oven-hot pickup boxes and pet-friendly bench seating.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {OUTLETS.map((outlet) => (
              <article
                key={outlet.id}
                className="bg-white/80 border border-[#1C1C1C]/12 rounded-[5px] p-7 md:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D9381E]">
                      {outlet.badge}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        outletOpenStatus.isOpen ? 'text-[#2E5A36]' : 'text-[#1C1C1C]/70'
                      }`}
                    >
                      {outletOpenStatus.label}
                    </span>
                  </div>

                  <h3 className="font-editorial text-[32px] leading-tight font-medium text-[#1C1C1C]">
                    {outlet.name}
                  </h3>

                  <p className="text-sm text-[#1C1C1C]/80 leading-relaxed">{outlet.vibe}</p>

                  <div className="space-y-2 pt-2 text-sm text-[#1C1C1C]/85">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#D9381E]" aria-hidden="true" />
                      <span>{outlet.address}</span>
                    </p>
                    <p className="flex items-center gap-2.5 tabular-nums">
                      <Phone className="w-4 h-4 shrink-0 text-[#2E5A36]" aria-hidden="true" />
                      <span>{outlet.phones.join(' / ')}</span>
                    </p>
                    <p className="text-xs text-[#1C1C1C]/65 pl-6.5">Hours: {outlet.hours}</p>
                  </div>

                  <p className="text-xs text-[#1C1C1C]/70 pt-2 border-t border-[#1C1C1C]/10">
                    {outlet.amenities.join(' · ')}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={outlet.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#1C1C1C] hover:bg-[#D9381E] text-[#F7F3EB] text-[11px] font-semibold uppercase tracking-[0.16em] px-5 py-3 rounded-[5px] transition-colors"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('menu')}
                    className="gbc-underline-link text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C1C1C] hover:text-[#D9381E] cursor-pointer"
                  >
                    Order from {outlet.shortName}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </RevealSection>
    </div>
  );
};
