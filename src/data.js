// Catalog taxonomy: Group → Category → Sub-category → Products.
// Each product carries: sku, en, cn, price, icon (emoji), desc/descCn (1-line helper).
export const TAX = {
  Products: {
    cn: '商品', icon: '🏮',
    children: {
      Blessing: { cn: '祈福', children: {
        Lamp: { cn: '灯', items: [
          { sku: 'BLP-LMP-001', en: 'Buddha Light Lamp',    cn: '佛光灯',     price: 128, icon: '🪔', desc: 'Light to safeguard wisdom & peace',     descCn: '智慧平安灯' },
          { sku: 'BLP-LMP-002', en: 'Wisdom Lamp',          cn: '智慧灯',     price: 168, icon: '🪔', desc: 'For clarity, study and exams',          descCn: '增长智慧考运' },
          { sku: 'BLP-LMP-003', en: 'Longevity Lamp',       cn: '消灾延寿灯', price: 88,  icon: '🪔', desc: 'Health, long life, ward off misfortune', descCn: '消灾延寿' },
          { sku: 'BLP-LMP-004', en: 'Family Blessing Lamp', cn: '阖家平安灯', price: 268, icon: '🪔', desc: 'Whole household, one lamp',             descCn: '一灯庇佑全家' },
          { sku: 'BLP-LMP-005', en: 'Health Lamp',          cn: '健康灯',     price: 88,  icon: '🪔', desc: 'For recovery and good health',          descCn: '身体康健' },
          { sku: 'BLP-LMP-006', en: 'Career Lamp',          cn: '事业灯',     price: 128, icon: '🪔', desc: 'Career growth and stability',           descCn: '事业顺利' },
        ]},
        Other: { cn: '其他', items: [
          { sku: 'BLP-OTH-001', en: 'Blessing Tablet', cn: '祈福牌位', price: 38, icon: '🪧', desc: 'Wooden tablet placed on the altar', descCn: '木牌位安奉' },
          { sku: 'BLP-OTH-002', en: 'Blessing Pouch',  cn: '福袋',     price: 18, icon: '🧧', desc: 'Auspicious silk pouch — keep close', descCn: '随身护佑福袋' },
        ]},
      }},
      Prayer: { cn: '祈祷', children: {
        Other: { cn: '其他', items: [
          { sku: 'PRY-OTH-001', en: 'Sutra Recital',   cn: '诵经', price: 58, icon: '📿', desc: 'Sangha will chant on your behalf',    descCn: '法师代为诵经' },
          { sku: 'PRY-OTH-002', en: 'Repentance Rite', cn: '忏法', price: 88, icon: '🪷', desc: 'Repentance ceremony, half-day session', descCn: '半日忏法' },
        ]},
      }},
      Afterlife: { cn: '往生', children: {
        Other: { cn: '其他', items: [
          { sku: 'AFL-OTH-001', en: 'Memorial Tablet (Permanent)', cn: '永久牌位', price: 1880, icon: '🕯️', desc: 'Engraved tablet, in perpetuity',  descCn: '永久供奉' },
          { sku: 'AFL-OTH-002', en: 'Memorial Tablet (Annual)',    cn: '年度牌位', price: 188,  icon: '🕯️', desc: 'Annual placement — renew each year', descCn: '每年安奉' },
        ]},
      }},
      Funeral: { cn: '往生后事服务', children: {
        Other: { cn: '其他', items: [
          { sku: 'FNR-OTH-001', en: 'Cremation Service Coordination', cn: '火化服务协调', price: 580, icon: '⚱️', desc: 'Coordination & paperwork support', descCn: '火化协调安排' },
          { sku: 'FNR-OTH-002', en: 'Memorial Hall Booking',          cn: '灵堂预订',     price: 380, icon: '🏛️', desc: 'Hall booking, half-day slot',     descCn: '灵堂半日租用' },
        ]},
      }},
      Other: { cn: '其他', children: {
        Other: { cn: '其他', items: [
          { sku: 'OTH-OTH-001', en: 'Donation – General', cn: '随喜功德', price: 0, icon: '💛', desc: 'Open donation, any amount', descCn: '随喜任意金额' },
        ]},
      }},
    },
  },
  Services: {
    cn: '服务', icon: '🤲',
    // Service items support an "Outright purchase" vs "Donate" mode at checkout.
    serviceMode: true,
    children: {
      Other: { cn: '其他', children: {
        Other: { cn: '其他', items: [
          { sku: 'SVC-OTH-001', en: 'Home Blessing Visit',     cn: '上门祈福', price: 388, icon: '🏠', desc: 'Sangha visits your home (1.5 hr)', descCn: '法师上门 90 分钟', donateAllowed: true },
          { sku: 'SVC-OTH-002', en: 'Vehicle Blessing',        cn: '安车仪式', price: 88,  icon: '🚗', desc: 'Bless new or repaired vehicle',     descCn: '新车开光',         donateAllowed: true },
          { sku: 'SVC-OTH-003', en: 'Newborn Naming Ceremony', cn: '取名仪式', price: 188, icon: '👶', desc: 'Auspicious name + blessing card',  descCn: '新生儿取名+祝福卡', donateAllowed: true },
        ]},
      }},
    },
  },
  Set: {
    cn: '套装', icon: '🎁',
    children: {
      Other: { cn: '其他', children: {
        Other: { cn: '其他', items: [
          { sku: 'SET-OTH-001', en: 'Family Annual Set',  cn: '阖家年度套装', price: 588, icon: '🎁', desc: 'Lamp + Tablet + Pouch (annual)',  descCn: '灯+牌位+福袋' },
          { sku: 'SET-OTH-002', en: 'Memorial Combo Set', cn: '追思套装',     price: 488, icon: '🎁', desc: 'Annual tablet + sutra recital',   descCn: '年度牌位+诵经' },
        ]},
      }},
    },
  },
};

// Optional transaction-level event tag (Programme).
export const EVENTS = [
  { id: 'qmf-2026',   name: 'Qing Ming Dharma Assembly', cn: '清明法会',     dates: 'Apr 4 – 6, 2026',   isDefault: false },
  { id: 'qyf-2026',   name: '7th Month Dharma Assembly', cn: '盂兰盆法会',   dates: 'Aug 5 – 25, 2026',  isDefault: true  },
  { id: 'cny-2026',   name: 'Lunar New Year Blessing',   cn: '新春祈福法会', dates: 'Feb 17 – 19, 2026', isDefault: false },
  { id: 'wesak-2026', name: 'Wesak Day Celebration',     cn: '卫塞节庆典',   dates: 'May 12, 2026',      isDefault: false },
  { id: 'med-2026',   name: 'Medicine Buddha Puja',      cn: '药师法会',     dates: 'Oct 12 – 14, 2026', isDefault: false },
];

export const UOMS = [
  { id: 'annual',  en: 'Annual',   cn: '全年',   default: true,  hint: 'Once per year, 12-month coverage', hintCn: '一年期' },
  { id: 'session', en: 'Session',  cn: '单次',   default: false, hint: 'Most-used · per ceremony',          hintCn: '每场法会', mostUsed: true },
  { id: 'monthly', en: 'Monthly',  cn: '每月',   default: false, hint: 'Once per month',                    hintCn: '每月一次' },
  { id: 'daily',   en: 'Daily',    cn: '每日',   default: false, hint: 'Once per day',                      hintCn: '每日一次' },
  { id: 'unit',    en: 'Per Unit', cn: '每单位', default: false, hint: 'Per piece / item',                  hintCn: '按件计算' },
];

export const DEDS = [
  { id: 'single', en: 'Single', cn: '单名', default: true,  mostUsed: true, hint: 'One devotee per item',  hintCn: '单人供奉' },
  { id: 'family', en: 'Family', cn: '合家', default: false,                  hint: 'Whole household',       hintCn: '全家供奉' },
  { id: 'group',  en: 'Group',  cn: '集体', default: false,                  hint: 'Up to 10 devotees',     hintCn: '最多十人' },
  { id: 'other',  en: 'Other',  cn: '其他', default: false,                  hint: 'Custom dedication',     hintCn: '自定义' },
];

// Country dial codes for international mobile number registration.
// Trimmed to the markets the temple typically serves; easy to extend later.
export const COUNTRY_CODES = [
  { code: 'SG', dial: '+65',  flag: '🇸🇬', name: 'Singapore'  },
  { code: 'MY', dial: '+60',  flag: '🇲🇾', name: 'Malaysia'   },
  { code: 'ID', dial: '+62',  flag: '🇮🇩', name: 'Indonesia'  },
  { code: 'CN', dial: '+86',  flag: '🇨🇳', name: 'China'      },
  { code: 'HK', dial: '+852', flag: '🇭🇰', name: 'Hong Kong'  },
  { code: 'TW', dial: '+886', flag: '🇹🇼', name: 'Taiwan'     },
  { code: 'TH', dial: '+66',  flag: '🇹🇭', name: 'Thailand'   },
  { code: 'PH', dial: '+63',  flag: '🇵🇭', name: 'Philippines'},
  { code: 'AU', dial: '+61',  flag: '🇦🇺', name: 'Australia'  },
  { code: 'US', dial: '+1',   flag: '🇺🇸', name: 'USA'        },
];

// Mock devotee directory — the customer modal uses this to auto-populate
// when the cashier types a known phone or email.
export const MOCK_DIRECTORY = [
  { id: 'D-0001', name: 'Tan Tai Boon',   nameZh: '陈大文', dial: '+65', phone: '91234567',  email: 'tantb@example.com',     member: true,  initials: 'TT' },
  { id: 'D-0002', name: 'David Cheng',    nameZh: '陈大伟', dial: '+65', phone: '65369577',  email: 'david.cheng@example.com', member: true,  initials: 'DC' },
  { id: 'D-0003', name: 'Wong Mei Ling',  nameZh: '王美玲', dial: '+65', phone: '98765432',  email: 'meiling@example.com',   member: false, initials: 'WL' },
  { id: 'D-0004', name: 'Lim Wei Jie',    nameZh: '林伟杰', dial: '+60', phone: '0123456789', email: 'weijie@example.my',     member: true,  initials: 'LW' },
];

export const fmt = n => '$' + n.toLocaleString('en-US');
