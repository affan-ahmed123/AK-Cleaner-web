import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { INITIAL_REVIEWS, PRODUCTS } from "../data/products";

const LOCAL_REVIEWS_KEY = "ak_cleaners_reviews_cache";

const RATING_LABELS = {
  1: "Poor",
  2: "Fair",
  3: "Good",
  4: "Very Good",
  5: "Excellent",
};

function StarRow({ count }) {
  return (
    <div className="review-stars" aria-label={`${count} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`review-star-icon${star <= count ? " filled" : ""}`}
        >
          ★
        </span>
      ))}
      <span className="review-score-num">{Number(count).toFixed(1)}</span>
    </div>
  );
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [storageMode, setStorageMode] = useState("loading");
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [product, setProduct] = useState(PRODUCTS[1].name);
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadReviews() {
      try {
        const res = await fetch("/api/reviews");
        if (!res.ok) throw new Error("API unavailable");
        const data = await res.json();
        if (active && Array.isArray(data.reviews) && data.reviews.length > 0) {
          setReviews(data.reviews);
          setStorageMode(data.storage || "mongodb-atlas");
          return;
        }
      } catch {
        // Fallback to localStorage + seeded reviews when backend isn't running
        try {
          const cached = JSON.parse(localStorage.getItem(LOCAL_REVIEWS_KEY) || "[]");
          if (active && Array.isArray(cached) && cached.length > 0) {
            setReviews([...cached, ...INITIAL_REVIEWS]);
          }
        } catch {
          // ignore localStorage parse error
        }
        if (active) setStorageMode("local-cache");
      }
    }

    loadReviews();
    return () => {
      active = false;
    };
  }, []);

  const averageRating = useMemo(() => {
    if (!reviews.length) return "5.0";
    const sum = reviews.reduce((acc, r) => acc + Number(r.rating || 5), 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  async function handleSubmit(e) {
    e.preventDefault();
    setFeedback(null);

    if (!name.trim() || !comment.trim()) {
      setFeedback({
        type: "error",
        text: "Please enter your name and review message.",
      });
      return;
    }

    if (!rating) {
      setFeedback({
        type: "error",
        text: "Please select a star rating.",
      });
      return;
    }

    setSubmitting(true);
    const payload = {
      name: name.trim(),
      city: city.trim() || "Verified Customer",
      product,
      rating,
      comment: comment.trim(),
    };

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Could not submit review");
      }

      const data = await res.json();
      setReviews((prev) => [data.review, ...prev]);
      setStorageMode(data.storage || storageMode);
      setFeedback({
        type: "success",
        text:
          data.storage === "mongodb-atlas"
            ? "Thank you! Your review has been saved to MongoDB Atlas."
            : "Thank you! Your review has been added.",
      });
      setName("");
      setCity("");
      setComment("");
      setRating(0);
    } catch {
      const localReview = {
        ...payload,
        _id: `local-${Date.now()}`,
        verified: true,
        createdAt: new Date().toISOString(),
      };
      setReviews((prev) => [localReview, ...prev]);
      try {
        const existing = JSON.parse(
          localStorage.getItem(LOCAL_REVIEWS_KEY) || "[]"
        );
        localStorage.setItem(
          LOCAL_REVIEWS_KEY,
          JSON.stringify([localReview, ...existing])
        );
      } catch {
        // ignore storage errors
      }
      setFeedback({
        type: "success",
        text: "Thank you! Your review is now live.",
      });
      setName("");
      setCity("");
      setComment("");
      setRating(0);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="reviews-section section-wrap" id="reviews">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.18 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <p className="eyebrow">CUSTOMER PLEASURE</p>
          <h2>
            Loved by homes
            <br />
            <em>across Pakistan.</em>
          </h2>
        </div>

        <div className="reviews-summary-pill">
          <strong>★ {averageRating}</strong>
          <span>Based on {reviews.length} customer reviews</span>
        </div>
      </motion.div>

      <div className="reviews-layout">
        <motion.div layout className="reviews-grid">
          <AnimatePresence mode="popLayout">
            {reviews.map((review, index) => (
              <motion.article
                layout
                key={review._id || `${review.name}-${index}`}
                className="review-card"
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.12 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.07, 0.28) }}
                whileHover={{ y: -6, scale: 1.015 }}
              >
                <div className="review-card-head">
                  <div className="review-author">
                    <span className="review-avatar">
                      {review.name.slice(0, 1).toUpperCase()}
                    </span>
                    <div>
                      <h3>{review.name}</h3>
                      <small>{review.city || "Verified Customer"}</small>
                    </div>
                  </div>
                  <StarRow count={Number(review.rating) || 5} />
                </div>

                <p className="review-comment">“{review.comment}”</p>

                <div className="review-card-foot">
                  <span className="review-product-pill">{review.product}</span>
                  <span className="review-verified">✓ Verified Buyer</span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          className="review-form-card"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.55 }}
        >
          <p className="eyebrow">SHARE YOUR EXPERIENCE</p>
          <h3>Write a Review</h3>
          <p>
            Tried AK Cleaners at home? Leave your feedback below—stored via
            MongoDB Atlas.
          </p>

          <form className="review-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="reviewName">Your Name</label>
              <input
                id="reviewName"
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="reviewCity">City (Optional)</label>
              <input
                id="reviewCity"
                type="text"
                placeholder="Enter your city (optional)"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="reviewProduct">Product Used</label>
              <select
                id="reviewProduct"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
              >
                {PRODUCTS.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label>Rating</label>
              <div className="star-picker-row">
                <div
                  className="star-picker"
                  role="group"
                  aria-label="Select star rating"
                  onMouseLeave={() => setHoveredRating(0)}
                >
                  {[1, 2, 3, 4, 5].map((star) => {
                    const activeValue = hoveredRating || rating;
                    const isActive = star <= activeValue;
                    return (
                      <motion.button
                        key={star}
                        type="button"
                        whileHover={{ scale: 1.15, y: -2 }}
                        whileTap={{ scale: 0.86 }}
                        className={`star-btn${isActive ? " active" : ""}`}
                        onMouseEnter={() => setHoveredRating(star)}
                        onClick={() => setRating(star)}
                        aria-label={`${star} star${star > 1 ? "s" : ""}`}
                      >
                        ★
                      </motion.button>
                    );
                  })}
                </div>
                <span className="star-rating-caption">
                  {(hoveredRating || rating) > 0
                    ? `${hoveredRating || rating}/5 · ${RATING_LABELS[hoveredRating || rating]}`
                    : "Tap a star to rate"}
                </span>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="reviewComment">Your Review</label>
              <textarea
                id="reviewComment"
                rows={3}
                placeholder="Share how AK Cleaners worked for your home..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              />
            </div>

            {feedback && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className={`form-feedback ${feedback.type}`}
              >
                {feedback.text}
              </motion.div>
            )}

            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={submitting}
              className="button button-light review-submit-btn"
            >
              {submitting ? "Saving review..." : "Submit Review"}
              <span>↗</span>
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
