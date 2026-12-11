import { ArrowLeft } from 'lucide-react';
import { CATEGORIES, type Category, type Product } from '../data/catalog';
import { filterAndSortProducts, type SortMode } from '../utils/cartRules';
import { ProductArtwork } from './ProductArtwork';
import { ProductCard } from './ProductCard';

interface CategoryExplorerProps {
  category: Category;
  allProducts: Product[];
  selectedSubcategory: string;
  sortMode: SortMode;
  etaMinutes: number;
  onSelectCategory: (categoryId: string) => void;
  onSelectSubcategory: (sub: string) => void;
  onChangeSort: (sort: SortMode) => void;
  onBackHome: () => void;
  getQuantity: (productId: string, variantId: string) => number;
  onAdd: (productId: string, variantId: string) => void;
  onDecrement: (productId: string, variantId: string) => void;
  onSelectProduct: (product: Product) => void;
}

export function CategoryExplorer({
  category,
  allProducts,
  selectedSubcategory,
  sortMode,
  etaMinutes,
  onSelectCategory,
  onSelectSubcategory,
  onChangeSort,
  onBackHome,
  getQuantity,
  onAdd,
  onDecrement,
  onSelectProduct,
}: CategoryExplorerProps) {
  const filteredProducts = filterAndSortProducts(allProducts, {
    categoryId: category.id,
    subcategory: selectedSubcategory,
    sortMode,
  });

  const subcategories = ['All', ...category.subcategories];

  return (
    <div className="space-y-5">
      {/* Top Category Strip (exact Blinkit quick category nav on category pages) */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 border-b border-[#EEEEEE]">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-bold text-[#1C1C1C] hover:text-[#0D8A4E] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Home
        </button>
        <span className="text-[#CCCCCC]" aria-hidden="true">/</span>
        {CATEGORIES.slice(0, 10).map((cat) => {
          const isActive = cat.id === category.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3 py-2 text-[13px] font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                isActive
                  ? 'border-[#0D8A4E] text-[#0D8A4E]'
                  : 'border-transparent text-[#555555] hover:text-[#1C1C1C]'
              }`}
            >
              {cat.shortName}
            </button>
          );
        })}
      </div>

      {/* Category Spotlight Banner */}
      <div
        className="rounded-2xl overflow-hidden border border-[#EAEAEA] flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-5"
        style={{ backgroundColor: category.tint }}
      >
        <div className="max-w-xl">
          <div className="text-[12px] font-semibold text-[#0D8A4E]">
            Zippit Store · Delivery in {etaMinutes} mins
          </div>
          <h1 className="font-display text-[24px] sm:text-[28px] font-extrabold text-[#1C1C1C] tracking-[-0.02em] mt-0.5">
            Buy {category.name} Online
          </h1>
          <p className="text-[14px] text-[#4B5563] mt-1">{category.tagline}</p>
        </div>

        {category.bannerImage ? (
          <img
            src={category.bannerImage}
            alt={category.name}
            referrerPolicy="no-referrer"
            className="w-full sm:w-[220px] h-[112px] object-cover rounded-xl shadow-xs shrink-0"
          />
        ) : (
          <div className="w-24 h-24 shrink-0 bg-white/80 rounded-2xl p-2 flex items-center justify-center">
            <ProductArtwork artwork={category.artwork} />
          </div>
        )}
      </div>

      {/* Main Split: Left Subcategory Sidebar + Right Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[210px_1fr] gap-5 items-start">
        <aside aria-label="Subcategories" className="lg:sticky lg:top-[96px]">
          <div className="flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {subcategories.map((sub) => {
              const active = selectedSubcategory === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => onSelectSubcategory(sub)}
                  className={`px-3.5 py-2.5 rounded-xl text-left text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#EAF8F0] text-[#0D8A4E] border border-[#0D8A4E]/25'
                      : 'bg-[#F8F9FA] text-[#444444] hover:bg-[#F0F2F5] border border-transparent'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        </aside>

        <div>
          {/* Count & Sort Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <p className="text-[13.5px] text-[#555555]">
              Showing <span className="font-bold text-[#1C1C1C] tabular-nums">{filteredProducts.length}</span>{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
              {selectedSubcategory !== 'All' ? ` in ${selectedSubcategory}` : ''}
            </p>

            <div className="flex items-center gap-2">
              <label htmlFor="category-sort" className="text-[13px] font-medium text-[#555555]">
                Sort by
              </label>
              <select
                id="category-sort"
                value={sortMode}
                onChange={(e) => onChangeSort(e.target.value as SortMode)}
                className="h-9 px-3 rounded-lg border border-[#DCDCDC] bg-white text-[13px] font-semibold text-[#1C1C1C] focus:border-[#0D8A4E] focus:outline-none cursor-pointer"
              >
                <option value="relevance">Relevance</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="discount-desc">Discount: High to Low</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] py-14 px-6 text-center">
              <p className="font-display text-[17px] font-bold text-[#1C1C1C]">
                No products found in this subcategory
              </p>
              <p className="text-[14px] text-[#666666] mt-1">
                Try viewing all items in {category.name}.
              </p>
              <button
                type="button"
                onClick={() => onSelectSubcategory('All')}
                className="mt-4 px-4 py-2 rounded-lg bg-[#0D8A4E] text-white text-[13px] font-bold hover:bg-[#0A7240] cursor-pointer"
              >
                Show All {category.name}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3.5">
              {filteredProducts.map((product) => {
                const defaultVar = product.variants[0];
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    etaMinutes={etaMinutes}
                    quantity={getQuantity(product.id, defaultVar.id)}
                    onAdd={onAdd}
                    onDecrement={onDecrement}
                    onSelectProduct={onSelectProduct}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
