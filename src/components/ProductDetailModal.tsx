import { useEffect, useState } from 'react';
import { Clock, Minus, Plus, ShieldCheck, Truck, X } from 'lucide-react';
import type { Product } from '../data/catalog';
import { formatINR, getDiscountPercent } from '../utils/cartRules';
import { ProductArtwork } from './ProductArtwork';

interface ProductDetailModalProps {
  product: Product | null;
  etaMinutes: number;
  onClose: () => void;
  getQuantity: (productId: string, variantId: string) => number;
  onAdd: (productId: string, variantId: string) => void;
  onDecrement: (productId: string, variantId: string) => void;
}

export function ProductDetailModal({
  product,
  etaMinutes,
  onClose,
  getQuantity,
  onAdd,
  onDecrement,
}: ProductDetailModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const discount = getDiscountPercent(activeVariant.price, activeVariant.mrp);
  const qty = getQuantity(product.id, activeVariant.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-[820px] w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E8E8E8]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs border-b border-[#EFEFEF] px-5 py-3.5 flex items-center justify-between">
          <div className="text-[12.5px] text-[#666666] truncate">
            {product.brand} · {product.subcategory}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="w-8 h-8 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#333333] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2-Column Contiguous Purchase Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          {/* Left Visual Showcase */}
          <div className="bg-[#F7F9FB] rounded-2xl p-8 flex items-center justify-center aspect-square">
            <ProductArtwork artwork={product.artwork} className="w-[82%] h-[82%]" />
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#0D8A4E]">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{etaMinutes} MINS DELIVERY</span>
            </div>

            <h2
              id="pdp-modal-title"
              className="font-display text-[22px] font-extrabold text-[#1C1C1C] leading-snug mt-1.5"
            >
              {product.name}
            </h2>
            <p className="text-[13px] text-[#666666] mt-0.5">
              By {product.brand} · {product.origin}
            </p>

            {/* Pack Size / Variant Selector */}
            <div className="mt-5">
              <div className="text-[13px] font-bold text-[#333333] mb-2">Select Unit</div>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((variant) => {
                  const selected = variant.id === activeVariant.id;
                  const varDiscount = getDiscountPercent(variant.price, variant.mrp);
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer tabular-nums ${
                        selected
                          ? 'border-[#0D8A4E] bg-[#F2FBF6] ring-1 ring-[#0D8A4E]'
                          : 'border-[#E2E2E2] bg-white hover:border-[#BDBDBD]'
                      }`}
                    >
                      <div className="text-[13px] font-bold text-[#1C1C1C]">{variant.label}</div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[13px] font-extrabold text-[#1C1C1C]">
                          {formatINR(variant.price)}
                        </span>
                        {variant.mrp > variant.price && (
                          <span className="text-[11px] text-[#888888] line-through">
                            {formatINR(variant.mrp)}
                          </span>
                        )}
                        {varDiscount >= 5 && (
                          <span className="text-[11px] font-bold text-[#2563EB]">
                            {varDiscount}% OFF
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Price + Primary Add CTA */}
            <div className="mt-5 pt-4 border-t border-[#EFEFEF] flex items-center justify-between gap-4">
              <div className="tabular-nums">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-[24px] font-extrabold text-[#1C1C1C]">
                    {formatINR(activeVariant.price)}
                  </span>
                  {activeVariant.mrp > activeVariant.price && (
                    <span className="text-[14px] text-[#888888] line-through">
                      MRP {formatINR(activeVariant.mrp)}
                    </span>
                  )}
                </div>
                <div className="text-[11.5px] text-[#666666]">
                  Inclusive of all taxes{discount >= 5 ? ` · You save ${formatINR(activeVariant.mrp - activeVariant.price)}` : ''}
                </div>
              </div>

              {qty === 0 ? (
                <button
                  type="button"
                  onClick={() => onAdd(product.id, activeVariant.id)}
                  className="h-11 px-6 rounded-xl bg-[#0D8A4E] hover:bg-[#0A7240] text-white font-display text-[14px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Add to cart
                </button>
              ) : (
                <div className="h-11 min-w-[116px] rounded-xl bg-[#0D8A4E] text-white flex items-center justify-between px-2 font-display text-[15px] font-bold tabular-nums">
                  <button
                    type="button"
                    onClick={() => onDecrement(product.id, activeVariant.id)}
                    aria-label="Decrease variant quantity"
                    className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/15 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span>{qty}</span>
                  <button
                    type="button"
                    onClick={() => onAdd(product.id, activeVariant.id)}
                    aria-label="Increase variant quantity"
                    className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/15 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="mt-6 space-y-2.5">
              <h3 className="font-display text-[14px] font-bold text-[#1C1C1C]">Product Highlights</h3>
              <ul className="space-y-1.5 text-[13px] text-[#4B5563]">
                {product.highlights.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span className="text-[#0D8A4E] font-bold mt-0.5" aria-hidden="true">•</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <div className="text-[12.5px] text-[#666666] pt-1">
                Shelf life: <span className="font-medium text-[#1C1C1C]">{product.shelfLife}</span>
              </div>
            </div>

            {/* Zippit Promise Strip */}
            <div className="mt-5 pt-4 border-t border-[#EFEFEF] grid grid-cols-2 gap-3 text-[12px] text-[#4B5563]">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#FF6B2C] shrink-0" aria-hidden="true" />
                <span>Superfast hub delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0D8A4E] shrink-0" aria-hidden="true" />
                <span>Freshness &amp; quality checked</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
