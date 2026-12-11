import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '../data/catalog';
import { ProductCard } from './ProductCard';

interface ProductShelfProps {
  title: string;
  categoryId: string;
  products: Product[];
  etaMinutes: number;
  getQuantity: (productId: string, variantId: string) => number;
  onAdd: (productId: string, variantId: string) => void;
  onDecrement: (productId: string, variantId: string) => void;
  onSelectProduct: (product: Product) => void;
  onSeeAll: (categoryId: string) => void;
}

export function ProductShelf({
  title,
  categoryId,
  products,
  etaMinutes,
  getQuantity,
  onAdd,
  onDecrement,
  onSelectProduct,
  onSeeAll,
}: ProductShelfProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: 'left' | 'right') => {
    const container = scrollRef.current;
    if (!container) return;
    const distance = Math.max(container.clientWidth * 0.72, 280);
    container.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  if (products.length === 0) return null;

  return (
    <section aria-label={title} className="relative">
      <div className="flex items-center justify-between gap-4 mb-3.5">
        <h2 className="font-display text-[20px] sm:text-[23px] font-extrabold text-[#1C1C1C] tracking-[-0.02em]">
          {title}
        </h2>
        <button
          type="button"
          onClick={() => onSeeAll(categoryId)}
          className="text-[15px] font-bold text-[#0D8A4E] hover:text-[#086337] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:underline"
        >
          see all
        </button>
      </div>

      <div className="relative group/shelf">
        <button
          type="button"
          onClick={() => scrollByAmount('left')}
          aria-label={`Scroll ${title} left`}
          className="hidden lg:flex absolute -left-3.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white border border-[#E2E8F0] shadow-md items-center justify-center text-[#1C1C1C] hover:bg-[#F8FAFC] opacity-0 group-hover/shelf:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-3.5 overflow-x-auto no-scrollbar pb-2 scroll-smooth snap-x"
        >
          {products.map((product) => {
            const defaultVar = product.variants[0];
            return (
              <div
                key={product.id}
                className="w-[168px] sm:w-[186px] lg:w-[196px] shrink-0 snap-start"
              >
                <ProductCard
                  product={product}
                  etaMinutes={etaMinutes}
                  quantity={getQuantity(product.id, defaultVar.id)}
                  onAdd={onAdd}
                  onDecrement={onDecrement}
                  onSelectProduct={onSelectProduct}
                />
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollByAmount('right')}
          aria-label={`Scroll ${title} right`}
          className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white border border-[#E2E8F0] shadow-md items-center justify-center text-[#1C1C1C] hover:bg-[#F8FAFC] opacity-0 group-hover/shelf:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
