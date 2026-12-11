import type { Product, ProductVariant } from '../data/catalog';

export interface CartEntry {
  key: string;
  productId: string;
  variantId: string;
  quantity: number;
}

export interface PopulatedCartItem {
  key: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
  lineTotal: number;
  lineMrp: number;
}

export interface BillSummary {
  itemsMrpTotal: number;
  itemsTotal: number;
  totalSavings: number;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  amountForFreeDelivery: number;
  handlingFee: number;
  tipAmount: number;
  grandTotal: number;
  totalUnits: number;
}

export interface CheckoutFormInput {
  name: string;
  phone: string;
  addressLine: string;
  pincode: string;
  paymentMethod: 'upi' | 'cod' | 'card';
}

export interface CheckoutValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof CheckoutFormInput, string>>;
}

export interface SavedOrder {
  id: string;
  createdAt: string;
  locationLabel: string;
  etaMinutes: number;
  paymentMethod: 'upi' | 'cod' | 'card';
  customerName: string;
  customerPhone: string;
  addressLine: string;
  pincode: string;
  items: Array<{
    productId: string;
    variantId: string;
    name: string;
    variantLabel: string;
    quantity: number;
    price: number;
  }>;
  grandTotal: number;
  totalSavings: number;
  status: 'Preparing' | 'Out for delivery' | 'Delivered';
}

export type SortMode = 'relevance' | 'price-asc' | 'price-desc' | 'discount-desc';

export const FREE_DELIVERY_THRESHOLD = 199;
export const STANDARD_DELIVERY_FEE = 25;
export const HANDLING_FEE = 4;

export function makeCartKey(productId: string, variantId: string): string {
  return `${productId}::${variantId}`;
}

export function updateCartQuantity(
  entries: CartEntry[],
  productId: string,
  variantId: string,
  delta: number
): CartEntry[] {
  const key = makeCartKey(productId, variantId);
  const existing = entries.find((item) => item.key === key);

  if (!existing) {
    if (delta <= 0) return entries;
    return [...entries, { key, productId, variantId, quantity: delta }];
  }

  const nextQty = existing.quantity + delta;
  if (nextQty <= 0) {
    return entries.filter((item) => item.key !== key);
  }

  return entries.map((item) =>
    item.key === key ? { ...item, quantity: Math.min(nextQty, 20) } : item
  );
}

export function getCartItemQuantity(
  entries: CartEntry[],
  productId: string,
  variantId: string
): number {
  const key = makeCartKey(productId, variantId);
  return entries.find((item) => item.key === key)?.quantity ?? 0;
}

export function populateCart(
  entries: CartEntry[],
  catalog: Product[]
): PopulatedCartItem[] {
  const productMap = new Map(catalog.map((p) => [p.id, p]));
  const result: PopulatedCartItem[] = [];

  for (const entry of entries) {
    const product = productMap.get(entry.productId);
    if (!product) continue;
    const variant =
      product.variants.find((v) => v.id === entry.variantId) ?? product.variants[0];
    if (!variant) continue;

    result.push({
      key: entry.key,
      product,
      variant,
      quantity: entry.quantity,
      lineTotal: variant.price * entry.quantity,
      lineMrp: variant.mrp * entry.quantity,
    });
  }

  return result;
}

export function calculateBillSummary(
  items: PopulatedCartItem[],
  tipAmount = 0
): BillSummary {
  if (items.length === 0) {
    return {
      itemsMrpTotal: 0,
      itemsTotal: 0,
      totalSavings: 0,
      deliveryFee: 0,
      freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
      amountForFreeDelivery: FREE_DELIVERY_THRESHOLD,
      handlingFee: 0,
      tipAmount: 0,
      grandTotal: 0,
      totalUnits: 0,
    };
  }

  const itemsMrpTotal = items.reduce((sum, item) => sum + item.lineMrp, 0);
  const itemsTotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);
  const itemDiscount = Math.max(0, itemsMrpTotal - itemsTotal);
  const deliveryFee = itemsTotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  const deliverySavings = deliveryFee === 0 ? STANDARD_DELIVERY_FEE : 0;
  const amountForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - itemsTotal);
  const safeTip = Math.max(0, Math.round(tipAmount));

  return {
    itemsMrpTotal,
    itemsTotal,
    totalSavings: itemDiscount + deliverySavings,
    deliveryFee,
    freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
    amountForFreeDelivery,
    handlingFee: HANDLING_FEE,
    tipAmount: safeTip,
    grandTotal: itemsTotal + deliveryFee + HANDLING_FEE + safeTip,
    totalUnits,
  };
}

export function getDiscountPercent(price: number, mrp: number): number {
  if (mrp <= price || mrp <= 0) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

export function filterAndSortProducts(
  products: Product[],
  options: {
    query?: string;
    categoryId?: string | null;
    subcategory?: string | null;
    sortMode?: SortMode;
  }
): Product[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (options.categoryId && product.categoryId !== options.categoryId) {
      return false;
    }
    if (
      options.subcategory &&
      options.subcategory !== 'All' &&
      product.subcategory !== options.subcategory
    ) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = `${product.name} ${product.brand} ${product.subcategory} ${product.categoryId}`.toLowerCase();
      return normalizedQuery
        .split(/\s+/)
        .every((token) => haystack.includes(token));
    }
    return true;
  });

  const sortMode = options.sortMode ?? 'relevance';
  if (sortMode === 'relevance') return filtered;

  return [...filtered].sort((a, b) => {
    const aVar = a.variants[0];
    const bVar = b.variants[0];
    if (sortMode === 'price-asc') return aVar.price - bVar.price;
    if (sortMode === 'price-desc') return bVar.price - aVar.price;
    if (sortMode === 'discount-desc') {
      return (
        getDiscountPercent(bVar.price, bVar.mrp) -
        getDiscountPercent(aVar.price, aVar.mrp)
      );
    }
    return 0;
  });
}

export function validateCheckoutForm(
  input: CheckoutFormInput
): CheckoutValidationResult {
  const errors: Partial<Record<keyof CheckoutFormInput, string>> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const digitsPhone = input.phone.replace(/\D/g, '');
  if (digitsPhone.length !== 10) {
    errors.phone = 'Enter a valid 10-digit mobile number.';
  }

  if (!input.addressLine.trim() || input.addressLine.trim().length < 6) {
    errors.addressLine = 'Enter flat/house number, floor, and street details.';
  }

  const digitsPin = input.pincode.replace(/\D/g, '');
  if (digitsPin.length !== 6) {
    errors.pincode = 'Enter a valid 6-digit pincode.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
