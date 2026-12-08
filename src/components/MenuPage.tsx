import React, { useMemo, useState } from 'react';
import { Check, Plus, Search } from 'lucide-react';
import {
  MENU_ITEMS,
  OUTLETS,
  PASTA_SHAPES,
  type DietaryTag,
  type MenuCategory,
  type MenuItem,
  type OutletId,
  type PizzaSize,
} from '../data/gbcData';
import {
  filterMenuItems,
  getWeekendNeapolitanStatus,
  type CartItem,
} from '../utils/pizzaLogic';
import { HalfAndHalfBuilder } from './HalfAndHalfBuilder';
import { RevealSection } from './RevealSection';

interface MenuPageProps {
  outlet: OutletId;
  onChangeOutlet: (outlet: OutletId) => void;
  onAddToCart: (item: CartItem) => void;
  initialCategory?: string;
  initialHalfSize?: PizzaSize;
}

const CATEGORIES: Array<MenuCategory | 'All'> = [
  'All',
  'Classic New York',
  'Gourmet & Specialty',
  'Weekend Neapolitan',
  'Garlic Breads & Sides',
  'Artisanal Pastas',
  'Desserts & Beverages',
];

export const MenuPage: React.FC<MenuPageProps> = ({
  outlet,
  onChangeOutlet,
  onAddToCart,
  initialCategory,
  initialHalfSize,
}) => {
  const validInitialCat =
    CATEGORIES.find((c) => c === initialCategory) ?? 'All';

  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'All'>(validInitialCat);
  const [dietary, setDietary] = useState<DietaryTag | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showBuilder, setShowBuilder] = useState(Boolean(initialHalfSize));
  const [selectedSizes, setSelectedSizes] = useState<Record<string, PizzaSize>>({});
  const [selectedPastas, setSelectedPastas] = useState<Record<string, string>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const weekendStatus = useMemo(() => getWeekendNeapolitanStatus(), []);
  const activeOutletInfo = OUTLETS.find((o) => o.id === outlet) ?? OUTLETS[0];

  const filteredItems = useMemo(
    () =>
      filterMenuItems(MENU_ITEMS, {
        outlet,
        category: selectedCategory,
        dietary,
        query: searchQuery,
      }),
    [outlet, selectedCategory, dietary, searchQuery]
  );

  const handleAddItem = (item: MenuItem) => {
    const size: PizzaSize = selectedSizes[item.id] ?? '16"';
    const pastaShape = selectedPastas[item.id] ?? PASTA_SHAPES[0];

    let unitPrice = item.price ?? 0;
    let subtitle = '';

    if (item.prices) {
      unitPrice = item.prices[size];
      subtitle = `${size} New York Thin Crust`;
    } else if (item.category === 'Artisanal Pastas') {
      subtitle = `${pastaShape} · House Sauce`;
    } else if (item.weekendOnly) {
      subtitle = weekendStatus.isOpenToday
        ? '11" Weekend Sourdough (Live Today)'
        : '11" Weekend Sourdough (Friday Pre-Order)';
    } else {
      subtitle = item.category;
    }

    onAddToCart({
      cartKey: `${item.id}-${subtitle}`,
      title: item.name,
      subtitle,
      unitPrice,
      quantity: 1,
      dietary: item.dietary,
      image: item.image,
    });

    setJustAddedId(item.id);
    setTimeout(() => setJustAddedId((curr) => (curr === item.id ? null : curr)), 1200);
  };

  return (
    <div className="pb-20">
      {/* Header Banner */}
      <RevealSection immediate className="pt-10 pb-10 border-b border-[#1C1C1C]/10">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2E5A36]">
                Direct Ordering · Save 15% vs Delivery Apps
              </p>
              <h1 className="font-editorial text-[42px] md:text-[54px] font-medium leading-[1.05] tracking-[-0.02em] text-[#1C1C1C] mt-2">
                Menu &amp; Direct Order
              </h1>
            </div>

            {/* Outlet Toggle */}
            <div className="flex flex-col items-start md:items-end gap-2">
              <span className="text-[11px] uppercase tracking-[0.15em] text-[#1C1C1C]/65 font-semibold">
                Ordering From Outlet
              </span>
              <div
                role="tablist"
                aria-label="Select Indore outlet"
                className="inline-flex bg-[#ECE6D8] p-1 rounded-[5px] border border-[#1C1C1C]/12"
              >
                {OUTLETS.map((o) => {
                  const active = o.id === outlet;
                  return (
                    <button
                      key={o.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onChangeOutlet(o.id)}
                      className={`px-4 py-2 text-xs font-semibold rounded-[4px] transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#1C1C1C] text-[#F7F3EB]'
                          : 'text-[#1C1C1C]/75 hover:text-[#1C1C1C]'
                      }`}
                    >
                      {o.shortName}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-[#1C1C1C]/65">{activeOutletInfo.landmark}</p>
            </div>
          </div>

          {/* Dietary Filters + Search + Builder Toggle */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Dietary filter">
              {[
                { id: 'all' as const, label: 'All Items' },
                { id: 'veg' as const, label: '100% Vegetarian' },
                { id: 'eggetarian' as const, label: 'Eggetarian' },
                { id: 'vegan-friendly' as const, label: 'Vegan-Friendly' },
              ].map((filter) => {
                const active = dietary === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setDietary(filter.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-[5px] border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#2E5A36] text-[#F7F3EB] border-[#2E5A36]'
                        : 'bg-white/70 text-[#1C1C1C]/80 border-[#1C1C1C]/15 hover:border-[#1C1C1C]/40'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#1C1C1C]/45 absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search pizzas, pastas..."
                  aria-label="Search menu items"
                  className="bg-white/80 border border-[#1C1C1C]/15 rounded-[5px] pl-9 pr-3 py-2 text-xs text-[#1C1C1C] placeholder:text-[#1C1C1C]/45 focus:outline-none focus:border-[#D9381E] w-56"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowBuilder((v) => !v)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] rounded-[5px] transition-colors cursor-pointer whitespace-nowrap ${
                  showBuilder
                    ? 'bg-[#1C1C1C] text-[#F7F3EB]'
                    : 'bg-[#D9381E] hover:bg-[#B62C15] text-[#F7F3EB]'
                }`}
              >
                {showBuilder ? 'Hide Half & Half Builder' : 'Half & Half Builder (16"/20")'}
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[#1C1C1C]/10 pt-5">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`font-editorial italic text-[22px] pb-1 border-b transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'text-[#D9381E] border-[#D9381E] font-semibold'
                      : 'text-[#1C1C1C]/65 border-transparent hover:text-[#1C1C1C]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </RevealSection>

      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 mt-10 space-y-10">
        {showBuilder && (
          <HalfAndHalfBuilder
            outlet={outlet}
            initialSize={initialHalfSize}
            onAddToCart={onAddToCart}
          />
        )}

        {/* Weekend Neapolitan Status Banner when viewing Weekend Neapolitan or All */}
        {(selectedCategory === 'Weekend Neapolitan' || selectedCategory === 'All') && (
          <div className="bg-[#1C1C1C] text-[#F7F3EB] rounded-[5px] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#F7F3EB]/65 font-semibold">
                Weekend Sourdough Drop (Fri–Sun Only)
              </p>
              <p className="text-sm text-[#F7F3EB]/90 mt-0.5">{weekendStatus.detailLabel}</p>
            </div>
            <span
              className={`text-xs font-semibold uppercase tracking-[0.14em] ${
                weekendStatus.isOpenToday ? 'text-[#7BE08E]' : 'text-[#F6B28D]'
              }`}
            >
              {weekendStatus.statusLabel}
            </span>
          </div>
        )}

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white/70 border border-[#1C1C1C]/10 rounded-[5px] p-12 text-center space-y-3">
            <p className="font-editorial text-3xl text-[#1C1C1C]">No matching dishes found</p>
            <p className="text-sm text-[#1C1C1C]/70">
              Try switching your dietary filter or clearing your search query.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setDietary('all');
                setSearchQuery('');
              }}
              className="mt-2 bg-[#1C1C1C] text-[#F7F3EB] text-xs font-semibold uppercase tracking-[0.16em] px-5 py-2.5 rounded-[5px] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const activeSize: PizzaSize = selectedSizes[item.id] ?? '16"';
              const activePrice = item.prices ? item.prices[activeSize] : item.price ?? 0;
              const isAdded = justAddedId === item.id;
              const dietaryLabel =
                item.dietary === 'eggetarian'
                  ? 'Contains Egg'
                  : item.dietary === 'vegan-friendly'
                    ? '100% Veg · Vegan Option'
                    : '100% Vegetarian';

              return (
                <article
                  key={item.id}
                  className="bg-white/80 border border-[#1C1C1C]/12 rounded-[5px] overflow-hidden flex flex-col justify-between hover:border-[#1C1C1C]/30 transition-colors"
                >
                  <div>
                    {item.image && (
                      <div className="aspect-[4/3] overflow-hidden bg-[#ECE6D8] border-b border-[#1C1C1C]/10">
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${item.imageFocus ?? 'object-center'}`}
                        />
                      </div>
                    )}

                    <div className="p-6 pb-0">
                      <div className="flex items-center justify-between gap-2 text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                        <span
                          className={`truncate ${
                            item.specialtyBadge
                              ? 'text-[#D9381E]'
                              : item.dietary === 'eggetarian'
                                ? 'text-[#B65B15]'
                                : 'text-[#2E5A36]'
                          }`}
                        >
                          {item.specialtyBadge ?? dietaryLabel}
                        </span>
                        <span className="text-[#1C1C1C]/50 shrink-0">
                          {item.specialtyBadge ? dietaryLabel : item.category}
                        </span>
                      </div>

                      <div className="flex items-baseline justify-between gap-3 mt-2">
                        <h3 className="font-editorial text-[27px] leading-tight font-medium text-[#1C1C1C]">
                          {item.name}
                        </h3>
                        <span className="text-base font-bold text-[#1C1C1C] tabular-nums shrink-0">
                          ₹{activePrice}
                        </span>
                      </div>

                      <p className="text-sm text-[#1C1C1C]/75 mt-2.5 leading-relaxed">
                        {item.description}
                      </p>
                      {item.sauceNote && (
                        <p className="text-xs text-[#2E5A36] mt-2 font-medium">{item.sauceNote}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3 p-6 pt-3 mt-4 border-t border-[#1C1C1C]/10">
                    {/* Size Selector for 12"/16"/20" pizzas */}
                    {item.prices && (
                      <div className="grid grid-cols-3 gap-1.5" role="group" aria-label={`Select size for ${item.name}`}>
                        {(['12"', '16"', '20"'] as PizzaSize[]).map((sz) => {
                          const selected = activeSize === sz;
                          return (
                            <button
                              key={sz}
                              type="button"
                              onClick={() =>
                                setSelectedSizes((prev) => ({ ...prev, [item.id]: sz }))
                              }
                              className={`py-1.5 px-2 text-xs font-semibold rounded-[4px] border transition-colors cursor-pointer tabular-nums ${
                                selected
                                  ? 'bg-[#1C1C1C] text-[#F7F3EB] border-[#1C1C1C]'
                                  : 'bg-[#F7F3EB] text-[#1C1C1C]/75 border-[#1C1C1C]/15 hover:border-[#1C1C1C]/40'
                              }`}
                            >
                              {sz} · ₹{item.prices![sz]}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Pasta Shape Selector */}
                    {item.category === 'Artisanal Pastas' && (
                      <div className="grid grid-cols-3 gap-1.5">
                        {PASTA_SHAPES.map((shape) => {
                          const curr = selectedPastas[item.id] ?? PASTA_SHAPES[0];
                          const selected = curr === shape;
                          return (
                            <button
                              key={shape}
                              type="button"
                              onClick={() =>
                                setSelectedPastas((prev) => ({ ...prev, [item.id]: shape }))
                              }
                              className={`py-1.5 px-2 text-xs font-semibold rounded-[4px] border transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-[#1C1C1C] text-[#F7F3EB] border-[#1C1C1C]'
                                  : 'bg-[#F7F3EB] text-[#1C1C1C]/75 border-[#1C1C1C]/15'
                              }`}
                            >
                              {shape}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => handleAddItem(item)}
                      className={`w-full inline-flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] py-2.5 px-4 rounded-[5px] transition-colors cursor-pointer ${
                        isAdded
                          ? 'bg-[#2E5A36] text-[#F7F3EB]'
                          : 'bg-[#D9381E] hover:bg-[#B62C15] text-[#F7F3EB]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Added to Bag</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {item.weekendOnly && !weekendStatus.isOpenToday
                              ? `Pre-order Friday · ₹${activePrice}`
                              : `Add to Direct Order · ₹${activePrice}`}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
