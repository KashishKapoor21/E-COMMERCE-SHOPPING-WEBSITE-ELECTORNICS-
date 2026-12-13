
const products = [
  // SMARTPHONES
  {
    id: 1,
    name: "iPhone 15 Pro",
    category: "Smartphones",
    price: 129999,
    image: "/images/phone.jpeg",
    description: "Titanium design with A17 Pro chip and professional camera system.",
    badge: "POPULAR"
  },
  {
    id: 2,
    name: "Galaxy S24 Ultra",
    category: "Smartphones",
    price: 129999,
    image: "/images/phone2.jpeg",
    description: "Premium Android smartphone with an advanced camera and S Pen.",
    badge: "NEW"
  },
  {
    id: 3,
    name: "Google Pixel 11 Pro",
    category: "Smartphones",
    price: 109999,
    image: "/images/phone3.jpeg",
    description: "Intelligent smartphone with advanced photography and Google AI.",
    badge: "FEATURED"
  },
  {
    id: 4,
    name: "OnePlus 12 5G",
    category: "Smartphones",
    price: 64999,
    image: "/images/phone4.jpeg",
    description: "High-performance smartphone with flagship-level performance.",
    badge: "BEST VALUE"
  },

  // LAPTOPS
  {
    id: 5,
    name: "MacBook Air M3",
    category: "Laptops",
    price: 114900,
    image: "/images/laptop.jpeg",
    description: "Thin, powerful and efficient with the Apple M3 chip.",
    badge: "NEW"
  },
  {
    id: 6,
    name: "Dell XPS 15",
    category: "Laptops",
    price: 149990,
    image: "/images/laptop2.jpeg",
    description: "Premium Windows laptop built for performance and creativity.",
    badge: "POPULAR"
  },
  {
    id: 7,
    name: "Lenevo yoga 7 83td",
    category: "Laptops",
    price: 139999,
    image: "/images/laptop3.jpeg",
    description: "Powerful gaming laptop designed for high-performance gaming.",
    badge: "GAMING"
  },
  {
    id: 8,
    name: "HP Spectre x360",
    category: "Laptops",
    price: 119999,
    image: "/images/laptop4.jpeg",
    description: "Flexible 2-in-1 laptop with a premium convertible design.",
    badge: "VALUE"
  },

  // AUDIO
  {
    id: 9,
    name: "Sony WH-1000XM5",
    category: "Headphones",
    price: 29990,
    image: "/images/headphones.jpeg",
    description: "Industry-leading noise cancellation with premium wireless audio.",
    badge: "BEST SELLER"
  },
  {
    id: 10,
    name: "AirPods Pro",
    category: "Earbuds",
    price: 24900,
    image: "/images/headphones2.jpeg",
    description: "Adaptive audio with active noise cancellation and spatial sound.",
    badge: "NEW"
  },
  {
    id: 11,
    name: "JBL Live 770NC",
    category: "Headphones",
    price: 12999,
    image: "/images/headphones3.jpeg",
    description: "Powerful sound with adaptive noise cancellation and long battery life.",
    badge: "POPULAR"
  },
  {
    id: 12,
    name: "Bose QuietComfort",
    category: "Headphones",
    price: 25900,
    image: "/images/headphones4.jpeg",
    description: "Comfortable premium headphones with powerful noise cancellation.",
    badge: "PREMIUM"
  },

  // WEARABLES
  {
    id: 13,
    name: "Apple Watch Series 10",
    category: "Smartwatches",
    price: 46900,
    image: "/images/smartwatch.jpeg",
    description: "Advanced health, fitness and communication features.",
    badge: "NEW"
  },
  {
    id: 14,
    name: "Apple Watch Ultra 2",
    category: "Smartwatches",
    price: 89900,
    image: "/images/smartwatch2.jpeg",
    description: "Rugged smartwatch designed for demanding activities.",
    badge: "PREMIUM"
  },
  {
    id: 15,
    name: "Galaxy Watch 7",
    category: "Smartwatches",
    price: 32999,
    image: "/images/smartwatch3.jpeg",
    description: "Connected smartwatch with fitness tracking and smart features.",
    badge: "SMART"
  },
  {
    id: 16,
    name: "Fitbit Charge 6",
    category: "Fitness",
    price: 14999,
    image: "/images/smartwatch4.jpeg",
    description: "Everyday fitness tracker with health and activity monitoring.",
    badge: "FITNESS"
  },

  // CAMERAS
  {
    id: 17,
    name: "Sony Alpha A7 IV",
    category: "Cameras",
    price: 189990,
    image: "/images/camera.jpeg",
    description: "Full-frame mirrorless camera for photography and video.",
    badge: "POPULAR"
  },
  {
    id: 18,
    name: "Canon EOS R6",
    category: "Cameras",
    price: 179999,
    image: "/images/camera2.jpeg",
    description: "Fast and versatile full-frame camera for creators.",
    badge: "NEW"
  },
  {
    id: 19,
    name: "Nikon Z6 III",
    category: "Cameras",
    price: 209990,
    image: "/images/camera3.jpeg",
    description: "Professional mirrorless camera with exceptional video performance.",
    badge: "PRO"
  },
  {
    id: 20,
    name: "Fujifilm X-T5",
    category: "Cameras",
    price: 149999,
    image: "/images/camera4.jpeg",
    description: "Compact high-resolution camera with classic design.",
    badge: "CREATOR"
  },

  // ACCESSORIES
  {
    id: 21,
    name: "Apple AirTag",
    category: "Accessories",
    price: 3490,
    image: "/images/acc.jpeg",
    description: "Compact item tracker that helps you locate your important belongings.",
    badge: "POPULAR"
  },
  {
    id: 22,
    name: "Anker USB-C Hub",
    category: "Accessories",
    price: 4999,
    image: "/images/acc2.jpeg",
    description: "Expand your laptop connectivity with multiple useful ports.",
    badge: "NEW"
  },
  {
    id: 23,
    name: "65W Fast Charger",
    category: "Accessories",
    price: 2499,
    image: "/images/acc3.jpeg",
    description: "Compact high-speed charger for phones, tablets and compatible laptops.",
    badge: "ESSENTIAL"
  },
  {
    id: 24,
    name: "Stylo N20",
    category: "Accessories",
    price: 3999,
    image: "/images/acc4.jpeg",
    description: "High-capacity portable power for your devices wherever you go.",
    badge: "VALUE"
  }
];

// PRODUCT SPECIFICATIONS
const productSpecifications = {
  1: { Chip: "A17 Pro", Design: "Titanium", Feature: "Professional camera system" },
  2: { Feature: "Advanced camera", Extra: "S Pen support", Type: "Android smartphone" },
  3: { Feature: "Google AI", Focus: "Advanced photography", Type: "Smartphone" },
  4: { Network: "5G", Feature: "Flagship performance", Type: "Smartphone" },

  5: { Processor: "Apple M3", Design: "Thin and lightweight", Type: "Laptop" },
  6: { Type: "Windows laptop", Use: "Performance and creativity", Design: "Premium" },
  7: { Type: "Convertible laptop", Feature: "Yoga series", Use: "Everyday computing" },
  8: { Type: "2-in-1 laptop", Design: "Convertible", Feature: "Flexible design" },

  9: { Type: "Wireless headphones", Feature: "Noise cancellation", Brand: "Sony" },
  10: { Type: "Wireless earbuds", Feature: "Active noise cancellation", Audio: "Spatial sound" },
  11: { Type: "Wireless headphones", Feature: "Adaptive noise cancellation", Brand: "JBL" },
  12: { Type: "Wireless headphones", Feature: "Noise cancellation", Design: "Comfort-focused" },

  13: { Type: "Smartwatch", Features: "Health and fitness tracking", Brand: "Apple" },
  14: { Type: "Smartwatch", Design: "Rugged", Use: "Outdoor activities" },
  15: { Type: "Smartwatch", Features: "Fitness tracking", Connectivity: "Smart features" },
  16: { Type: "Fitness tracker", Features: "Health monitoring", Use: "Daily activity tracking" },

  17: { Type: "Full-frame mirrorless camera", Use: "Photography and video", Brand: "Sony" },
  18: { Type: "Full-frame camera", Feature: "Fast performance", Use: "Photography and video" },
  19: { Type: "Mirrorless camera", Use: "Professional photography", Feature: "Video recording" },
  20: { Type: "Mirrorless camera", Feature: "High resolution", Design: "Compact" },

  21: { Type: "Item tracker", Feature: "Helps locate belongings", Brand: "Apple" },
  22: { Type: "USB-C hub", Feature: "Multiple connectivity ports", Use: "Laptop connectivity" },
  23: { Type: "Fast charger", Power: "65W", Use: "Charging compatible devices" },
  24: { Type: "Portable power accessory", Feature: "Portable power", Use: "Powering devices" }
};

// FIX IMAGE PATHS FOR GITHUB PAGES
const baseProducts = products.map((product) => ({
  ...product,
  image: import.meta.env.BASE_URL + product.image.replace(/^\/+/, "")
}));

// ADD SPECIFICATIONS TO EACH PRODUCT
const updatedProducts = baseProducts.map((product) => ({
  ...product,
  specifications: productSpecifications[product.id]
}));

export default updatedProducts;
