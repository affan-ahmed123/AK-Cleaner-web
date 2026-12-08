import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { buildWhatsAppUrl, formatMoney } from "../data/products";

export default function TrackOrderModal({ isOpen, onClose, recentOrders }) {
  const [orderIdInput, setOrderIdInput] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [error, setError] = useState("");

  function handleTrackSubmit(e) {
    e.preventDefault();
    setError("");

    const trimmedId = orderIdInput.trim().toUpperCase();
    if (!trimmedId) {
      setError("Please enter your Order ID (e.g. AK-2026-1234).");
      return;
    }

    const matchedOrder = recentOrders.find(
      (o) => o.orderId.toUpperCase() === trimmedId
    );

    const lines = [
      "Hello AK Cleaners! I would like to track my order status:",
      `• Order ID: ${trimmedId}`,
      matchedOrder
        ? `• Customer: ${matchedOrder.customerName}`
        : null,
      customerPhone.trim() || matchedOrder?.customerPhone
        ? `• Phone: ${customerPhone.trim() || matchedOrder.customerPhone}`
        : null,
      matchedOrder
        ? `• Order Total: ${formatMoney(matchedOrder.subtotal)}`
        : null,
      "Please share the latest delivery update.",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(lines), "_blank", "noopener,noreferrer");
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="quick-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="modal-backdrop" onClick={onClose} />
          <motion.div
            className="modal-card track-modal-card"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <button
              type="button"
              className="close-button modal-close"
              aria-label="Close order tracker"
              onClick={onClose}
            >
              ×
            </button>

            <p className="eyebrow">WHATSAPP ORDER TRACKING</p>
            <h2
              style={{
                font: '700 24px "Outfit", sans-serif',
                color: "#123f32",
                margin: "10px 0 8px",
              }}
            >
              Track Your Order
            </h2>
            <p
              style={{
                fontSize: "11px",
                color: "#6b7a6f",
                lineHeight: 1.7,
                margin: "0 0 16px",
              }}
            >
              Enter your AK Cleaners Order ID or pick a recent order slip below
              to get an instant status update on WhatsApp.
            </p>

            {recentOrders.length > 0 && (
              <div className="track-recent-list">
                {recentOrders.slice(0, 3).map((ord) => (
                  <motion.button
                    key={ord.orderId}
                    type="button"
                    whileHover={{ y: -2, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="track-recent-item"
                    onClick={() => {
                      setOrderIdInput(ord.orderId);
                      setCustomerPhone(ord.customerPhone || "");
                      setError("");
                    }}
                  >
                    <div>
                      <strong>{ord.orderId}</strong>
                      <div style={{ fontSize: "9px", color: "#738377" }}>
                        {ord.customerName} · {ord.dateFormatted}
                      </div>
                    </div>
                    <strong style={{ color: "#2f7a57" }}>
                      {formatMoney(ord.subtotal)}
                    </strong>
                  </motion.button>
                ))}
              </div>
            )}

            <form className="slip-form" onSubmit={handleTrackSubmit}>
              <div className="slip-field">
                <label htmlFor="trackOrderId">Order ID *</label>
                <input
                  id="trackOrderId"
                  type="text"
                  placeholder="e.g. AK-2026-4821"
                  value={orderIdInput}
                  onChange={(e) => setOrderIdInput(e.target.value)}
                  required
                />
              </div>

              <div className="slip-field">
                <label htmlFor="trackOrderPhone">Phone Number (Optional)</label>
                <input
                  id="trackOrderPhone"
                  type="tel"
                  placeholder="e.g. 0300 1234567"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                />
              </div>

              {error && <p className="slip-error">{error}</p>}

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="button button-dark checkout-button"
                style={{ marginTop: "6px" }}
              >
                Track on WhatsApp <span>↗</span>
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
