AK CLEANERS REACT STORE
-----------------------
Converted to React.js with Vite, Framer Motion animations, WhatsApp Order Slip & Tracking, and MongoDB Atlas Reviews API.

Structure:
- index.html: Root HTML template
- .env / .env.example: MongoDB Atlas URI and API port configuration
- server/index.js & server/models/Review.js: Express + Mongoose API for customer reviews
- public/images/: Product images
- src/main.jsx & src/App.jsx: React entry point and store state
- src/data/products.js: Product catalog, collections, seeded reviews, FAQs, and WhatsApp helpers
- src/styles/global.css: Enhanced emerald & gold color palette and responsive layout
- src/components/: Modular UI components (Header, Hero, Collections, ShopSection, EditorialAndValues, ReviewsSection, FaqAndContact, CartDrawer, QuickViewModal, TrackOrderModal)

MONGODB ATLAS SETUP:
1. Open `.env` and replace `<username>`, `<password>`, and `<cluster-url>` in `MONGODB_URI` with your MongoDB Atlas connection string.
2. When connected, the server automatically seeds the 4 initial reviews (Affan, Haris, Abdullah, Ali) if the `reviews` collection is empty.

COMMANDS:
- npm install      (install frontend & backend dependencies)
- npm run dev      (start both Express API on :5000 and Vite dev server)
- npm run server   (start Express Reviews API only)
- npm run client   (start Vite frontend only)
- npm run build    (build production bundle into dist/)

Note: Checkout generates an itemized Order Slip with a unique Tracking ID and opens WhatsApp for order confirmation and live tracking.
