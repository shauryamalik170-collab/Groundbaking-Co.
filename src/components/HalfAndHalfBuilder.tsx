import React, { useMemo, useState } from 'react';
import { MENU_ITEMS, type MenuItem, type OutletId, type PizzaSize } from '../data/gbcData';
import { calculateHalfAndHalfPrice, type CartItem } from '../utils/pizzaLogic';

interface HalfAndHalfBuilderProps {
  outlet: OutletId;
  initialSize?: PizzaSize;
  onAddToCart: (item: CartItem) => void;
}

export const HalfAndHalfBuilder: React.FC<HalfAndHalfBuilderProps> = ({
  outlet,
  initialSize = '20"',
  onAddToCart,
}) => {
  const [size, setSize] = useState<'16"' | '20"'>(initialSize === '16"' ? '16"' : '20"');

  const eligiblePizzas = useMemo(
    () => MENU_ITEMS.filter((item) => item.halfEligible && item.availableOutlets.includes(outlet)),
    [outlet]
  );

  const [leftId, setLeftId] = useState<string>('ny-the-works');
  const [rightId, setRightId] = useState<string>('gourmet-5-cheese');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const leftPizza: MenuItem =
    eligiblePizzas.find((p) => p.id === leftId) ?? eligiblePizzas[0];
  const rightPizza: MenuItem =
    eligiblePizzas.find((p) => p.id === rightId) ?? eligiblePizzas[1] ?? eligiblePizzas[0];

  const halfPrice = useMemo(
    () => calculateHalfAndHalfPrice(leftPizza, rightPizza, size),
    [leftPizza, rightPizza, size]
  );

  const combinedDietary =
    leftPizza.dietary === 'eggetarian' || rightPizza.dietary === 'eggetarian'
      ? 'eggetarian'
      : 'veg';

  const handleAdd = () => {
    onAddToCart({
      cartKey: `half-${size}-${leftPizza.id}-${rightPizza.id}`,
      title: `Half & Half (${size})`,
      subtitle: `${leftPizza.name} / ${rightPizza.name}`,
      unitPrice: halfPrice,
      quantity: 1,
      dietary: combinedDietary,
      image: leftPizza.image,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div
      id="half-and-half-builder"
      className="bg-[#ECE6D8] border border-[#1C1C1C]/15 rounded-[5px] p-6 md:p-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Split Pizza Preview */}
        <div className="lg:col-span-4 flex flex-col items-center text-center">
          <svg
            viewBox="0 0 220 220"
            className="w-44 h-44 drop-shadow-sm"
            role="img"
            aria-label={`Half and half ${size} pizza: ${leftPizza.name} and ${rightPizza.name}`}
          >
            <circle cx="110" cy="110" r="104" fill="#C98B45" stroke="#8C541B" strokeWidth="3" />
            {/* Left Half */}
            <path d="M110,16 A94,94 0 0,0 110,204 Z" fill="#D9381E" />
            <path d="M110,24 A86,86 0 0,0 110,196 Z" fill="#F6DFAC" />
            {/* Right Half */}
            <path d="M110,16 A94,94 0 0,1 110,204 Z" fill="#B82C16" />
            <path d="M110,24 A86,86 0 0,1 110,196 Z" fill="#EDD092" />
            {/* Center Split Line */}
            <line x1="110" y1="16" x2="110" y2="204" stroke="#1C1C1C" strokeWidth="1.5" strokeDasharray="4 3" />
            {/* Garnish dots */}
            <circle cx="72" cy="82" r="5" fill="#2E5A36" />
            <circle cx="66" cy="134" r="5" fill="#2E5A36" />
            <circle cx="148" cy="86" r="5" fill="#D9381E" />
            <circle cx="152" cy="138" r="5" fill="#D9381E" />
          </svg>
          <p className="mt-3 text-xs text-[#1C1C1C]/75 font-medium">
            {leftPizza.name} · {rightPizza.name}
          </p>
        </div>

        {/* Builder Controls */}
        <div className="lg:col-span-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2E5A36]">
                16&quot; &amp; 20&quot; Exclusive Feature
              </p>
              <h2 className="font-editorial text-[32px] leading-tight font-medium text-[#1C1C1C]">
                Half-and-Half Pizza Builder
              </h2>
            </div>

            <div className="inline-flex rounded-[5px] border border-[#1C1C1C]/15 bg-[#F7F3EB] p-1">
              {(['16"', '20"'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSize(sz)}
                  className={`px-4 py-2 text-xs font-semibold rounded-[4px] transition-colors cursor-pointer tabular-nums ${
                    size === sz
                      ? 'bg-[#1C1C1C] text-[#F7F3EB]'
                      : 'text-[#1C1C1C]/75 hover:text-[#1C1C1C]'
                  }`}
                >
                  {sz} ({sz === '16"' ? '8 Slices' : '10 Slices'})
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="left-half-select"
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1C1C1C]/75 mb-1.5"
              >
                Left Half Flavour
              </label>
              <select
                id="left-half-select"
                value={leftPizza.id}
                onChange={(e) => setLeftId(e.target.value)}
                className="w-full bg-[#F7F3EB] border border-[#1C1C1C]/20 rounded-[5px] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:outline-none focus:border-[#D9381E]"
              >
                {eligiblePizzas.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} (₹{p.prices?.[size]})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="right-half-select"
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1C1C1C]/75 mb-1.5"
              >
                Right Half Flavour
              </label>
              <select
                id="right-half-select"
                value={rightPizza.id}
                onChange={(e) => setRightId(e.target.value)}
                className="w-full bg-[#F7F3EB] border border-[#1C1C1C]/20 rounded-[5px] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:outline-none focus:border-[#D9381E]"
              >
                {eligiblePizzas.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} (₹{p.prices?.[size]})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#1C1C1C]/10">
            <div>
              <p className="text-xs text-[#1C1C1C]/65">Half &amp; Half Direct Price</p>
              <p className="font-editorial text-3xl font-semibold text-[#1C1C1C] tabular-nums">
                ₹{halfPrice}
              </p>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="bg-[#D9381E] hover:bg-[#B62C15] text-[#F7F3EB] text-[12px] font-semibold uppercase tracking-[0.16em] px-6 py-3.5 rounded-[5px] transition-colors cursor-pointer"
            >
              {addedFeedback ? 'Added to Bag!' : `Add ${size} Half & Half · ₹${halfPrice}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
