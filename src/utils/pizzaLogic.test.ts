import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS } from '../data/gbcData';
import {
  calculateHalfAndHalfPrice,
  calculateOrderTotals,
  filterMenuItems,
  getOutletOpenStatus,
  getWeekendNeapolitanStatus,
  recommendPartyBoxes,
  validateCateringInquiry,
  validateDirectOrderForm,
} from './pizzaLogic';

test('getWeekendNeapolitanStatus detects Fri-Sun live vs Mon-Thu pre-order in IST', () => {
  // Friday 15:00 IST -> 09:30 UTC on Friday 2026-12-11
  const friday = new Date('2026-12-11T09:30:00Z');
  const friStatus = getWeekendNeapolitanStatus(friday);
  assert.equal(friStatus.isOpenToday, true);
  assert.equal(friStatus.statusLabel, 'Available Today!');

  // Tuesday 15:00 IST -> 09:30 UTC on Tuesday 2026-12-08
  const tuesday = new Date('2026-12-08T09:30:00Z');
  const tueStatus = getWeekendNeapolitanStatus(tuesday);
  assert.equal(tueStatus.isOpenToday, false);
  assert.equal(tueStatus.statusLabel, 'Pre-order for Friday');
});

test('getOutletOpenStatus respects 12:30 PM - 11:00 PM IST window', () => {
  // 14:00 IST = 08:30 UTC
  assert.equal(getOutletOpenStatus(new Date('2026-12-08T08:30:00Z')).isOpen, true);
  // 11:00 IST = 05:30 UTC (before 12:30 PM)
  assert.equal(getOutletOpenStatus(new Date('2026-12-08T05:30:00Z')).isOpen, false);
  // 23:15 IST = 17:45 UTC (after 11:00 PM)
  assert.equal(getOutletOpenStatus(new Date('2026-12-08T17:45:00Z')).isOpen, false);
});

test('calculateHalfAndHalfPrice enforces 16" and 20" only and averages cleanly', () => {
  const theWorks = MENU_ITEMS.find((i) => i.id === 'ny-the-works')!;
  const fiveCheese = MENU_ITEMS.find((i) => i.id === 'gourmet-5-cheese')!;

  assert.throws(() => calculateHalfAndHalfPrice(theWorks, fiveCheese, '12"'));

  const price20 = calculateHalfAndHalfPrice(theWorks, fiveCheese, '20"');
  // 1320 + 1420 = 2740 / 2 = 1370
  assert.equal(price20, 1370);
});

test('filterMenuItems excludes eggetarian Breakfast Pizza when 100% veg is selected and respects outlet', () => {
  const scheme140All = filterMenuItems(MENU_ITEMS, { outlet: 'scheme-140', dietary: 'all' });
  assert.equal(
    scheme140All.some((i) => i.id === 'ny-breakfast'),
    false
  );

  const vijayVeg = filterMenuItems(MENU_ITEMS, { outlet: 'vijay-nagar', dietary: 'veg' });
  assert.equal(
    vijayVeg.some((i) => i.id === 'ny-breakfast'),
    false
  );
  assert.equal(
    vijayVeg.some((i) => i.id === 'ny-margherita'),
    true
  );
});

test('calculateOrderTotals computes direct savings and GST accurately', () => {
  const totals = calculateOrderTotals([
    {
      cartKey: 'a',
      title: 'The Works (20")',
      subtitle: '20" Giant Monster',
      unitPrice: 1320,
      quantity: 1,
      dietary: 'veg',
    },
    {
      cartKey: 'b',
      title: 'Baked New York Cheesecake',
      subtitle: 'Single Slice',
      unitPrice: 310,
      quantity: 2,
      dietary: 'veg',
    },
  ]);

  assert.equal(totals.subtotal, 1940);
  assert.equal(totals.itemCount, 3);
  assert.equal(totals.directSavings, 291);
  assert.equal(totals.packagingFee, 30);
  assert.equal(totals.gst, 97);
  assert.equal(totals.total, 2067);
});

test('validateDirectOrderForm & validateCateringInquiry reject empty or invalid inputs', () => {
  const badOrder = validateDirectOrderForm({
    customerName: '',
    phone: '123',
    fulfillment: 'local-delivery',
    address: '',
  });
  assert.equal(badOrder.valid, false);
  assert.ok(badOrder.errors.customerName);
  assert.ok(badOrder.errors.phone);
  assert.ok(badOrder.errors.address);

  const badCatering = validateCateringInquiry({
    contactName: 'A',
    phone: '999',
    email: 'not-email',
    eventDate: '',
    guestCount: 4,
    outletPreference: 'vijay-nagar',
    packageType: '20" Monster Party Boxes',
    notes: '',
  });
  assert.equal(badCatering.valid, false);
  assert.ok(badCatering.errors.contactName);
  assert.ok(badCatering.errors.email);
  assert.ok(badCatering.errors.guestCount);

  const boxes = recommendPartyBoxes(18);
  assert.deepEqual(boxes, { giantPies20: 3, garlicBreadTrays: 3, cheesecakePlatters: 2 });
});
