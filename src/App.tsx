import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, SearchX, ShoppingCart } from 'lucide-react';
import {
  CATEGORIES,
  HOMEPAGE_SHELVES,
  LOCATIONS,
  PRODUCTS,
  type DeliveryLocation,
  type Product,
} from './data/catalog';
import {
  calculateBillSummary,
  filterAndSortProducts,
  formatINR,
  getCartItemQuantity,
  populateCart,
  updateCartQuantity,
  type CartEntry,
  type CheckoutFormInput,
  type SavedOrder,
  type SortMode,
} from './utils/cartRules';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CategoryGrid } from './components/CategoryGrid';
import { ProductShelf } from './components/ProductShelf';
import { ProductCard } from './components/ProductCard';
import { CategoryExplorer } from './components/CategoryExplorer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { LocationModal } from './components/LocationModal';
import { AccountModal, type UserProfile } from './components/AccountModal';
import { Footer } from './components/Footer';

const STORAGE_KEYS = {
  cart: 'zippit_cart_v1',
  location: 'zippit_location_v1',
  orders: 'zippit_orders_v1',
  user: 'zippit_user_v1',
} as const;

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartEntry[]>(() =>
    loadFromStorage<CartEntry[]>(STORAGE_KEYS.cart, [])
  );
  const [locationId, setLocationId] = useState<string>(() =>
    loadFromStorage<string>(STORAGE_KEYS.location, LOCATIONS[0].id)
  );
  const [orders, setOrders] = useState<SavedOrder[]>(() =>
    loadFromStorage<SavedOrder[]>(STORAGE_KEYS.orders, [])
  );
  const [user, setUser] = useState<UserProfile | null>(() =>
    loadFromStorage<UserProfile | null>(STORAGE_KEYS.user, null)
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('All');
  const [sortMode, setSortMode] = useState<SortMode>('relevance');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [tipAmount, setTipAmount] = useState<number>(0);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.location, JSON.stringify(locationId));
    } catch {
      // Ignore storage quota errors
    }
  }, [locationId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    } catch {
      // Ignore storage quota errors
    }
  }, [user]);

  const currentLocation: DeliveryLocation = useMemo(
    () => LOCATIONS.find((l) => l.id === locationId) ?? LOCATIONS[0],
    [locationId]
  );

  const populatedCart = useMemo(() => populateCart(cart, PRODUCTS), [cart]);
  const bill = useMemo(
    () => calculateBillSummary(populatedCart, tipAmount),
    [populatedCart, tipAmount]
  );

  const activeCategory = useMemo(
    () => CATEGORIES.find((c) => c.id === activeCategoryId) ?? null,
    [activeCategoryId]
  );

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return filterAndSortProducts(PRODUCTS, { query: searchQuery, sortMode });
  }, [searchQuery, sortMode]);

  const handleAdd = (productId: string, variantId: string) => {
    setCart((prev) => updateCartQuantity(prev, productId, variantId, 1));
  };

  const handleDecrement = (productId: string, variantId: string) => {
    setCart((prev) => updateCartQuantity(prev, productId, variantId, -1));
  };

  const getQuantity = (productId: string, variantId: string) =>
    getCartItemQuantity(cart, productId, variantId);

  const handleSelectCategory = (categoryId: string) => {
    setSearchQuery('');
    setActiveCategoryId(categoryId);
    setSelectedSubcategory('All');
    setSortMode('relevance');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogoClick = () => {
    setSearchQuery('');
    setActiveCategoryId(null);
    setSelectedSubcategory('All');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlaceOrder = (form: CheckoutFormInput): SavedOrder => {
    const orderNumber = `ZP${String(1042 + orders.length).padStart(4, '0')}`;
    const newOrder: SavedOrder = {
      id: orderNumber,
      createdAt: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      locationLabel: `${currentLocation.area}, ${currentLocation.city}`,
      etaMinutes: currentLocation.etaMinutes,
      paymentMethod: form.paymentMethod,
      customerName: form.name.trim(),
      customerPhone: form.phone.replace(/\D/g, ''),
      addressLine: form.addressLine.trim(),
      pincode: form.pincode.replace(/\D/g, ''),
      items: populatedCart.map((entry) => ({
        productId: entry.product.id,
        variantId: entry.variant.id,
        name: entry.product.name,
        variantLabel: entry.variant.label,
        quantity: entry.quantity,
        price: entry.variant.price,
      })),
      grandTotal: bill.grandTotal,
      totalSavings: bill.totalSavings,
      status: 'Preparing',
    };

    setOrders((prev) => [newOrder, ...prev]);
    if (!user) {
      setUser({ name: form.name.trim(), phone: form.phone.replace(/\D/g, '') });
    }
    setCart([]);
    setTipAmount(0);
    return newOrder;
  };

  const handleReorder = (order: SavedOrder) => {
    let updated = [...cart];
    for (const item of order.items) {
      updated = updateCartQuantity(updated, item.productId, item.variantId, item.quantity);
    }
    setCart(updated);
    setIsCartOpen(true);
  };

  const isSearching = searchQuery.trim().length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1C1C1C]">
      <Header
        location={currentLocation}
        searchQuery={searchQuery}
        onSearchChange={(q) => setSearchQuery(q)}
        onLogoClick={handleLogoClick}
        onOpenLocation={() => setIsLocationOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={bill.totalUnits}
        cartTotal={bill.grandTotal}
        userName={user ? user.name.split(' ')[0] : null}
      />

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 lg:px-6 pt-5 pb-10">
        {isSearching ? (
          /* Live Search Results View */
          <section aria-label="Search results" className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFEFEF] pb-3.5">
              <div>
                <h1 className="font-display text-[21px] font-extrabold text-[#1C1C1C]">
                  Search results for &ldquo;{searchQuery.trim()}&rdquo;
                </h1>
                <p className="text-[13px] text-[#666666] mt-0.5 tabular-nums">
                  {searchResults.length} {searchResults.length === 1 ? 'item' : 'items'} available in {currentLocation.etaMinutes} minutes
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="px-3.5 py-2 rounded-lg bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[13px] font-bold text-[#1C1C1C] cursor-pointer"
              >
                Clear search
              </button>
            </div>

            {searchResults.length === 0 ? (
              <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] py-16 px-6 text-center max-w-lg mx-auto">
                <SearchX className="w-10 h-10 text-[#9CA3AF] mx-auto mb-3" />
                <h2 className="font-display text-[18px] font-extrabold text-[#1C1C1C]">
                  No items matched &ldquo;{searchQuery.trim()}&rdquo;
                </h2>
                <p className="text-[13.5px] text-[#666666] mt-1.5">
                  Try searching for milk, tomatoes, avocado, chips, cold brew, or basmati rice.
                </p>
                <div className="flex flex-wrap justify-center gap-2 mt-5">
                  {['milk', 'avocado', 'chips', 'paneer', 'orange'].map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setSearchQuery(term)}
                      className="px-3.5 py-1.5 rounded-lg border border-[#DCDCDC] bg-white hover:border-[#0D8A4E] text-[13px] font-semibold text-[#333333] cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
                {searchResults.map((product) => {
                  const defaultVar = product.variants[0];
                  return (
                    <ProductCard
                      key={product.id}
                      product={product}
                      etaMinutes={currentLocation.etaMinutes}
                      quantity={getQuantity(product.id, defaultVar.id)}
                      onAdd={handleAdd}
                      onDecrement={handleDecrement}
                      onSelectProduct={setSelectedProduct}
                    />
                  );
                })}
              </div>
            )}
          </section>
        ) : activeCategory ? (
          /* Dedicated Category Explorer View */
          <CategoryExplorer
            category={activeCategory}
            allProducts={PRODUCTS}
            selectedSubcategory={selectedSubcategory}
            sortMode={sortMode}
            etaMinutes={currentLocation.etaMinutes}
            onSelectCategory={handleSelectCategory}
            onSelectSubcategory={setSelectedSubcategory}
            onChangeSort={setSortMode}
            onBackHome={handleLogoClick}
            getQuantity={getQuantity}
            onAdd={handleAdd}
            onDecrement={handleDecrement}
            onSelectProduct={setSelectedProduct}
          />
        ) : (
          /* Main Blinkit-Style Storefront Homepage */
          <div className="space-y-8 lg:space-y-10">
            <HeroSection
              etaMinutes={currentLocation.etaMinutes}
              onSelectCategory={handleSelectCategory}
            />

            <CategoryGrid onSelectCategory={handleSelectCategory} />

            {/* Curated Horizontal Product Shelves */}
            <div className="space-y-8">
              {HOMEPAGE_SHELVES.map((shelf) => {
                const shelfProducts = PRODUCTS.filter(
                  (p) => p.featuredShelf === shelf.id
                );
                return (
                  <ProductShelf
                    key={shelf.id}
                    title={shelf.title}
                    categoryId={shelf.categoryId}
                    products={shelfProducts}
                    etaMinutes={currentLocation.etaMinutes}
                    getQuantity={getQuantity}
                    onAdd={handleAdd}
                    onDecrement={handleDecrement}
                    onSelectProduct={setSelectedProduct}
                    onSeeAll={handleSelectCategory}
                  />
                );
              })}
            </div>
          </div>
        )}
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenLocation={() => setIsLocationOpen(true)}
      />

      {/* Mobile Floating View Cart Bar (compact, only visible when cart has items on small viewports) */}
      {bill.totalUnits > 0 && !isCartOpen && (
        <div className="fixed bottom-3 inset-x-3 z-30 md:hidden">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="w-full h-12 px-4 rounded-xl bg-[#0D8A4E] text-white shadow-lg flex items-center justify-between font-display cursor-pointer"
          >
            <div className="flex items-center gap-2.5 tabular-nums">
              <ShoppingCart className="w-4 h-4 shrink-0" />
              <span className="text-[13.5px] font-bold">
                {bill.totalUnits} {bill.totalUnits === 1 ? 'item' : 'items'} · {formatINR(bill.grandTotal)}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-[13.5px] font-extrabold">
              View Cart
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      )}

      {/* Interactive Modals & Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        etaMinutes={currentLocation.etaMinutes}
        onClose={() => setSelectedProduct(null)}
        getQuantity={getQuantity}
        onAdd={handleAdd}
        onDecrement={handleDecrement}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        location={currentLocation}
        items={populatedCart}
        bill={bill}
        tipAmount={tipAmount}
        onChangeTip={setTipAmount}
        onAdd={handleAdd}
        onDecrement={handleDecrement}
        onPlaceOrder={handlePlaceOrder}
        onViewOrders={() => setIsAccountOpen(true)}
        defaultName={user?.name ?? ''}
        defaultPhone={user?.phone ?? ''}
      />

      <LocationModal
        isOpen={isLocationOpen}
        currentLocation={currentLocation}
        onSelectLocation={(loc) => setLocationId(loc.id)}
        onClose={() => setIsLocationOpen(false)}
      />

      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        user={user}
        onSignIn={(profile) => setUser(profile)}
        onSignOut={() => setUser(null)}
        orders={orders}
        onReorder={handleReorder}
      />
    </div>
  );
}
