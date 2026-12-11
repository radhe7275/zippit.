import { GENERATED_IMAGES } from '../data/catalog';

interface HeroSectionProps {
  etaMinutes: number;
  onSelectCategory: (categoryId: string) => void;
}

export function HeroSection({ etaMinutes, onSelectCategory }: HeroSectionProps) {
  return (
    <section className="space-y-4 lg:space-y-5" aria-label="Featured promotions">
      {/* Main Full-Width Hero Banner (exact Blinkit proportion & punch) */}
      <div className="relative overflow-hidden rounded-2xl bg-[#0A683B] min-h-[220px] sm:min-h-[240px] lg:min-h-[268px] flex items-center">
        <img
          src={GENERATED_IMAGES.heroFreshGrocery}
          alt="Fresh organic produce basket with avocados, vine tomatoes, mangoes, sourdough loaf, and chilled milk"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-right"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0A683B] via-[#0A683B]/92 sm:via-[#0A683B]/75 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-[540px] px-6 py-7 sm:px-9 lg:px-11">
          <p className="text-[13px] font-semibold text-[#A7F3D0] tracking-tight mb-2">
            Fresh harvest · Delivered in {etaMinutes} minutes
          </p>
          <h1 className="font-display text-[28px] sm:text-[34px] lg:text-[42px] font-extrabold text-white leading-[1.1] tracking-[-0.03em] text-balance">
            Your daily market, at your door in minutes
          </h1>
          <p className="text-[14px] sm:text-[15px] text-white/90 mt-2.5 max-w-[420px] leading-relaxed">
            Farm-picked fruits, chilled dairy, and pantry essentials packed fresh from your nearest Zippit hub.
          </p>
          <button
            type="button"
            onClick={() => onSelectCategory('vegetables-fruits')}
            className="mt-5 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-white text-[#0A683B] font-display text-[14px] font-bold hover:bg-[#F1FBF6] active:scale-[0.98] transition-all shadow-sm cursor-pointer whitespace-nowrap"
          >
            Shop Now
          </button>
        </div>
      </div>

      {/* 3 Quick-Action Promo Cards Row (exact Blinkit 3-banner strip) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Promo 1: Pharmacy */}
        <article className="relative overflow-hidden rounded-2xl bg-[#D5F2E9] min-h-[178px] flex items-center group">
          <img
            src={GENERATED_IMAGES.promoPharmacy}
            alt="Wellness vitamins, first-aid pouch, and thermometer"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-right transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#D5F2E9] via-[#D5F2E9]/95 via-55% to-transparent"
            aria-hidden="true"
          />
          <div className="relative z-10 p-5 max-w-[56%]">
            <h2 className="font-display text-[19px] lg:text-[20px] font-extrabold text-[#0B3D30] leading-tight">
              Pharmacy at your doorstep!
            </h2>
            <p className="text-[12.5px] lg:text-[13px] text-[#1D5A4A] mt-1.5 leading-snug">
              Vitamins, balms &amp; everyday care
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('pharma-wellness')}
              className="mt-4 px-4 py-2 rounded-lg bg-[#0B3D30] text-white text-[13px] font-bold hover:bg-[#072920] transition-colors cursor-pointer whitespace-nowrap"
            >
              Order Now
            </button>
          </div>
        </article>

        {/* Promo 2: Pet Care */}
        <article className="relative overflow-hidden rounded-2xl bg-[#FFE7D1] min-h-[178px] flex items-center group">
          <img
            src={GENERATED_IMAGES.promoPetCare}
            alt="Golden retriever puppy with kibble bowl and rope toy"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-right transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#FFE7D1] via-[#FFE7D1]/95 via-55% to-transparent"
            aria-hidden="true"
          />
          <div className="relative z-10 p-5 max-w-[58%]">
            <h2 className="font-display text-[19px] lg:text-[20px] font-extrabold text-[#522408] leading-tight">
              Pet Care supplies in minutes
            </h2>
            <p className="text-[12.5px] lg:text-[13px] text-[#7A3B15] mt-1.5 leading-snug">
              Nutritious food, treats &amp; more
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('pet-care')}
              className="mt-4 px-4 py-2 rounded-lg bg-[#522408] text-white text-[13px] font-bold hover:bg-[#3A1905] transition-colors cursor-pointer whitespace-nowrap"
            >
              Order Now
            </button>
          </div>
        </article>

        {/* Promo 3: Baby Care */}
        <article className="relative overflow-hidden rounded-2xl bg-[#DCEEFF] min-h-[178px] flex items-center group">
          <img
            src={GENERATED_IMAGES.promoBabyCare}
            alt="Soft organic cotton baby diapers, lotion, and knitted booties"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-right transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#DCEEFF] via-[#DCEEFF]/95 via-55% to-transparent"
            aria-hidden="true"
          />
          <div className="relative z-10 p-5 max-w-[56%]">
            <h2 className="font-display text-[19px] lg:text-[20px] font-extrabold text-[#0C3559] leading-tight">
              No time for a diaper run?
            </h2>
            <p className="text-[12.5px] lg:text-[13px] text-[#21527D] mt-1.5 leading-snug">
              Baby care essentials in minutes
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('baby-care')}
              className="mt-4 px-4 py-2 rounded-lg bg-[#0C3559] text-white text-[13px] font-bold hover:bg-[#07233C] transition-colors cursor-pointer whitespace-nowrap"
            >
              Order Now
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
