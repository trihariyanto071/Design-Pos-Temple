// data.jsx — sample products, categories, fixtures, helpers

const CATS = [
  { id: 'all',     en: 'All',              zh: '全部',     glyph: '✦' },
  { id: 'events',  en: 'Events',           zh: '法会',     glyph: '☸' },
  { id: 'lamp',    en: 'Lamp',             zh: '灯供',     glyph: '⚝' },
  { id: 'items',   en: 'Items',            zh: '商品',     glyph: '◆' },
  { id: 'fund',    en: 'Building Fund',    zh: '建寺基金', glyph: '⌂' },
  { id: 'funeral', en: 'Funeral Services', zh: '往生事',   glyph: '☩' },
];

// Each item: {sku, en, zh, price, cat, sub, dedication, hot, recurrence}
// dedication: 'none' | 'single' | 'family' | 'group' — when set, prompts for name(s)
// hot: shown in festival/popular
const ITEMS = [
  // ---- EVENTS ----
  { sku: '2BEAF0001', en: 'Guan Yin Bodhisattva Birthday',          zh: '观音菩萨圣诞',   price: 128, cat: 'events', sub: 'Scheduled Events', dedication: 'single', hot: true },
  { sku: '2BEAF0002', en: 'Samantabhadra Bodhisattva Birthday',     zh: '普贤菩萨圣诞',   price: 128, cat: 'events', sub: 'Scheduled Events', dedication: 'single', hot: true },
  { sku: '2BEAF0003', en: 'Manjushri Bodhisattva Birthday',         zh: '文殊菩萨圣诞',   price: 128, cat: 'events', sub: 'Scheduled Events', dedication: 'single' },
  { sku: '2BEAF0004', en: 'Guan Yin Renunciation Day',              zh: '观音出家日',     price: 128, cat: 'events', sub: 'Scheduled Events', dedication: 'single' },
  { sku: '2BEAF0005', en: 'Di Zang Bodhisattva Enlightenment Day',  zh: '地藏感诞日',     price: 128, cat: 'events', sub: 'Scheduled Events', dedication: 'single' },
  { sku: '2BEAF0006', en: 'Mahasthamaprapta Birthday',              zh: '大势至菩萨圣诞', price: 128, cat: 'events', sub: 'Scheduled Events', dedication: 'single' },
  { sku: '2BEAF0007', en: 'Di Zang Bodhisattva Birthday',           zh: '地藏菩萨圣诞',   price: 128, cat: 'events', sub: 'Scheduled Events', dedication: 'single' },
  { sku: '2BEAF0008', en: 'Amitabha Buddha Dharma Assembly',        zh: '阿弥陀佛法会',   price: 128, cat: 'events', sub: 'Scheduled Events', dedication: 'single' },
  { sku: '2BEAF0009', en: 'Medicine Buddha Birthday',               zh: '药师琉璃光圣诞', price: 128, cat: 'events', sub: 'Scheduled Events', dedication: 'single' },
  { sku: '2BEAF0010', en: 'Di Zang Closed Retreat Assembly',        zh: '地藏闭关法会',   price: 128, cat: 'events', sub: 'Retreats',          dedication: 'single' },
  { sku: '2BEAF0011', en: 'Di Zang Retreat Light — Day 9',          zh: '地藏闭关光明灯·初九', price: 128, cat: 'events', sub: 'Retreats',     dedication: 'single' },
  { sku: '2BEAF0012', en: 'Di Zang 10-Fast Light Release',          zh: '地藏十斋放光法会', price: 128, cat: 'events', sub: 'Retreats',       dedication: 'single' },
  { sku: '2BEAF0013', en: 'Four Season Calamity Release',           zh: '四季消灾法会',   price: 188, cat: 'events', sub: 'Annual',           dedication: 'family' },

  // ---- LAMP ----
  { sku: '1LAMP0001', en: 'Light Lamp — Annual',                    zh: '光明灯·年',     price: 688,  cat: 'lamp', sub: 'Annual Lamp', dedication: 'single', hot: true },
  { sku: '1LAMP0002', en: 'Medicine Lamp — Annual',                 zh: '药师灯·年',     price: 888,  cat: 'lamp', sub: 'Annual Lamp', dedication: 'single' },
  { sku: '1LAMP0003', en: 'Tai Sui Lamp — Annual',                  zh: '太岁灯·年',     price: 1288, cat: 'lamp', sub: 'Annual Lamp', dedication: 'single', hot: true },
  { sku: '1LAMP0004', en: 'Wen Chang Lamp — Annual',                zh: '文昌灯·年',     price: 588,  cat: 'lamp', sub: 'Annual Lamp', dedication: 'single' },
  { sku: '1LAMP0005', en: 'Peace Lamp — Monthly',                   zh: '平安灯·月',     price: 128,  cat: 'lamp', sub: 'Monthly Lamp', dedication: 'single' },
  { sku: '1LAMP0006', en: 'Family Light Lamp — Annual',             zh: '阖家光明灯·年', price: 1888, cat: 'lamp', sub: 'Annual Lamp', dedication: 'family' },

  // ---- ITEMS ----
  { sku: '3ITEM0001', en: 'Sandalwood Incense',                     zh: '檀香',           price: 25,  cat: 'items', sub: 'Incense' },
  { sku: '3ITEM0002', en: 'Lotus Candle (pair)',                    zh: '莲花烛 (对)',    price: 15,  cat: 'items', sub: 'Candles' },
  { sku: '3ITEM0003', en: 'Prayer Beads — 108',                     zh: '念珠 108 颗',    price: 58,  cat: 'items', sub: 'Devotional', hot: true },
  { sku: '3ITEM0004', en: 'Heart Sutra Booklet',                    zh: '心经经书',       price: 35,  cat: 'items', sub: 'Books' },
  { sku: '3ITEM0005', en: 'Peace Charm',                            zh: '平安符',         price: 20,  cat: 'items', sub: 'Devotional', hot: true },
  { sku: '3ITEM0006', en: 'Tea Offering Set',                       zh: '供茶套装',       price: 88,  cat: 'items', sub: 'Offerings' },
  { sku: '3ITEM0007', en: 'Fruit Offering Tray',                    zh: '供果盘',         price: 48,  cat: 'items', sub: 'Offerings' },

  // ---- BUILDING FUND ----
  { sku: '4FUND0001', en: 'Brick Tile Offering',                    zh: '砖瓦供养',       price: 108,  cat: 'fund', sub: 'Construction', dedication: 'single' },
  { sku: '4FUND0002', en: 'Roof Tile Offering',                     zh: '屋顶供养',       price: 208,  cat: 'fund', sub: 'Construction', dedication: 'single' },
  { sku: '4FUND0003', en: 'Pillar Sponsorship',                     zh: '梁柱供养',       price: 588,  cat: 'fund', sub: 'Construction', dedication: 'family' },
  { sku: '4FUND0004', en: 'Main Hall Offering',                     zh: '大殿供养',       price: 1008, cat: 'fund', sub: 'Construction', dedication: 'family' },

  // ---- FUNERAL ----
  { sku: '5FUNE0001', en: 'Liberation Ceremony',                    zh: '超度法会',       price: 588, cat: 'funeral', sub: 'Ancestor', dedication: 'single' },
  { sku: '5FUNE0002', en: 'Memorial Tablet — Annual',               zh: '牌位供养·年',    price: 288, cat: 'funeral', sub: 'Ancestor', dedication: 'single', hot: true },
  { sku: '5FUNE0003', en: 'Sutra Recitation',                       zh: '念经超度',       price: 168, cat: 'funeral', sub: 'Ancestor', dedication: 'single' },
  { sku: '5FUNE0004', en: 'Family Ancestor Tablet',                 zh: '阖家牌位',       price: 488, cat: 'funeral', sub: 'Ancestor', dedication: 'family' },
];

// Demo held orders (the cashier left these parked)
const HELD_ORDERS_FIXTURE = [
  { id: 'H-1042', when: '2 min ago', whenZh: '2 分钟前', items: 3, total: 944, devotee: 'Lim Wei Ming · 林伟明' },
  { id: 'H-1041', when: '8 min ago', whenZh: '8 分钟前', items: 1, total: 1288, devotee: 'Tan Family · 陈家' },
];

// Recent / popular today — for festival mode
function popularItems() { return ITEMS.filter(i => i.hot); }

function findItem(sku) { return ITEMS.find(i => i.sku === sku); }

function categoryOf(id) { return CATS.find(c => c.id === id); }

function fmtMoney(n) {
  if (n === 0) return '$0';
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

// Simple search across en, zh, sku, sub
function searchItems(items, q) {
  if (!q || !q.trim()) return items;
  const Q = q.toLowerCase().trim();
  return items.filter(i =>
    i.en.toLowerCase().includes(Q)
    || i.zh.includes(q.trim())
    || i.sku.toLowerCase().includes(Q)
    || (i.sub || '').toLowerCase().includes(Q)
  );
}

// Group items in a category by sub
function groupBySub(items) {
  const out = new Map();
  for (const i of items) {
    const k = i.sub || 'Other';
    if (!out.has(k)) out.set(k, []);
    out.get(k).push(i);
  }
  return [...out.entries()];
}

Object.assign(window, {
  CATS, ITEMS, HELD_ORDERS_FIXTURE,
  popularItems, findItem, categoryOf, fmtMoney, searchItems, groupBySub,
});
