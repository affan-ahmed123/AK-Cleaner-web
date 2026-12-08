import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#collections", label: "Collections" },
  { href: "#shop", label: "Shop all" },
  { href: "#story", label: "Our story" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export default function Header({
  cartCount,
  onOpenCart,
  onOpenTrackOrder,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollDir, setScrollDir] = useState("up");
  const [activeHash, setActiveHash] = useState("#home");
  const lastYRef = useRef(0);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setScrolled(y > 18);
      if (Math.abs(y - lastYRef.current) > 8) {
        setScrollDir(y > lastYRef.current && y > 90 ? "down" : "up");
        lastYRef.current = y;
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{
        y: 0,
        opacity: 1,
        scale: scrolled && scrollDir === "down" ? 0.995 : 1,
      }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`site-header${scrolled ? " scrolled" : ""}`}
    >
      <button
        type="button"
        className="menu-toggle"
        aria-label="Open navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {menuOpen ? "×" : "☰"}
      </button>

      <a
        className="brand"
        href="#home"
        aria-label="AK Cleaners home"
        onClick={() => setActiveHash("#home")}
      >
        <motion.span
          whileHover={{ rotate: 8, scale: 1.05 }}
          className="brand-symbol"
        >
          AK<small>✦</small>
        </motion.span>
        <span className="brand-word">
          AK CLEANERS<small>FRESHNESS YOU CAN TRUST</small>
        </span>
      </a>

      <nav className={`main-nav${menuOpen ? " open" : ""}`} id="mainNav">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={activeHash === link.href ? "active" : ""}
            onClick={() => {
              setActiveHash(link.href);
              setMenuOpen(false);
            }}
          >
            {link.label}
          </a>
        ))}
        <button
          type="button"
          className="mobile-track-link"
          onClick={() => {
            setMenuOpen(false);
            onOpenTrackOrder();
          }}
        >
          Track Order on WhatsApp ↗
        </button>
      </nav>

      <div className="header-actions">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          type="button"
          className="track-nav-btn"
          onClick={onOpenTrackOrder}
        >
          Track Order ↗
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          className="cart-button"
          aria-label="Open shopping bag"
          onClick={onOpenCart}
        >
          Bag
          <motion.span
            key={cartCount}
            initial={{ scale: 0.6 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 18 }}
          >
            {cartCount}
          </motion.span>
        </motion.button>
      </div>

      {/* Scroll progress indicator along bottom of fixed navbar */}
      <motion.div className="nav-scroll-progress" style={{ scaleX }} />
    </motion.header>
  );
}
