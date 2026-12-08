import type { DietaryTag, MenuCategory, MenuItem, OutletId, PizzaSize } from '../data/gbcData';

export interface CartItem {
  cartKey: string;
  title: string;
  subtitle: string;
  unitPrice: number;
  quantity: number;
  dietary: DietaryTag;
  image?: string;
}

export interface WeekendStatus {
  isOpenToday: boolean;
  statusLabel: string;
  detailLabel: string;
  dayName: string;
}

export interface OutletOpenStatus {
  isOpen: boolean;
  label: string;
}

export interface OrderTotals {
  subtotal: number;
  directSavings: number;
  packagingFee: number;
  gst: number;
  total: number;
  itemCount: number;
}

export interface DirectOrderFormInput {
  customerName: string;
  phone: string;
  fulfillment: 'pickup' | 'dine-in' | 'local-delivery';
  address?: string;
  notes?: string;
}

export interface CateringFormInput {
  contactName: string;
  phone: string;
  email: string;
  eventDate: string;
  guestCount: number;
  outletPreference: OutletId;
  packageType: string;
  notes: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

/**
 * Returns Friday (5), Saturday (6), Sunday (0) availability in IST (UTC+5:30).
 */
export function getWeekendNeapolitanStatus(now: Date = new Date()): WeekendStatus {
  const istMs = now.getTime() + 5.5 * 60 * 60 * 1000;
  const istDate = new Date(istMs);
  const day = istDate.getUTCDay();
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayName = dayNames[day];
  const isOpenToday = day === 0 || day === 5 || day === 6;

  if (isOpenToday) {
    return {
      isOpenToday: true,
      statusLabel: 'Available Today!',
      detailLabel: `${dayName} Drop Live · 48h Naturally Leavened Sourdough`,
      dayName,
    };
  }

  return {
    isOpenToday: false,
    statusLabel: 'Pre-order for Friday',
    detailLabel: `${dayName} · Sourdough Drop Returns Fri–Sun`,
    dayName,
  };
}

/**
 * Both Indore outlets operate 12:30 PM – 11:00 PM IST daily.
 */
export function getOutletOpenStatus(now: Date = new Date()): OutletOpenStatus {
  const istMs = now.getTime() + 5.5 * 60 * 60 * 1000;
  const istDate = new Date(istMs);
  const minutes = istDate.getUTCHours() * 60 + istDate.getUTCMinutes();
  const openMinutes = 12 * 60 + 30; // 12:30 PM
  const closeMinutes = 23 * 60; // 11:00 PM

  if (minutes >= openMinutes && minutes < closeMinutes) {
    return { isOpen: true, label: 'Open Now · Until 11:00 PM' };
  }
  return { isOpen: false, label: 'Opens Daily at 12:30 PM' };
}

/**
 * Calculates Half-and-Half price for 16" and 20" NY pizzas.
 * Throws if size is 12" or either pizza lacks pricing for that size.
 */
export function calculateHalfAndHalfPrice(
  leftPizza: MenuItem,
  rightPizza: MenuItem,
  size: PizzaSize
): number {
  if (size === '12"') {
    throw new Error('Half-and-Half customization is available exclusively on 16" and 20" pizzas.');
  }
  const leftPrice = leftPizza.prices?.[size];
  const rightPrice = rightPizza.prices?.[size];
  if (typeof leftPrice !== 'number' || typeof rightPrice !== 'number') {
    throw new Error(`Selected pizzas are not available in ${size} size.`);
  }
  // Fair half-and-half pricing: average of both halves rounded to nearest ₹10
  return Math.round((leftPrice + rightPrice) / 2 / 10) * 10;
}

/**
 * Filter menu items by outlet, category, dietary preference, and text search.
 */
export function filterMenuItems(
  items: MenuItem[],
  options: {
    outlet: OutletId;
    category?: MenuCategory | 'All';
    dietary?: DietaryTag | 'all';
    query?: string;
  }
): MenuItem[] {
  const q = (options.query ?? '').trim().toLowerCase();
  return items.filter((item) => {
    if (!item.availableOutlets.includes(options.outlet)) return false;
    if (options.category && options.category !== 'All' && item.category !== options.category) {
      return false;
    }
    if (options.dietary && options.dietary !== 'all') {
      if (options.dietary === 'veg') {
        // 100% Vegetarian includes 'veg' and 'vegan-friendly', excludes 'eggetarian'
        if (item.dietary === 'eggetarian') return false;
      } else if (item.dietary !== options.dietary) {
        return false;
      }
    }
    if (q) {
      const hay = `${item.name} ${item.description} ${item.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

/**
 * Compute direct order totals and savings vs aggregator apps (~15% platform markup avoided).
 */
export function calculateOrderTotals(items: CartItem[]): OrderTotals {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const directSavings = Math.round(subtotal * 0.15);
  const packagingFee = itemCount > 0 ? 30 : 0;
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + packagingFee + gst;

  return {
    subtotal,
    directSavings,
    packagingFee,
    gst,
    total,
    itemCount,
  };
}

export function validateDirectOrderForm(input: DirectOrderFormInput): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.customerName.trim() || input.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your full name.';
  }
  const cleanPhone = input.phone.replace(/[\s\-+]/g, '');
  if (!/^\d{10,13}$/.test(cleanPhone)) {
    errors.phone = 'Enter a valid 10-digit Indian phone number.';
  }
  if (input.fulfillment === 'local-delivery' && (!input.address || input.address.trim().length < 8)) {
    errors.address = 'Please provide a complete Indore delivery address.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateCateringInquiry(input: CateringFormInput): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.contactName.trim() || input.contactName.trim().length < 2) {
    errors.contactName = 'Please enter a contact name.';
  }
  const cleanPhone = input.phone.replace(/[\s\-+]/g, '');
  if (!/^\d{10,13}$/.test(cleanPhone)) {
    errors.phone = 'Enter a valid phone number.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (!input.eventDate) {
    errors.eventDate = 'Select your event date.';
  }
  if (!Number.isFinite(input.guestCount) || input.guestCount < 8) {
    errors.guestCount = 'Party catering starts at 8 guests (minimum two 20" pies).';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function recommendPartyBoxes(guestCount: number): {
  giantPies20: number;
  garlicBreadTrays: number;
  cheesecakePlatters: number;
} {
  const safeGuests = Math.max(8, Math.round(guestCount));
  const giantPies20 = Math.ceil(safeGuests / 6);
  const garlicBreadTrays = Math.max(1, Math.ceil(safeGuests / 8));
  const cheesecakePlatters = Math.max(1, Math.ceil(safeGuests / 10));
  return { giantPies20, garlicBreadTrays, cheesecakePlatters };
}
