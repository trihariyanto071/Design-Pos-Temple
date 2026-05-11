// Shared mock data + primitives for Payment variations.
// Bilingual labels everywhere (English · 中文).

const MOCK_ORDER = {
  id: '2306-002255',
  cashier: 'Wei Lin',
  station: 'Counter 02',
  customer: {
    name: 'David Cheng',
    nameZh: '陈大伟',
    phone: '6536 9577',
    email: 'david.cheng@example.com',
    member: 'Devotee · 信众',
  },
  ceremony: {
    category: '法會 · Puja',
    event: '地藏王七月法會',
    eventEn: 'Di Zang Wang Lunar 7th Month',
    date: '農曆七月初一 至 七月廿九日',
  },
  items: [
    { sku: 'EVT-DZ-7M-S-1', nameZh: '地藏王法會 · 個人', nameEn: 'Di Zang Puja · Single', dedication: 'David Cheng · 陈大伟', qty: 1, price: 88, uom: 'Annual' },
    { sku: 'LMP-PY-A-F-1', nameZh: '平安燈 · 全家', nameEn: 'Peace Lamp · Family', dedication: 'Cheng Family · 陈氏全家', qty: 1, price: 128, uom: 'Annual' },
    { sku: 'OFF-BU-S-1',   nameZh: '供佛',           nameEn: 'Buddha Offering',     dedication: '—',            qty: 2, price: 20, uom: 'Per session' },
  ],
  fees: [
    { label: 'Member discount · 会员折扣', value: -10 },
  ],
  tax: 0,
};

function calcTotals(o) {
  const sub = o.items.reduce((s, i) => s + i.qty * i.price, 0);
  const fees = (o.fees || []).reduce((s, f) => s + f.value, 0);
  const tax = o.tax || 0;
  return { sub, fees, tax, total: sub + fees + tax };
}

const TOTALS = calcTotals(MOCK_ORDER);

function fmt(n) {
  const sign = n < 0 ? '-' : '';
  const v = Math.abs(n);
  return sign + '$' + v.toFixed(2);
}
function fmtBig(n) {
  const sign = n < 0 ? '-' : '';
  const v = Math.abs(n);
  // split for styled cents
  const whole = Math.floor(v);
  const cents = Math.round((v - whole) * 100);
  return { sign, whole: whole.toLocaleString(), cents: String(cents).padStart(2, '0') };
}

// ---- Iconography (single-stroke lucide-style) ----
function Icon({ name, size = 20, stroke = 1.75, style }) {
  const p = {
    'arrow-left':  <path d="M15 18l-6-6 6-6" />,
    'check':       <path d="M5 12.5l4.5 4.5L20 7" />,
    'check-circle':<><circle cx="12" cy="12" r="10" /><path d="M8 12.5l3 3 5-6" /></>,
    'cash':        <><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /><path d="M3 10h.01M21 14h.01" /></>,
    'qr':          <><rect x="3.5" y="3.5" width="6" height="6" rx="1" /><rect x="14.5" y="3.5" width="6" height="6" rx="1" /><rect x="3.5" y="14.5" width="6" height="6" rx="1" /><path d="M14.5 14.5h2v2M18.5 14.5v6M14.5 18.5h2v2M20.5 18.5v2" /></>,
    'card':        <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></>,
    'wifi':        <><path d="M5 12.5a10 10 0 0 1 14 0" /><path d="M8.5 16a5 5 0 0 1 7 0" /><circle cx="12" cy="19" r="1" fill="currentColor" stroke="none" /></>,
    'phone':       <><rect x="6.5" y="2.5" width="11" height="19" rx="2.5" /><path d="M11 18.5h2" /></>,
    'user':        <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5" /></>,
    'edit':        <path d="M14 4l6 6-10 10H4v-6L14 4z" />,
    'pause':       <><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></>,
    'split':       <><path d="M4 6h4l8 12h4M4 18h4l3-4.5M16 6h4" /></>,
    'tag':         <><path d="M3 10V4h6l11 11-6 6L3 10z" /><circle cx="7.5" cy="7.5" r="1.2" fill="currentColor" stroke="none" /></>,
    'plus':        <path d="M12 5v14M5 12h14" />,
    'minus':       <path d="M5 12h14" />,
    'x':           <path d="M6 6l12 12M18 6L6 18" />,
    'chevron-down':<path d="M6 9l6 6 6-6" />,
    'chevron-right':<path d="M9 6l6 6-6 6" />,
    'receipt':     <><path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2V3z" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
    'lotus':       <><path d="M12 4c1.5 3 1.5 6 0 9-1.5-3-1.5-6 0-9z" /><path d="M5 9c2.5 1.5 4.5 4 5.5 7-3 0-6-2-7-5l1.5-2zM19 9c-2.5 1.5-4.5 4-5.5 7 3 0 6-2 7-5l-1.5-2z" /></>,
    'clock':       <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    'shield':      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />,
    'spark':       <><path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3z" /></>,
    'tap':         <><path d="M9 11V6.5a2.5 2.5 0 0 1 5 0V13" /><path d="M9 13V8.5a2.5 2.5 0 0 0-5 0V14c0 4 3 7 7 7h2c3.5 0 6-2.5 6-6v-2a2 2 0 0 0-4 0" /></>,
    'lock':        <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>,
    'wallet':      <><path d="M3 7v12a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-3" /><path d="M3 7a2 2 0 0 1 2-2h13v4H5a2 2 0 0 1-2-2z" /><circle cx="17" cy="14" r="1.2" fill="currentColor" stroke="none" /></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={style}>
      {p[name] || null}
    </svg>
  );
}

// ---- Faux QR (deterministic blocks) ----
function FauxQR({ size = 240, seed = 'paynow-2306-002255' }) {
  const N = 25;
  const cell = size / N;
  // simple hash → bit grid
  let h = 2166136261;
  const hash = (i) => {
    let x = h ^ i;
    x = Math.imul(x ^ (x >>> 15), 2246822519);
    x = Math.imul(x ^ (x >>> 13), 3266489917);
    return (x ^ (x >>> 16)) >>> 0;
  };
  // seed h
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);

  const cells = [];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      // skip finder areas
      const inFinder = (x < 7 && y < 7) || (x >= N - 7 && y < 7) || (x < 7 && y >= N - 7);
      if (inFinder) continue;
      if (hash(y * N + x) & 1) cells.push({ x, y });
    }
  }
  const Finder = ({ cx, cy }) => (
    <g transform={`translate(${cx*cell},${cy*cell})`}>
      <rect width={cell*7} height={cell*7} rx={cell*1.2} fill="#0E1A22" />
      <rect x={cell} y={cell} width={cell*5} height={cell*5} rx={cell*0.8} fill="#fff" />
      <rect x={cell*2} y={cell*2} width={cell*3} height={cell*3} rx={cell*0.4} fill="#0E1A22" />
    </g>
  );
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display:'block' }}>
      <rect width={size} height={size} fill="#fff" />
      {cells.map((c, i) => (
        <rect key={i} x={c.x*cell+1} y={c.y*cell+1} width={cell-2} height={cell-2} rx={cell*0.18} fill="#0E1A22" />
      ))}
      <Finder cx={0} cy={0} />
      <Finder cx={N-7} cy={0} />
      <Finder cx={0} cy={N-7} />
      {/* PayNow accent */}
      <g transform={`translate(${size/2-22}, ${size/2-22})`}>
        <rect width={44} height={44} rx={8} fill="#fff" stroke="#fff" strokeWidth={4} />
        <rect width={44} height={44} rx={8} fill="#5B2F86" />
        <text x={22} y={28} textAnchor="middle" fontSize={14} fontWeight={800} fill="#fff" fontFamily="ui-sans-serif, system-ui">PN</text>
      </g>
    </svg>
  );
}

// ---- Compact pieces reused across variations ----
function Pill({ children, tone = 'neutral', size = 'md', style }) {
  const tones = {
    neutral: { bg: 'var(--surface-2)', fg: 'var(--ink-2)', bd: 'var(--line)' },
    primary: { bg: 'var(--primary-soft)', fg: 'var(--primary-deep)', bd: 'transparent' },
    accent:  { bg: 'var(--accent-soft)',  fg: '#7A5618',           bd: 'transparent' },
    danger:  { bg: '#FCEAE6',             fg: 'var(--danger)',     bd: 'transparent' },
  };
  const t = tones[tone];
  const s = size === 'sm' ? { padding:'2px 8px', fontSize: 11 } : { padding:'4px 10px', fontSize: 12 };
  return (
    <span style={{ display:'inline-flex', alignItems:'center', gap:4, borderRadius: 999,
      background: t.bg, color: t.fg, border: `1px solid ${t.bd}`, fontWeight: 700, lineHeight: 1.4, ...s, ...style }}>
      {children}
    </span>
  );
}

function Card({ children, style }) {
  return (
    <div style={{ background:'var(--card)', borderRadius: 'var(--radius)', border:'1px solid var(--line)',
      boxShadow:'var(--shadow-sm)', ...style }}>
      {children}
    </div>
  );
}

function SectionTitle({ children, hint }) {
  return (
    <div style={{ display:'flex', alignItems:'baseline', gap: 10, marginBottom: 10 }}>
      <div style={{ fontSize: 13, fontWeight: 800, letterSpacing:'.04em', textTransform:'uppercase', color:'var(--ink-2)' }}>{children}</div>
      {hint && <div style={{ fontSize: 12, color:'var(--ink-4)' }}>{hint}</div>}
    </div>
  );
}

function KV({ k, v, kZh, big }) {
  return (
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', padding:'7px 0',
      borderBottom: '1px dashed var(--line)' }}>
      <div style={{ fontSize: 12, color:'var(--ink-3)', fontWeight: 600 }}>
        {k}{kZh && <span style={{ color:'var(--ink-4)', fontWeight: 500 }}> · {kZh}</span>}
      </div>
      <div className="money" style={{ fontSize: big ? 16 : 13, fontWeight: big ? 800 : 700, color:'var(--ink)' }}>{v}</div>
    </div>
  );
}

function PrimaryButton({ children, icon, size = 'lg', tone = 'primary', style, ...rest }) {
  const sizes = {
    md: { h: 48, fs: 15, px: 18, gap: 8 },
    lg: { h: 60, fs: 17, px: 22, gap: 10 },
    xl: { h: 72, fs: 20, px: 28, gap: 12 },
  };
  const s = sizes[size];
  const tones = {
    primary: { bg:'var(--primary)', fg:'#fff', shadow:'0 8px 20px -8px rgba(45,122,79,.55)' },
    ghost:   { bg:'#fff',           fg:'var(--ink)', shadow:'none', bd: '1.5px solid var(--line)' },
    accent:  { bg:'var(--accent)',  fg:'#fff', shadow:'0 8px 20px -8px rgba(201,146,61,.5)' },
    dark:    { bg:'var(--ink)',     fg:'#fff', shadow:'0 8px 20px -8px rgba(20,32,26,.5)' },
  };
  const t = tones[tone];
  return (
    <button {...rest} className="focus-ring btn-press" style={{
      height: s.h, padding: `0 ${s.px}px`, gap: s.gap, borderRadius: 12,
      background: t.bg, color: t.fg, border: t.bd || 'none', boxShadow: t.shadow,
      fontWeight: 800, fontSize: s.fs, display:'inline-flex', alignItems:'center', justifyContent:'center',
      cursor:'pointer', letterSpacing: '-.005em', ...style,
    }}>
      {icon && <Icon name={icon} size={s.fs + 4} />}
      {children}
    </button>
  );
}

function NumKey({ children, onClick, kind = 'num', size = 76, style }) {
  const tones = {
    num:    { bg:'#fff',                 fg:'var(--ink)',         bd:'1.5px solid var(--line)' },
    op:     { bg:'var(--surface-2)',     fg:'var(--ink-2)',       bd:'1.5px solid var(--line)' },
    danger: { bg:'#fff',                 fg:'var(--danger)',      bd:'1.5px solid #F2D5D2' },
    primary:{ bg:'var(--primary)',       fg:'#fff',               bd:'1.5px solid var(--primary-deep)' },
  };
  const t = tones[kind];
  return (
    <button onClick={onClick} className="focus-ring btn-press" style={{
      width: size, height: size, borderRadius: 14, background: t.bg, color: t.fg, border: t.bd,
      fontWeight: 800, fontSize: 26, cursor:'pointer', boxShadow:'var(--shadow-sm)',
      display:'flex', alignItems:'center', justifyContent:'center', ...style,
    }}>{children}</button>
  );
}

// ---- Small reusable HUD pieces ----
function ChipTender({ value, current, onClick, suffix }) {
  const active = value === current;
  return (
    <button onClick={onClick} className="focus-ring btn-press money" style={{
      height: 56, padding:'0 22px', borderRadius: 14,
      background: active ? 'var(--ink)' : '#fff',
      color: active ? '#fff' : 'var(--ink)',
      border: active ? '1.5px solid var(--ink)' : '1.5px solid var(--line)',
      fontWeight: 800, fontSize: 18, cursor:'pointer', minWidth: 96,
      boxShadow: active ? '0 8px 18px -8px rgba(20,32,26,.5)' : 'var(--shadow-sm)',
      display:'flex', alignItems:'center', justifyContent:'center', gap: 6,
    }}>
      {suffix === 'exact' && <Icon name="check" size={16} />}
      ${value}
    </button>
  );
}

function MethodTab({ active, icon, label, sub, onClick, style }) {
  return (
    <button onClick={onClick} className="focus-ring btn-press" style={{
      flex:'1 1 0', height: 76, padding:'0 18px', borderRadius: 14,
      background: active ? 'var(--ink)' : '#fff',
      color: active ? '#fff' : 'var(--ink)',
      border: active ? '1.5px solid var(--ink)' : '1.5px solid var(--line)',
      cursor:'pointer', display:'flex', alignItems:'center', gap: 12, textAlign:'left',
      boxShadow: active ? '0 10px 24px -10px rgba(20,32,26,.5)' : 'var(--shadow-sm)', ...style
    }}>
      <div style={{ width: 44, height: 44, borderRadius: 10,
        background: active ? 'rgba(255,255,255,.12)' : 'var(--surface-2)',
        display:'flex', alignItems:'center', justifyContent:'center',
        color: active ? '#fff' : 'var(--ink-2)' }}>
        <Icon name={icon} size={22} stroke={2} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 16, fontWeight: 800, lineHeight: 1.1 }}>{label}</div>
        <div style={{ fontSize: 12, fontWeight: 600, opacity: .7, marginTop: 3 }}>{sub}</div>
      </div>
    </button>
  );
}

function BigAmount({ value, label = 'Amount due', labelZh = '应付金额', size = 84, color = 'var(--ink)' }) {
  const f = fmtBig(value);
  return (
    <div style={{ textAlign:'center' }}>
      <div style={{ fontSize: 12, fontWeight: 700, color:'var(--ink-3)', letterSpacing:'.06em', textTransform:'uppercase' }}>
        {label} · {labelZh}
      </div>
      <div className="money" style={{ marginTop: 6, color, fontWeight: 800, lineHeight: 1, letterSpacing:'-.04em' }}>
        <span style={{ fontSize: size * 0.55, verticalAlign: 'top', marginRight: 4 }}>$</span>
        <span style={{ fontSize: size }}>{f.whole}</span>
        <span style={{ fontSize: size * 0.42, color: 'var(--ink-3)', marginLeft: 4 }}>.{f.cents}</span>
      </div>
    </div>
  );
}

// ---- Reused: order summary block (compact) ----
function OrderSummary({ compact = false }) {
  return (
    <div>
      {!compact && (
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 12 }}>
          <SectionTitle hint={`${MOCK_ORDER.items.length} items`}>Offering Items · 供品</SectionTitle>
          <button className="focus-ring" style={{ background:'transparent', border:'none', color:'var(--primary-deep)',
            fontWeight: 700, fontSize: 12, cursor:'pointer', display:'inline-flex', alignItems:'center', gap: 4 }}>
            <Icon name="edit" size={14} /> Edit
          </button>
        </div>
      )}
      <div style={{ borderRadius: compact ? 10 : 12, overflow:'hidden', border:'1px solid var(--line)' }}>
        {MOCK_ORDER.items.map((it, i) => (
          <div key={it.sku} style={{
            display:'grid', gridTemplateColumns:'auto 1fr auto',
            gap: 12, padding: compact ? '10px 12px' : '14px 14px',
            borderBottom: i < MOCK_ORDER.items.length - 1 ? '1px solid var(--line)' : 'none',
            background: i % 2 === 0 ? '#fff' : 'var(--surface-2)', alignItems:'center'
          }}>
            <div style={{ width: compact ? 28 : 36, height: compact ? 28 : 36, borderRadius: 8,
              background:'var(--primary-soft)', color:'var(--primary-deep)',
              display:'flex', alignItems:'center', justifyContent:'center', fontSize: 11, fontWeight: 800 }}>
              ×{it.qty}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: compact ? 13 : 14, fontWeight: 700, color:'var(--ink)', lineHeight: 1.2 }}>
                {it.nameZh} <span style={{ color:'var(--ink-3)', fontWeight: 600 }}>· {it.nameEn}</span>
              </div>
              {it.dedication !== '—' && (
                <div style={{ fontSize: 11, color:'var(--ink-3)', marginTop: 2, fontWeight: 600 }}>
                  <Icon name="user" size={11} stroke={2} style={{ verticalAlign:'-2px', marginRight: 3 }} />
                  {it.dedication}
                </div>
              )}
            </div>
            <div className="money" style={{ fontSize: compact ? 14 : 15, fontWeight: 800 }}>{fmt(it.qty * it.price)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---- Header bar reused at top of each artboard ----
function PaymentHeader({ tint = 'var(--ink)', children }) {
  return (
    <div style={{
      height: 60, padding: '0 24px',
      display:'flex', alignItems:'center', justifyContent:'space-between',
      borderBottom: '1px solid var(--line)', background:'#fff', flex: '0 0 auto'
    }}>
      <div style={{ display:'flex', alignItems:'center', gap: 12 }}>
        <button className="focus-ring btn-press" style={{
          height: 38, padding:'0 14px', borderRadius: 10, border:'1.5px solid var(--line)',
          background:'#fff', cursor:'pointer', display:'inline-flex', alignItems:'center', gap: 6,
          fontWeight: 700, fontSize: 13
        }}>
          <Icon name="arrow-left" size={16} /> Back · 返回
        </button>
        <div style={{ width: 1, height: 24, background:'var(--line)' }} />
        <div>
          <div style={{ fontSize: 11, color:'var(--ink-3)', fontWeight: 700, letterSpacing:'.06em', textTransform:'uppercase' }}>
            Payment · 收款
          </div>
          <div style={{ fontSize: 16, fontWeight: 800, color: tint, letterSpacing:'-.01em' }}>
            Order #{MOCK_ORDER.id}
          </div>
        </div>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap: 10 }}>
        {children}
        <Pill tone="neutral" size="sm">
          <Icon name="user" size={12} stroke={2.2} /> {MOCK_ORDER.cashier}
        </Pill>
        <Pill tone="primary" size="sm">{MOCK_ORDER.station}</Pill>
        <div style={{ display:'flex', background:'var(--surface-2)', borderRadius: 10, padding: 3 }}>
          <button style={{ padding:'5px 12px', borderRadius: 7, border:'none', background:'#fff',
            fontWeight: 800, fontSize: 12, boxShadow:'var(--shadow-sm)', cursor:'pointer' }}>EN</button>
          <button style={{ padding:'5px 12px', borderRadius: 7, border:'none', background:'transparent',
            fontWeight: 700, fontSize: 12, color:'var(--ink-3)', cursor:'pointer' }}>中文</button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  MOCK_ORDER, TOTALS, fmt, fmtBig, calcTotals,
  Icon, FauxQR, Pill, Card, SectionTitle, KV,
  PrimaryButton, NumKey, ChipTender, MethodTab, BigAmount,
  OrderSummary, PaymentHeader,
});
