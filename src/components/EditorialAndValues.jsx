import { motion } from "framer-motion";
import { VALUES } from "../data/products";

export default function EditorialAndValues() {
  return (
    <section className="values section-wrap" id="story">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.18 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <p className="eyebrow">THE AK WAY</p>
          <h2>
            Simple essentials.
            <br />
            <em>Thoughtful details.</em>
          </h2>
        </div>
        <p className="section-description">
          A home-care range designed around the everyday spaces that matter.
        </p>
      </motion.div>

      <div className="value-grid">
        {VALUES.map((item, idx) => (
          <motion.div
            key={item.number}
            className="value-item"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.1 }}
            whileHover={{ y: -6, scale: 1.015 }}
            whileTap={{ scale: 0.99 }}
          >
            <span>{item.number}</span>
            <div className="value-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
