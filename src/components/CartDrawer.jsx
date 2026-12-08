import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  buildWhatsAppUrl,
  formatMoney,
  generateOrderId,
  getCartProduct,
} from "../data/products";

const STEPS = [
  { id: "bag", label: "1. Bag" },
  { id: "slip", label: "2. Details" },
  { id: "receipt", label: "3. Slip" },
];

export default function CartDrawer({
  isOpen,
  cart,
  cartCount,
  cartSubtotal,
  onClose,
  onChangeQty,
  onClearCart,
  onOrderPlaced,
  onOpenTrackOrder,
}) {
  const [step, setStep] = useState("bag"); // "bag" | "slip" | "receipt"
  const [emptyNotice, setEmptyNotice] = useState(false);
  const [formError, setFormError] = useState("");

  const [orderId, setOrderId] = useState(() => generateOrderId());
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [orderNotes, setOrderNotes] = useState("");
  const [lastReceipt, setLastReceipt] = useState(null);

  const entries = Object.entries(cart);

  useEffect(() => {
    if (entries.length > 0 && emptyNotice) {
      setEmptyNotice(false);
    }
  }, [entries.length, emptyNotice]);

  useEffect(() => {
    if (!isOpen) {
      setEmptyNotice(false);
      setFormError("");
      if (step === "receipt") {
        setStep("bag");
      }
    }
  }, [isOpen, step]);

  function handleProceedToSlip() {
    if (!entries.length) {
      setEmptyNotice(true);
      return;
    }
    setOrderId(generateOrderId());
    setFormError("");
    setStep("slip");
  }

  function buildOrderSlipText(record) {
    const itemLines = record.items
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name} × ${item.qty} (${formatMoney(item.price)} each) = ${formatMoney(item.lineTotal)}`
      )
      .join("\n");

    return [
      "================================",
      "*AK CLEANER — OFFICIAL ORDER SLIP*",
      "================================",
      `*Order ID:* ${record.orderId}`,
      `*Date:* ${record.dateFormatted}`,
      "*Status:* Pending Confirmation",
      "",
      "*CUSTOMER DETAILS*",
      `• Name: ${record.customerName}`,
      `• Phone: ${record.customerPhone}`,
      `• City: ${record.customerCity || "Not specified"}`,
      `• Delivery Address: ${record.customerAddress}`,
      record.orderNotes ? `• Notes: ${record.orderNotes}` : null,
      "",
      "*ORDER ITEMS*",
      itemLines,
      "",
      `*Subtotal:* ${formatMoney(record.subtotal)}`,
      "*Payment:* Cash on Delivery (Confirm on WhatsApp)",
      "--------------------------------",
      `Track your order anytime by sending Order ID *${record.orderId}* on this chat.`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function handleSendSlip(e) {
    e.preventDefault();
    setFormError("");

    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      setFormError("Please fill in your name, phone number, and delivery address.");
      return;
    }

    const items = entries.map(([id, qty]) => {
      const product = getCartProduct(id);
      return {
        id,
        name: product.name,
        price: product.price,
        qty,
        lineTotal: product.price * qty,
      };
    });

    const record = {
      orderId,
      dateFormatted: new Date().toLocaleString("en-PK", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerCity: customerCity.trim(),
      customerAddress: customerAddress.trim(),
      orderNotes: orderNotes.trim(),
      items,
      subtotal: cartSubtotal,
    };

    const slipText = buildOrderSlipText(record);
    record.whatsappUrl = buildWhatsAppUrl(slipText);

    setLastReceipt(record);
    onOrderPlaced(record);
    onClearCart();
    setStep("receipt");

    window.open(record.whatsappUrl, "_blank", "noopener,noreferrer");
  }

  function handleTrackReceiptOnWhatsApp() {
    if (!lastReceipt) return;
    const msg = `Hello AK Cleaner! Please share the tracking & delivery status for my order:\n• Order ID: ${lastReceipt.orderId}\n• Name: ${lastReceipt.customerName}\n• Phone: ${lastReceipt.customerPhone}`;
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="drawer-backdrop"
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />

          <motion.aside
            key="cart-drawer"
            className="cart-drawer"
            aria-label="Shopping bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            <div className="drawer-head">
              <div>
                <p className="eyebrow">
                  {step === "bag" && "YOUR SELECTION"}
                  {step === "slip" && "CUSTOMER ORDER SLIP"}
                  {step === "receipt" && "ORDER SLIP GENERATED"}
                </p>
                <h2>
                  {step === "bag" && (
                    <>
                      Your bag <span>({cartCount})</span>
                    </>
                  )}
                  {step === "slip" && "Order Details"}
                  {step === "receipt" && "Order Receipt"}
                </h2>
              </div>
              <motion.button
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                type="button"
                className="close-button"
                aria-label="Close bag"
                onClick={onClose}
              >
                ×
              </motion.button>
            </div>

            <div className="drawer-steps" aria-label="Checkout progress">
              {STEPS.map((s) => (
                <span
                  key={s.id}
                  className={`drawer-step-pill${step === s.id ? " active" : ""}`}
                >
                  {s.label}
                </span>
              ))}
            </div>

            <div className="cart-items">
              {step === "bag" && (
                <>
                  {entries.length > 0 ? (
                    <AnimatePresence initial={false}>
                      {entries.map(([id, qty]) => {
                        const product = getCartProduct(id);
                        if (!product) return null;
                        return (
                          <motion.div
                            layout
                            key={id}
                            className="cart-row"
                            initial={{ opacity: 0, y: 14, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 48, scale: 0.95 }}
                            whileHover={{ y: -2 }}
                            transition={{ duration: 0.22 }}
                          >
                            <div className="cart-thumb">
                              <img src={product.image} alt={product.name} />
                            </div>

                            <div className="cart-info">
                              <div className="cart-info-top">
                                <span className="cart-tag-pill">{product.tag}</span>
                                <button
                                  type="button"
                                  className="cart-remove-btn"
                                  aria-label={`Remove ${product.name}`}
                                  onClick={() => onChangeQty(id, -qty)}
                                >
                                  Remove
                                </button>
                              </div>

                              <h3>{product.name}</h3>
                              <p>{formatMoney(product.price)} each</p>

                              <div className="cart-bottom-bar">
                                <div className="qty-controls">
                                  <button
                                    type="button"
                                    aria-label="Decrease quantity"
                                    onClick={() => onChangeQty(id, -1)}
                                  >
                                    −
                                  </button>
                                  <span>{qty}</span>
                                  <button
                                    type="button"
                                    aria-label="Increase quantity"
                                    onClick={() => onChangeQty(id, 1)}
                                  >
                                    ＋
                                  </button>
                                </div>
                                <strong className="cart-line-price">
                                  {formatMoney(product.price * qty)}
                                </strong>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  ) : (
                    <div className="empty-bag-card">
                      <span className="empty-bag-orb">✦</span>
                      <h3>
                        {emptyNotice
                          ? "Add a product first"
                          : "Your bag is empty"}
                      </h3>
                      <p>
                        {emptyNotice
                          ? "Pick an AK Cleaner essential before creating your WhatsApp order slip."
                          : "Your bag is waiting for a little freshness. Explore our everyday essentials."}
                      </p>
                      <a
                        href="#shop"
                        className="button button-dark"
                        onClick={onClose}
                      >
                        Browse Products <span>↗</span>
                      </a>
                    </div>
                  )}
                </>
              )}

              {step === "slip" && (
                <form
                  id="orderSlipForm"
                  className="slip-form"
                  onSubmit={handleSendSlip}
                >
                  <div className="slip-banner">
                    <span>Order Tracking ID</span>
                    <strong>{orderId}</strong>
                  </div>

                  <div className="slip-field">
                    <label htmlFor="slipName">Customer Name *</label>
                    <input
                      id="slipName"
                      type="text"
                      placeholder="Enter your full name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="slip-field">
                    <label htmlFor="slipPhone">Phone / WhatsApp *</label>
                    <input
                      id="slipPhone"
                      type="tel"
                      placeholder="e.g. 0300 1234567"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      required
                    />
                  </div>

                  <div className="slip-field">
                    <label htmlFor="slipCity">City</label>
                    <input
                      id="slipCity"
                      type="text"
                      placeholder="e.g. Karachi, Lahore, Islamabad"
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                    />
                  </div>

                  <div className="slip-field">
                    <label htmlFor="slipAddress">Delivery Address *</label>
                    <textarea
                      id="slipAddress"
                      rows={2}
                      placeholder="House, street, area / sector"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      required
                    />
                  </div>

                  <div className="slip-field">
                    <label htmlFor="slipNotes">Order Notes (Optional)</label>
                    <input
                      id="slipNotes"
                      type="text"
                      placeholder="Landmark or preferred delivery time"
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                    />
                  </div>

                  <div className="slip-items-preview">
                    <h4>ORDER SLIP SUMMARY</h4>
                    {entries.map(([id, qty]) => {
                      const p = getCartProduct(id);
                      if (!p) return null;
                      return (
                        <div key={id} className="slip-line">
                          <span>
                            {p.name} × {qty}
                          </span>
                          <strong>{formatMoney(p.price * qty)}</strong>
                        </div>
                      );
                    })}
                  </div>

                  {formError && <p className="slip-error">{formError}</p>}
                </form>
              )}

              {step === "receipt" && lastReceipt && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="receipt-card"
                >
                  <div className="receipt-header">
                    <div>
                      <strong>{lastReceipt.orderId}</strong>
                      <div style={{ fontSize: "9px", color: "#6d7d71" }}>
                        {lastReceipt.dateFormatted}
                      </div>
                    </div>
                    <span className="receipt-badge">WHATSAPP SLIP READY</span>
                  </div>

                  <div className="receipt-meta">
                    <p>
                      <strong>Customer:</strong> {lastReceipt.customerName} (
                      {lastReceipt.customerPhone})
                    </p>
                    <p>
                      <strong>Address:</strong> {lastReceipt.customerAddress}
                      {lastReceipt.customerCity
                        ? `, ${lastReceipt.customerCity}`
                        : ""}
                    </p>
                    {lastReceipt.orderNotes && (
                      <p>
                        <strong>Notes:</strong> {lastReceipt.orderNotes}
                      </p>
                    )}
                  </div>

                  <div style={{ marginTop: "12px" }}>
                    {lastReceipt.items.map((item) => (
                      <div key={item.id} className="slip-line">
                        <span>
                          {item.name} × {item.qty}
                        </span>
                        <strong>{formatMoney(item.lineTotal)}</strong>
                      </div>
                    ))}
                  </div>

                  <div className="receipt-total-row">
                    <span>Subtotal</span>
                    <span>{formatMoney(lastReceipt.subtotal)}</span>
                  </div>
                </motion.div>
              )}
            </div>

            <div className="drawer-foot">
              {step === "bag" && (
                <>
                  <div className="subtotal-card">
                    <div className="subtotal-meta">
                      <span>Items in bag</span>
                      <span>{cartCount}</span>
                    </div>
                    <div className="subtotal">
                      <span>Subtotal</span>
                      <strong>{formatMoney(cartSubtotal)}</strong>
                    </div>
                  </div>
                  <p>
                    Fill out your customer slip next to send an itemized order &amp;
                    tracking ID to WhatsApp.
                  </p>
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    className="button button-dark checkout-button"
                    onClick={handleProceedToSlip}
                  >
                    Proceed to Order Slip <span>↗</span>
                  </motion.button>
                  <button
                    type="button"
                    className="drawer-secondary-btn"
                    onClick={() => {
                      onClose();
                      onOpenTrackOrder();
                    }}
                  >
                    Track an Existing Order on WhatsApp
                  </button>
                </>
              )}

              {step === "slip" && (
                <>
                  <div className="subtotal" style={{ marginBottom: "10px" }}>
                    <span>Total Payable</span>
                    <strong>{formatMoney(cartSubtotal)}</strong>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    form="orderSlipForm"
                    className="button button-dark checkout-button"
                  >
                    Send Order Slip on WhatsApp <span>↗</span>
                  </motion.button>
                  <button
                    type="button"
                    className="drawer-secondary-btn"
                    onClick={() => setStep("bag")}
                  >
                    ← Back to Bag
                  </button>
                </>
              )}

              {step === "receipt" && lastReceipt && (
                <>
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    className="button button-dark checkout-button"
                    onClick={handleTrackReceiptOnWhatsApp}
                  >
                    Track Order on WhatsApp <span>↗</span>
                  </motion.button>
                  <button
                    type="button"
                    className="drawer-secondary-btn"
                    onClick={() =>
                      window.open(
                        lastReceipt.whatsappUrl,
                        "_blank",
                        "noopener,noreferrer"
                      )
                    }
                  >
                    Re-open Order Slip on WhatsApp
                  </button>
                </>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
