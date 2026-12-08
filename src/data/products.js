export const WHATSAPP_NUMBER = "923232370657";

export const PRODUCTS = [
  {
    id: "dishwash-500",
    name: "Dishwash 500ml",
    title: "Dishwash",
    size: "500ml",
    category: "kitchen",
    tag: "KITCHEN CARE",
    typeLabel: "AK CLEANERS / DISHWASH",
    price: 250,
    image: "/images/dishwash-500ml.jpg",
    alt: "AK Cleaners Dishwash 500ml",
    desc: "AK Cleaners Dishwash in a handy 500ml size.",
    whatsappText: "I would like AK Cleaners Dishwash 500ml",
  },
  {
    id: "dishwash-1000",
    name: "Dishwash 1000ml",
    title: "Dishwash",
    size: "1000ml",
    category: "kitchen",
    tag: "KITCHEN CARE",
    typeLabel: "AK CLEANERS / DISHWASH",
    price: 450,
    image: "/images/dishwash-1000ml.jpg",
    alt: "AK Cleaners Dishwash 1000ml",
    desc: "AK Cleaners Dishwash in a larger 1000ml size.",
    whatsappText: "I would like AK Cleaners Dishwash 1000ml",
  },
  {
    id: "mop-1000",
    name: "Mop Cleaner 1000ml",
    title: "Mop Cleaner",
    size: "1000ml",
    category: "floor",
    tag: "FLOOR CARE",
    typeLabel: "AK CLEANERS / FLOOR CARE",
    price: 350,
    image: "/images/mop-cleaner-1000ml.jpg",
    alt: "AK Cleaners Mop Cleaner 1000ml",
    desc: "AK Cleaners Mop Cleaner in a 1000ml size.",
    whatsappText: "I would like AK Cleaners Mop Cleaner 1000ml",
  },
  {
    id: "restroom-500",
    name: "Restroom Cleaner 500ml",
    title: "Restroom Cleaner",
    size: "500ml",
    category: "bathroom",
    tag: "BATHROOM CARE",
    typeLabel: "AK CLEANERS / RESTROOM",
    price: 250,
    image: "/images/restroom-cleaner-500ml.jpg",
    alt: "AK Cleaners Restroom Cleaner 500ml",
    desc: "AK Cleaners Restroom Cleaner in a handy 500ml size.",
    whatsappText: "I would like AK Cleaners Restroom Cleaner 500ml",
  },
  {
    id: "restroom-1000",
    name: "Restroom Cleaner 1000ml",
    title: "Restroom Cleaner",
    size: "1000ml",
    category: "bathroom",
    tag: "BATHROOM CARE",
    typeLabel: "AK CLEANERS / RESTROOM",
    price: 450,
    image: "/images/restroom-cleaner-1000ml.jpg",
    alt: "AK Cleaners Restroom Cleaner 1000ml",
    desc: "AK Cleaners Restroom Cleaner in a larger 1000ml size.",
    whatsappText: "I would like AK Cleaners Restroom Cleaner 1000ml",
  },
];

export const FILTERS = [
  { id: "all", label: "All products", count: "05" },
  { id: "kitchen", label: "Kitchen" },
  { id: "bathroom", label: "Bathroom" },
  { id: "floor", label: "Floor care" },
];

export const COLLECTIONS = [
  {
    number: "01",
    subtitle: "FOR THE KITCHEN",
    title: "Dishwash",
    filter: "kitchen",
    tileClass: "tile-kitchen",
    orb: "✳",
  },
  {
    number: "02",
    subtitle: "FOR THE BATHROOM",
    title: "Restroom care",
    filter: "bathroom",
    tileClass: "tile-bath",
    orb: "✦",
  },
  {
    number: "03",
    subtitle: "FOR YOUR FLOORS",
    title: "Mop cleaner",
    filter: "floor",
    tileClass: "tile-floor",
    orb: "✳",
  },
];

export const VALUES = [
  {
    number: "01",
    icon: "⌂",
    title: "Made for home routines",
    description:
      "Everyday products for kitchen, bathroom and floor-care needs.",
  },
  {
    number: "02",
    icon: "✳",
    title: "A clear product range",
    description:
      "Choose the product and size that suits your regular cleaning routine.",
  },
  {
    number: "03",
    icon: "♡",
    title: "Here to help",
    description:
      "Contact our team directly for product details and order enquiries.",
  },
];

export const FAQS = [
  {
    question: "Which products are available?",
    answer:
      "The current collection includes Dishwash, Restroom Cleaner and Mop Cleaner in the sizes shown on this page.",
  },
  {
    question: "How can I place an order?",
    answer:
      "Add your selected items to the bag, fill in your customer details on the order slip, and send it straight to WhatsApp with your Order ID.",
  },
  {
    question: "How can I track my order on WhatsApp?",
    answer:
      "Every order generates a unique Order Tracking ID (e.g. AK-2026-XXXX). Use the Track Order button in the header or inside your bag to request an instant status update on WhatsApp.",
  },
  {
    question: "Are the listed prices final?",
    answer:
      "The website displays the prices provided for this collection. Please confirm current price and availability with AK Cleaners before placing an order.",
  },
  {
    question: "Can I ask about a product first?",
    answer:
      "Yes. Use the WhatsApp enquiry link on a product card or the contact details at the bottom of the page.",
  },
];

export const INITIAL_REVIEWS = [
  {
    _id: "seed-1",
    name: "Affan",
    product: "Dishwash 1000ml",
    rating: 5,
    city: "Karachi",
    comment:
      "Using AK Dishwash 1000ml in our kitchen for weeks now. Cuts through grease effortlessly, leaves a pleasant fresh scent, and feels gentle on hands.",
    verified: true,
    createdAt: "2026-12-06T10:00:00.000Z",
  },
  {
    _id: "seed-2",
    name: "Haris",
    product: "Restroom Cleaner 1000ml",
    rating: 5,
    city: "Lahore",
    comment:
      "Really impressed with the Restroom Cleaner! Keeps tiles and fixtures spotless and fresh without harsh chemical fumes. Ordering on WhatsApp was effortless.",
    verified: true,
    createdAt: "2026-12-05T14:30:00.000Z",
  },
  {
    _id: "seed-3",
    name: "Abdullah",
    product: "Mop Cleaner 1000ml",
    rating: 5,
    city: "Islamabad",
    comment:
      "The Mop Cleaner leaves our marble floors shining and streak-free with a clean fragrance that lingers all day. Truly great quality and value.",
    verified: true,
    createdAt: "2026-12-04T09:15:00.000Z",
  },
  {
    _id: "seed-4",
    name: "Ali",
    product: "Dishwash 500ml",
    rating: 5,
    city: "Karachi",
    comment:
      "Love the handy 500ml Dishwash bottle—rich formula so just a drop goes a long way. AK Cleaners has become our household go-to.",
    verified: true,
    createdAt: "2026-12-03T16:45:00.000Z",
  },
];

export function formatMoney(amount) {
  return "Rs. " + amount.toLocaleString("en-PK");
}

export function buildWhatsAppUrl(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function generateOrderId() {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `AK-2026-${randomDigits}`;
}
