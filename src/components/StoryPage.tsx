import React from 'react';
import { IMAGES, SEVEN_CHEESES, type PageId } from '../data/gbcData';
import { RevealSection } from './RevealSection';

interface StoryPageProps {
  onNavigate: (page: PageId) => void;
}

export const StoryPage: React.FC<StoryPageProps> = ({ onNavigate }) => {
  return (
    <div className="pb-20">
      {/* Editorial Intro */}
      <RevealSection immediate className="pt-12 pb-16 border-b border-[#1C1C1C]/10">
        <div className="max-w-[1140px] mx-auto px-6 md:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2E5A36]">
            Our Story &amp; Craft · Indore
          </p>
          <h1 className="font-editorial text-[42px] md:text-[58px] font-medium leading-[1.04] tracking-[-0.02em] text-[#1C1C1C] mt-3 max-w-[20ch]">
            00 Flour, Zero Fillers, and Seven Real Cheeses.
          </h1>
          <p className="mt-5 font-editorial text-[21px] leading-[1.55] text-[#1C1C1C]/80 max-w-[62ch]">
            When we opened The Groundbaking Co. in Vijay Nagar, our rule was simple: never take shortcuts with dough, never mask bright tomatoes behind fillers, and never settle for generic processed cheese blends.
          </p>
        </div>
      </RevealSection>

      {/* Pillar 1 & 2 Split */}
      <RevealSection className="py-16 md:py-20">
        <div className="max-w-[1140px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D9381E]">
                01. Daily Cold Fermentation
              </p>
              <h2 className="font-editorial text-[36px] font-medium text-[#1C1C1C] mt-2">
                Imported 00 Flour &amp; Cast-Iron Deck Ovens
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#1C1C1C]/80 mt-3">
                Every morning starts with finely milled Italian-style 00 flour, filtered water, sea salt, and slow cold fermentation. That patience creates a 12&quot;, 16&quot;, or 20&quot; New York crust that holds a crisp snap underneath and folds cleanly without flopping—while our Friday–Sunday sourdough Neapolitan batch rises naturally for 48 hours.
              </p>
            </div>

            <div className="pt-6 border-t border-[#1C1C1C]/12">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2E5A36]">
                02. Pure Tomato Acidity
              </p>
              <h2 className="font-editorial text-[36px] font-medium text-[#1C1C1C] mt-2">
                No Onion, No Garlic Fresh Herb Sauce
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#1C1C1C]/80 mt-3">
                Unlike heavy commercial sauces packed with sugar, starch, onion, and garlic paste, our signature red base is crushed vine-ripened tomatoes seasoned lightly with sea salt, olive oil, oregano, and sweet basil. The result is clean, vibrant acidity that lets every topping and cheese shine—and welcomes Jain-friendly &amp; family tables effortlessly.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-[5px] overflow-hidden border border-[#1C1C1C]/12">
              <img
                src={IMAGES.igOvenPestoPaneer}
                alt="Freshly baked pesto paneer pizza inside the stone deck oven at The Groundbaking Co."
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover object-top"
              />
            </div>
            <div className="rounded-[5px] overflow-hidden border border-[#1C1C1C]/12">
              <img
                src={IMAGES.igDiningFriends}
                alt="Guests enjoying hand-stretched thin crust slices by the red-and-white tiled counter at The Groundbaking Co."
                referrerPolicy="no-referrer"
                className="w-full aspect-[16/10] object-cover object-top"
              />
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Pillar 3: Seven Artisanal Cheeses */}
      <RevealSection className="bg-[#E6EBE3] py-16 md:py-24">
        <div className="max-w-[1140px] mx-auto px-6 md:px-10">
          <div className="max-w-[60ch]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2E5A36]">
              03. The Cheese Pantry
            </p>
            <h2 className="font-editorial text-[40px] md:text-[50px] font-medium leading-[1.06] text-[#1C1C1C] mt-2">
              Why We Use Seven Artisanal Cheeses
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#1C1C1C]/80 mt-3">
              Generic liquid cheese sauces and single-block substitutes flatten flavour. Each of these seven cheeses brings a specific melt, stretch, saltiness, or caramelisation to our pies.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SEVEN_CHEESES.map((cheese, idx) => (
              <article
                key={cheese.name}
                className="bg-[#F7F3EB] border border-[#1C1C1C]/10 rounded-[5px] p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D9381E] tabular-nums">
                    0{idx + 1} · {cheese.origin}
                  </p>
                  <h3 className="font-editorial text-[26px] font-medium text-[#1C1C1C] mt-1.5">
                    {cheese.name}
                  </h3>
                  <p className="text-sm text-[#1C1C1C]/75 mt-2 leading-relaxed">{cheese.role}</p>
                </div>
              </article>
            ))}

            <div className="bg-[#1C1C1C] text-[#F7F3EB] rounded-[5px] p-6 flex flex-col justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#F7F3EB]/65 font-semibold">
                  Taste All Seven
                </p>
                <h3 className="font-editorial text-[28px] font-medium mt-1.5">
                  Try 5 Cheese or Pizza Bianca
                </h3>
                <p className="text-xs text-[#F7F3EB]/75 mt-2 leading-relaxed">
                  Available in 12&quot;, 16&quot;, and 20&quot; NY thin crust or Half &amp; Half across both Indore outlets.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="bg-[#D9381E] hover:bg-[#B62C15] text-[#F7F3EB] text-[11px] font-semibold uppercase tracking-[0.16em] py-3 px-4 rounded-[5px] transition-colors cursor-pointer"
              >
                Order Direct Now
              </button>
            </div>
          </div>
        </div>
      </RevealSection>
    </div>
  );
};
