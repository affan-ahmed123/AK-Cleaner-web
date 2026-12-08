import { motion } from "framer-motion";
import { COLLECTIONS } from "../data/products";

export default function Collections({ onSelectCategory }) {
  return (
    <section className="collections section-wrap" id="collections">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.18 }}
        transition={{ duration: 0.55 }}
      >
        <div>
          <p className="eyebrow">SHOP BY SPACE</p>
          <h2>
            Find your kind
            <br />
            of <em>clean.</em>
          </h2>
        </div>
        <p className="section-description">
          A considered collection for the spaces you care for every day.
        </p>
      </motion.div>

      <div className="collection-grid">
        {COLLECTIONS.map((item, idx) => (
          <motion.a
            key={item.filter}
            className={`collection-tile ${item.tileClass}`}
            href="#shop"
            onClick={() => onSelectCategory(item.filter)}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.1 }}
            whileHover={{ y: -7, scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
          >
            <span className="tile-number">{item.number}</span>
            <div>
              <small>{item.subtitle}</small>
              <h3>{item.title}</h3>
              <span className="tile-link">Explore range ↗</span>
            </div>
            <span className="tile-orb">{item.orb}</span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
