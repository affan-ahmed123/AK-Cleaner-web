import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PRODUCTS, formatMoney } from "../data/products";

const HERO_SLIDES = [
  PRODUCTS[1], // Dishwash 1000ml
  PRODUCTS[2], // Mop Cleaner 1000ml
  PRODUCTS[4], // Restroom Cleaner 1000ml
  PRODUCTS[5], // Hand Wash 500ml
  PRODUCTS[0], // Dishwash 500ml
  PRODUCTS[3], // Restroom Cleaner 500ml
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIndex];

  return (
    <>
      <section className="hero">
        <motion.div
          className="hero-copy"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
        >
          <motion.p className="eyebrow" variants={itemVariants}>
            <i /> THE EVERYDAY HOME-CARE EDITION
          </motion.p>
          <motion.h1 variants={itemVariants}>
            A fresher home
            <br />
            starts <em>right here.</em>
          </motion.h1>
          <motion.p className="hero-intro" variants={itemVariants}>
            Meet the everyday cleaning essentials made for the little routines
            that make a home feel its best.
          </motion.p>
          <motion.div className="hero-buttons" variants={itemVariants}>
            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="button button-dark"
              href="#shop"
            >
              Explore the collection <span>↗</span>
            </motion.a>
            <a className="under-link" href="#story">
              Discover AK Cleaner
            </a>
          </motion.div>
          <motion.div className="hero-caption" variants={itemVariants}>
            <span className="caption-star">✳</span>
            <span>
              <b>Care for every corner</b>
              <small>Kitchen · Bathroom · Floors</small>
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="hero-frame"
            animate={{ rotate: [5, 7, 5] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="hero-photo">
            <AnimatePresence initial={false} mode="sync">
              <motion.img
                key={currentSlide.id}
                src={currentSlide.image}
                alt={currentSlide.alt}
                initial={{ x: "100%", opacity: 0.4 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: "-100%", opacity: 0.4 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>

            <div className="hero-slider-dots" role="tablist" aria-label="Product showcase slides">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Show ${slide.name}`}
                  aria-selected={idx === slideIndex}
                  className={`hero-dot${idx === slideIndex ? " active" : ""}`}
                  onClick={() => setSlideIndex(idx)}
                />
              ))}
            </div>
          </div>

          <motion.div
            className="hero-sticker"
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <span>AK</span>
            <div>
              <b>{currentSlide.name}</b>
              <small>{formatMoney(currentSlide.price)} · Clean feels good.</small>
            </div>
          </motion.div>

          <motion.span
            className="spark spark-a"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          >
            ✳
          </motion.span>
          <motion.span
            className="spark spark-b"
            animate={{ scale: [1, 1.25, 1], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            ✦
          </motion.span>
        </motion.div>

        <div className="hero-bottom">
          <span>01 / EVERYDAY ESSENTIALS</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="ticker" aria-label="Product categories">
        <motion.div
          className="ticker-track"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        >
          <span>
            FRESH SPACES <b>✳</b> SIMPLE ROUTINES <b>✳</b> EVERYDAY CARE{" "}
            <b>✳</b> AK CLEANER <b>✳</b> WHATSAPP ORDER SLIP <b>✳</b> LIVE
            ORDER TRACKING <b>✳</b>
          </span>
          <span aria-hidden="true">
            FRESH SPACES <b>✳</b> SIMPLE ROUTINES <b>✳</b> EVERYDAY CARE{" "}
            <b>✳</b> AK CLEANER <b>✳</b> WHATSAPP ORDER SLIP <b>✳</b> LIVE
            ORDER TRACKING <b>✳</b>
          </span>
        </motion.div>
      </section>
    </>
  );
}
