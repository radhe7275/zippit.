import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/catalog';
import {
  calculateBillSummary,
  filterAndSortProducts,
  FREE_DELIVERY_THRESHOLD,
  getDiscountPercent,
  HANDLING_FEE,
  populateCart,
  STANDARD_DELIVERY_FEE,
  updateCartQuantity,
  validateCheckoutForm,
} from './cartRules';

test('cart add, increment, decrement, and remove behave deterministically', () => {
  let cart = updateCartQuantity([], 'farmpure-toned-milk', '500ml', 1);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  cart = updateCartQuantity(cart, 'farmpure-toned-milk', '500ml', 2);
  assert.equal(cart[0].quantity, 3);

  cart = updateCartQuantity(cart, 'farmpure-toned-milk', '1l', 1);
  assert.equal(cart.length, 2);

  cart = updateCartQuantity(cart, 'farmpure-toned-milk', '500ml', -3);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].variantId, '1l');
});

test('bill summary applies delivery fee below threshold and waives it at or above threshold', () => {
  // 1x toned milk 500ml = ₹29 (mrp ₹30) -> below ₹199
  const lowEntries = updateCartQuantity([], 'farmpure-toned-milk', '500ml', 1);
  const lowBill = calculateBillSummary(populateCart(lowEntries, PRODUCTS), 20);

  assert.equal(lowBill.itemsTotal, 29);
  assert.equal(lowBill.deliveryFee, STANDARD_DELIVERY_FEE);
  assert.equal(lowBill.handlingFee, HANDLING_FEE);
  assert.equal(lowBill.amountForFreeDelivery, FREE_DELIVERY_THRESHOLD - 29);
  assert.equal(lowBill.grandTotal, 29 + STANDARD_DELIVERY_FEE + HANDLING_FEE + 20);
  assert.equal(lowBill.totalSavings, 1);

  // 1x Ratnagiri Alphonso Mango = ₹239 (mrp ₹290) -> above ₹199 -> FREE delivery
  const freeEntries = updateCartQuantity([], 'ratnagiri-alphonso-mango', '2pcs', 1);
  const freeBill = calculateBillSummary(populateCart(freeEntries, PRODUCTS), 0);

  assert.equal(freeBill.itemsTotal, 239);
  assert.equal(freeBill.deliveryFee, 0);
  assert.equal(freeBill.amountForFreeDelivery, 0);
  assert.equal(freeBill.grandTotal, 239 + HANDLING_FEE);
  assert.equal(freeBill.totalSavings, (290 - 239) + STANDARD_DELIVERY_FEE);
});

test('empty cart returns zero totals', () => {
  const bill = calculateBillSummary([], 30);
  assert.equal(bill.grandTotal, 0);
  assert.equal(bill.totalUnits, 0);
  assert.equal(bill.handlingFee, 0);
});

test('search, category filtering, and price sorting return accurate subsets', () => {
  const milkMatches = filterAndSortProducts(PRODUCTS, { query: 'milk' });
  assert.ok(milkMatches.length >= 2);
  assert.ok(milkMatches.every((p) => p.name.toLowerCase().includes('milk')));

  const dairySorted = filterAndSortProducts(PRODUCTS, {
    categoryId: 'dairy-breakfast',
    sortMode: 'price-asc',
  });
  assert.ok(dairySorted.length >= 5);
  for (let i = 1; i < dairySorted.length; i += 1) {
    assert.ok(dairySorted[i].variants[0].price >= dairySorted[i - 1].variants[0].price);
  }

  assert.equal(getDiscountPercent(80, 100), 20);
  assert.equal(getDiscountPercent(100, 100), 0);
});

test('checkout validation rejects empty/invalid inputs and accepts valid details', () => {
  const invalid = validateCheckoutForm({
    name: 'A',
    phone: '12345',
    addressLine: '12',
    pincode: '110',
    paymentMethod: 'upi',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.addressLine);
  assert.ok(invalid.errors.pincode);

  const valid = validateCheckoutForm({
    name: 'Aarav Sharma',
    phone: '9876543210',
    addressLine: 'Flat 402, Emerald Towers, Indiranagar',
    pincode: '560038',
    paymentMethod: 'upi',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});
