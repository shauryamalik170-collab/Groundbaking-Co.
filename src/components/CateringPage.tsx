import React, { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CATERING_PACKAGES, OUTLETS, type OutletId } from '../data/gbcData';
import { recommendPartyBoxes, validateCateringInquiry } from '../utils/pizzaLogic';
import { RevealSection } from './RevealSection';

export const CateringPage: React.FC = () => {
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState<number>(18);
  const [outletPreference, setOutletPreference] = useState<OutletId>('vijay-nagar');
  const [packageType, setPackageType] = useState<string>(CATERING_PACKAGES[0].title);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const recommended = useMemo(() => recommendPartyBoxes(guestCount), [guestCount]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateCateringInquiry({
      contactName,
      phone,
      email,
      eventDate,
      guestCount,
      outletPreference,
      packageType,
      notes,
    });
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setSubmittedRef(`PARTY-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div className="pb-20">
      <RevealSection immediate className="pt-12 pb-12 border-b border-[#1C1C1C]/10">
        <div className="max-w-[1140px] mx-auto px-6 md:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2E5A36]">
            House Parties · Birthdays · Corporate Lunches
          </p>
          <h1 className="font-editorial text-[42px] md:text-[56px] font-medium leading-[1.04] tracking-[-0.02em] text-[#1C1C1C] mt-3 max-w-[20ch]">
            Catering &amp; 20&quot; Monster Party Boxes
          </h1>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#1C1C1C]/80 max-w-[60ch]">
            Every 20&quot; Giant GBC Monster cuts into 10 foldable New York slices and feeds 6–8 guests. Tell us your guest count and our Indore kitchens will plan oven-timed pizza drops, garlic bread trays, and baked cheesecake platters.
          </p>
        </div>
      </RevealSection>

      <RevealSection className="py-12 md:py-16">
        <div className="max-w-[1140px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Live Party Estimator & Packages */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#ECE6D8] border border-[#1C1C1C]/12 rounded-[5px] p-6 space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D9381E]">
                Recommended Spread For {guestCount || 8} Guests
              </p>
              <div className="grid grid-cols-3 gap-3 text-center pt-2">
                <div className="bg-[#F7F3EB] rounded-[4px] p-3 border border-[#1C1C1C]/10">
                  <p className="font-editorial text-3xl font-semibold text-[#1C1C1C] tabular-nums">
                    {recommended.giantPies20}
                  </p>
                  <p className="text-[11px] text-[#1C1C1C]/70 mt-1">20&quot; NY Pies</p>
                </div>
                <div className="bg-[#F7F3EB] rounded-[4px] p-3 border border-[#1C1C1C]/10">
                  <p className="font-editorial text-3xl font-semibold text-[#1C1C1C] tabular-nums">
                    {recommended.garlicBreadTrays}
                  </p>
                  <p className="text-[11px] text-[#1C1C1C]/70 mt-1">Bread Trays</p>
                </div>
                <div className="bg-[#F7F3EB] rounded-[4px] p-3 border border-[#1C1C1C]/10">
                  <p className="font-editorial text-3xl font-semibold text-[#1C1C1C] tabular-nums">
                    {recommended.cheesecakePlatters}
                  </p>
                  <p className="text-[11px] text-[#1C1C1C]/70 mt-1">Cheesecake Boxes</p>
                </div>
              </div>
              <p className="text-xs text-[#1C1C1C]/70 leading-relaxed">
                All 20&quot; party pies can be ordered Half &amp; Half so vegetarian, Jain/no-onion-garlic, and spice-loving guests eat together happily.
              </p>
            </div>

            <div className="space-y-3">
              {CATERING_PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className="bg-white/75 border border-[#1C1C1C]/10 rounded-[5px] p-4"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2E5A36]">
                    {pkg.dateLabel}
                  </p>
                  <h2 className="font-editorial text-2xl font-medium text-[#1C1C1C] mt-0.5">
                    {pkg.title}
                  </h2>
                  <p className="text-xs text-[#1C1C1C]/75 mt-1 leading-relaxed">
                    {pkg.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7">
            {submittedRef ? (
              <div className="bg-white/90 border border-[#2E5A36]/30 rounded-[5px] p-8 md:p-10 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#2E5A36] mx-auto" aria-hidden="true" />
                <h2 className="font-editorial text-4xl font-medium text-[#1C1C1C]">
                  Party Inquiry #{submittedRef} Sent
                </h2>
                <p className="text-sm text-[#1C1C1C]/80 max-w-[46ch] mx-auto leading-relaxed">
                  Thank you, {contactName}. Our {outletPreference === 'vijay-nagar' ? 'Vijay Nagar' : 'Greater Brajeshwari'} catering lead will call you on{' '}
                  <strong className="tabular-nums">{phone}</strong> within 2 hours to lock in flavours and oven timing for{' '}
                  <strong className="tabular-nums">{guestCount} guests</strong> on {eventDate}.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="bg-[#1C1C1C] text-[#F7F3EB] text-xs font-semibold uppercase tracking-[0.16em] px-6 py-3 rounded-[5px] cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white/85 border border-[#1C1C1C]/12 rounded-[5px] p-6 md:p-8 space-y-5"
              >
                <h2 className="font-editorial text-3xl font-medium text-[#1C1C1C]">
                  Request a Party Quote
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cat-name" className="block text-xs font-semibold mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="cat-name"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Full name"
                      className="w-full bg-[#F7F3EB] border border-[#1C1C1C]/20 rounded-[5px] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#D9381E]"
                    />
                    {errors.contactName && (
                      <p className="text-xs text-[#D9381E] mt-1">{errors.contactName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="cat-phone" className="block text-xs font-semibold mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="cat-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98..."
                      className="w-full bg-[#F7F3EB] border border-[#1C1C1C]/20 rounded-[5px] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#D9381E]"
                    />
                    {errors.phone && <p className="text-xs text-[#D9381E] mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cat-email" className="block text-xs font-semibold mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="cat-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-[#F7F3EB] border border-[#1C1C1C]/20 rounded-[5px] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#D9381E]"
                    />
                    {errors.email && <p className="text-xs text-[#D9381E] mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="cat-date" className="block text-xs font-semibold mb-1.5">
                      Event Date
                    </label>
                    <input
                      id="cat-date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full bg-[#F7F3EB] border border-[#1C1C1C]/20 rounded-[5px] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#D9381E]"
                    />
                    {errors.eventDate && (
                      <p className="text-xs text-[#D9381E] mt-1">{errors.eventDate}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="cat-guests" className="block text-xs font-semibold mb-1.5">
                      Expected Guests (min. 8)
                    </label>
                    <input
                      id="cat-guests"
                      type="number"
                      min={8}
                      max={300}
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="w-full bg-[#F7F3EB] border border-[#1C1C1C]/20 rounded-[5px] px-3.5 py-2.5 text-sm tabular-nums focus:outline-none focus:border-[#D9381E]"
                    />
                    {errors.guestCount && (
                      <p className="text-xs text-[#D9381E] mt-1">{errors.guestCount}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="cat-outlet" className="block text-xs font-semibold mb-1.5">
                      Preferred Kitchen
                    </label>
                    <select
                      id="cat-outlet"
                      value={outletPreference}
                      onChange={(e) => setOutletPreference(e.target.value as OutletId)}
                      className="w-full bg-[#F7F3EB] border border-[#1C1C1C]/20 rounded-[5px] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#D9381E]"
                    >
                      {OUTLETS.map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="cat-package" className="block text-xs font-semibold mb-1.5">
                    Package Focus
                  </label>
                  <select
                    id="cat-package"
                    value={packageType}
                    onChange={(e) => setPackageType(e.target.value)}
                    className="w-full bg-[#F7F3EB] border border-[#1C1C1C]/20 rounded-[5px] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#D9381E]"
                  >
                    {CATERING_PACKAGES.map((pkg) => (
                      <option key={pkg.id} value={pkg.title}>
                        {pkg.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="cat-notes" className="block text-xs font-semibold mb-1.5">
                    Flavour Preferences &amp; Dietary Notes
                  </label>
                  <textarea
                    id="cat-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. 3 Half & Half 20-inch pies, 100% pure veg / no-onion-garlic preference, cheesecake platter..."
                    className="w-full bg-[#F7F3EB] border border-[#1C1C1C]/20 rounded-[5px] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#D9381E]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#D9381E] hover:bg-[#B62C15] text-[#F7F3EB] text-xs font-semibold uppercase tracking-[0.18em] py-4 px-6 rounded-[5px] transition-colors cursor-pointer"
                >
                  Send Party Catering Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </RevealSection>
    </div>
  );
};
