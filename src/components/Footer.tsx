import { CATEGORIES, LOCATIONS } from '../data/catalog';

interface FooterProps {
  onSelectCategory: (categoryId: string) => void;
  onOpenLocation: () => void;
}

export function Footer({ onSelectCategory, onOpenLocation }: FooterProps) {
  return (
    <footer className="mt-14 border-t border-[#EAEAEA] bg-[#FAFAFA]">
      <div className="max-w-[1320px] mx-auto px-4 lg:px-6 py-10 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
          {/* Brand & Useful Links */}
          <div className="space-y-4">
            <div className="font-display text-[28px] font-extrabold tracking-[-0.04em] leading-none">
              <span className="text-[#FF6B2C]">zipp</span>
              <span className="text-[#0D8A4E]">it</span>
            </div>
            <p className="text-[13.5px] text-[#555555] leading-relaxed">
              Fresh groceries, daily dairy, seasonal produce, and home essentials packed at neighbourhood hubs and delivered in minutes.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] font-medium text-[#444444]">
              <button
                type="button"
                onClick={onOpenLocation}
                className="hover:text-[#0D8A4E] cursor-pointer"
              >
                Serviceable Areas
              </button>
              <button
                type="button"
                onClick={() => onSelectCategory('vegetables-fruits')}
                className="hover:text-[#0D8A4E] cursor-pointer"
              >
                Fresh Produce
              </button>
              <button
                type="button"
                onClick={() => onSelectCategory('pharma-wellness')}
                className="hover:text-[#0D8A4E] cursor-pointer"
              >
                Wellness Store
              </button>
            </div>
          </div>

          {/* Categories Quick Directory (exact Blinkit multi-column footer directory) */}
          <div>
            <h3 className="font-display text-[15px] font-extrabold text-[#1C1C1C] mb-3.5">
              Categories
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-4 gap-y-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onSelectCategory(category.id)}
                  className="text-left text-[13px] text-[#555555] hover:text-[#0D8A4E] transition-colors cursor-pointer truncate"
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Cities Served & Copyright */}
        <div className="pt-6 border-t border-[#E6E6E6] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#666666]">
          <p>
            Currently delivering across{' '}
            {LOCATIONS.map((l) => l.city).join(', ')} and surrounding neighbourhoods.
          </p>
          <p className="whitespace-nowrap shrink-0">
            © {new Date().getFullYear()} Zippit Commerce Private Limited
          </p>
        </div>
      </div>
    </footer>
  );
}
