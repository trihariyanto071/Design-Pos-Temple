// Catalog taxonomy: Group → Category → Sub-category → Products
export const TAX = {
  Products: {
    cn: '商品', icon: 'box',
    children: {
      Blessing: { cn: '祈福', children: {
        Lamp: { cn: '灯', items: [
          { sku: 'BLP-LMP-001', en: 'Buddha Light Lamp',    cn: '佛光灯',     price: 128 },
          { sku: 'BLP-LMP-002', en: 'Wisdom Lamp',          cn: '智慧灯',     price: 168 },
          { sku: 'BLP-LMP-003', en: 'Longevity Lamp',       cn: '消灾延寿灯', price: 88  },
          { sku: 'BLP-LMP-004', en: 'Family Blessing Lamp', cn: '阖家平安灯', price: 268 },
          { sku: 'BLP-LMP-005', en: 'Health Lamp',          cn: '健康灯',     price: 88  },
          { sku: 'BLP-LMP-006', en: 'Career Lamp',          cn: '事业灯',     price: 128 },
        ]},
        Other: { cn: '其他', items: [
          { sku: 'BLP-OTH-001', en: 'Blessing Tablet', cn: '祈福牌位', price: 38 },
          { sku: 'BLP-OTH-002', en: 'Blessing Pouch',  cn: '福袋',     price: 18 },
        ]},
      }},
      Prayer: { cn: '祈祷', children: {
        Other: { cn: '其他', items: [
          { sku: 'PRY-OTH-001', en: 'Sutra Recital',   cn: '诵经', price: 58 },
          { sku: 'PRY-OTH-002', en: 'Repentance Rite', cn: '忏法', price: 88 },
        ]},
      }},
      Afterlife: { cn: '往生', children: {
        Other: { cn: '其他', items: [
          { sku: 'AFL-OTH-001', en: 'Memorial Tablet (Permanent)', cn: '永久牌位', price: 1880 },
          { sku: 'AFL-OTH-002', en: 'Memorial Tablet (Annual)',    cn: '年度牌位', price: 188  },
        ]},
      }},
      Funeral: { cn: '往生后事服务', children: {
        Other: { cn: '其他', items: [
          { sku: 'FNR-OTH-001', en: 'Cremation Service Coordination', cn: '火化服务协调', price: 580 },
          { sku: 'FNR-OTH-002', en: 'Memorial Hall Booking',          cn: '灵堂预订',     price: 380 },
        ]},
      }},
      Other: { cn: '其他', children: {
        Other: { cn: '其他', items: [
          { sku: 'OTH-OTH-001', en: 'Donation – General', cn: '随喜功德', price: 0 },
        ]},
      }},
    },
  },
  Services: { cn: '服务', icon: 'hand', children: {
    Other: { cn: '其他', children: {
      Other: { cn: '其他', items: [
        { sku: 'SVC-OTH-001', en: 'Home Blessing Visit',     cn: '上门祈福', price: 388 },
        { sku: 'SVC-OTH-002', en: 'Vehicle Blessing',        cn: '安车仪式', price: 88  },
        { sku: 'SVC-OTH-003', en: 'Newborn Naming Ceremony', cn: '取名仪式', price: 188 },
      ]},
    }},
  }},
  Set: { cn: '套装', icon: 'gift', children: {
    Other: { cn: '其他', children: {
      Other: { cn: '其他', items: [
        { sku: 'SET-OTH-001', en: 'Family Annual Set',  cn: '阖家年度套装', price: 588 },
        { sku: 'SET-OTH-002', en: 'Memorial Combo Set', cn: '追思套装',     price: 488 },
      ]},
    }},
  }},
};

// Optional transaction-level event tag.
export const EVENTS = [
  { id: 'qmf-2026',   name: 'Qing Ming Dharma Assembly', cn: '清明法会',     dates: 'Apr 4 – 6, 2026',   isDefault: false },
  { id: 'qyf-2026',   name: '7th Month Dharma Assembly', cn: '盂兰盆法会',   dates: 'Aug 5 – 25, 2026',  isDefault: true  },
  { id: 'cny-2026',   name: 'Lunar New Year Blessing',   cn: '新春祈福法会', dates: 'Feb 17 – 19, 2026', isDefault: false },
  { id: 'wesak-2026', name: 'Wesak Day Celebration',     cn: '卫塞节庆典',   dates: 'May 12, 2026',      isDefault: false },
  { id: 'med-2026',   name: 'Medicine Buddha Puja',      cn: '药师法会',     dates: 'Oct 12 – 14, 2026', isDefault: false },
];

export const UOMS = [
  { id: 'annual',  en: 'Annual',   cn: '全年',   default: true,  hint: 'Once per year, 12-month coverage' },
  { id: 'session', en: 'Session',  cn: '单次',   default: false, hint: 'Most-used · per ceremony', mostUsed: true },
  { id: 'monthly', en: 'Monthly',  cn: '每月',   default: false, hint: 'Once per month' },
  { id: 'daily',   en: 'Daily',    cn: '每日',   default: false, hint: 'Once per day' },
  { id: 'unit',    en: 'Per Unit', cn: '每单位', default: false, hint: 'Per piece / item' },
];

export const DEDS = [
  { id: 'single', en: 'Single', cn: '单名', default: true,  mostUsed: true, hint: 'One devotee per item' },
  { id: 'family', en: 'Family', cn: '合家', default: false,                  hint: 'Whole household' },
  { id: 'group',  en: 'Group',  cn: '集体', default: false,                  hint: 'Up to 10 devotees' },
  { id: 'other',  en: 'Other',  cn: '其他', default: false,                  hint: 'Custom dedication' },
];

export const fmt = n => '$' + n.toLocaleString('en-US');
