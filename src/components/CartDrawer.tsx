import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { OUTLETS, type OutletId } from '../data/gbcData';
import {
  calculateOrderTotals,
  validateDirectOrderForm,
  type CartItem,
} from '../utils/pizzaLogic';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  outlet: OutletId;
  onChangeOutlet: (outlet: OutletId) => void;
  items: CartItem[];
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  outlet,
  onChangeOutlet,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [fulfillment, setFulfillment] = useState<'pickup' | 'dine-in' | 'local-delivery'>('pickup');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  if (!isOpen) return null;

  const totals = calculateOrderTotals(items);
  const outletInfo = OUTLETS.find((o) => o.id === outlet) ?? OUTLETS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateDirectOrderForm({
      customerName,
      phone,
      fulfillment,
      address,
      notes,
    });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    const orderCode = `GBC-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrderId(orderCode);
    onClearCart();
  };

  const resetAndClose = () => {
    setConfirmedOrderId(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Direct Order Bag"
    >
      <div className="w-full max-w-md bg-[#F7F3EB] text-[#1C1C1C] h-full flex flex-col shadow-2xl border-l border-[#1C1C1C]/15">
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#1C1C1C]/12 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E5A36]">
              Direct Kitchen Order
            </p>
            <h2 className="font-editorial text-3xl font-medium text-[#1C1C1C]">Your Order Bag</h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close order bag"
            className="w-10 h-10 rounded-full hover:bg-[#1C1C1C]/8 inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {confirmedOrderId ? (
            <div className="bg-white/85 border border-[#2E5A36]/30 rounded-[5px] p-6 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#2E5A36] mx-auto" aria-hidden="true" />
              <h3 className="font-editorial text-3xl font-medium text-[#1C1C1C]">
                Order #{confirmedOrderId} Received
              </h3>
              <p className="text-sm text-[#1C1C1C]/80 leading-relaxed">
                Thank you, {customerName}. Our {outletInfo.shortName} kitchen is stretching your dough fresh for{' '}
                <strong>{fulfillment === 'local-delivery' ? 'Indore Direct Delivery' : fulfillment === 'dine-in' ? 'Hot Table Service' : 'Express Pickup'}</strong>.
              </p>
              <p className="text-xs text-[#1C1C1C]/65 tabular-nums">
                Estimated oven time: 20–25 minutes · Direct helpline: {outletInfo.phones[0]}
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full bg-[#1C1C1C] text-[#F7F3EB] text-xs font-semibold uppercase tracking-[0.16em] py-3 rounded-[5px] cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="font-editorial text-3xl text-[#1C1C1C]">Your bag is empty</p>
              <p className="text-sm text-[#1C1C1C]/65">
                Add a 12&quot;, 16&quot;, or 20&quot; New York pie, weekend Neapolitan sourdough, or baked cheesecake to order direct.
              </p>
            </div>
          ) : (
            <>
              {/* Outlet Selector */}
              <div className="bg-[#ECE6D8] rounded-[5px] p-3.5 space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1C1C1C]/70">
                  Kitchen Outlet
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {OUTLETS.map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => onChangeOutlet(o.id)}
                      className={`py-2 px-3 text-xs font-semibold rounded-[4px] border cursor-pointer ${
                        outlet === o.id
                          ? 'bg-[#1C1C1C] text-[#F7F3EB] border-[#1C1C1C]'
                          : 'bg-[#F7F3EB] text-[#1C1C1C]/75 border-[#1C1C1C]/15'
                      }`}
                    >
                      {o.shortName}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cart Line Items */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.cartKey}
                    className="bg-white/80 border border-[#1C1C1C]/10 rounded-[5px] p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-editorial text-xl font-medium text-[#1C1C1C] truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#1C1C1C]/65 truncate">{item.subtitle}</p>
                      <p className="text-xs font-semibold text-[#1C1C1C] mt-1 tabular-nums">
                        ₹{item.unitPrice * item.quantity}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.cartKey, -1)}
                        aria-label={`Decrease quantity of ${item.title}`}
                        className="w-8 h-8 rounded-[4px] border border-[#1C1C1C]/20 inline-flex items-center justify-center hover:bg-[#1C1C1C]/5 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.cartKey, 1)}
                        aria-label={`Increase quantity of ${item.title}`}
                        className="w-8 h-8 rounded-[4px] border border-[#1C1C1C]/20 inline-flex items-center justify-center hover:bg-[#1C1C1C]/5 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        aria-label={`Remove ${item.title}`}
                        className="w-8 h-8 rounded-[4px] text-[#D9381E] hover:bg-[#D9381E]/10 inline-flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals & Savings */}
              <div className="bg-[#E6EBE3] border border-[#2E5A36]/20 rounded-[5px] p-4 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#1C1C1C]/75">Subtotal ({totals.itemCount} items)</span>
                  <span className="font-semibold tabular-nums">₹{totals.subtotal}</span>
                </div>
                <div className="flex justify-between text-[#2E5A36] font-semibold">
                  <span>Direct Ordering Savings (~15% vs apps)</span>
                  <span className="tabular-nums">- ₹{totals.directSavings} saved</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1C1C1C]/75">Oven Box Packaging</span>
                  <span className="tabular-nums">₹{totals.packagingFee}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1C1C1C]/75">GST (5%)</span>
                  <span className="tabular-nums">₹{totals.gst}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#1C1C1C]/15 text-base font-bold text-[#1C1C1C]">
                  <span>Total Payable</span>
                  <span className="tabular-nums">₹{totals.total}</span>
                </div>
              </div>

              {/* Direct Checkout Form */}
              <form id="direct-order-form" onSubmit={handleSubmit} className="space-y-3" noValidate>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C1C1C]/70">
                  Fulfillment Details
                </p>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'pickup' as const, label: 'Pickup' },
                    { id: 'dine-in' as const, label: 'Dine-In' },
                    { id: 'local-delivery' as const, label: 'Delivery' },
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setFulfillment(mode.id)}
                      className={`py-2 text-xs font-semibold rounded-[4px] border cursor-pointer ${
                        fulfillment === mode.id
                          ? 'bg-[#2E5A36] text-[#F7F3EB] border-[#2E5A36]'
                          : 'bg-white/80 text-[#1C1C1C]/80 border-[#1C1C1C]/15'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>

                <div>
                  <label htmlFor="order-name" className="block text-xs font-medium mb-1">
                    Full Name
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Kabir Sharma"
                    className="w-full bg-white border border-[#1C1C1C]/20 rounded-[5px] px-3 py-2 text-sm focus:outline-none focus:border-[#D9381E]"
                  />
                  {errors.customerName && (
                    <p className="text-xs text-[#D9381E] mt-1">{errors.customerName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="order-phone" className="block text-xs font-medium mb-1">
                    Mobile Number
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full bg-white border border-[#1C1C1C]/20 rounded-[5px] px-3 py-2 text-sm focus:outline-none focus:border-[#D9381E]"
                  />
                  {errors.phone && <p className="text-xs text-[#D9381E] mt-1">{errors.phone}</p>}
                </div>

                {fulfillment === 'local-delivery' && (
                  <div>
                    <label htmlFor="order-address" className="block text-xs font-medium mb-1">
                      Indore Delivery Address
                    </label>
                    <textarea
                      id="order-address"
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / Flat No., Scheme / Colony, Indore"
                      className="w-full bg-white border border-[#1C1C1C]/20 rounded-[5px] px-3 py-2 text-sm focus:outline-none focus:border-[#D9381E]"
                    />
                    {errors.address && (
                      <p className="text-xs text-[#D9381E] mt-1">{errors.address}</p>
                    )}
                  </div>
                )}

                <div>
                  <label htmlFor="order-notes" className="block text-xs font-medium mb-1">
                    Kitchen Notes (Optional)
                  </label>
                  <input
                    id="order-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Extra crispy crust, vegan mozzarella swap..."
                    className="w-full bg-white border border-[#1C1C1C]/20 rounded-[5px] px-3 py-2 text-sm focus:outline-none focus:border-[#D9381E]"
                  />
                </div>
              </form>
            </>
          )}
        </div>

        {/* Sticky Checkout Button */}
        {items.length > 0 && !confirmedOrderId && (
          <div className="p-6 border-t border-[#1C1C1C]/12 bg-[#F7F3EB]">
            <button
              type="submit"
              form="direct-order-form"
              className="w-full bg-[#D9381E] hover:bg-[#B62C15] text-[#F7F3EB] text-xs font-semibold uppercase tracking-[0.18em] py-3.5 px-6 rounded-[5px] transition-colors cursor-pointer tabular-nums"
            >
              Confirm Direct Order · ₹{totals.total}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
