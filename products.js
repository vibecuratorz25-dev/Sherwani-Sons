// ============================================================
//  SHERWANI SONS — PRODUCT CATALOG  (Ultimate Edition)
//  ✏️  Edit this file OR use the Admin Panel (admin.html)
// ============================================================
//
//  MULTI-IMAGE:  images: ["images/front.jpg","images/back.jpg","images/detail.jpg"]
//  VIDEO:        video: "videos/demo.mp4"   (optional, shown as first tab)
//  SINGLE IMAGE: image: "images/photo.jpg"  (still works too)
//  CATEGORY:     "sherwani" | "kurta" | "indo" | "achkan"
//  BADGE:        "new" | "hot" | ""
//  PRICE:        Numbers only, no ₹
//  ORIGINAL:     0 = no discount
//
// ============================================================

const PRODUCTS = [
  {
    id: 1,
    name: "Tushar's Nawabi Gold Sherwani",
    fabric: "Pure Silk · Zari Embroidery",
    description: "A masterpiece of Lucknowi craftsmanship with intricate zari work on pure silk. Perfect for the groom who wants to command every room.",
    price: 28500,
    originalPrice: 34000,
    category: "sherwani",
    badge: "new",
    colors: ["#C9A84C","#1A1714","#8B1A1A"],
    sizes: ["36","38","40","42","44","46"],
    images: ["images/sher2.jpeg","images/sher3.jpeg","images/sherwani1.jpg"],
    video: "",
    bgStyle: "linear-gradient(135deg,#1E1510,#3D2B0F 50%,#1E1510)"
  },
  {
    id: 2,
    name: "Royal Blue Achkan",
    fabric: "Velvet · Thread Work",
    description: "Rich royal blue velvet with delicate thread embroidery at collar and cuffs. A statement piece for receptions and formal occasions.",
    price: 22000,
    originalPrice: 27500,
    category: "achkan",
    badge: "hot",
    colors: ["#1A3A6B","#0D0D0D","#C9A84C"],
    sizes: ["36","38","40","42","44"],
    images: ["images/sher2.jpeg","images/sherwani1.jpg"],
    video: "",
    bgStyle: "linear-gradient(135deg,#0A0F1A,#1A2840 50%,#0A0F1A)"
  },
  {
    id: 3,
    name: "Crimson Bandhgala",
    fabric: "Brocade · Button Work",
    description: "Deep crimson brocade bandhgala with silk-covered buttons. Exudes old-world charm with a modern silhouette.",
    price: 18500,
    originalPrice: 0,
    category: "achkan",
    badge: "",
    colors: ["#8B1A1A","#3D0A0A","#C9A84C"],
    sizes: ["36","38","40","42","44","46"],
    images: ["images/sher3.jpeg","images/sher2.jpeg"],
    video: "",
    bgStyle: "linear-gradient(135deg,#1A0A0A,#3D1414 50%,#1A0A0A)"
  },
  {
    id: 4,
    name: "Emerald Kurta Set",
    fabric: "Muslin · Chikankari",
    description: "Hand-done chikankari on fine muslin fabric in a rich emerald tone. Comes with matching churidar and dupatta.",
    price: 9500,
    originalPrice: 12000,
    category: "kurta",
    badge: "new",
    colors: ["#1A3D1A","#0A2010","#C9A84C"],
    sizes: ["38","40","42","44"],
    images: [],
    video: "",
    bgStyle: "linear-gradient(135deg,#0F1A0F,#1A3320 50%,#0F1A0F)"
  },
  {
    id: 5,
    name: "Heritage Brown Sherwani",
    fabric: "Dupion Silk · Resham Work",
    description: "Warm earthy tones in dupion silk with resham embroidery. A timeless classic that photographs beautifully.",
    price: 31000,
    originalPrice: 0,
    category: "sherwani",
    badge: "",
    colors: ["#5C3A1A","#3D2410","#C9A84C"],
    sizes: ["36","38","40","42","44","46","48"],
    images: [],
    video: "",
    bgStyle: "linear-gradient(135deg,#1A1514,#3D2E28 50%,#1A1514)"
  },
  {
    id: 6,
    name: "Midnight Indo-Western",
    fabric: "Terry Wool · Contrast Trim",
    description: "Contemporary fusion silhouette in midnight blue terry wool with gold contrast trim. For the modern groom who breaks rules.",
    price: 16500,
    originalPrice: 19000,
    category: "indo",
    badge: "hot",
    colors: ["#1A1A3D","#0A0A2A","#C9A84C"],
    sizes: ["38","40","42","44","46"],
    images: [],
    video: "",
    bgStyle: "linear-gradient(135deg,#0F0F1A,#20203D 50%,#0F0F1A)"
  },
  {
    id: 7,
    name: "Ivory Pearl Sherwani",
    fabric: "Raw Silk · Pearl Buttons",
    description: "Pristine ivory raw silk with hand-set pearl buttons and subtle silver embroidery. The ultimate groom's choice.",
    price: 35000,
    originalPrice: 42000,
    category: "sherwani",
    badge: "new",
    colors: ["#F5F0E8","#D4C9A8","#C9A84C"],
    sizes: ["36","38","40","42","44"],
    images: [],
    video: "",
    bgStyle: "linear-gradient(135deg,#1A1810,#2C2818 50%,#1A1810)"
  },
  {
    id: 8,
    name: "Sage Green Kurta Set",
    fabric: "Cotton Silk · Block Print",
    description: "Refreshing sage green in cotton-silk blend with hand block printing. Perfect for mehendi and day functions.",
    price: 7500,
    originalPrice: 0,
    category: "kurta",
    badge: "",
    colors: ["#4A6741","#2C4028","#C9A84C"],
    sizes: ["38","40","42","44","46"],
    images: [],
    video: "",
    bgStyle: "linear-gradient(135deg,#0A120A,#182018 50%,#0A120A)"
  },
  {
    id: 9,
    name: "Maroon Velvet Sherwani",
    fabric: "Pure Velvet · Zardozi Work",
    description: "Opulent maroon velvet adorned with heavy zardozi embroidery on yoke and sleeves. A royal choice for winter weddings.",
    price: 42000,
    originalPrice: 52000,
    category: "sherwani",
    badge: "hot",
    colors: ["#6B1414","#3D0A0A","#C9A84C"],
    sizes: ["38","40","42","44","46"],
    images: [],
    video: "",
    bgStyle: "linear-gradient(135deg,#1A0808,#3D1010 50%,#1A0808)"
  },
  {
    id: 10,
    name: "Champagne Indo-Western",
    fabric: "Georgette · Sequin Work",
    description: "Light champagne georgette with subtle sequin scatter. The perfect fusion look for sangeet and cocktail nights.",
    price: 14000,
    originalPrice: 17500,
    category: "indo",
    badge: "new",
    colors: ["#C9A84C","#A08030","#1A1714"],
    sizes: ["36","38","40","42","44"],
    images: [],
    video: "",
    bgStyle: "linear-gradient(135deg,#1A1600,#2C2408 50%,#1A1600)"
  }
];

// ============================================================
//  STORE SETTINGS  (also editable in Admin Panel)
// ============================================================
const STORE_CONFIG = {
  storeName:         "Sherwani Sons",
  tagline:           "Handcrafted Sherwanis & Gents Couture",
  whatsappNumber:    "919509560919",
  currency:          "₹",
  gstPercent:        5,
  freeShippingAbove: 15000,
  shippingCharge:    299
};

// ============================================================
//  CATEGORIES  (add/remove here or in Admin Panel)
// ============================================================
const CATEGORIES = [
  { id: "sherwani", label: "Wedding Sherwanis",   subLabel: "Premium Collection",  bg: "linear-gradient(to bottom,#1A1714,#2C2416)" },
  { id: "kurta",    label: "Luxury Kurta Sets",   subLabel: "Everyday Elegance",    bg: "linear-gradient(to bottom,#0D1117,#1A2233)" },
  { id: "indo",     label: "Indo-Western",         subLabel: "Fusion Styles",        bg: "linear-gradient(to bottom,#17120A,#2C1F0A)" },
  { id: "achkan",   label: "Achkan & Bandhgala",  subLabel: "Formal Occasions",     bg: "linear-gradient(to bottom,#1A0D0D,#2C1414)" }
];
