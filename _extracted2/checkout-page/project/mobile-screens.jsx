// Mobile temple-app screens — devotee-facing flow.
// Bilingual labels. Designed for iPhone 14/15 (402×874).
// Style harmonises with the desktop POS (same tokens) but mobile-native chrome.

const M_ORDER = {
  id: '2306-002255',
  customer: { name: 'David Cheng', nameZh: '陈大伟', phone: '6536 9577' },
  ceremony: { event: '地藏王七月法會', eventEn: 'Di Zang Puja' },
  items: [
    { sku: 'EVT-DZ-7M-S-1', nameZh: '地藏王法會 · 個人', nameEn: 'Di Zang · Single', dedication: 'David Cheng', qty: 1, price: 88 },
    { sku: 'LMP-PY-A-F-1', nameZh: '平安燈 · 全家',     nameEn: 'Peace Lamp · Family', dedication: 'Cheng Family',  qty: 1, price: 128 },
    { sku: 'OFF-BU-S-1',   nameZh: '供佛',               nameEn: 'Buddha Offering',     dedication: '—',            qty: 2, price: 20 },
  ],
};
const M_TOTALS = (() => {
  const sub = M_ORDER.items.reduce((s, i) => s + i.qty * i.price, 0);
  return { sub, discount: -10, total: sub - 10 };
})();

const CATS = [
  { k: 'all', en: 'All', zh: '全部', icon: 'spark' },
  { k: 'lamp', en: 'Lamp', zh: '燈', icon: 'spark' },
  { k: 'event', en: 'Events', zh: '法會', icon: 'lotus' },
  { k: 'offer', en: 'Offerings', zh: '供品', icon: 'lotus' },
  { k: 'bldg', en: 'Building', zh: '建寺', icon: 'shield' },
];

const ITEMS = [
  { id: 'gy', nameZh: '觀音菩薩聖誕', nameEn: 'Guan Yin Birthday', price: 128, tag: 'Popular', cat: 'event' },
  { id: 'pz', nameZh: '普賢菩薩聖誕', nameEn: 'Samantabhadra',     price: 128, tag: '',        cat: 'event' },
  { id: 'wx', nameZh: '文殊菩薩聖誕', nameEn: 'Manjushri',         price: 128, tag: '',        cat: 'event' },
  { id: 'dz', nameZh: '地藏菩薩聖誕', nameEn: 'Di Zang',           price: 128, tag: 'Festival', cat: 'event' },
  { id: 'ds', nameZh: '大勢至菩薩',   nameEn: 'Mahasthamaprapta',  price: 128, tag: '',        cat: 'event' },
  { id: 'ys', nameZh: '藥師佛聖誕',   nameEn: 'Medicine Buddha',   price: 128, tag: '',        cat: 'event' },
];

// ─── tiny icon set (reuse names from desktop) ───
function MIcon({ name, size = 20, stroke = 1.8, style }) {
  const p = {
    'arrow-left':  <path d="M15 18l-6-6 6-6" />,
    'check':       <path d="M5 12.5l4.5 4.5L20 7" />,
    'check-circle':<><circle cx="12" cy="12" r="10" /><path d="M8 12.5l3 3 5-6" /></>,
    'cash':        <><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /></>,
    'qr':          <><rect x="3.5" y="3.5" width="6" height="6" rx="1" /><rect x="14.5" y="3.5" width="6" height="6" rx="1" /><rect x="3.5" y="14.5" width="6" height="6" rx="1" /><path d="M14.5 14.5h2v2M18.5 14.5v6M14.5 18.5h2v2M20.5 18.5v2" /></>,
    'card':        <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></>,
    'user':        <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5" /></>,
    'plus':        <path d="M12 5v14M5 12h14" />,
    'minus':       <path d="M5 12h14" />,
    'search':      <><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.5-4.5" /></>,
    'cart':        <><circle cx="9" cy="20" r="1.5" /><circle cx="17" cy="20" r="1.5" /><path d="M3 4h2l2.5 11h11l2-7H6" /></>,
    'lotus':       <><path d="M12 4c1.5 3 1.5 6 0 9-1.5-3-1.5-6 0-9z" /><path d="M5 9c2.5 1.5 4.5 4 5.5 7-3 0-6-2-7-5l1.5-2zM19 9c-2.5 1.5-4.5 4-5.5 7 3 0 6-2 7-5l-1.5-2z" /></>,
    'spark':       <path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3z" />,
    'shield':      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />,
    'home':        <path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1v-9z" />,
    'tag':         <><path d="M3 10V4h6l11 11-6 6L3 10z" /><circle cx="7.5" cy="7.5" r="1.2" fill="currentColor" stroke="none" /></>,
    'phone':       <><rect x="6.5" y="2.5" width="11" height="19" rx="2.5" /><path d="M11 18.5h2" /></>,
    'chevron-right': <path d="M9 6l6 6-6 6" />,
    'edit':        <path d="M14 4l6 6-10 10H4v-6L14 4z" />,
    'x':           <path d="M6 6l12 12M18 6L6 18" />,
    'receipt':     <><path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2V3z" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
    'share':       <><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="M8 11l8-4M8 13l8 4" /></>,
    'sparkle':     <path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3z" />,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={style}>{p[name]}</svg>;
}

// ─── shared chrome ───
function MAppBar({ title, sub, leading, trailing, dark }) {
  return (
    <div style={{
      padding:'4px 16px 12px', display:'flex', alignItems:'center', gap: 10,
      background: dark ? 'transparent' : '#fff'
    }}>
      {leading || (
        <button style={{
          width: 40, height: 40, borderRadius: 12, border:'none', background: dark ? 'rgba(255,255,255,.12)' : 'var(--surface-2)',
          color: dark ? '#fff' : 'var(--ink)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer'
        }}><MIcon name="arrow-left" size={20} /></button>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 17, fontWeight: 800, color: dark ? '#fff' : 'var(--ink)', letterSpacing:'-.01em', lineHeight: 1.15 }}>{title}</div>
        {sub && <div style={{ fontSize: 12, fontWeight: 600, color: dark ? 'rgba(255,255,255,.6)' : 'var(--ink-3)', marginTop: 1 }}>{sub}</div>}
      </div>
      {trailing}
    </div>
  );
}

function MTab({ k, en, zh, icon, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      flex:'0 0 auto', height: 44, padding:'0 14px', borderRadius: 999,
      background: active ? 'var(--ink)' : '#fff',
      color: active ? '#fff' : 'var(--ink-2)',
      border: active ? '1.5px solid var(--ink)' : '1.5px solid var(--line)',
      display:'inline-flex', alignItems:'center', gap: 6, fontWeight: 800, fontSize: 13, cursor:'pointer',
      whiteSpace:'nowrap',
    }}>
      <MIcon name={icon} size={14} stroke={2} />
      {en} <span style={{ opacity: .65, fontWeight: 700 }}>· {zh}</span>
    </button>
  );
}

// ─── 1. SHOP ───
function ScreenShop() {
  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'var(--surface)', paddingTop: 54 }}>
      <div style={{ padding:'4px 16px 12px' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color:'var(--ink-3)' }}>阿弥陀佛 · Welcome</div>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing:'-.02em' }}>Make an offering</div>
          </div>
          <button style={{
            width: 44, height: 44, borderRadius: 14, border:'1.5px solid var(--line)',
            background:'#fff', cursor:'pointer', position:'relative',
            display:'flex', alignItems:'center', justifyContent:'center'
          }}>
            <MIcon name="cart" size={20} />
            <span style={{ position:'absolute', top: -4, right: -4, minWidth: 20, height: 20, padding:'0 5px',
              borderRadius: 999, background:'var(--accent)', color:'#fff', fontSize: 11, fontWeight: 800,
              display:'flex', alignItems:'center', justifyContent:'center', border:'2px solid #fff' }}>4</span>
          </button>
        </div>
        {/* Search */}
        <div style={{ display:'flex', alignItems:'center', gap: 10, padding:'12px 14px',
          background:'#fff', border:'1.5px solid var(--line)', borderRadius: 14, color:'var(--ink-3)' }}>
          <MIcon name="search" size={18} />
          <span style={{ fontSize: 14, fontWeight: 600 }}>Search offerings · 搜索</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display:'flex', gap: 8, padding:'0 16px 14px', overflowX:'auto' }}>
        {CATS.map((c, i) => <MTab key={c.k} {...c} active={i === 2} />)}
      </div>

      {/* Grid */}
      <div style={{ flex: 1, overflowY:'auto', padding:'0 16px 16px' }}>
        <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom: 10 }}>
          <div style={{ fontSize: 13, fontWeight: 800, letterSpacing:'.04em', textTransform:'uppercase', color:'var(--ink-2)' }}>
            Scheduled Events · 法會
          </div>
          <span style={{ fontSize: 11, fontWeight: 700, color:'var(--ink-3)' }}>13 items</span>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 10 }}>
          {ITEMS.map(it => <MItemCard key={it.id} item={it} />)}
        </div>
      </div>

      {/* Sticky cart bar */}
      <div style={{ padding:'10px 14px 30px', borderTop:'1px solid var(--line)', background:'#fff' }}>
        <button style={{
          width:'100%', height: 56, borderRadius: 16, border:'none', background:'var(--primary)', color:'#fff',
          fontWeight: 800, fontSize: 16, cursor:'pointer', boxShadow:'0 12px 28px -10px rgba(45,122,79,.5)',
          display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 18px'
        }}>
          <span style={{ display:'flex', alignItems:'center', gap: 10 }}>
            <span style={{ width: 28, height: 28, borderRadius: 8, background:'rgba(255,255,255,.18)',
              display:'flex', alignItems:'center', justifyContent:'center', fontSize: 13, fontWeight: 800 }}>4</span>
            View cart · 查看购物车
          </span>
          <span className="money">${M_TOTALS.sub}</span>
        </button>
      </div>
    </div>
  );
}

function MItemCard({ item }) {
  return (
    <div style={{ background:'#fff', borderRadius: 16, border:'1.5px solid var(--line)', overflow:'hidden',
      display:'flex', flexDirection:'column' }}>
      <div style={{
        height: 96, background:'linear-gradient(135deg, #F2EAD8 0%, #E8DFC4 100%)',
        display:'flex', alignItems:'center', justifyContent:'center', position:'relative'
      }}>
        <MIcon name="lotus" size={42} stroke={1.4} style={{ color:'#A07A2D' }} />
        {item.tag && (
          <span style={{ position:'absolute', top: 8, left: 8, fontSize: 10, fontWeight: 800,
            padding:'3px 8px', borderRadius: 999,
            background: item.tag === 'Festival' ? 'var(--ink)' : 'var(--accent)', color:'#fff' }}>
            {item.tag}
          </span>
        )}
      </div>
      <div style={{ padding:'10px 12px 12px' }}>
        <div style={{ fontSize: 13.5, fontWeight: 800, lineHeight: 1.15 }}>{item.nameZh}</div>
        <div style={{ fontSize: 11, fontWeight: 600, color:'var(--ink-3)', marginTop: 2 }}>{item.nameEn}</div>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop: 10 }}>
          <span className="money" style={{ fontSize: 16, fontWeight: 800, color:'var(--primary-deep)' }}>${item.price}</span>
          <button style={{
            width: 30, height: 30, borderRadius: 9, border:'none', background:'var(--ink)', color:'#fff',
            display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer'
          }}><MIcon name="plus" size={16} /></button>
        </div>
      </div>
    </div>
  );
}

// ─── 2. CART ───
function ScreenCart() {
  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'var(--surface)', paddingTop: 54 }}>
      <MAppBar title="Cart · 购物车" sub={`${M_ORDER.items.length} items · ${M_ORDER.ceremony.eventEn}`} />

      <div style={{ flex: 1, overflowY:'auto', padding:'4px 16px 16px' }}>
        <div style={{ display:'flex', flexDirection:'column', gap: 10 }}>
          {M_ORDER.items.map(it => (
            <div key={it.sku} style={{ background:'#fff', borderRadius: 16, padding: 12, border:'1.5px solid var(--line)' }}>
              <div style={{ display:'flex', gap: 12 }}>
                <div style={{ width: 56, height: 56, borderRadius: 12,
                  background:'linear-gradient(135deg, #F2EAD8 0%, #E8DFC4 100%)',
                  display:'flex', alignItems:'center', justifyContent:'center', flexShrink: 0 }}>
                  <MIcon name="lotus" size={26} stroke={1.5} style={{ color:'#A07A2D' }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 800, lineHeight: 1.2 }}>{it.nameZh}</div>
                  <div style={{ fontSize: 11, fontWeight: 600, color:'var(--ink-3)', marginTop: 1 }}>{it.nameEn}</div>
                  {it.dedication !== '—' && (
                    <div style={{ marginTop: 6, fontSize: 11, fontWeight: 700, color:'var(--primary-deep)',
                      display:'inline-flex', alignItems:'center', gap: 4,
                      padding:'3px 8px', borderRadius: 6, background:'var(--primary-soft)' }}>
                      <MIcon name="user" size={10} stroke={2.4} /> {it.dedication}
                    </div>
                  )}
                </div>
                <div style={{ textAlign:'right' }}>
                  <div className="money" style={{ fontSize: 14, fontWeight: 800 }}>${it.qty * it.price}</div>
                </div>
              </div>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop: 10,
                paddingTop: 10, borderTop:'1px dashed var(--line)' }}>
                <button style={{ background:'transparent', border:'none', color:'var(--ink-3)', cursor:'pointer',
                  fontSize: 12, fontWeight: 700, display:'inline-flex', alignItems:'center', gap: 4 }}>
                  <MIcon name="edit" size={12} /> Edit dedication
                </button>
                <div style={{ display:'flex', alignItems:'center', gap: 0, border:'1.5px solid var(--line)', borderRadius: 10 }}>
                  <button style={{ width: 32, height: 32, border:'none', background:'transparent', cursor:'pointer',
                    display:'flex', alignItems:'center', justifyContent:'center' }}>
                    <MIcon name={it.qty > 1 ? 'minus' : 'x'} size={14} />
                  </button>
                  <div style={{ minWidth: 24, textAlign:'center', fontWeight: 800, fontSize: 14 }}>{it.qty}</div>
                  <button style={{ width: 32, height: 32, border:'none', background:'transparent', cursor:'pointer',
                    display:'flex', alignItems:'center', justifyContent:'center' }}>
                    <MIcon name="plus" size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Coupon entry */}
        <button style={{ marginTop: 14, width:'100%', padding:'14px 16px',
          background:'#fff', border:'1.5px dashed var(--line-2)', borderRadius: 14, cursor:'pointer',
          display:'flex', alignItems:'center', gap: 10, color:'var(--ink-2)', fontWeight: 700, fontSize: 13 }}>
          <MIcon name="tag" size={16} /> Add coupon code · 优惠码
          <MIcon name="chevron-right" size={16} style={{ marginLeft:'auto' }} />
        </button>

        {/* Totals */}
        <div style={{ marginTop: 14, background:'#fff', borderRadius: 14, padding: 14, border:'1.5px solid var(--line)' }}>
          <Row k="Subtotal · 小计" v={`$${M_TOTALS.sub}`} />
          <Row k="Member discount · 会员折扣" v={`-$${Math.abs(M_TOTALS.discount)}`} accent />
          <Row k="GST · 消费税" v="$0" />
          <div style={{ height: 1, background:'var(--line)', margin:'8px 0' }} />
          <Row k="Total · 总额" v={`$${M_TOTALS.total}`} big />
        </div>
      </div>

      <div style={{ padding:'10px 14px 30px', borderTop:'1px solid var(--line)', background:'#fff' }}>
        <button style={{
          width:'100%', height: 58, borderRadius: 16, border:'none', background:'var(--ink)', color:'#fff',
          fontWeight: 800, fontSize: 16, cursor:'pointer',
          display:'flex', alignItems:'center', justifyContent:'center', gap: 10
        }}>
          Continue to payment <MIcon name="chevron-right" size={18} />
        </button>
      </div>
    </div>
  );
}

function Row({ k, v, accent, big }) {
  return (
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', padding:'5px 0' }}>
      <div style={{ fontSize: big ? 14 : 12, fontWeight: big ? 800 : 600, color: big ? 'var(--ink)' : 'var(--ink-3)' }}>{k}</div>
      <div className="money" style={{ fontSize: big ? 22 : 13, fontWeight: 800,
        color: accent ? 'var(--accent)' : (big ? 'var(--primary-deep)' : 'var(--ink)'), letterSpacing: big ? '-.02em' : 0 }}>{v}</div>
    </div>
  );
}

// ─── 3. PAYMENT METHOD ───
function ScreenPayMethod() {
  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'var(--surface)', paddingTop: 54 }}>
      <MAppBar title="Pay · 付款" sub={`Order #${M_ORDER.id}`} />

      <div style={{ flex: 1, overflowY:'auto', padding:'4px 16px 16px' }}>
        {/* Hero amount */}
        <div style={{ background:'var(--ink)', color:'#fff', borderRadius: 20, padding: 20, textAlign:'center',
          backgroundImage:'radial-gradient(circle at 80% 0%, rgba(201,146,61,.18) 0%, transparent 40%)' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color:'rgba(255,255,255,.55)', letterSpacing:'.08em', textTransform:'uppercase' }}>Amount due · 应付</div>
          <div className="money" style={{ marginTop: 6, fontSize: 56, fontWeight: 800, letterSpacing:'-.04em', lineHeight: 1 }}>
            ${M_TOTALS.total}<span style={{ fontSize: 22, color:'rgba(255,255,255,.5)' }}>.00</span>
          </div>
          <div style={{ marginTop: 8, fontSize: 12, fontWeight: 600, color:'rgba(255,255,255,.6)' }}>
            {M_ORDER.items.length} offerings · {M_ORDER.ceremony.eventEn}
          </div>
        </div>

        <div style={{ marginTop: 18, fontSize: 13, fontWeight: 800, letterSpacing:'.04em', textTransform:'uppercase', color:'var(--ink-2)' }}>
          Payment method · 付款方式
        </div>

        <div style={{ marginTop: 10, display:'flex', flexDirection:'column', gap: 10 }}>
          <MMethodRow icon="qr" iconBg="#EBE3F4" iconColor="#5B2F86"
            label="PayNow / SGQR" labelZh="扫码付款"
            sub="DBS · OCBC · UOB · GrabPay" badge="Recommended" active />
          <MMethodRow icon="card" iconBg="#E5F0E9" iconColor="var(--primary-deep)"
            label="Credit / Debit card" labelZh="信用卡"
            sub="Visa, Mastercard, Amex" />
          <MMethodRow icon="cash" iconBg="var(--accent-soft)" iconColor="#7A5618"
            label="Cash at counter" labelZh="柜台现金"
            sub="Pay when you collect" />
        </div>

        <div style={{ marginTop: 16, padding: 12, background:'var(--primary-soft)', borderRadius: 12,
          display:'flex', gap: 10, alignItems:'flex-start' }}>
          <MIcon name="sparkle" size={16} stroke={2} style={{ color:'var(--primary-deep)', flexShrink: 0, marginTop: 2 }} />
          <div style={{ fontSize: 12, fontWeight: 600, color:'var(--primary-deep)', lineHeight: 1.45 }}>
            <strong>Member discount applied.</strong> You're saving $10 today.
            <span style={{ color:'var(--ink-3)' }}> · 您今日已享会员折扣</span>
          </div>
        </div>
      </div>

      <div style={{ padding:'10px 14px 30px', borderTop:'1px solid var(--line)', background:'#fff' }}>
        <button style={{
          width:'100%', height: 58, borderRadius: 16, border:'none', background:'var(--primary)', color:'#fff',
          fontWeight: 800, fontSize: 16, cursor:'pointer',
          display:'flex', alignItems:'center', justifyContent:'center', gap: 10,
          boxShadow:'0 14px 32px -10px rgba(45,122,79,.55)'
        }}>
          Pay ${M_TOTALS.total} with PayNow
        </button>
      </div>
    </div>
  );
}

function MMethodRow({ icon, iconBg, iconColor, label, labelZh, sub, badge, active }) {
  return (
    <div style={{
      background: '#fff',
      border: active ? '2px solid var(--ink)' : '1.5px solid var(--line)',
      borderRadius: 16, padding: 14, display:'flex', alignItems:'center', gap: 12, cursor:'pointer',
      boxShadow: active ? '0 12px 24px -12px rgba(20,32,26,.3)' : 'none', position:'relative',
    }}>
      <div style={{ width: 44, height: 44, borderRadius: 12, background: iconBg, color: iconColor,
        display:'flex', alignItems:'center', justifyContent:'center', flexShrink: 0 }}>
        <MIcon name={icon} size={22} stroke={1.9} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display:'flex', alignItems:'center', gap: 6 }}>
          <div style={{ fontSize: 14.5, fontWeight: 800 }}>{label}</div>
          {badge && <span style={{ fontSize: 9.5, fontWeight: 800, padding:'2px 6px', borderRadius: 6,
            background:'var(--primary)', color:'#fff', letterSpacing:'.03em', textTransform:'uppercase' }}>{badge}</span>}
        </div>
        <div style={{ fontSize: 11.5, color:'var(--ink-3)', fontWeight: 600, marginTop: 1 }}>{labelZh} · {sub}</div>
      </div>
      <div style={{ width: 22, height: 22, borderRadius:'50%',
        border: active ? '6px solid var(--ink)' : '1.5px solid var(--line-2)',
        background:'#fff' }} />
    </div>
  );
}

// ─── 4. PAY NOW QR ───
function ScreenPayNow() {
  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%',
      background:'linear-gradient(180deg, #14201A 0%, #1F3329 100%)', color:'#fff', paddingTop: 54 }}>
      <MAppBar title="PayNow · 扫码付款" sub="Open your bank app and scan" dark
        leading={<button style={{ width: 40, height: 40, borderRadius: 12, border:'none',
          background:'rgba(255,255,255,.12)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center',
          cursor:'pointer' }}><MIcon name="arrow-left" size={20} /></button>}
      />

      <div style={{ flex: 1, padding:'4px 16px', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap: 14 }}>
        <div style={{ textAlign:'center' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color:'rgba(255,255,255,.55)', letterSpacing:'.08em', textTransform:'uppercase' }}>Amount due</div>
          <div className="money" style={{ marginTop: 4, fontSize: 44, fontWeight: 800, letterSpacing:'-.03em' }}>${M_TOTALS.total}.00</div>
        </div>

        <div style={{ position:'relative', padding: 14, background:'#fff', borderRadius: 22 }}>
          <FauxQRMobile size={232} />
          {[[0,0],[1,0],[0,1],[1,1]].map(([x,y]) => (
            <div key={x+'-'+y} style={{
              position:'absolute',
              [x ? 'right' : 'left']: -3, [y ? 'bottom' : 'top']: -3,
              width: 28, height: 28,
              borderTop: y ? 'none' : '4px solid #C9923D',
              borderBottom: y ? '4px solid #C9923D' : 'none',
              borderLeft: x ? 'none' : '4px solid #C9923D',
              borderRight: x ? '4px solid #C9923D' : 'none',
            }} />
          ))}
        </div>

        <div style={{ display:'inline-flex', alignItems:'center', gap: 8, padding:'8px 14px', borderRadius: 999,
          background:'rgba(255,255,255,.10)', fontSize: 12, fontWeight: 700 }}>
          <span style={{ width: 8, height: 8, borderRadius:'50%', background:'#7DD49A',
            boxShadow:'0 0 0 4px rgba(125,212,154,.22)', animation:'mring 1.6s ease-out infinite' }} />
          Waiting for payment · <span className="mono">04:32</span>
        </div>

        <div style={{ display:'flex', gap: 10, alignItems:'center', maxWidth: 320, padding: 12,
          background:'rgba(255,255,255,.06)', borderRadius: 14 }}>
          <MIcon name="phone" size={28} stroke={1.5} />
          <div style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.45, color:'rgba(255,255,255,.85)' }}>
            Open <strong>DBS</strong>, <strong>OCBC</strong>, <strong>UOB</strong> or any SGQR app and scan the code above. We'll detect payment automatically.
          </div>
        </div>
      </div>

      <div style={{ padding:'12px 14px 32px', borderTop:'1px solid rgba(255,255,255,.08)' }}>
        <button style={{
          width:'100%', height: 52, borderRadius: 14, border:'1.5px solid rgba(255,255,255,.18)',
          background:'transparent', color:'#fff', fontWeight: 800, fontSize: 14, cursor:'pointer',
          display:'flex', alignItems:'center', justifyContent:'center', gap: 8
        }}>
          <MIcon name="share" size={16} /> Save QR / Share
        </button>
      </div>
    </div>
  );
}

function FauxQRMobile({ size = 232 }) {
  const N = 23;
  const cell = size / N;
  let h = 5381;
  const seed = 'mobile-paynow-2306';
  for (let i = 0; i < seed.length; i++) h = ((h << 5) + h + seed.charCodeAt(i)) >>> 0;
  const cells = [];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      if ((x < 6 && y < 6) || (x >= N-6 && y < 6) || (x < 6 && y >= N-6)) continue;
      h = (h * 1664525 + 1013904223) >>> 0;
      if (h & 1) cells.push({ x, y });
    }
  }
  const Finder = ({ cx, cy }) => (
    <g transform={`translate(${cx*cell},${cy*cell})`}>
      <rect width={cell*6} height={cell*6} rx={cell} fill="#0E1A22" />
      <rect x={cell*0.9} y={cell*0.9} width={cell*4.2} height={cell*4.2} rx={cell*0.7} fill="#fff" />
      <rect x={cell*1.7} y={cell*1.7} width={cell*2.6} height={cell*2.6} rx={cell*0.4} fill="#0E1A22" />
    </g>
  );
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display:'block' }}>
      <rect width={size} height={size} fill="#fff" />
      {cells.map((c, i) => (
        <rect key={i} x={c.x*cell+1} y={c.y*cell+1} width={cell-2} height={cell-2} rx={cell*0.18} fill="#0E1A22" />
      ))}
      <Finder cx={0} cy={0} />
      <Finder cx={N-6} cy={0} />
      <Finder cx={0} cy={N-6} />
      <g transform={`translate(${size/2-20}, ${size/2-20})`}>
        <rect width={40} height={40} rx={8} fill="#fff" stroke="#fff" strokeWidth={4} />
        <rect width={40} height={40} rx={8} fill="#5B2F86" />
        <text x={20} y={26} textAnchor="middle" fontSize={13} fontWeight={800} fill="#fff" fontFamily="ui-sans-serif, system-ui">PN</text>
      </g>
    </svg>
  );
}

// ─── 5. SUCCESS / RECEIPT ───
function ScreenSuccess() {
  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'var(--surface)', paddingTop: 54 }}>
      <div style={{ padding:'20px 16px 0', display:'flex', justifyContent:'flex-end' }}>
        <button style={{ width: 36, height: 36, borderRadius: 12, border:'none', background:'var(--surface-2)',
          display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}>
          <MIcon name="x" size={18} />
        </button>
      </div>

      <div style={{ flex: 1, padding:'8px 16px 0', display:'flex', flexDirection:'column', alignItems:'center', textAlign:'center' }}>
        {/* Animated check halo */}
        <div style={{ position:'relative', width: 96, height: 96, marginTop: 8 }}>
          <div style={{ position:'absolute', inset: 0, borderRadius:'50%', background:'var(--primary-soft)' }} />
          <div style={{ position:'absolute', inset: 8, borderRadius:'50%', background:'var(--primary)',
            display:'flex', alignItems:'center', justifyContent:'center', color:'#fff' }}>
            <MIcon name="check" size={42} stroke={3} />
          </div>
        </div>

        <div style={{ fontSize: 26, fontWeight: 800, marginTop: 18, letterSpacing:'-.02em' }}>Offering received</div>
        <div style={{ fontSize: 14, fontWeight: 600, color:'var(--ink-3)', marginTop: 4 }}>供奉成功 · May you be blessed</div>

        {/* Receipt card */}
        <div style={{ width:'100%', marginTop: 22, background:'#fff', borderRadius: 20,
          border:'1.5px solid var(--line)', padding: 16, textAlign:'left',
          // dotted top edge to evoke ticket
          backgroundImage:'radial-gradient(circle at 0 0, transparent 8px, transparent 8px)' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color:'var(--ink-3)', letterSpacing:'.06em', textTransform:'uppercase' }}>Receipt</div>
              <div className="mono" style={{ fontSize: 13, fontWeight: 700, marginTop: 2 }}>#{M_ORDER.id}</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontSize: 11, color:'var(--ink-3)', fontWeight: 600 }}>{M_ORDER.customer.nameZh}</div>
              <div style={{ fontSize: 12, fontWeight: 800 }}>{M_ORDER.customer.name}</div>
            </div>
          </div>

          <div style={{ height: 1, borderTop:'1.5px dashed var(--line)', margin:'12px 0' }} />

          {M_ORDER.items.map(it => (
            <div key={it.sku} style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', padding:'5px 0' }}>
              <div style={{ minWidth: 0, flex: 1, paddingRight: 8 }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>×{it.qty} {it.nameZh}</div>
                <div style={{ fontSize: 10.5, color:'var(--ink-3)', fontWeight: 600, marginTop: 1 }}>{it.nameEn}</div>
              </div>
              <div className="money" style={{ fontSize: 13, fontWeight: 800 }}>${it.qty * it.price}</div>
            </div>
          ))}

          <div style={{ height: 1, borderTop:'1.5px dashed var(--line)', margin:'10px 0' }} />

          <Row k="Subtotal" v={`$${M_TOTALS.sub}`} />
          <Row k="Discount" v={`-$10`} accent />
          <Row k="Total paid · PayNow" v={`$${M_TOTALS.total}`} big />
        </div>
      </div>

      <div style={{ padding:'14px 14px 30px', display:'flex', flexDirection:'column', gap: 10, background:'var(--surface)' }}>
        <button style={{
          width:'100%', height: 52, borderRadius: 14, border:'none', background:'var(--ink)', color:'#fff',
          fontWeight: 800, fontSize: 15, cursor:'pointer',
          display:'flex', alignItems:'center', justifyContent:'center', gap: 8
        }}>
          <MIcon name="share" size={16} /> Share blessing
        </button>
        <button style={{
          width:'100%', height: 52, borderRadius: 14, border:'1.5px solid var(--line)', background:'#fff', color:'var(--ink)',
          fontWeight: 800, fontSize: 15, cursor:'pointer',
          display:'flex', alignItems:'center', justifyContent:'center', gap: 8
        }}>
          <MIcon name="home" size={16} /> Back to home
        </button>
      </div>
    </div>
  );
}

window.MobileScreens = {
  ScreenShop, ScreenCart, ScreenPayMethod, ScreenPayNow, ScreenSuccess,
};
