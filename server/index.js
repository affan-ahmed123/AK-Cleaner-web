import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Review from "./models/Review.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "";

app.use(cors());
app.use(express.json());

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
      "Love the handy 500ml Dishwash bottle—rich formula so just a drop goes a long way. AK Cleaners has become our household go-to.",
    verified: true,
  },
];

// In-memory fallback when MONGODB_URI is not yet configured with live Atlas credentials
let memoryReviews = SEED_REVIEWS.map((r, idx) => ({
  ...r,
  _id: `seed-${idx + 1}`,
  createdAt: new Date(Date.now() - (idx + 1) * 86400000).toISOString(),
}));

let dbConnected = false;

async function connectDatabase() {
  const isPlaceholder =
    !MONGODB_URI ||
    MONGODB_URI.includes("<username>") ||
    MONGODB_URI.includes("<password>") ||
    MONGODB_URI.includes("<cluster-url>");

  if (isPlaceholder) {
    console.log(
      "MONGODB_URI in .env uses placeholder credentials. Running reviews API in local memory fallback mode until Atlas URI is configured."
    );
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    dbConnected = true;
    console.log("Connected to MongoDB Atlas successfully.");

    const existingCount = await Review.countDocuments();
    if (existingCount === 0) {
      await Review.insertMany(SEED_REVIEWS);
      console.log("Seeded initial 4 customer reviews (Affan, Haris, Abdullah, Ali) into MongoDB Atlas.");
    }
  } catch (err) {
    console.warn(
      "Could not connect to MongoDB Atlas (falling back to in-memory reviews):",
      err.message
    );
  }
}

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    storage: dbConnected ? "mongodb-atlas" : "memory-fallback",
  });
});

app.get("/api/reviews", async (_req, res) => {
  try {
    if (dbConnected) {
      const reviews = await Review.find().sort({ createdAt: -1 }).lean();
      return res.json({ reviews, storage: "mongodb-atlas" });
    }
    return res.json({ reviews: memoryReviews, storage: "memory-fallback" });
  } catch (err) {
    console.error("Error fetching reviews:", err);
    return res.status(500).json({ error: "Failed to load reviews." });
  }
});

app.post("/api/reviews", async (req, res) => {
  try {
    const { name, product, rating, comment, city } = req.body || {};

    if (!name || !String(name).trim()) {
      return res.status(400).json({ error: "Please enter your name." });
    }
    if (!comment || !String(comment).trim()) {
      return res.status(400).json({ error: "Please write a short review." });
    }

    const numericRating = Math.min(5, Math.max(1, Number(rating) || 5));
    const payload = {
      name: String(name).trim().slice(0, 80),
      product: String(product || "Dishwash 1000ml").trim().slice(0, 100),
      rating: numericRating,
      comment: String(comment).trim().slice(0, 600),
      city: String(city || "Verified Customer").trim().slice(0, 60) || "Verified Customer",
      verified: true,
    };

    if (dbConnected) {
      const created = await Review.create(payload);
      return res.status(201).json({ review: created, storage: "mongodb-atlas" });
    }

    const createdMemory = {
      ...payload,
      _id: `local-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    memoryReviews = [createdMemory, ...memoryReviews];
    return res.status(201).json({ review: createdMemory, storage: "memory-fallback" });
  } catch (err) {
    console.error("Error saving review:", err);
    return res.status(500).json({ error: "Failed to save review." });
  }
});

connectDatabase().finally(() => {
  app.listen(PORT, () => {
    console.log(`AK Cleaners Reviews API running on http://localhost:${PORT}`);
  });
});
