import { Clock, Minus, Plus } from 'lucide-react';
import type { Product } from '../data/catalog';
import { formatINR, getDiscountPercent } from '../utils/cartRules';
import { ProductArtwork } from './ProductArtwork';

interface ProductCardProps {
  product: Product;
  etaMinutes: number;
  quantity: number;
  onAdd: (productId: string, variantId: string) => void;
  onDecrement: (productId: string, variantId: string) => void;
  onSelectProduct: (product: Product) => void;
}

export function ProductCard({
  product,
  etaMinutes,
  quantity,
  onAdd,
  onDecrement,
  onSelectProduct,
}: ProductCardProps) {
  const defaultVariant = product.variants[0];
  const discount = getDiscountPercent(defaultVariant.price, defaultVariant.mrp);

  return (
    <article className="relative flex flex-col bg-white border border-[#E8E8E8] rounded-xl p-3 hover:border-[#D0D5DD] hover:shadow-[0_6px_18px_rgba(15,23,42,0.06)] transition-all duration-200 h-full">
      {/* Subtle top-left savings ribbon when discounted */}
      {discount >= 5 && (
        <span
          className="absolute top-0 left-3 z-10 px-1.5 py-0.5 rounded-b-md bg-[#2563EB] text-white text-[10px] font-bold tracking-tight tabular-nums"
          aria-label={`${discount} percent off`}
        >
          {discount}% OFF
        </span>
      )}

      {/* Product Image / Artwork Trigger */}
      <button
        type="button"
        onClick={() => onSelectProduct(product)}
        aria-label={`View details for ${product.name}`}
        className="w-full aspect-square rounded-lg bg-[#F7F9FB] flex items-center justify-center p-3 mb-2.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D8A4E] group"
      >
        <ProductArtwork
          artwork={product.artwork}
          className="w-[84%] h-[84%] transition-transform duration-200 group-hover:scale-105"
        />
      </button>

      {/* Quiet Delivery ETA */}
      <div className="flex items-center gap-1 text-[11px] font-semibold text-[#4B5563] mb-1">
        <Clock className="w-3 h-3 text-[#0D8A4E] shrink-0" aria-hidden="true" />
        <span className="tabular-nums">{etaMinutes} MINS</span>
      </div>

      {/* Product Title */}
      <button
        type="button"
        onClick={() => onSelectProduct(product)}
        className="text-left font-display text-[13.5px] font-bold text-[#1C1C1C] leading-[1.3] line-clamp-2 min-h-[35px] hover:text-[#0D8A4E] transition-colors cursor-pointer focus:outline-none focus-visible:underline"
      >
        {product.name}
      </button>

      {/* Pack Size / Unit */}
      <div className="text-[12px] text-[#666666] mt-1 mb-3 flex items-center justify-between gap-2">
        <span className="truncate">{defaultVariant.label}</span>
        {product.variants.length > 1 && (
          <span className="text-[11px] font-medium text-[#0D8A4E] whitespace-nowrap shrink-0">
            +{product.variants.length - 1} size
          </span>
        )}
      </div>

      {/* Bottom Price + ADD / Stepper Row */}
      <div className="mt-auto flex items-center justify-between gap-2 pt-1">
        <div className="leading-tight tabular-nums">
          <div className="text-[14px] font-extrabold text-[#1C1C1C]">
            {formatINR(defaultVariant.price)}
          </div>
          {defaultVariant.mrp > defaultVariant.price && (
            <div className="text-[11px] text-[#888888] line-through">
              {formatINR(defaultVariant.mrp)}
            </div>
          )}
        </div>

        {quantity === 0 ? (
          <button
            type="button"
            onClick={() => onAdd(product.id, defaultVariant.id)}
            aria-label={`Add ${product.name} to cart`}
            className="h-[34px] min-w-[68px] px-3.5 rounded-lg border border-[#0D8A4E] bg-[#F2FBF6] text-[#0D8A4E] hover:bg-[#0D8A4E] hover:text-white font-display text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:ring-2 focus-visible:ring-[#0D8A4E]"
          >
            ADD
          </button>
        ) : (
          <div
            className="h-[34px] min-w-[74px] rounded-lg bg-[#0D8A4E] text-white flex items-center justify-between px-1.5 font-display text-[13px] font-bold tabular-nums shrink-0"
            role="group"
            aria-label={`Quantity controls for ${product.name}`}
          >
            <button
              type="button"
              onClick={() => onDecrement(product.id, defaultVariant.id)}
              aria-label={`Decrease quantity of ${product.name}`}
              className="w-6 h-6 flex items-center justify-center rounded hover:bg-white/15 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="px-1 select-none">{quantity}</span>
            <button
              type="button"
              onClick={() => onAdd(product.id, defaultVariant.id)}
              aria-label={`Increase quantity of ${product.name}`}
              className="w-6 h-6 flex items-center justify-center rounded hover:bg-white/15 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
