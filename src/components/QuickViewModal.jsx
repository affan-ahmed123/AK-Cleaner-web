import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { formatMoney } from "../data/products";

export default function QuickViewModal({ product, onClose, onAddToCart }) {
  const [selectedVariant, setSelectedVariant] = useState(null);

  useEffect(() => {
    if (product?.variants?.length) {
      setSelectedVariant(product.variants[0].id);
    } else {
      setSelectedVariant(null);
    }
  }, [product]);

  const activeVariant =
    selectedVariant || (product?.variants?.length ? product.variants[0].id : null);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="quick-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="modal-backdrop" onClick={onClose} />
          <motion.div
            className="modal-card"
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <button
              type="button"
              className="close-button modal-close"
              aria-label="Close quick view"
              onClick={onClose}
            >
              ×
            </button>

            <div className="modal-product">
              <img src={product.image} alt={product.name} />
              <div>
                <p className="eyebrow">AK CLEANER / PRODUCT DETAILS</p>
                <h2>{product.name}</h2>
                <p>{product.desc}</p>
                <div className="modal-price">{formatMoney(product.price)}</div>

                {product.variants && (
                  <div
                    className="variant-picker modal-variant-picker"
                    role="group"
                    aria-label="Choose variant"
                  >
                    <span className="variant-label">Select Color:</span>
                    <div className="variant-options">
                      {product.variants.map((variant) => (
                        <button
                          key={variant.id}
                          type="button"
                          className={`variant-btn${activeVariant === variant.id ? " active" : ""}`}
                          onClick={() => setSelectedVariant(variant.id)}
                        >
                          <i
                            className="variant-dot"
                            style={{ backgroundColor: variant.color }}
                          />
                          {variant.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <motion.button
                  whileTap={{ scale: 0.96 }}
                  type="button"
                  className="button button-dark"
                  onClick={() => {
                    onAddToCart(
                      activeVariant
                        ? `${product.id}__${activeVariant}`
                        : product.id
                    );
                    onClose();
                  }}
                >
                  Add to bag <span>＋</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
