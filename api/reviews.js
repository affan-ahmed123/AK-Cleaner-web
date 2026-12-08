import mongoose from "mongoose";
import Review from "../server/models/Review.js";

const SEED_REVIEWS = [
  {
    name: "Affan",
    product: "Dishwash 1000ml",
    rating: 5,
    city: "Karachi",
    comment:
      "Using AK Dishwash 1000ml in our kitchen for weeks now. Cuts through grease effortlessly, leaves a pleasant fresh scent, and feels gentle on hands.",
    verified: true,
  },
  {
    name: "Haris",
    product: "Restroom Cleaner 1000ml",
    rating: 5,
    city: "Lahore",
    comment:
      "Really impressed with the Restroom Cleaner! Keeps tiles and fixtures spotless and fresh without harsh chemical fumes. Ordering on WhatsApp was effortless.",
    verified: true,
  },
  {
    name: "Abdullah",
    product: "Mop Cleaner 1000ml",
    rating: 5,
    city: "Islamabad",
    comment:
      "The Mop Cleaner leaves our marble floors shining and streak-free with a clean fragrance that lingers all day. Truly great quality and value.",
    verified: true,
  },
  {
    name: "Ali",
    product: "Dishwash 500ml",
    rating: 5,
    city: "Karachi",
    comment:
      "Love the handy 500ml Dishwash bottle—rich formula so just a drop goes a long way. AK Cleaner has become our household go-to.",
    verified: true,
  },
];

let memoryReviews = SEED_REVIEWS.map((r, idx) => ({
  ...r,
  _id: `seed-${idx + 1}`,
  createdAt: new Date(Date.now() - (idx + 1) * 86400000).toISOString(),
}));

let cachedPromise = null;

async function connectToAtlas() {
  const uri = process.env.MONGODB_URI || "";
  const isPlaceholder =
    !uri ||
    uri.includes("<username>") ||
    uri.includes("<password>") ||
    uri.includes("<cluster-url>");

  if (isPlaceholder) return false;

  if (mongoose.connection.readyState === 1) return true;

  if (!cachedPromise) {
    cachedPromise = mongoose
      .connect(uri, { serverSelectionTimeoutMS: 5000 })
      .then(async () => {
        const count = await Review.countDocuments();
        if (count === 0) {
          await Review.insertMany(SEED_REVIEWS);
        }
        return true;
      })
      .catch(() => {
        cachedPromise = null;
        return false;
      });
  }

  return cachedPromise;
}

export default async function handler(req, res) {
  const dbReady = await connectToAtlas();

  if (req.method === "GET") {
    try {
      if (dbReady) {
        const reviews = await Review.find().sort({ createdAt: -1 }).lean();
        return res.status(200).json({ reviews, storage: "mongodb-atlas" });
      }
      return res
        .status(200)
        .json({ reviews: memoryReviews, storage: "memory-fallback" });
    } catch {
      return res.status(500).json({ error: "Failed to load reviews." });
    }
  }

  if (req.method === "POST") {
    try {
      const { name, product, rating, comment, city } = req.body || {};

      if (!name || !String(name).trim()) {
        return res.status(400).json({ error: "Please enter your name." });
      }
      if (!comment || !String(comment).trim()) {
        return res.status(400).json({ error: "Please write a short review." });
      }

      const payload = {
        name: String(name).trim().slice(0, 80),
        product: String(product || "Dishwash 1000ml").trim().slice(0, 100),
        rating: Math.min(5, Math.max(1, Number(rating) || 5)),
        comment: String(comment).trim().slice(0, 600),
        city:
          String(city || "Verified Customer").trim().slice(0, 60) ||
          "Verified Customer",
        verified: true,
      };

      if (dbReady) {
        const created = await Review.create(payload);
        return res
          .status(201)
          .json({ review: created, storage: "mongodb-atlas" });
      }

      const createdMemory = {
        ...payload,
        _id: `local-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      memoryReviews = [createdMemory, ...memoryReviews];
      return res
        .status(201)
        .json({ review: createdMemory, storage: "memory-fallback" });
    } catch {
      return res.status(500).json({ error: "Failed to save review." });
    }
  }

  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).json({ error: `Method ${req.method} not allowed` });
}
