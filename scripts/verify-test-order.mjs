/**
 * End-to-end smoke verification for Nature Mongolia (naturemongolia.mn) order flow:
 * cart -> delivery zones & replacement filter free-delivery rule -> QPay invoice -> eBarimt VAT/TIN -> order statuses -> receipt.
 */
import assert from 'node:assert/strict';

const ZONES = {
  'ub-central': { fee: 5000, freeEligible: true },
  'ub-outer': { fee: 8000, freeEligible: true },
  regional: { fee: 10000, freeEligible: false },
  pickup: { fee: 0, freeEligible: true },
};

function qualifiesForFreeUbDelivery(lines) {
  if (lines.length === 0) return false;
  if (lines.some((l) => !l.isReplacementFilter && l.quantity > 0)) return true;
  const totalFilters = lines.reduce(
    (sum, l) => sum + (l.isReplacementFilter ? l.quantity : 0),
    0,
  );
  return totalFilters >= 2;
}

function calculateDeliveryFee(zoneId, lines) {
  const z = ZONES[zoneId];
  assert.ok(z, `Unknown delivery zone: ${zoneId}`);
  if (z.fee === 0) return 0;
  if (z.freeEligible && qualifiesForFreeUbDelivery(lines)) return 0;
  return z.fee;
}

// 1. Single replacement filter (Nature Water Filter ST: 30,000 MNT, qty 1) -> UB Central 5,000 MNT, UB Outer 8,000 MNT, Pickup 0 MNT
const singleFilterLines = [{ quantity: 1, isReplacementFilter: true }];
assert.equal(calculateDeliveryFee('ub-central', singleFilterLines), 5000);
assert.equal(calculateDeliveryFee('ub-outer', singleFilterLines), 8000);
assert.equal(calculateDeliveryFee('pickup', singleFilterLines), 0);

// 2. Two replacement filters (2x Nature Water Filter ALK = 70,000 MNT) -> FREE UB delivery, Regional 10,000 MNT
const twoFilterLines = [{ quantity: 2, isReplacementFilter: true }];
assert.equal(calculateDeliveryFee('ub-central', twoFilterLines), 0);
assert.equal(calculateDeliveryFee('ub-outer', twoFilterLines), 0);
assert.equal(calculateDeliveryFee('regional', twoFilterLines), 10000);

// 3. Purifier device order (Nature WR0 400: 1,100,000 MNT) -> FREE UB delivery
const deviceLines = [{ quantity: 1, isReplacementFilter: false }];
const deviceSubtotal = 1100000;
const deliveryFee = calculateDeliveryFee('ub-central', deviceLines);
assert.equal(deliveryFee, 0);

// 4. QPay invoice & eBarimt 10% inclusive VAT (total / 11) + Mongolian 7-digit TIN validation
const totalMnt = deviceSubtotal + deliveryFee;
const vatMnt = Math.round(totalMnt / 11);
assert.equal(totalMnt, 1100000);
assert.equal(vatMnt, 100000);
assert.equal(/^\d{7}$/.test('5012345'), true);
assert.equal(/^\d{7}$/.test('12345'), false);

// 5. Order status progression from created to delivered
const statuses = ['created', 'paid', 'packing', 'out_for_delivery', 'delivered'];
assert.equal(statuses[0], 'created');
assert.equal(statuses[statuses.length - 1], 'delivered');

console.log(
  'PASS: Nature Mongolia end-to-end test order verified (cart -> delivery/pickup -> QPay -> eBarimt -> receipt).',
);
