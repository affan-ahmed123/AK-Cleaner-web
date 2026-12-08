import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import WelcomeLanding from "./components/WelcomeLanding";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Collections from "./components/Collections";
import ShopSection from "./components/ShopSection";
import EditorialAndValues from "./components/EditorialAndValues";
import ReviewsSection from "./components/ReviewsSection";
import FaqAndContact from "./components/FaqAndContact";
import CartDrawer from "./components/CartDrawer";
import QuickViewModal from "./components/QuickViewModal";
import TrackOrderModal from "./components/TrackOrderModal";
import { PRODUCTS } from "./data/products";

const productMap = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
const ORDERS_STORAGE_KEY = "ak_cleaners_orders";

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [cart, setCart] = useState({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTrackOpen, setIsTrackOpen] = useState(false);
  const [quickProduct, setQuickProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [recentOrders, setRecentOrders] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const searchBoxRef = useRef(null);
  const searchInputRef = useRef(null);

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () =>
      Object.entries(cart).reduce(
        (sum, [id, qty]) => sum + (productMap[id]?.price || 0) * qty,
        0
      ),
    [cart]
  );

  function handleAddToCart(id) {
    setCart((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
    setIsCartOpen(true);
  }

  function handleChangeQty(id, delta) {
    setCart((prev) => {
      const nextQty = (prev[id] || 0) + delta;
      if (nextQty <= 0) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: nextQty };
    });
  }

  function handleOrderPlaced(orderRecord) {
    setRecentOrders((prev) => {
      const next = [orderRecord, ...prev].slice(0, 10);
      try {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  function handleSearchClick() {
    searchBoxRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    searchInputRef.current?.focus();
  }

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setIsCartOpen(false);
        setQuickProduct(null);
        setIsTrackOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div>
      <AnimatePresence mode="wait">
        {showWelcome ? (
          <WelcomeLanding
            key="welcome-landing"
            onEnter={() => setShowWelcome(false)}
          />
        ) : (
          <motion.div
            key="main-store"
            className="main-store-shell"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
          >
            <Header
              cartCount={cartCount}
              onOpenCart={() => setIsCartOpen(true)}
              onOpenTrackOrder={() => setIsTrackOpen(true)}
            />

            <main id="home">
              <Hero />
              <Collections onSelectCategory={setActiveCategory} />
              <ShopSection
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                searchBoxRef={searchBoxRef}
                searchInputRef={searchInputRef}
                onAddToCart={handleAddToCart}
                onQuickView={setQuickProduct}
              />
              <EditorialAndValues />
              <ReviewsSection />
              <FaqAndContact />
            </main>
          </motion.div>
        )}
      </AnimatePresence>

      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        onClose={() => setIsCartOpen(false)}
        onChangeQty={handleChangeQty}
        onClearCart={() => setCart({})}
        onOrderPlaced={handleOrderPlaced}
        onOpenTrackOrder={() => setIsTrackOpen(true)}
      />

      <QuickViewModal
        product={quickProduct}
        onClose={() => setQuickProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <TrackOrderModal
        isOpen={isTrackOpen}
        onClose={() => setIsTrackOpen(false)}
        recentOrders={recentOrders}
      />
    </div>
  );
}
