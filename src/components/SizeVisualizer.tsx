import React, { useState } from 'react';
import { SIZE_SPECS, type PizzaSize } from '../data/gbcData';

interface SizeVisualizerProps {
  onSelectSizeAction: (size: PizzaSize) => void;
}

export const SizeVisualizer: React.FC<SizeVisualizerProps> = ({ onSelectSizeAction }) => {
  const [selectedSize, setSelectedSize] = useState<PizzaSize>('20"');
  const activeSpec = SIZE_SPECS.find((s) => s.size === selectedSize) ?? SIZE_SPECS[2];

  const diameterPx = selectedSize === '12"' ? 156 : selectedSize === '16"' ? 204 : 256;
  const sliceCount = activeSpec.slices;
  const sliceAngles = Array.from({ length: sliceCount }, (_, idx) => (360 / sliceCount) * idx);

  return (
    <div className="bg-[#ECE6D8]/70 border border-[#1C1C1C]/10 rounded-[5px] p-6 md:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Interactive Concentric Pizza Scale SVG */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center py-4">
          <div className="relative w-[276px] h-[276px] flex items-center justify-center">
            {/* Reference rings for 20" & 16" */}
            <div
              className="absolute rounded-full border border-dashed border-[#1C1C1C]/20"
              style={{ width: 256, height: 256 }}
              aria-hidden="true"
            />
            <div
              className="absolute rounded-full border border-dashed border-[#1C1C1C]/15"
              style={{ width: 204, height: 204 }}
              aria-hidden="true"
            />
            <svg
              viewBox="0 0 260 260"
              style={{ width: diameterPx, height: diameterPx }}
              className="transition-all duration-300 ease-out drop-shadow-sm"
              role="img"
              aria-label={`${activeSpec.title} pizza diagram with ${sliceCount} slices`}
            >
              <circle cx="130" cy="130" r="124" fill="#D49B54" stroke="#9E682B" strokeWidth="4" />
              <circle cx="130" cy="130" r="112" fill="#D9381E" />
              <circle cx="130" cy="130" r="106" fill="#F5DFB0" />
              {/* Half-and-Half split shading when 16" or 20" */}
              {activeSpec.halfAndHalf && (
                <path
                  d="M130,24 A106,106 0 0,1 130,236 Z"
                  fill="#E8C27A"
                  fillOpacity="0.45"
                />
              )}
              {/* Slice lines */}
              {sliceAngles.map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const x2 = 130 + 112 * Math.cos(rad);
                const y2 = 130 + 112 * Math.sin(rad);
                return (
                  <line
                    key={deg}
                    x1="130"
                    y1="130"
                    x2={x2}
                    y2={y2}
                    stroke="#8C541B"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                  />
                );
              })}
              {/* Basil garnish dots */}
              <circle cx="95" cy="95" r="5" fill="#2E5A36" />
              <circle cx="165" cy="100" r="5" fill="#2E5A36" />
              <circle cx="105" cy="165" r="5" fill="#2E5A36" />
              <circle cx="160" cy="160" r="5" fill="#2E5A36" />
            </svg>
          </div>
          <p className="mt-3 text-xs text-[#1C1C1C]/70 tabular-nums">
            Visualizing {activeSpec.size} diameter · {activeSpec.slices} New York foldable slices
          </p>
        </div>

        {/* Size Selector Cards */}
        <div className="lg:col-span-7 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="tablist" aria-label="Pizza sizes">
            {SIZE_SPECS.map((spec) => {
              const active = spec.size === selectedSize;
              return (
                <button
                  key={spec.size}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedSize(spec.size)}
                  className={`text-left p-4 rounded-[5px] border transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#1C1C1C] text-[#F7F3EB] border-[#1C1C1C]'
                      : 'bg-[#F7F3EB] text-[#1C1C1C] border-[#1C1C1C]/15 hover:border-[#1C1C1C]/40'
                  }`}
                >
                  <p className="font-editorial text-2xl font-semibold tabular-nums">{spec.size}</p>
                  <p className={`text-xs mt-1 font-medium ${active ? 'text-[#F7F3EB]/85' : 'text-[#1C1C1C]/75'}`}>
                    {spec.slices} Slices · {spec.feeds}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="pt-2 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-editorial text-3xl text-[#1C1C1C] font-medium">
                {activeSpec.title}
              </h3>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2E5A36]">
                {activeSpec.tag}
              </span>
            </div>
            <p className="text-sm text-[#1C1C1C]/80 leading-relaxed max-w-[58ch]">
              {activeSpec.description}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectSizeAction(selectedSize)}
                className="bg-[#D9381E] hover:bg-[#B62C15] text-[#F7F3EB] text-[12px] font-semibold uppercase tracking-[0.16em] px-5 py-3 rounded-[5px] transition-colors cursor-pointer whitespace-nowrap"
              >
                {activeSpec.halfAndHalf ? `Build ${activeSpec.size} Half & Half` : `Order ${activeSpec.size} Regular`}
              </button>
              <span className="text-xs text-[#1C1C1C]/65 tabular-nums">
                {activeSpec.halfAndHalf
                  ? 'Half-and-Half unlocked · Pair any 2 flavours'
                  : 'Single-flavour pie · Switch to 16" or 20" for Half & Half'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
