import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FAQS, WHATSAPP_NUMBER } from "../data/products";

export default function FaqAndContact() {
  const [openIndex, setOpenIndex] = useState(0);
  const currentYear = new Date().getFullYear();

  return (
    <>
      <section className="faq-section">
        <motion.div
          className="faq-intro"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.18 }}
          transition={{ duration: 0.5 }}
        >
          <p className="eyebrow">GOOD TO KNOW</p>
          <h2>
            Quick answers,
            <br />
            <em>right here.</em>
          </h2>
          <p>
            Need more information? Our team can help with product and order
            enquiries.
          </p>
          <a className="under-link" href="#contact">
            Get in touch ↗
          </a>
        </motion.div>

        <div className="faq-list">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={item.question}
                className="faq-item"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
              >
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <motion.span
                    className="faq-plus"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    ＋
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <p>{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="contact-band" id="contact">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.18 }}
          transition={{ duration: 0.5 }}
        >
          <p className="eyebrow">LET&apos;S CONNECT</p>
          <h2>
            Questions about
            <br />
            your next <em>clean?</em>
          </h2>
          <p>Talk to AK Cleaners for product information, prices and orders.</p>
        </motion.div>

        <motion.div
          className="contact-panel"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.18 }}
          whileHover={{ y: -5, scale: 1.01 }}
          transition={{ duration: 0.35 }}
        >
          <span>CONTACT AK CLEANERS</span>
          <a href="tel:+923232370657">+92 323 2370657</a>
          <a href="tel:+923233233644">+92 323 3233644</a>
          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="button button-light"
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp <span>↗</span>
          </motion.a>
        </motion.div>
      </section>

      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <a className="brand brand-footer" href="#home">
              <span className="brand-symbol">
                AK<small>✦</small>
              </span>
              <span className="brand-word">
                AK CLEANERS<small>FRESHNESS YOU CAN TRUST</small>
              </span>
            </a>
            <p className="footer-tagline">
              Everyday cleaning, elevated — crafted for fresh kitchens, spotless
              bathrooms, and gleaming floors across Pakistan.
            </p>
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="footer-wa-pill"
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Order on WhatsApp ↗
            </motion.a>
          </div>

          <div className="footer-col">
            <h4>EXPLORE</h4>
            <a href="#home">Home</a>
            <a href="#collections">Collections</a>
            <a href="#shop">Shop all</a>
            <a href="#story">Our story</a>
            <a href="#reviews">Reviews</a>
          </div>

          <div className="footer-col">
            <h4>CONTACT</h4>
            <a href="tel:+923232370657">+92 323 2370657</a>
            <a href="tel:+923233233644">+92 323 3233644</a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Support ↗
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {currentYear} AK CLEANERS. All rights reserved.</span>
          <span>MADE FOR FRESHER EVERYDAYS.</span>
          <a className="back-top" href="#home">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
