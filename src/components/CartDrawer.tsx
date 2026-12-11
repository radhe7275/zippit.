import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bike,
  CheckCircle2,
  Clock,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react';
import type { DeliveryLocation } from '../data/catalog';
import {
  formatINR,
  validateCheckoutForm,
  type BillSummary,
  type CheckoutFormInput,
  type PopulatedCartItem,
  type SavedOrder,
} from '../utils/cartRules';
import { ProductArtwork } from './ProductArtwork';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  location: DeliveryLocation;
  items: PopulatedCartItem[];
  bill: BillSummary;
  tipAmount: number;
  onChangeTip: (tip: number) => void;
  onAdd: (productId: string, variantId: string) => void;
  onDecrement: (productId: string, variantId: string) => void;
  onPlaceOrder: (form: CheckoutFormInput) => SavedOrder;
  onViewOrders: () => void;
  defaultName: string;
  defaultPhone: string;
}

const TIP_OPTIONS = [0, 20, 30, 50];

export function CartDrawer({
  isOpen,
  onClose,
  location,
  items,
  bill,
  tipAmount,
  onChangeTip,
  onAdd,
  onDecrement,
  onPlaceOrder,
  onViewOrders,
  defaultName,
  defaultPhone,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [confirmedOrder, setConfirmedOrder] = useState<SavedOrder | null>(null);
  const [form, setForm] = useState<CheckoutFormInput>({
    name: defaultName,
    phone: defaultPhone,
    addressLine: '',
    pincode: location.pincode,
    paymentMethod: 'upi',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormInput, string>>>({});

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      name: prev.name || defaultName,
      phone: prev.phone || defaultPhone,
      pincode: location.pincode,
    }));
  }, [defaultName, defaultPhone, location.pincode]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'confirmed' && items.length > 0) {
      setStep('cart');
      setConfirmedOrder(null);
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setConfirmedOrder(null);
    }
    onClose();
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutForm(form);
    setErrors(validation.errors);
    if (!validation.isValid) return;

    const placed = onPlaceOrder(form);
    setConfirmedOrder(placed);
    setStep('confirmed');
    setErrors({});
  };

  const freeProgress = Math.min(
    100,
    Math.round((bill.itemsTotal / bill.freeDeliveryThreshold) * 100)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-[430px] h-full bg-[#F5F7FA] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="bg-white px-5 py-4 border-b border-[#EAEAEA] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Back to cart items"
                className="w-8 h-8 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#1C1C1C] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-[17px] font-extrabold text-[#1C1C1C]">
              {step === 'cart'
                ? 'My Cart'
                : step === 'checkout'
                  ? 'Delivery & Payment'
                  : 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close cart drawer"
            className="w-8 h-8 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#333333] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="bg-white rounded-2xl p-6 border border-[#E6ECE8] text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#EAF8F0] text-[#0D8A4E] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <p className="text-[12.5px] font-bold text-[#0D8A4E] tabular-nums">
                  Order #{confirmedOrder.id} · {confirmedOrder.status}
                </p>
                <h3 className="font-display text-[21px] font-extrabold text-[#1C1C1C] mt-1">
                  Arriving in {confirmedOrder.etaMinutes} minutes
                </h3>
                <p className="text-[13.5px] text-[#555555] mt-1">
                  Our Zippit store partner is packing your {confirmedOrder.items.reduce((s, i) => s + i.quantity, 0)} items right now.
                </p>
              </div>

              <div className="bg-[#F8FAF9] rounded-xl p-4 text-left space-y-2 text-[13px] border border-[#EAEAEA]">
                <div className="flex justify-between">
                  <span className="text-[#666666]">Delivering to</span>
                  <span className="font-semibold text-[#1C1C1C] text-right max-w-[200px]">
                    {confirmedOrder.customerName}
                  </span>
                </div>
                <div className="text-[12.5px] text-[#555555]">
                  {confirmedOrder.addressLine}, {confirmedOrder.locationLabel} - {confirmedOrder.pincode}
                </div>
                <div className="pt-2 border-t border-[#E5E7EB] flex justify-between font-bold text-[#1C1C1C] tabular-nums">
                  <span>
                    Paid via {confirmedOrder.paymentMethod === 'cod' ? 'Cash on Delivery' : confirmedOrder.paymentMethod.toUpperCase()}
                  </span>
                  <span>{formatINR(confirmedOrder.grandTotal)}</span>
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    onViewOrders();
                  }}
                  className="w-full h-11 rounded-xl bg-[#0D8A4E] hover:bg-[#0A7240] text-white font-display text-[14px] font-bold transition-colors cursor-pointer"
                >
                  Track in My Orders
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full h-10 rounded-xl bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[#1C1C1C] text-[13.5px] font-semibold transition-colors cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center border border-[#EAEAEA] mt-6">
              <div className="w-16 h-16 rounded-2xl bg-[#F2FBF6] text-[#0D8A4E] flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="font-display text-[18px] font-extrabold text-[#1C1C1C]">
                Your Zippit cart is empty
              </h3>
              <p className="text-[13.5px] text-[#666666] mt-1.5 leading-relaxed">
                Add fresh produce, chilled dairy, or snacks and get them delivered in {location.etaMinutes} minutes.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-5 px-5 py-2.5 rounded-xl bg-[#0D8A4E] hover:bg-[#0A7240] text-white font-display text-[14px] font-bold transition-colors cursor-pointer"
              >
                Start Shopping
              </button>
            </div>
          ) : step === 'cart' ? (
            <>
              {/* Total Savings Banner */}
              {bill.totalSavings > 0 && (
                <div className="bg-[#EAF4FF] border border-[#CBE2FF] rounded-xl px-4 py-2.5 flex items-center justify-between text-[13px] font-bold text-[#1D4ED8] tabular-nums">
                  <span>Your total savings</span>
                  <span>{formatINR(bill.totalSavings)}</span>
                </div>
              )}

              {/* Free Delivery Progress */}
              <div className="bg-white rounded-xl p-3.5 border border-[#EAEAEA]">
                <div className="flex items-center justify-between text-[12.5px] font-semibold text-[#1C1C1C]">
                  {bill.amountForFreeDelivery > 0 ? (
                    <span>
                      Add <strong className="text-[#0D8A4E] tabular-nums">{formatINR(bill.amountForFreeDelivery)}</strong> more for FREE delivery
                    </span>
                  ) : (
                    <span className="text-[#0D8A4E] font-bold">
                      Free delivery unlocked on this order
                    </span>
                  )}
                  <span className="text-[#666666] tabular-nums">{freeProgress}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#ECEFF3] rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full bg-[#0D8A4E] rounded-full transition-all duration-300"
                    style={{ width: `${freeProgress}%` }}
                  />
                </div>
              </div>

              {/* Delivery ETA + Shipment Items Card */}
              <div className="bg-white rounded-2xl border border-[#EAEAEA] overflow-hidden">
                <div className="px-4 py-3.5 border-b border-[#F1F3F5] flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F2FBF6] text-[#0D8A4E] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display text-[14.5px] font-extrabold text-[#1C1C1C]">
                      Delivery in {location.etaMinutes} minutes
                    </div>
                    <div className="text-[12px] text-[#666666] tabular-nums">
                      Shipment of {bill.totalUnits} {bill.totalUnits === 1 ? 'item' : 'items'} · {location.area}
                    </div>
                  </div>
                </div>

                <ul className="divide-y divide-[#F1F3F5]">
                  {items.map((item) => (
                    <li key={item.key} className="px-4 py-3 flex items-center gap-3">
                      <div className="w-14 h-14 rounded-xl bg-[#F7F9FB] border border-[#EFEFEF] p-1.5 shrink-0 flex items-center justify-center">
                        <ProductArtwork artwork={item.product.artwork} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="text-[13px] font-semibold text-[#1C1C1C] leading-snug line-clamp-2">
                          {item.product.name}
                        </div>
                        <div className="text-[11.5px] text-[#666666] mt-0.5">
                          {item.variant.label}
                        </div>
                        <div className="flex items-center gap-1.5 mt-1 tabular-nums">
                          <span className="text-[13px] font-extrabold text-[#1C1C1C]">
                            {formatINR(item.lineTotal)}
                          </span>
                          {item.lineMrp > item.lineTotal && (
                            <span className="text-[11px] text-[#888888] line-through">
                              {formatINR(item.lineMrp)}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="h-8 min-w-[74px] rounded-lg bg-[#0D8A4E] text-white flex items-center justify-between px-1.5 text-[12.5px] font-bold tabular-nums shrink-0">
                        <button
                          type="button"
                          onClick={() => onDecrement(item.product.id, item.variant.id)}
                          aria-label={`Remove one ${item.product.name}`}
                          className="w-5 h-5 flex items-center justify-center rounded hover:bg-white/15 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onAdd(item.product.id, item.variant.id)}
                          aria-label={`Add one more ${item.product.name}`}
                          className="w-5 h-5 flex items-center justify-center rounded hover:bg-white/15 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Delivery Partner Tip Selector */}
              <div className="bg-white rounded-2xl p-4 border border-[#EAEAEA]">
                <div className="flex items-center gap-1.5 font-display text-[14px] font-bold text-[#1C1C1C]">
                  <Bike className="w-4 h-4 text-[#FF6B2C]" aria-hidden="true" />
                  <span>Tip your delivery partner</span>
                </div>
                <p className="text-[12px] text-[#666666] mt-0.5">
                  100% of your tip goes directly to your delivery rider.
                </p>
                <div className="grid grid-cols-4 gap-2 mt-3">
                  {TIP_OPTIONS.map((amt) => {
                    const selected = tipAmount === amt;
                    return (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => onChangeTip(amt)}
                        className={`h-9 rounded-lg border text-[13px] font-bold transition-colors tabular-nums cursor-pointer ${
                          selected
                            ? 'border-[#0D8A4E] bg-[#F2FBF6] text-[#0D8A4E]'
                            : 'border-[#E2E2E2] bg-white text-[#333333] hover:border-[#BDBDBD]'
                        }`}
                      >
                        {amt === 0 ? 'None' : formatINR(amt)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bill Details Card */}
              <div className="bg-white rounded-2xl p-4 border border-[#EAEAEA] space-y-2 text-[13px]">
                <h3 className="font-display text-[14.5px] font-extrabold text-[#1C1C1C] mb-1">
                  Bill details
                </h3>
                <div className="flex justify-between text-[#4B5563] tabular-nums">
                  <span>Items total</span>
                  <span>
                    {bill.itemsMrpTotal > bill.itemsTotal && (
                      <span className="line-through text-[#9CA3AF] mr-1.5">
                        {formatINR(bill.itemsMrpTotal)}
                      </span>
                    )}
                    <span className="font-semibold text-[#1C1C1C]">{formatINR(bill.itemsTotal)}</span>
                  </span>
                </div>
                <div className="flex justify-between text-[#4B5563] tabular-nums">
                  <span>Delivery charge</span>
                  {bill.deliveryFee === 0 ? (
                    <span className="font-bold text-[#0D8A4E]">FREE</span>
                  ) : (
                    <span className="font-semibold text-[#1C1C1C]">{formatINR(bill.deliveryFee)}</span>
                  )}
                </div>
                <div className="flex justify-between text-[#4B5563] tabular-nums">
                  <span>Handling charge</span>
                  <span className="font-semibold text-[#1C1C1C]">{formatINR(bill.handlingFee)}</span>
                </div>
                {bill.tipAmount > 0 && (
                  <div className="flex justify-between text-[#4B5563] tabular-nums">
                    <span>Delivery partner tip</span>
                    <span className="font-semibold text-[#1C1C1C]">{formatINR(bill.tipAmount)}</span>
                  </div>
                )}
                <div className="pt-2.5 mt-1 border-t border-[#EFEFEF] flex justify-between font-display text-[15px] font-extrabold text-[#1C1C1C] tabular-nums">
                  <span>Grand total</span>
                  <span>{formatINR(bill.grandTotal)}</span>
                </div>
              </div>
            </>
          ) : (
            /* Checkout Step Form */
            <form
              id="zippit-checkout-form"
              onSubmit={handleCheckoutSubmit}
              noValidate
              className="space-y-4"
            >
              <div className="bg-white rounded-2xl p-4 border border-[#EAEAEA] space-y-3.5">
                <h3 className="font-display text-[15px] font-extrabold text-[#1C1C1C]">
                  Delivery Address ({location.area}, {location.city})
                </h3>

                <div>
                  <label htmlFor="checkout-name" className="block text-[12.5px] font-semibold text-[#333333] mb-1">
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full h-10 px-3 rounded-lg border border-[#DCDCDC] text-[14px] focus:border-[#0D8A4E] focus:outline-none"
                  />
                  {errors.name && <p className="text-[12px] text-[#DC2626] mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="checkout-phone" className="block text-[12.5px] font-semibold text-[#333333] mb-1">
                    Mobile Number
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="10-digit mobile number"
                    className="w-full h-10 px-3 rounded-lg border border-[#DCDCDC] text-[14px] focus:border-[#0D8A4E] focus:outline-none tabular-nums"
                  />
                  {errors.phone && <p className="text-[12px] text-[#DC2626] mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="checkout-address" className="block text-[12.5px] font-semibold text-[#333333] mb-1">
                    Flat / House No., Building &amp; Street
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={2}
                    value={form.addressLine}
                    onChange={(e) => setForm({ ...form, addressLine: e.target.value })}
                    placeholder="Flat 402, Emerald Residency, Main Road"
                    className="w-full px-3 py-2 rounded-lg border border-[#DCDCDC] text-[14px] focus:border-[#0D8A4E] focus:outline-none resize-none"
                  />
                  {errors.addressLine && (
                    <p className="text-[12px] text-[#DC2626] mt-1">{errors.addressLine}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-pincode" className="block text-[12.5px] font-semibold text-[#333333] mb-1">
                    Pincode
                  </label>
                  <input
                    id="checkout-pincode"
                    type="text"
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                    placeholder="6-digit pincode"
                    className="w-full h-10 px-3 rounded-lg border border-[#DCDCDC] text-[14px] focus:border-[#0D8A4E] focus:outline-none tabular-nums"
                  />
                  {errors.pincode && <p className="text-[12px] text-[#DC2626] mt-1">{errors.pincode}</p>}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-[#EAEAEA] space-y-2.5">
                <h3 className="font-display text-[15px] font-extrabold text-[#1C1C1C]">
                  Payment Method
                </h3>
                {(
                  [
                    { id: 'upi', label: 'Instant UPI (GPay / PhonePe / Paytm)' },
                    { id: 'cod', label: 'Cash / UPI on Delivery' },
                    { id: 'card', label: 'Credit or Debit Card' },
                  ] as const
                ).map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                      form.paymentMethod === method.id
                        ? 'border-[#0D8A4E] bg-[#F2FBF6]'
                        : 'border-[#E5E7EB] hover:border-[#CBD5E1]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.id}
                      checked={form.paymentMethod === method.id}
                      onChange={() => setForm({ ...form, paymentMethod: method.id })}
                      className="accent-[#0D8A4E]"
                    />
                    <span className="text-[13.5px] font-semibold text-[#1C1C1C]">{method.label}</span>
                  </label>
                ))}
              </div>
            </form>
          )}
        </div>

        {/* Sticky Bottom Proceed CTA */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="bg-white p-4 border-t border-[#EAEAEA] shrink-0">
            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full h-13 px-5 rounded-xl bg-[#0D8A4E] hover:bg-[#0A7240] text-white flex items-center justify-between font-display transition-colors cursor-pointer"
              >
                <div className="text-left leading-tight tabular-nums">
                  <div className="text-[15px] font-extrabold">{formatINR(bill.grandTotal)}</div>
                  <div className="text-[11px] text-white/85 font-medium">TOTAL</div>
                </div>
                <span className="text-[15px] font-bold">Proceed to Checkout →</span>
              </button>
            ) : (
              <button
                type="submit"
                form="zippit-checkout-form"
                className="w-full h-13 px-5 rounded-xl bg-[#0D8A4E] hover:bg-[#0A7240] text-white flex items-center justify-between font-display transition-colors cursor-pointer"
              >
                <div className="text-left leading-tight tabular-nums">
                  <div className="text-[15px] font-extrabold">{formatINR(bill.grandTotal)}</div>
                  <div className="text-[11px] text-white/85 font-medium">PAYABLE</div>
                </div>
                <span className="text-[15px] font-bold">Place Order →</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
