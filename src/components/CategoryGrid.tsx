import { CATEGORIES } from '../data/catalog';
import { ProductArtwork } from './ProductArtwork';

interface CategoryGridProps {
  onSelectCategory: (categoryId: string) => void;
}

export function CategoryGrid({ onSelectCategory }: CategoryGridProps) {
  return (
    <section aria-label="Shop by category" className="pt-2">
      <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-x-3 gap-y-4">
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => onSelectCategory(category.id)}
            className="group flex flex-col items-center text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D8A4E] rounded-xl p-1 cursor-pointer"
          >
            <div
              className="w-full aspect-square rounded-2xl flex items-center justify-center p-2.5 border border-black/[0.04] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:shadow-sm"
              style={{ backgroundColor: category.tint }}
            >
              <ProductArtwork artwork={category.artwork} className="w-[82%] h-[82%]" />
            </div>
            <span className="mt-2 text-[12px] sm:text-[13px] font-semibold text-[#222222] leading-tight line-clamp-2 group-hover:text-[#0D8A4E] transition-colors">
              {category.name}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
