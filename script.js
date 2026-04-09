/* ─────────────────────────────────────────────
   GRAB OUT — SCRIPT.JS
   Complete Mock Data + Full Functionality
   ───────────────────────────────────────────── */

/* ══════════════════════════════════════════
   STATE MANAGEMENT
══════════════════════════════════════════ */
const State = {
  currentView: 'home',
  cache: {},
  alerts: JSON.parse(localStorage.getItem('grab_alerts') || '[]'),
  activeCategory: 'all',
};

function saveAlerts() {
  localStorage.setItem('grab_alerts', JSON.stringify(State.alerts));
}

/* ══════════════════════════════════════════
   TOAST SYSTEM
══════════════════════════════════════════ */
function toast(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

/* ══════════════════════════════════════════
   COMPLETE MOCK DATA - ALL SECTIONS
══════════════════════════════════════════ */

// HOT DEALS - 24 Realistic Products
const MOCK_DEALS = [
  // Electronics
  { id: 1, title: "iPhone 15 128GB (Black)", category: "electronics", original_price: 79900, deal_price: 65999, discount_percentage: 17, badge: "🔥 HOT", rating: 4.7, reviews: 45230, description: "A16 Chip, 48MP Camera, iOS 17", image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop", platform: "Amazon" },
  { id: 2, title: "Samsung Galaxy S24 Ultra", category: "electronics", original_price: 129999, deal_price: 99999, discount_percentage: 23, badge: "🔥 HOT", rating: 4.8, reviews: 32100, description: "200MP Camera, S Pen, AI Features", image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop", platform: "Flipkart" },
  { id: 3, title: "OnePlus 12 5G 256GB", category: "electronics", original_price: 64999, deal_price: 49999, discount_percentage: 23, badge: "Deal", rating: 4.6, reviews: 18920, description: "Snapdragon 8 Gen 3, Hasselblad Camera", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop", platform: "Amazon" },
  { id: 4, title: "Sony WH-1000XM5 Headphones", category: "electronics", original_price: 34990, deal_price: 24990, discount_percentage: 29, badge: "🔥 HOT", rating: 4.8, reviews: 28450, description: "Industry Leading ANC, 30hr Battery", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop", platform: "Croma" },
  { id: 5, title: "MacBook Air M2 256GB", category: "electronics", original_price: 114900, deal_price: 89900, discount_percentage: 22, badge: "Deal", rating: 4.9, reviews: 15670, description: "15-inch, M2 Chip, 18hr Battery", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop", platform: "Apple Store" },
  { id: 6, title: "Samsung 55\" OLED Smart TV", category: "electronics", original_price: 159999, deal_price: 109999, discount_percentage: 31, badge: "🔥 HOT", rating: 4.7, reviews: 8950, description: "4K OLED, Dolby Atmos, Gaming Hub", image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop", platform: "Samsung" },
  
  // Fashion
  { id: 7, title: "Nike Air Max 270 Sneakers", category: "fashion", original_price: 11995, deal_price: 7197, discount_percentage: 40, badge: "🔥 HOT", rating: 4.6, reviews: 12450, description: "Max Air Unit, Mesh Upper", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop", platform: "Nike" },
  { id: 8, title: "Adidas Ultraboost 23 Running Shoes", category: "fashion", original_price: 17999, deal_price: 10799, discount_percentage: 40, badge: "Deal", rating: 4.7, reviews: 9870, description: "BOOST Midsole, Primeknit Upper", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop", platform: "Adidas" },
  { id: 9, title: "Levi's Men's 511 Slim Fit Jeans", category: "fashion", original_price: 3999, deal_price: 1999, discount_percentage: 50, badge: "🔥 HOT", rating: 4.4, reviews: 23450, description: "Stretch Denim, Classic 5-Pocket", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop", platform: "Levi's" },
  { id: 10, title: "Hugo Boss Leather Jacket", category: "fashion", original_price: 24990, deal_price: 14994, discount_percentage: 40, badge: "Deal", rating: 4.5, reviews: 3420, description: "Genuine Leather, Slim Fit", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop", platform: "Myntra" },
  { id: 11, title: "Ray-Ban Aviator Sunglasses", category: "fashion", original_price: 6990, deal_price: 4194, discount_percentage: 40, badge: "Deal", rating: 4.6, reviews: 15680, description: "Classic Aviator, UV Protection", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop", platform: "Lenskart" },
  { id: 12, title: "Casio G-Shock Watch GA-2100", category: "fashion", original_price: 8995, deal_price: 6296, discount_percentage: 30, badge: "🔥 HOT", rating: 4.7, reviews: 19870, description: "Carbon Core Guard, 200m Water", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop", platform: "Amazon" },
  
  // Home & Kitchen
  { id: 13, title: "Philips Air Fryer XXL 7.3L", category: "home", original_price: 12999, deal_price: 7999, discount_percentage: 38, badge: "🔥 HOT", rating: 4.5, reviews: 45670, description: "Rapid Air Technology, 7-in-1", image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop", platform: "Philips" },
  { id: 14, title: "Instant Pot Duo Plus 6L", category: "home", original_price: 9995, deal_price: 6497, discount_percentage: 35, badge: "Deal", rating: 4.7, reviews: 34560, description: "9-in-1, Pressure Cooker, Slow Cooker", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop", platform: "Amazon" },
  { id: 15, title: "Dyson V15 Detect Vacuum", category: "home", original_price: 64990, deal_price: 45493, discount_percentage: 30, badge: "🔥 HOT", rating: 4.8, reviews: 6780, description: "Laser Dust Detection, 60min Runtime", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop", platform: "Dyson" },
  { id: 16, title: "Prestige Iris 750W Mixer Grinder", category: "home", original_price: 4995, deal_price: 2997, discount_percentage: 40, badge: "Deal", rating: 4.3, reviews: 28940, description: "4 Jars, Stainless Steel Blades", image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=400&h=400&fit=crop", platform: "Amazon" },
  
  // Beauty & Personal Care
  { id: 17, title: "Olay Regenerist Vitamin C Serum", category: "beauty", original_price: 1999, deal_price: 1299, discount_percentage: 35, badge: "🔥 HOT", rating: 4.5, reviews: 23450, description: "15% Vitamin C, Niacinamide", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop", platform: "Nykaa" },
  { id: 18, title: "Dyson Airwrap Multi-Styler", category: "beauty", original_price: 39900, deal_price: 31920, discount_percentage: 20, badge: "Deal", rating: 4.6, reviews: 8970, description: "For All Hair Types, Curl, Wave, Smooth", image: "https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=400&h=400&fit=crop", platform: "Dyson" },
  { id: 19, title: "Mamaearth Vitamin C Face Wash", category: "beauty", original_price: 599, deal_price: 299, discount_percentage: 50, badge: "🔥 HOT", rating: 4.4, reviews: 56780, description: "100% Natural, Gentle Cleansing", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop", platform: "Mamaearth" },
  { id: 20, title: "L'Oreal Revitalift Serum", category: "beauty", original_price: 1249, deal_price: 874, discount_percentage: 30, badge: "Deal", rating: 4.3, reviews: 34560, description: "Retinol, Hyaluronic Acid, Anti-aging", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=400&fit=crop", platform: "Nykaa" },
  
  // Books & Education
  { id: 21, title: "Atomic Habits by James Clear", category: "books", original_price: 799, deal_price: 399, discount_percentage: 50, badge: "🔥 HOT", rating: 4.8, reviews: 156780, description: "Build Good Habits, Break Bad Ones", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop", platform: "Amazon" },
  { id: 22, title: "The Psychology of Money", category: "books", original_price: 699, deal_price: 349, discount_percentage: 50, badge: "Bestseller", rating: 4.7, reviews: 98760, description: "Timeless Lessons on Wealth", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=400&fit=crop", platform: "Flipkart" },
  { id: 23, title: "Rich Dad Poor Dad", category: "books", original_price: 599, deal_price: 299, discount_percentage: 50, badge: "Deal", rating: 4.6, reviews: 123450, description: "What the Rich Teach Their Kids", image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=400&fit=crop", platform: "Amazon" },
  { id: 24, title: "Think and Grow Rich", category: "books", original_price: 799, deal_price: 399, discount_percentage: 50, badge: "Classic", rating: 4.7, reviews: 87650, description: "Napoleon Hill's Classic Guide", image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=400&fit=crop", platform: "Amazon" },
];

// GROCERY PRICES - All Platforms
const MOCK_GROCERY = {
  rice: [
    { platform: 'BigBasket', price: 68, unit: 'per kg', color: '#e74c3c', delivery: '10 min' },
    { platform: 'Blinkit', price: 72, unit: 'per kg', color: '#f39c12', delivery: '15 min' },
    { platform: 'Zepto', price: 65, unit: 'per kg', color: '#9b59b6', delivery: '12 min' },
    { platform: 'Swiggy Instamart', price: 70, unit: 'per kg', color: '#e67e22', delivery: '20 min' },
    { platform: 'Amazon Fresh', price: 75, unit: 'per kg', color: '#27ae60', delivery: '1 day' },
  ],
  tomato: [
    { platform: 'BigBasket', price: 45, unit: 'per kg', color: '#e74c3c', delivery: '10 min' },
    { platform: 'Blinkit', price: 42, unit: 'per kg', color: '#f39c12', delivery: '15 min' },
    { platform: 'Zepto', price: 39, unit: 'per kg', color: '#9b59b6', delivery: '12 min' },
    { platform: 'Swiggy Instamart', price: 48, unit: 'per kg', color: '#e67e22', delivery: '20 min' },
    { platform: 'Amazon Fresh', price: 55, unit: 'per kg', color: '#27ae60', delivery: '1 day' },
  ],
  onion: [
    { platform: 'BigBasket', price: 35, unit: 'per kg', color: '#e74c3c', delivery: '10 min' },
    { platform: 'Blinkit', price: 32, unit: 'per kg', color: '#f39c12', delivery: '15 min' },
    { platform: 'Zepto', price: 30, unit: 'per kg', color: '#9b59b6', delivery: '12 min' },
    { platform: 'Swiggy Instamart', price: 38, unit: 'per kg', color: '#e67e22', delivery: '20 min' },
    { platform: 'Amazon Fresh', price: 42, unit: 'per kg', color: '#27ae60', delivery: '1 day' },
  ],
  potato: [
    { platform: 'BigBasket', price: 25, unit: 'per kg', color: '#e74c3c', delivery: '10 min' },
    { platform: 'Blinkit', price: 28, unit: 'per kg', color: '#f39c12', delivery: '15 min' },
    { platform: 'Zepto', price: 22, unit: 'per kg', color: '#9b59b6', delivery: '12 min' },
    { platform: 'Swiggy Instamart', price: 30, unit: 'per kg', color: '#e67e22', delivery: '20 min' },
    { platform: 'Amazon Fresh', price: 35, unit: 'per kg', color: '#27ae60', delivery: '1 day' },
  ],
  milk: [
    { platform: 'BigBasket', price: 60, unit: 'per L', color: '#e74c3c', delivery: '10 min' },
    { platform: 'Blinkit', price: 55, unit: 'per L', color: '#f39c12', delivery: '15 min' },
    { platform: 'Zepto', price: 52, unit: 'per L', color: '#9b59b6', delivery: '12 min' },
    { platform: 'Swiggy Instamart', price: 65, unit: 'per L', color: '#e67e22', delivery: '20 min' },
    { platform: 'Amazon Fresh', price: 58, unit: 'per L', color: '#27ae60', delivery: '1 day' },
  ],
  bread: [
    { platform: 'BigBasket', price: 45, unit: 'per pack', color: '#e74c3c', delivery: '10 min' },
    { platform: 'Blinkit', price: 40, unit: 'per pack', color: '#f39c12', delivery: '15 min' },
    { platform: 'Zepto', price: 38, unit: 'per pack', color: '#9b59b6', delivery: '12 min' },
    { platform: 'Swiggy Instamart', price: 50, unit: 'per pack', color: '#e67e22', delivery: '20 min' },
    { platform: 'Amazon Fresh', price: 42, unit: 'per pack', color: '#27ae60', delivery: '1 day' },
  ],
  eggs: [
    { platform: 'BigBasket', price: 72, unit: 'per 12', color: '#e74c3c', delivery: '10 min' },
    { platform: 'Blinkit', price: 65, unit: 'per 12', color: '#f39c12', delivery: '15 min' },
    { platform: 'Zepto', price: 60, unit: 'per 12', color: '#9b59b6', delivery: '12 min' },
    { platform: 'Swiggy Instamart', price: 75, unit: 'per 12', color: '#e67e22', delivery: '20 min' },
    { platform: 'Amazon Fresh', price: 68, unit: 'per 12', color: '#27ae60', delivery: '1 day' },
  ],
  chicken: [
    { platform: 'BigBasket', price: 250, unit: 'per kg', color: '#e74c3c', delivery: '10 min' },
    { platform: 'Blinkit', price: 230, unit: 'per kg', color: '#f39c12', delivery: '15 min' },
    { platform: 'Zepto', price: 220, unit: 'per kg', color: '#9b59b6', delivery: '12 min' },
    { platform: 'Swiggy Instamart', price: 260, unit: 'per kg', color: '#e67e22', delivery: '20 min' },
    { platform: 'Amazon Fresh', price: 245, unit: 'per kg', color: '#27ae60', delivery: '1 day' },
  ],
};

// RIDE COMPARISON DATA
const MOCK_RIDES = {
  uber: { baseFare: 50, perKm: 12, surgeMultiplier: 1, eta: 5, appName: 'Uber', color: '#000' },
  ola: { baseFare: 45, perKm: 11, surgeMultiplier: 1, eta: 7, appName: 'Ola', color: '#00b400' },
  rapido: { baseFare: 20, perKm: 8, surgeMultiplier: 1, eta: 4, appName: 'Rapido', color: '#f9cb10' },
  nammayatri: { baseFare: 30, perKm: 10, surgeMultiplier: 1, eta: 6, appName: 'Namma Yatri', color: '#ff6b00' },
  bluSmart: { baseFare: 60, perKm: 14, surgeMultiplier: 1, eta: 10, appName: 'BluSmart', color: '#00d4ff' },
  inhal: { baseFare: 40, perKm: 12, surgeMultiplier: 1, eta: 8, appName: 'InDriver', color: '#00b900' },
};

// COMPARE PRODUCTS DATA
const MOCK_COMPARE_PRODUCTS = {
  'iphone 15': {
    name: 'iPhone 15 128GB',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop',
    platforms: [
      { name: 'Amazon', price: 65999, inStock: true, rating: 4.7, link: '#', color: '#ff9900' },
      { name: 'Flipkart', price: 64999, inStock: true, rating: 4.8, link: '#', color: '#2874f0' },
      { name: 'Croma', price: 67999, inStock: true, rating: 4.6, link: '#', color: '#67c15e' },
      { name: 'Apple Store', price: 79900, inStock: true, rating: 4.9, link: '#', color: '#333' },
    ]
  },
  'samsung galaxy s24': {
    name: 'Samsung Galaxy S24 Ultra',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop',
    platforms: [
      { name: 'Samsung', price: 99999, inStock: true, rating: 4.8, link: '#', color: '#1428a0' },
      { name: 'Amazon', price: 102999, inStock: true, rating: 4.7, link: '#', color: '#ff9900' },
      { name: 'Flipkart', price: 104999, inStock: false, rating: 4.6, link: '#', color: '#2874f0' },
      { name: 'Croma', price: 99999, inStock: true, rating: 4.8, link: '#', color: '#67c15e' },
    ]
  },
  'macbook': {
    name: 'MacBook Air M2',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop',
    platforms: [
      { name: 'Apple Store', price: 89900, inStock: true, rating: 4.9, link: '#', color: '#333' },
      { name: 'Amazon', price: 92499, inStock: true, rating: 4.8, link: '#', color: '#ff9900' },
      { name: 'Flipkart', price: 94999, inStock: true, rating: 4.7, link: '#', color: '#2874f0' },
      { name: 'Croma', price: 91999, inStock: false, rating: 4.8, link: '#', color: '#67c15e' },
    ]
  },
  'sony headphones': {
    name: 'Sony WH-1000XM5',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    platforms: [
      { name: 'Amazon', price: 24990, inStock: true, rating: 4.8, link: '#', color: '#ff9900' },
      { name: 'Croma', price: 27990, inStock: true, rating: 4.7, link: '#', color: '#67c15e' },
      { name: 'Flipkart', price: 26999, inStock: true, rating: 4.6, link: '#', color: '#2874f0' },
      { name: 'Sony', price: 34990, inStock: true, rating: 4.9, link: '#', color: '#000' },
    ]
  },
  'nike shoes': {
    name: 'Nike Air Max 270',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    platforms: [
      { name: 'Nike', price: 7197, inStock: true, rating: 4.6, link: '#', color: '#000' },
      { name: 'Myntra', price: 6950, inStock: true, rating: 4.5, link: '#', color: '#e90087' },
      { name: 'Amazon', price: 7197, inStock: false, rating: 4.7, link: '#', color: '#ff9900' },
      { name: 'Flipkart', price: 7499, inStock: true, rating: 4.4, link: '#', color: '#2874f0' },
    ]
  },
  'air fryer': {
    name: 'Philips Air Fryer XXL',
    image: 'https://images.unsplash.com/photo-1648145952225-e2f03d3a88bc?w=400&h=400&fit=crop',
    platforms: [
      { name: 'Amazon', price: 7999, inStock: true, rating: 4.5, link: '#', color: '#ff9900' },
      { name: 'Flipkart', price: 8299, inStock: true, rating: 4.6, link: '#', color: '#2874f0' },
      { name: 'Philips', price: 12999, inStock: true, rating: 4.7, link: '#', color: '#00b2e8' },
      { name: 'Croma', price: 8999, inStock: false, rating: 4.4, link: '#', color: '#67c15e' },
    ]
  },
  'laptop': {
    name: 'HP Pavilion 15 Laptop',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop',
    platforms: [
      { name: 'Amazon', price: 54999, inStock: true, rating: 4.4, link: '#', color: '#ff9900' },
      { name: 'Flipkart', price: 52999, inStock: true, rating: 4.5, link: '#', color: '#2874f0' },
      { name: 'HP', price: 59999, inStock: true, rating: 4.6, link: '#', color: '#0096d6' },
      { name: 'Croma', price: 55999, inStock: false, rating: 4.3, link: '#', color: '#67c15e' },
    ]
  },
  'smartwatch': {
    name: 'Apple Watch Series 9',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    platforms: [
      { name: 'Apple Store', price: 41900, inStock: true, rating: 4.9, link: '#', color: '#333' },
      { name: 'Amazon', price: 42999, inStock: true, rating: 4.7, link: '#', color: '#ff9900' },
      { name: 'Flipkart', price: 43999, inStock: true, rating: 4.8, link: '#', color: '#2874f0' },
      { name: 'Croma', price: 44999, inStock: false, rating: 4.6, link: '#', color: '#67c15e' },
    ]
  },
};

// ALERT MOCK PRODUCTS (for search preview)
const MOCK_SEARCH_PRODUCTS = {
  'iphone': { title: 'iPhone 15 128GB Black', price: 65999, image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop', platform: 'Amazon', rating: 4.7 },
  'samsung': { title: 'Samsung Galaxy S24 Ultra', price: 99999, image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop', platform: 'Samsung', rating: 4.8 },
  'laptop': { title: 'HP Pavilion 15 Gaming Laptop', price: 54999, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop', platform: 'HP', rating: 4.5 },
  'macbook': { title: 'MacBook Air M2 256GB', price: 89900, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop', platform: 'Apple', rating: 4.9 },
  'headphone': { title: 'Sony WH-1000XM5 Wireless', price: 24990, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop', platform: 'Sony', rating: 4.8 },
  'earphone': { title: 'Apple AirPods Pro 2', price: 22990, image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400&h=400&fit=crop', platform: 'Apple', rating: 4.7 },
  'watch': { title: 'Apple Watch Series 9', price: 41900, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop', platform: 'Apple', rating: 4.9 },
  'tv': { title: 'Samsung 55" OLED 4K Smart TV', price: 109999, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop', platform: 'Samsung', rating: 4.7 },
  'nike': { title: 'Nike Air Max 270 Sneakers', price: 7197, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop', platform: 'Nike', rating: 4.6 },
  'air fryer': { title: 'Philips Air Fryer XXL 7.3L', price: 7999, image: 'https://images.unsplash.com/photo-1648145952225-e2f03d3a88bc?w=400&h=400&fit=crop', platform: 'Philips', rating: 4.5 },
  'book': { title: 'Atomic Habits by James Clear', price: 399, image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop', platform: 'Amazon', rating: 4.8 },
  'chair': { title: 'IKEA MARKUS Office Chair', price: 14999, image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&h=400&fit=crop', platform: 'IKEA', rating: 4.4 },
  'bag': { title: 'American Tourister 40L Backpack', price: 1299, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop', platform: 'Amazon', rating: 4.3 },
  'camera': { title: 'Canon EOS R50 Mirrorless', price: 64999, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop', platform: 'Canon', rating: 4.6 },
  'speaker': { title: 'JBL Flip 6 Bluetooth Speaker', price: 8999, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop', platform: 'JBL', rating: 4.7 },
};

/* ══════════════════════════════════════════
   ROUTER
══════════════════════════════════════════ */
function navigate(view) {
  State.currentView = view;

  document.querySelectorAll('.nav-btn, .bnav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === view);
  });

  const app = document.getElementById('app');

  if (view === 'home') {
    app.classList.remove('panel-open');
    renderHome(app);
  } else {
    app.classList.add('panel-open');
    switch (view) {
      case 'deals': renderDeals(app); break;
      case 'alert': renderAlert(app); break;
      case 'grocery': renderGrocery(app); break;
      case 'ride': renderRide(app); break;
      case 'compare': renderCompare(app); break;
    }
  }
}

/* ══════════════════════════════════════════
   SKELETON LOADER
══════════════════════════════════════════ */
function skeletonGrid(count = 8) {
  return `<div class="product-grid">${Array(count).fill(0).map(() => `
    <div class="skeleton-card">
      <div class="skel skel-img" style="height:180px;"></div>
      <div class="skel skel-text" style="margin:12px;"></div>
      <div class="skel skel-text-sm" style="margin:0 12px 8px;"></div>
      <div class="skel skel-price" style="margin:8px 12px 14px;"></div>
    </div>
  `).join('')}</div>`;
}

/* ══════════════════════════════════════════
   PRODUCT CARD HTML
══════════════════════════════════════════ */
function productCardHTML(p, delay = 0) {
  const finalPrice = typeof p.deal_price !== 'undefined' ? `₹${p.deal_price.toLocaleString()}` : p.price;
  const oldPrice = typeof p.original_price !== 'undefined' ? `₹${p.original_price.toLocaleString()}` : '';

  return `
    <div class="product-card" style="animation-delay:${delay}ms" onclick="toast('Opening ${p.platform || 'store'}...', 'info')">
      <div class="product-img-wrap" style="position:relative;">
        <img src="${p.image}" alt="${p.title}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop'">
        ${p.badge ? `<div style="position:absolute; top:10px; left:10px; background:linear-gradient(135deg, #ff6b6b, #ff8e53); color:#fff; padding:4px 10px; font-size:10px; font-weight:800; border-radius:20px; text-transform:uppercase; box-shadow:0 2px 10px rgba(255,107,107,0.5); z-index:2;">${p.badge}</div>` : ''}
        ${p.platform ? `<div style="position:absolute; top:10px; right:10px; background:rgba(0,0,0,0.8); color:#fff; padding:3px 8px; font-size:9px; font-weight:700; border-radius:4px; z-index:2;">${p.platform}</div>` : ''}
      </div>
      <div class="product-info">
        <div class="product-title">${p.title}</div>
        <div style="display:flex;align-items:center;gap:8px;margin:8px 0;">
          <div class="product-price">${finalPrice}</div>
          ${oldPrice ? `<div style="text-decoration:line-through;font-size:12px;color:#ff6b6b;">${oldPrice}</div>` : ''}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid rgba(255,255,255,0.08);padding-top:8px;">
          ${p.discount_percentage ? `<div style="background:linear-gradient(135deg, #4ade80, #22c55e);color:#000;padding:3px 8px;font-size:10px;font-weight:700;border-radius:4px;">${p.discount_percentage}% OFF</div>` : '<div></div>'}
          ${p.rating ? `<div style="font-size:11px;color:#fbbf24;">⭐ ${p.rating}</div>` : ''}
        </div>
      </div>
    </div>
  `;
}

/* ══════════════════════════════════════════
   HOME VIEW
══════════════════════════════════════════ */
function renderHome(app) {
  app.innerHTML = `
    <div class="home-panel">
      <div class="home-hero">
        <div class="home-tag">AI-Powered Shopping</div>
        <h1 class="home-headline">
          Compare Prices,<br>
          <em>Grab the Best</em><br>
          Deal Instantly.
        </h1>
        <p class="home-desc">
          Real-time price comparison across Amazon, Flipkart, Meesho and more.
          Set alerts, compare groceries, rides — all in one place.
        </p>
        <div class="home-cta-row">
          <button class="grab-btn" onclick="navigate('compare')">⚡ Compare Now</button>
          <button class="grab-btn grab-btn-ghost" onclick="navigate('deals')">View Hot Deals</button>
        </div>
        <div class="home-stats">
          <div>
            <div class="home-stat-num">50+</div>
            <div class="home-stat-label">Platforms</div>
          </div>
          <div>
            <div class="home-stat-num">2M+</div>
            <div class="home-stat-label">Products</div>
          </div>
          <div>
            <div class="home-stat-num">₹0</div>
            <div class="home-stat-label">Always Free</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ══════════════════════════════════════════
   HOT DEALS VIEW
══════════════════════════════════════════ */
function renderDeals(app) {
  const categories = ['all', 'electronics', 'fashion', 'home', 'beauty', 'books'];

  app.innerHTML = `
    <div class="view-panel">
      <div class="view-header">
        <div>
          <h2 class="view-title">Hot <span>Deals</span></h2>
          <div class="view-subtitle">Best offers across all platforms right now</div>
        </div>
        <button class="close-btn" onclick="navigate('home')">✕</button>
      </div>

      <div class="filter-bar" id="filter-bar">
        ${categories.map(c => `
          <button class="filter-chip ${c === State.activeCategory ? 'active' : ''}"
            onclick="filterDeals('${c}')">${c.charAt(0).toUpperCase() + c.slice(1)}</button>
        `).join('')}
      </div>

      <div id="deals-grid"></div>
    </div>
  `;

  setTimeout(() => renderDealsGrid(MOCK_DEALS, 'all'), 300);
}

function renderDealsGrid(products, category) {
  const filtered = category === 'all'
    ? products
    : products.filter(p => (p.category || '').toLowerCase().includes(category));

  const grid = document.getElementById('deals-grid');
  if (!grid) return;

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🔍</div>
        <div class="empty-title">No ${category} deals found</div>
        <div class="empty-desc">Try a different category.</div>
      </div>
    `;
    return;
  }

  grid.innerHTML = `<div class="product-grid">${filtered.map((p, i) => productCardHTML(p, i * 60)).join('')}</div>`;
}

window.filterDeals = function(category) {
  State.activeCategory = category;
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.classList.toggle('active', chip.textContent.toLowerCase() === category);
  });
  renderDealsGrid(MOCK_DEALS, category);
};

/* ══════════════════════════════════════════
   PRICE ALERT VIEW
══════════════════════════════════════════ */
function renderAlert(app) {
  app.innerHTML = `
    <div class="view-panel">
      <div class="view-header">
        <div>
          <h2 class="view-title">Price <span>Alert</span></h2>
          <div class="view-subtitle">Track prices and get notified on drops</div>
        </div>
        <button class="close-btn" onclick="navigate('home')">✕</button>
      </div>

      <div class="alert-setup-card">
        <div style="display:flex;flex-direction:column;gap:12px;">
          <input class="grab-input" id="alert-product" placeholder="🔍 Search product (e.g., iPhone, Samsung, Nike)..." />
          <div style="display:flex;gap:10px;align-items:center;">
            <input class="grab-input" id="alert-price" type="number" placeholder="💰 Target price ₹" style="flex:1"/>
            <button class="grab-btn" onclick="addAlert()" id="add-alert-btn" style="white-space:nowrap;">
              <span id="btn-text">🔔 Set Alert</span>
            </button>
          </div>
        </div>
        <div id="alert-preview" style="margin-top:16px;display:none;">
          <div class="section-label">Preview</div>
          <div id="preview-card"></div>
        </div>
      </div>

      <div class="section-label" style="margin-top:24px;">
        Active Alerts (${State.alerts.length})
        ${State.alerts.length ? '<button class="grab-btn" onclick="checkAllAlerts()" style="margin-left:auto;padding:6px 12px;font-size:10px;">↻ Check All</button>' : ''}
      </div>
      <div id="alerts-list">${renderAlertsList()}</div>
    </div>
  `;

  document.getElementById('alert-product')?.addEventListener('input', previewAlert);
}

function renderAlertsList() {
  if (!State.alerts.length) {
    return `
      <div class="empty-state">
        <div class="empty-icon">◎</div>
        <div class="empty-title">No alerts set yet</div>
        <div class="empty-desc">Search for a product and set your target price!</div>
      </div>
    `;
  }
  return State.alerts.map((a, i) => `
    <div class="alert-card" style="animation-delay:${i*60}ms;padding:0;overflow:hidden;" id="alert-${i}">
      <div style="display:flex;gap:0;">
        <div style="width:80px;height:80px;background:linear-gradient(135deg,#1a1a2e,#16213e);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
          ${a.image ? `<img src="${a.image}" alt="${a.product}" style="width:100%;height:100%;object-fit:cover;" onerror="this.parentElement.innerHTML='<div style=font-size:30px;>📦</div>'">` : '<div style="font-size:30px;">📦</div>'}
        </div>
        <div style="flex:1;padding:12px;display:flex;flex-direction:column;gap:4px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="font-size:10px;color:var(--text-dimmer);background:var(--surface);padding:2px 6px;border-radius:4px;">${a.platform || 'Store'}</span>
            <span style="font-size:10px;color:var(--text-dimmer);">📅 ${a.date}</span>
          </div>
          <div class="alert-product" style="font-size:13px;font-weight:500;">${a.product}</div>
          <div style="display:flex;align-items:center;gap:12px;">
            <span style="font-size:14px;font-weight:700;color:var(--accent);">💰 <strong id="current-price-${i}">₹${a.currentPrice?.toLocaleString() || '—'}</strong></span>
          </div>
          ${a.currentPrice ? `
            <div style="margin-top:4px;">
              <div style="display:flex;align-items:center;gap:8px;">
                <div style="flex:1;height:4px;background:rgba(255,255,255,0.1);border-radius:2px;overflow:hidden;">
                  <div style="height:100%;width:${Math.min(100, Math.max(5, (a.target / a.currentPrice) * 100))}%;background:${a.currentPrice <= a.target ? 'var(--success)' : 'var(--accent)'};border-radius:2px;transition:all 0.5s;"></div>
                </div>
                <span style="font-size:9px;color:var(--text-dimmer);white-space:nowrap;">Target: ₹${a.target.toLocaleString()}</span>
              </div>
            </div>
          ` : ''}
        </div>
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px;gap:8px;">
          ${a.currentPrice && a.currentPrice <= a.target ? `
            <div style="background:var(--success);color:#000;padding:4px 10px;border-radius:20px;font-size:10px;font-weight:700;white-space:nowrap;">✓ IN RANGE!</div>
          ` : `<div style="font-size:11px;color:var(--text-dimmer);white-space:nowrap;">Target: ₹${a.target.toLocaleString()}</div>`}
          <button class="alert-remove" onclick="removeAlert(${i})" title="Remove" style="width:24px;height:24px;font-size:12px;">✕</button>
        </div>
      </div>
    </div>
  `).join('');
}

window.previewAlert = function() {
  const product = document.getElementById('alert-product').value.trim().toLowerCase();
  const preview = document.getElementById('alert-preview');
  const previewCard = document.getElementById('preview-card');
  
  if (!product || product.length < 2) {
    preview.style.display = 'none';
    return;
  }
  
  preview.style.display = 'block';
  
  // Search mock data
  let foundProduct = null;
  for (const [key, data] of Object.entries(MOCK_SEARCH_PRODUCTS)) {
    if (product.includes(key) || key.includes(product)) {
      foundProduct = data;
      break;
    }
  }
  
  if (!foundProduct) {
    // Generate random product
    const randomProducts = Object.values(MOCK_SEARCH_PRODUCTS);
    foundProduct = randomProducts[Math.floor(Math.random() * randomProducts.length)];
    foundProduct = { ...foundProduct, title: product.charAt(0).toUpperCase() + product.slice(1) };
  }
  
  previewCard.innerHTML = `
    <div class="product-card" style="opacity:0.9;cursor:default;">
      <div class="product-img-wrap" style="height:120px;">
        <img src="${foundProduct.image}" alt="${foundProduct.title}" style="width:100%;height:100%;object-fit:contain;" onerror="this.src='https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop'">
      </div>
      <div class="product-info">
        <div class="product-platform">${foundProduct.platform}</div>
        <div class="product-title" style="font-size:12px;line-height:1.3;">${foundProduct.title}</div>
        <div style="display:flex;align-items:center;gap:8px;margin-top:6px;">
          <div class="product-price" style="font-size:20px;color:#4ade80;">₹${foundProduct.price.toLocaleString()}</div>
          <div style="text-decoration:line-through;font-size:12px;color:#ff6b6b;">₹${Math.floor(foundProduct.price * 1.25).toLocaleString()}</div>
        </div>
        <div style="font-size:11px;color:#fbbf24;margin-top:4px;">⭐ ${foundProduct.rating}</div>
      </div>
    </div>
  `;
};

window.addAlert = function() {
  const product = document.getElementById('alert-product').value.trim();
  const target = parseInt(document.getElementById('alert-price').value);
  
  if (!product) { toast('Enter a product name', 'error'); return; }
  if (!target || target < 1) { toast('Enter a valid target price', 'error'); return; }
  
  const productLower = product.toLowerCase();
  let foundProduct = null;
  
  for (const [key, data] of Object.entries(MOCK_SEARCH_PRODUCTS)) {
    if (productLower.includes(key) || key.includes(productLower)) {
      foundProduct = data;
      break;
    }
  }
  
  if (!foundProduct) {
    const randomProducts = Object.values(MOCK_SEARCH_PRODUCTS);
    foundProduct = randomProducts[Math.floor(Math.random() * randomProducts.length)];
  }
  
  const alertProduct = {
    product: foundProduct.title || product,
    target,
    currentPrice: foundProduct.price,
    originalPrice: Math.floor(foundProduct.price * 1.25),
    image: foundProduct.image,
    platform: foundProduct.platform,
    rating: foundProduct.rating,
    date: new Date().toLocaleDateString('en-IN', { day:'numeric', month:'short' }),
  };
  
  State.alerts.unshift(alertProduct);
  saveAlerts();
  
  document.getElementById('alert-product').value = '';
  document.getElementById('alert-price').value = '';
  document.getElementById('alert-preview').style.display = 'none';
  
  document.getElementById('alerts-list').innerHTML = renderAlertsList();
  document.querySelector('.section-label').innerHTML = `
    Active Alerts (${State.alerts.length})
    <button class="grab-btn" onclick="checkAllAlerts()" style="margin-left:auto;padding:6px 12px;font-size:10px;">↻ Check All</button>
  `;
  
  if (foundProduct.price <= target) {
    toast(`🎉 Great deal! ₹${foundProduct.price.toLocaleString()} is below target!`, 'success');
  } else {
    const diff = foundProduct.price - target;
    toast(`🔔 Alert set! Need ₹${diff.toLocaleString()} more drop.`, 'success');
  }
};

window.removeAlert = function(index) {
  State.alerts.splice(index, 1);
  saveAlerts();
  document.getElementById('alerts-list').innerHTML = renderAlertsList();
  document.querySelector('.section-label').innerHTML = `
    Active Alerts (${State.alerts.length})
    ${State.alerts.length ? '<button class="grab-btn" onclick="checkAllAlerts()" style="margin-left:auto;padding:6px 12px;font-size:10px;">↻ Check All</button>' : ''}
  `;
  toast('Alert removed', 'info');
};

window.checkAllAlerts = function() {
  if (!State.alerts.length) {
    toast('No alerts to check', 'info');
    return;
  }
  
  toast('Checking prices...', 'info');
  
  // Simulate price changes
  State.alerts.forEach((alert, i) => {
    const randomChange = Math.floor(Math.random() * 500) - 300;
    const newPrice = Math.max(100, alert.currentPrice + randomChange);
    alert.currentPrice = newPrice;
  });
  
  saveAlerts();
  document.getElementById('alerts-list').innerHTML = renderAlertsList();
  
  const dealsHit = State.alerts.filter(a => a.currentPrice <= a.target).length;
  if (dealsHit > 0) {
    toast(`🎉 ${dealsHit} product(s) hit your target price!`, 'success');
  } else {
    toast('Prices updated! No deals hit target yet.', 'info');
  }
};

/* ══════════════════════════════════════════
   GROCERY COMPARE VIEW
══════════════════════════════════════════ */
function renderGrocery(app) {
  app.innerHTML = `
    <div class="view-panel">
      <div class="view-header">
        <div>
          <h2 class="view-title">Grocery <span>Compare</span></h2>
          <div class="view-subtitle">Find the cheapest grocery delivery near you</div>
        </div>
        <button class="close-btn" onclick="navigate('home')">✕</button>
      </div>

      <div class="input-group">
        <input class="grab-input" id="grocery-item" placeholder="e.g. rice, tomato, milk, chicken..." />
        <button class="grab-btn" onclick="searchGrocery()">Compare Prices</button>
      </div>

      <div class="filter-bar">
        ${['rice', 'tomato', 'onion', 'potato', 'milk', 'bread', 'eggs', 'chicken'].map(s =>
          `<button class="filter-chip" onclick="quickGrocery('${s}')">${s}</button>`
        ).join('')}
      </div>

      <div id="grocery-results">
        <div class="empty-state">
          <div class="empty-icon">▣</div>
          <div class="empty-title">Search a grocery item</div>
          <div class="empty-desc">Click quick buttons or search for any item!</div>
        </div>
      </div>
    </div>
  `;
}

window.quickGrocery = function(item) {
  document.getElementById('grocery-item').value = item;
  searchGrocery();
};

window.searchGrocery = function() {
  const item = document.getElementById('grocery-item').value.trim().toLowerCase();
  if (!item) { toast('Enter a grocery item', 'error'); return; }

  const results = MOCK_GROCERY[item] || generateRandomGrocery(item);
  const sorted = [...results].sort((a, b) => a.price - b.price);
  const cheapest = sorted[0];
  const costliest = sorted[sorted.length - 1];
  const saving = costliest.price - cheapest.price;

  document.getElementById('grocery-results').innerHTML = `
    <div class="insight-card" style="background:linear-gradient(135deg, rgba(74,222,128,0.1), rgba(34,197,94,0.05));">
      <div class="insight-icon">💡</div>
      <div class="insight-text">
        <strong style="color:#4ade80;">${cheapest.platform}</strong> has the best price for <strong>${item}</strong>.
        Save <strong style="color:#4ade80;">₹${saving}</strong> compared to most expensive!
      </div>
    </div>

    <table class="compare-table">
      <thead>
        <tr>
          <th>Platform</th>
          <th>Price</th>
          <th>Delivery</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        ${sorted.map((d, i) => `
          <tr ${i === 0 ? 'class="best-deal"' : ''}>
            <td>
              <div class="platform-logo">
                <div class="platform-dot" style="background:${d.color}"></div>
                <strong>${d.platform}</strong>
              </div>
            </td>
            <td class="price-cell ${i === 0 ? 'price-best' : i === sorted.length-1 ? 'price-high' : 'price-normal'}">
              ₹${d.price} <small style="color:var(--text-dimmer);font-size:10px"><br>${d.unit}</small>
            </td>
            <td style="color:var(--text-dimmer);font-size:12px">${d.delivery}</td>
            <td>
              ${i === 0 ? '<span class="savings-badge">✓ Cheapest</span>' : 
                i === sorted.length-1 ? '<span style="color:var(--text-dimmer);font-size:11px">Most Expensive</span>' : 
                '<span style="color:var(--text-dimmer);font-size:11px">Available</span>'}
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
};

function generateRandomGrocery(item) {
  const basePrice = Math.floor(Math.random() * 100) + 20;
  return [
    { platform: 'BigBasket', price: basePrice + 5, unit: 'per unit', color: '#e74c3c', delivery: '10 min' },
    { platform: 'Blinkit', price: basePrice, unit: 'per unit', color: '#f39c12', delivery: '15 min' },
    { platform: 'Zepto', price: basePrice - 3, unit: 'per unit', color: '#9b59b6', delivery: '12 min' },
    { platform: 'Swiggy Instamart', price: basePrice + 8, unit: 'per unit', color: '#e67e22', delivery: '20 min' },
  ];
}

/* ══════════════════════════════════════════
   RIDE COMPARE VIEW
══════════════════════════════════════════ */
function renderRide(app) {
  app.innerHTML = `
    <div class="view-panel">
      <div class="view-header">
        <div>
          <h2 class="view-title">Ride <span>Compare</span></h2>
          <div class="view-subtitle">Compare Uber, Ola, Rapido & more in seconds</div>
        </div>
        <button class="close-btn" onclick="navigate('home')">✕</button>
      </div>

      <div class="input-group">
        <input class="grab-input" id="ride-from" placeholder="📍 Pickup location..." />
        <input class="grab-input" id="ride-to" placeholder="📍 Drop location..." />
        <button class="grab-btn" onclick="compareRides()">⊕ Compare</button>
      </div>

      <div id="ride-results">
        <div class="empty-state">
          <div class="empty-icon">⊕</div>
          <div class="empty-title">Enter pickup & drop</div>
          <div class="empty-desc">Compare ride fares across all major apps instantly.</div>
        </div>
      </div>
    </div>
  `;
}

window.compareRides = function() {
  const from = document.getElementById('ride-from').value.trim();
  const to = document.getElementById('ride-to').value.trim();

  if (!from || !to) { toast('Enter both pickup and drop locations', 'error'); return; }

  // Generate mock distance and duration
  const distanceKm = (Math.random() * 15 + 2).toFixed(1);
  const durationMin = Math.floor(distanceKm * 2.5 + 5);

  // Calculate prices for each ride service
  const rideServices = Object.entries(MOCK_RIDES).map(([key, service]) => {
    const price = Math.ceil(service.baseFare + (distanceKm * service.perKm));
    const eta = service.eta + Math.floor(Math.random() * 3);
    return {
      ...service,
      price,
      eta,
      time: durationMin + Math.floor(Math.random() * 5)
    };
  });

  rideServices.sort((a, b) => a.price - b.price);
  const cheapest = rideServices[0];
  const fastest = rideServices.reduce((min, r) => r.time < min.time ? r : min);

  document.getElementById('ride-results').innerHTML = `
    <div class="insight-card">
      <div class="insight-icon">📍</div>
      <div class="insight-text">
        <strong>${from}</strong> → <strong>${to}</strong><br>
        Distance: <strong>${distanceKm} km</strong> · Est. Time: <strong>${durationMin} mins</strong><br>
        Cheapest: <strong>${cheapest.appName}</strong> (₹${cheapest.price}) · Fastest: <strong>${fastest.appName}</strong>
      </div>
    </div>

    <div class="section-label">All Options</div>
    <div class="ride-grid">
      ${rideServices.map((r, i) => `
        <div class="ride-card ${r === cheapest ? 'cheapest' : ''}" style="animation-delay:${i*50}ms">
          <div style="font-size:24px;margin-bottom:8px;">${r.appName === 'Uber' ? '🚗' : r.appName === 'Ola' ? '🚕' : r.appName === 'Rapido' ? '🏍️' : r.appName === 'Namma Yatri' ? '🛺' : r.appName === 'BluSmart' ? '🚙' : '🚖'}</div>
          <div class="ride-name">${r.appName}</div>
          <div class="ride-type">ETA: ${r.eta} min</div>
          <div class="ride-price">₹${r.price}</div>
          <div class="ride-eta">${r.time} mins ride</div>
          ${r === cheapest ? '<div class="ride-best-badge">CHEAPEST</div>' : 
            r === fastest && r !== cheapest ? '<div class="ride-best-badge" style="background:var(--success);color:#000;">FASTEST</div>' : ''}
        </div>
      `).join('')}
    </div>
  `;
};

/* ══════════════════════════════════════════
   COMPARE VIEW (Core Feature)
══════════════════════════════════════════ */
function renderCompare(app) {
  app.innerHTML = `
    <div class="view-panel">
      <div class="view-header">
        <div>
          <h2 class="view-title">Price <span>Compare</span></h2>
          <div class="view-subtitle">Find the best deal across all platforms</div>
        </div>
        <button class="close-btn" onclick="navigate('home')">✕</button>
      </div>

      <div class="input-group">
        <input class="grab-input" id="compare-query" placeholder="🔍 Product name (e.g., iPhone 15, Samsung Galaxy, MacBook)..." />
        <button class="grab-btn" onclick="runCompare()">◈ Find Best Deal</button>
      </div>

      <div class="filter-bar">
        ${['iPhone 15', 'Samsung Galaxy S24', 'MacBook', 'Sony Headphones', 'Nike Shoes', 'Air Fryer', 'Laptop', 'Smartwatch'].map(s =>
          `<button class="filter-chip" onclick="quickCompare('${s}')">${s}</button>`
        ).join('')}
      </div>

      <div id="compare-results">
        <div class="empty-state">
          <div class="empty-icon">◈</div>
          <div class="empty-title">Enter a product to compare</div>
          <div class="empty-desc">We'll scan Amazon, Flipkart, Meesho, Croma & more to find the best price.</div>
        </div>
      </div>
    </div>
  `;
}

window.quickCompare = function(q) {
  document.getElementById('compare-query').value = q;
  runCompare();
};

window.runCompare = function() {
  const query = document.getElementById('compare-query').value.trim().toLowerCase();
  if (!query) { toast('Enter a product name', 'error'); return; }

  document.getElementById('compare-results').innerHTML = `
    <div style="text-align:center;padding:40px;color:var(--text-dimmer);">
      <div style="font-size:28px;animation:pulse-glow 1s infinite;margin-bottom:12px;">🔍</div>
      <div style="font-size:13px;font-weight:600;">Scanning 50+ platforms...</div>
    </div>
  `;

  setTimeout(() => {
    // Search in mock data
    let productData = null;
    for (const [key, data] of Object.entries(MOCK_COMPARE_PRODUCTS)) {
      if (query.includes(key) || key.includes(query)) {
        productData = data;
        break;
      }
    }

    // Generate random comparison if not found
    if (!productData) {
      const basePrice = Math.floor(Math.random() * 50000) + 5000;
      productData = {
        name: query.charAt(0).toUpperCase() + query.slice(1),
        image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop',
        platforms: [
          { name: 'Amazon', price: basePrice, inStock: true, rating: 4.5, link: '#', color: '#ff9900' },
          { name: 'Flipkart', price: Math.floor(basePrice * 0.95), inStock: true, rating: 4.4, link: '#', color: '#2874f0' },
          { name: 'Meesho', price: Math.floor(basePrice * 0.85), inStock: Math.random() > 0.3, rating: 3.8, link: '#', color: '#f43397' },
          { name: 'Croma', price: Math.floor(basePrice * 1.05), inStock: true, rating: 4.6, link: '#', color: '#67c15e' },
        ]
      };
    }

    const sorted = [...productData.platforms].sort((a, b) => a.price - b.price);
    const best = sorted[0];
    const worst = sorted[sorted.length - 1];
    const saving = worst.price - best.price;

    document.getElementById('compare-results').innerHTML = `
      <div class="insight-card">
        <div class="insight-icon">⚡</div>
        <div class="insight-text">
          Best deal on <strong style="color:#4ade80;">${best.name}</strong> at <strong style="color:#4ade80;">₹${best.price.toLocaleString()}</strong>.
          Save <strong>₹${saving.toLocaleString()} (${Math.round((saving / worst.price) * 100)}%)</strong> vs most expensive!
        </div>
      </div>

      <div style="display:flex;gap:20px;margin-bottom:20px;flex-wrap:wrap;">
        <div class="product-card" style="flex:1;min-width:200px;max-width:250px;">
          <div class="product-img-wrap" style="height:150px;">
            <img src="${productData.image}" alt="${productData.name}" style="width:100%;height:100%;object-fit:contain;" onerror="this.src='https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop'">
          </div>
          <div class="product-info">
            <div class="product-title" style="font-size:12px;">${productData.name}</div>
            <div class="product-price" style="font-size:16px;color:#4ade80;">From ₹${best.price.toLocaleString()}</div>
          </div>
        </div>
        <div style="flex:2;min-width:300px;">
          <table class="compare-table">
            <thead>
              <tr>
                <th>Platform</th>
                <th>Price</th>
                <th>Rating</th>
                <th>Availability</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${sorted.map((p, i) => `
                <tr ${i === 0 ? 'class="best-deal"' : ''}>
                  <td>
                    <div class="platform-logo">
                      <div class="platform-dot" style="background:${p.color}"></div>
                      <strong>${p.name}</strong>
                    </div>
                  </td>
                  <td class="price-cell ${i === 0 ? 'price-best' : i === sorted.length-1 ? 'price-high' : 'price-normal'}">
                    ₹${p.price.toLocaleString()}
                    ${i === 0 ? '<br><span class="savings-badge">Best Deal</span>' : ''}
                  </td>
                  <td style="color:var(--text-dim);font-size:12px">⭐ ${p.rating}</td>
                  <td>
                    <span style="color:${p.inStock ? 'var(--success)' : 'var(--danger)'};font-size:12px;font-family:var(--font-display)">
                      ${p.inStock ? '● In Stock' : '○ Out of Stock'}
                    </span>
                  </td>
                  <td>
                    <button class="grab-btn" style="padding:6px 14px;font-size:11px" onclick="toast('Opening ${p.name}...', 'info')">
                      Buy
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div style="padding-top:16px;border-top:1px solid var(--border)">
        <div class="section-label">Quick Actions</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
          <button class="grab-btn grab-btn-ghost" onclick="addAlertFromCompare('${productData.name}',${best.price})">
            ◎ Set Price Alert
          </button>
          <button class="grab-btn grab-btn-ghost" onclick="toast('Price history feature coming soon!', 'info')">
            📈 Price History
          </button>
        </div>
      </div>
    `;
  }, 800);
};

window.addAlertFromCompare = function(product, currentPrice) {
  const target = prompt(`Set alert for "${product}"\nCurrent best: ₹${currentPrice.toLocaleString()}\nEnter your target price:`);
  if (!target || isNaN(parseInt(target))) return;
  
  State.alerts.unshift({
    product,
    target: parseInt(target),
    currentPrice,
    originalPrice: Math.floor(currentPrice * 1.2),
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop',
    platform: 'Multiple',
    rating: 4.5,
    date: new Date().toLocaleDateString('en-IN', { day:'numeric', month:'short' }),
  });
  saveAlerts();
  toast('Price alert set! ◎', 'success');
};

/* ══════════════════════════════════════════
   INIT
══════════════════════════════════════════ */
function init() {
  document.querySelectorAll('.nav-btn, .bnav-btn').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.view));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const active = document.activeElement;
    if (!active?.classList?.contains('grab-input')) return;

    const view = State.currentView;
    if (view === 'compare') runCompare();
    else if (view === 'grocery') searchGrocery();
    else if (view === 'ride') compareRides();
    else if (view === 'alert') addAlert();
  });

  navigate('home');

  setTimeout(() => {
    document.getElementById('status-text').textContent = 'Systems Live';
  }, 2000);
}

document.addEventListener('DOMContentLoaded', init);
