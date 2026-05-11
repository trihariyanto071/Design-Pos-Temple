// MobileV2 — devotee self-service. Public browse, login gate at checkout.
// Loaded as type="text/babel" by MobileV2.html. Re-uses IOSDevice from ios-frame.jsx.

const { useState, useEffect, useMemo } = React;

/* ---------- Mock data (slimmed) ---------- */
const MTAX = {
  Products: { cn: '商品', children: {
    Blessing: { cn: '祈福', children: {
      Lamp:  { cn: '灯',  items: [
        { sku: 'BLP-LMP-001', en: 'Buddha Light Lamp', cn: '佛光灯',     price: 128 },
        { sku: 'BLP-LMP-002', en: 'Wisdom Lamp',       cn: '智慧灯',     price: 168 },
        { sku: 'BLP-LMP-003', en: 'Longevity Lamp',    cn: '消灾延寿灯', price: 88  },
        { sku: 'BLP-LMP-004', en: 'Family Blessing',   cn: '阖家平安灯', price: 268 }] },
      Other: { cn: '其他', items: [
        { sku: 'BLP-OTH-001', en: 'Blessing Tablet', cn: '祈福牌位', price: 38 },
        { sku: 'BLP-OTH-002', en: 'Blessing Pouch',  cn: '福袋',     price: 18 }] },
    }},
    Prayer: { cn: '祈祷', children: {
      Other: { cn: '其他', items: [
        { sku: 'PRY-OTH-001', en: 'Sutra Recital',  cn: '诵经', price: 58 },
        { sku: 'PRY-OTH-002', en: 'Repentance Rite',cn: '忏法', price: 88 }] },
    }},
    Afterlife: { cn: '往生', children: {
      Other: { cn: '其他', items: [
        { sku: 'AFL-OTH-001', en: 'Memorial Tablet · Permanent', cn: '永久牌位', price: 1880 },
        { sku: 'AFL-OTH-002', en: 'Memorial Tablet · Annual',    cn: '年度牌位', price: 188 }] },
    }},
    Funeral: { cn: '往生后事服务', children: {
      Other: { cn: '其他', items: [
        { sku: 'FNR-OTH-001', en: 'Cremation Coordination', cn: '火化服务协调', price: 580 },
        { sku: 'FNR-OTH-002', en: 'Memorial Hall Booking',  cn: '灵堂预订',    price: 380 }] },
    }},
  }},
  Services: { cn: '服务', children: {
    Other: { cn: '其他', children: {
      Other: { cn: '其他', items: [
        { sku: 'SVC-OTH-001', en: 'Home Blessing Visit', cn: '上门祈福', price: 388 },
        { sku: 'SVC-OTH-002', en: 'Vehicle Blessing',    cn: '安车仪式', price: 88 }] },
    }}
  }},
  Set: { cn: '套装', children: {
    Other: { cn: '其他', children: {
      Other: { cn: '其他', items: [
        { sku: 'SET-OTH-001', en: 'Family Annual Set', cn: '阖家年度套装', price: 588 }] },
    }}
  }},
};
const MUOMS = [
  { id: 'annual',  en: 'Annual',  cn: '全年', default: true },
  { id: 'session', en: 'Session', cn: '单次', mostUsed: true },
  { id: 'monthly', en: 'Monthly', cn: '每月' },
  { id: 'unit',    en: 'Per Unit',cn: '每单位' },
];
const MDEDS = [
  { id: 'single', en: 'Single', cn: '单名', default: true },
  { id: 'family', en: 'Family', cn: '合家' },
  { id: 'group',  en: 'Group',  cn: '集体' },
  { id: 'other',  en: 'Other',  cn: '其他' },
];
const fmt = n => '$' + n.toLocaleString('en-US');

/* ---------- Icons ---------- */
const MI = {
  search:  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>,
  chev:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6"/></svg>,
  back:    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>,
  x:       <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6l-6 12"/></svg>,
  cart:    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 4h2l3 12h12l2-8H6"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></svg>,
  lock:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
  user:    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 5-7 8-7s7 2 8 7"/></svg>,
  home:    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/></svg>,
  check:   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L20 7"/></svg>,
  plus:    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>,
  minus:   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M5 12h14"/></svg>,
};

/* ---------- ROOT ---------- */
function MobileV2() {
  // simple stack-based navigation
  const [stack, setStack] = useState([{ kind: 'home' }]);
  const top = stack[stack.length - 1];
  const push = (s) => setStack(st => [...st, s]);
  const pop  = () => setStack(st => st.length > 1 ? st.slice(0, -1) : st);
  const reset = () => setStack([{ kind: 'home' }]);

  const [cart, setCart] = useState([]);
  const [loggedIn, setLoggedIn] = useState(false);
  const [eventId, setEventId] = useState(null);

  const cartCount = cart.reduce((s, it) => s + it.qty, 0);

  return (
    <div style={{ minHeight: '100vh', background: '#eeeae0',
      padding: '32px 0 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>

      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase', color: '#1F5D3A' }}>
          Devotee mobile · meeting-notes revision
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, letterSpacing: '-.02em' }}>
          Browse without login · Login gate at checkout
        </div>
      </div>

      <IOSDevice width={390} height={844} dark={false}>
        <MobileApp
          stack={stack} top={top} push={push} pop={pop} reset={reset}
          cart={cart} setCart={setCart}
          loggedIn={loggedIn} setLoggedIn={setLoggedIn}
          eventId={eventId} setEventId={setEventId}
          cartCount={cartCount}
        />
      </IOSDevice>

      <div style={{ fontSize: 11, color: '#6B7B71', fontWeight: 600, textAlign: 'center', maxWidth: 480 }}>
        Public browsing surfaces price + dedication options · login (or guest checkout) only required to pay.
      </div>
    </div>
  );
}

function MobileApp({ stack, top, push, pop, reset, cart, setCart, loggedIn, setLoggedIn, eventId, setEventId, cartCount }) {
  return (
    <div className="m2-app">
      {top.kind === 'home'      && <HomeScreen onPick={(g) => push({ kind: 'category', group: g })} push={push} cartCount={cartCount} loggedIn={loggedIn} eventId={eventId} setEventId={setEventId} />}
      {top.kind === 'category'  && <ListScreen group={top.group} pop={pop} push={push} cartCount={cartCount} />}
      {top.kind === 'subcat'    && <ListScreen group={top.group} category={top.category} pop={pop} push={push} cartCount={cartCount} />}
      {top.kind === 'products'  && <ListScreen group={top.group} category={top.category} subcat={top.subcat} pop={pop} push={push} cartCount={cartCount} />}
      {top.kind === 'product'   && <ProductScreen item={top.item} pop={pop} cart={cart} setCart={setCart} push={push} />}
      {top.kind === 'cart'      && <CartScreen cart={cart} setCart={setCart} pop={pop} loggedIn={loggedIn} push={push} />}
      {top.kind === 'login'     && <LoginScreen pop={pop} push={push} setLoggedIn={setLoggedIn} />}
      {top.kind === 'paymethod' && <PayMethodScreen cart={cart} pop={pop} push={push} />}
      {top.kind === 'paynow'    && <PayNowScreen cart={cart} pop={pop} push={push} reset={reset} setCart={setCart} />}
      {top.kind === 'success'   && <SuccessScreen reset={reset} />}
    </div>
  );
}

/* ---------- HOME ---------- */
function HomeScreen({ onPick, push, cartCount, loggedIn, eventId, setEventId }) {
  const [search, setSearch] = useState('');
  const groups = Object.entries(MTAX);

  const allProducts = useMemo(() => {
    const out = [];
    Object.entries(MTAX).forEach(([gk, g]) => {
      Object.entries(g.children).forEach(([ck, c]) => {
        Object.entries(c.children).forEach(([sk, s]) => {
          (s.items || []).forEach(it => out.push({ ...it, _path: [gk, ck, sk] }));
        });
      });
    });
    return out;
  }, []);

  const results = search.trim()
    ? allProducts.filter(it => it.en.toLowerCase().includes(search.toLowerCase()) || it.cn.includes(search) || it.sku.toLowerCase().includes(search.toLowerCase()))
    : null;

  return (
    <div className="m2-screen">
      <div className="m2-statuspad" />
      <div className="m2-home-hero">
        <div className="m2-home-hero-greet">妙音禅院 · Miao Yin Temple</div>
        <div className="m2-home-hero-t">Browse offerings</div>
        <div className="m2-home-hero-s">Prices visible · sign in only at checkout</div>
      </div>

      <div className="m2-search-wrap">
        <div className="m2-search">
          {MI.search}
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search · 搜索 (English / 中文)" />
          {search && <button onClick={() => setSearch('')}>{MI.x}</button>}
        </div>
      </div>

      {!search && (
        <div className="m2-home-event">
          <div className="m2-home-event-l">Tag offering to event · 活动</div>
          <div className="m2-home-event-pills">
            <button className={'m2-home-event-pill' + (eventId === null ? ' on' : '')} onClick={() => setEventId(null)}>None</button>
            <button className={'m2-home-event-pill' + (eventId === 'qyf' ? ' on' : '')} onClick={() => setEventId('qyf')}>
              <span>盂兰盆法会</span><small>Aug 5–25</small>
            </button>
            <button className={'m2-home-event-pill' + (eventId === 'qmf' ? ' on' : '')} onClick={() => setEventId('qmf')}>
              <span>清明法会</span><small>Apr 4–6</small>
            </button>
          </div>
        </div>
      )}

      {results ? (
        <div className="m2-list">
          <div className="m2-list-h">{results.length} result{results.length !== 1 ? 's' : ''}</div>
          {results.map(it => (
            <button key={it.sku} className="m2-prod-row" onClick={() => push({ kind: 'product', item: it })}>
              <div className="m2-prod-row-info">
                <div className="m2-prod-row-cn">{it.cn}</div>
                <div className="m2-prod-row-en">{it.en}</div>
                <div className="m2-prod-row-sku">{it.sku} · {it._path.join(' / ')}</div>
              </div>
              <div className="m2-prod-row-r">
                <div className="m2-prod-row-price">{fmt(it.price)}</div>
                {MI.chev}
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="m2-home-grid">
          <div className="m2-home-section-l">Browse by group · 群组</div>
          {groups.map(([k, v]) => (
            <button key={k} className="m2-home-card" onClick={() => onPick(k)}>
              <div className="m2-home-card-cn">{v.cn}</div>
              <div className="m2-home-card-en">{k}</div>
              <div className="m2-home-card-arrow">{MI.chev}</div>
            </button>
          ))}
        </div>
      )}

      <div className="m2-home-pad" />

      <BottomNav active="home" cartCount={cartCount} loggedIn={loggedIn} push={push} />
    </div>
  );
}

/* ---------- LIST SCREEN (category / subcat / products) ---------- */
function ListScreen({ group, category, subcat, pop, push, cartCount }) {
  const node = subcat
    ? MTAX[group].children[category].children[subcat]
    : category
      ? MTAX[group].children[category]
      : MTAX[group];

  const isProductLevel = !!subcat;
  const trail = ['Products / Services', group, category, subcat].filter(Boolean);

  return (
    <div className="m2-screen">
      <div className="m2-statuspad" />
      <div className="m2-bar">
        <button className="m2-bar-back" onClick={pop}>{MI.back}</button>
        <div className="m2-bar-c">
          <div className="m2-bar-t">{subcat || category || group}</div>
          <div className="m2-bar-s">{trail.join(' › ')}</div>
        </div>
        <div className="m2-bar-spacer" />
      </div>

      <div className="m2-list">
        {isProductLevel ? (
          (node.items || []).map(it => (
            <button key={it.sku} className="m2-prod-row" onClick={() => push({ kind: 'product', item: it })}>
              <div className="m2-prod-row-info">
                <div className="m2-prod-row-cn">{it.cn}</div>
                <div className="m2-prod-row-en">{it.en}</div>
                <div className="m2-prod-row-sku">{it.sku}</div>
              </div>
              <div className="m2-prod-row-r">
                <div className="m2-prod-row-price">{fmt(it.price)}</div>
                {MI.chev}
              </div>
            </button>
          ))
        ) : (
          Object.entries(node.children).map(([k, v]) => {
            const next = category
              ? { kind: 'products', group, category, subcat: k }
              : { kind: 'subcat',   group, category: k };
            const count = category
              ? (v.items || []).length
              : Object.values(v.children).reduce((s, sub) => s + (sub.items || []).length, 0);
            return (
              <button key={k} className="m2-cat-row" onClick={() => push(next)}>
                <div className="m2-cat-row-info">
                  <div className="m2-cat-row-name">{k}<span className="m2-cat-row-cn">{v.cn}</span></div>
                  <div className="m2-cat-row-meta">{count} item{count !== 1 ? 's' : ''}</div>
                </div>
                {MI.chev}
              </button>
            );
          })
        )}
      </div>

      <div className="m2-home-pad" />
      <BottomNav active="home" cartCount={cartCount} push={push} />
    </div>
  );
}

/* ---------- PRODUCT DETAIL ---------- */
function ProductScreen({ item, pop, cart, setCart, push }) {
  const [uom, setUom] = useState(MUOMS.find(u => u.default).id);
  const [ded, setDed] = useState(MDEDS.find(d => d.default).id);
  const [qty, setQty] = useState(1);
  const [name, setName] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [remarks, setRemarks] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const total = item.price * qty;

  function add() {
    const _key = `${item.sku}|${uom}|${ded}|${name}`;
    setCart(c => {
      const found = c.find(x => x._key === _key);
      if (found) return c.map(x => x._key === _key ? { ...x, qty: x.qty + qty } : x);
      return [...c, { _key, ...item, uom, ded, qty, dedicationName: name, startDate: start, endDate: end, remarks }];
    });
    pop();
  }

  return (
    <div className="m2-screen">
      <div className="m2-statuspad" />
      <div className="m2-bar">
        <button className="m2-bar-back" onClick={pop}>{MI.back}</button>
        <div className="m2-bar-c"><div className="m2-bar-t">Offering details</div></div>
        <div className="m2-bar-spacer" />
      </div>

      <div className="m2-prod-hero">
        <div className="m2-prod-hero-sku">{item.sku}</div>
        <div className="m2-prod-hero-cn">{item.cn}</div>
        <div className="m2-prod-hero-en">{item.en}</div>
        <div className="m2-prod-hero-price">{fmt(item.price)}<span>per {MUOMS.find(u => u.id === uom).en.toLowerCase()}</span></div>
        <div className="m2-prod-hero-public">
          <span>{MI.lock}</span>
          Public price · No login needed to view
        </div>
      </div>

      <div className="m2-prod-section">
        <div className="m2-prod-section-h">UOM · 计量单位</div>
        <div className="m2-prod-options">
          {MUOMS.map(u => (
            <button key={u.id} className={'m2-prod-opt' + (uom === u.id ? ' on' : '')} onClick={() => setUom(u.id)}>
              <div>{u.en}<span>{u.cn}</span></div>
              {u.default && <span className="m2-prod-opt-tag default">DEFAULT</span>}
              {u.mostUsed && <span className="m2-prod-opt-tag">MOST USED</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="m2-prod-section">
        <div className="m2-prod-section-h">Dedication · 供奉对象</div>
        <div className="m2-prod-options m2-prod-options-2">
          {MDEDS.map(d => (
            <button key={d.id} className={'m2-prod-opt' + (ded === d.id ? ' on' : '')} onClick={() => setDed(d.id)}>
              <div>{d.en}<span>{d.cn}</span></div>
              {d.default && <span className="m2-prod-opt-tag default">DEFAULT</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="m2-prod-section">
        <div className="m2-prod-section-h">Dedication name · 名字</div>
        <input className="m2-prod-input" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. 陳大文 / Tan Tai Boon" />
      </div>

      <button className="m2-prod-toggle" onClick={() => setShowAdvanced(s => !s)}>
        {showAdvanced ? 'Hide' : 'Add'} dates & remarks
      </button>

      {showAdvanced && (
        <div className="m2-prod-section">
          <div className="m2-prod-section-h">Date range</div>
          <div className="m2-prod-row2">
            <label>
              <span>Start</span>
              <input type="date" value={start} onChange={e => setStart(e.target.value)} />
            </label>
            <label>
              <span>End</span>
              <input type="date" value={end} onChange={e => setEnd(e.target.value)} />
            </label>
          </div>
          <div className="m2-prod-section-h" style={{ marginTop: 14 }}>Item remarks · 备注</div>
          <textarea className="m2-prod-input" rows="2" value={remarks} onChange={e => setRemarks(e.target.value)} placeholder="Special note for this item…" />
        </div>
      )}

      <div className="m2-prod-bottom">
        <div className="m2-qty">
          <button onClick={() => setQty(q => Math.max(1, q - 1))}>{MI.minus}</button>
          <span>{qty}</span>
          <button onClick={() => setQty(q => q + 1)}>{MI.plus}</button>
        </div>
        <button className="m2-btn-primary" onClick={add}>
          Add to cart <strong>{fmt(total)}</strong>
        </button>
      </div>
      <div className="m2-safe-bot" />
    </div>
  );
}

/* ---------- CART ---------- */
function CartScreen({ cart, setCart, pop, loggedIn, push }) {
  const subTotal = cart.reduce((s, it) => s + it.price * it.qty, 0);
  return (
    <div className="m2-screen">
      <div className="m2-statuspad" />
      <div className="m2-bar">
        <button className="m2-bar-back" onClick={pop}>{MI.back}</button>
        <div className="m2-bar-c"><div className="m2-bar-t">Your cart · 购物车</div><div className="m2-bar-s">{cart.length} item{cart.length !== 1 ? 's' : ''}</div></div>
        <div className="m2-bar-spacer" />
      </div>

      {cart.length === 0 ? (
        <div className="m2-empty">
          <div className="m2-empty-ic">🛒</div>
          <div className="m2-empty-t">Cart is empty</div>
          <div className="m2-empty-s">Browse offerings to add items here.</div>
          <button className="m2-btn-secondary" onClick={pop} style={{ marginTop: 14 }}>Continue browsing</button>
        </div>
      ) : (
        <>
          <div className="m2-list">
            {cart.map(it => {
              const u = MUOMS.find(x => x.id === it.uom);
              const d = MDEDS.find(x => x.id === it.ded);
              return (
                <div key={it._key} className="m2-cart-row">
                  <div className="m2-cart-row-info">
                    <div className="m2-cart-row-cn">{it.cn}</div>
                    <div className="m2-cart-row-en">{it.en}</div>
                    <div className="m2-cart-row-meta">
                      {u.en} · {d.en}{it.dedicationName ? ' · ' + it.dedicationName : ''}
                    </div>
                  </div>
                  <div className="m2-cart-row-r">
                    <div className="m2-qty m2-qty-sm">
                      <button onClick={() => setCart(c => c.map(x => x._key === it._key ? { ...x, qty: Math.max(1, x.qty - 1) } : x))}>{MI.minus}</button>
                      <span>{it.qty}</span>
                      <button onClick={() => setCart(c => c.map(x => x._key === it._key ? { ...x, qty: x.qty + 1 } : x))}>{MI.plus}</button>
                    </div>
                    <div className="m2-cart-row-price">{fmt(it.price * it.qty)}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="m2-cart-totals">
            <div><span>Subtotal · 小计</span><span>{fmt(subTotal)}</span></div>
            <div><span>Tax · 税</span><span>$0</span></div>
            <div className="m2-cart-totals-grand"><span>Total · 总计</span><span>{fmt(subTotal)}</span></div>
          </div>

          <div className="m2-prod-bottom">
            <button className="m2-btn-primary m2-btn-full" onClick={() => push(loggedIn ? { kind: 'paymethod' } : { kind: 'login' })}>
              {loggedIn
                ? <>Continue to payment · {fmt(subTotal)}</>
                : <><span style={{ display: 'inline-flex' }}>{MI.lock}</span> Sign in to checkout</>}
            </button>
          </div>
          <div className="m2-safe-bot" />
        </>
      )}
    </div>
  );
}

/* ---------- LOGIN GATE ---------- */
function LoginScreen({ pop, push, setLoggedIn }) {
  return (
    <div className="m2-screen">
      <div className="m2-statuspad" />
      <div className="m2-bar">
        <button className="m2-bar-back" onClick={pop}>{MI.back}</button>
        <div className="m2-bar-c"><div className="m2-bar-t">Sign in</div></div>
        <div className="m2-bar-spacer" />
      </div>
      <div className="m2-login">
        <div className="m2-login-ic">{MI.lock}</div>
        <div className="m2-login-t">Sign in to checkout</div>
        <div className="m2-login-s">Browsing and price-checking is open to everyone. Sign in (or continue as guest) to complete your offering.</div>
        <input className="m2-prod-input" placeholder="Mobile number · 手机号码" />
        <button className="m2-btn-primary m2-btn-full" onClick={() => { setLoggedIn(true); push({ kind: 'paymethod' }); }}>
          Sign in & continue
        </button>
        <button className="m2-btn-secondary m2-btn-full" onClick={() => { setLoggedIn(true); push({ kind: 'paymethod' }); }}>
          Continue as guest
        </button>
      </div>
    </div>
  );
}

/* ---------- PAYMENT METHOD ---------- */
function PayMethodScreen({ cart, pop, push }) {
  const total = cart.reduce((s, it) => s + it.price * it.qty, 0);
  return (
    <div className="m2-screen">
      <div className="m2-statuspad" />
      <div className="m2-bar">
        <button className="m2-bar-back" onClick={pop}>{MI.back}</button>
        <div className="m2-bar-c"><div className="m2-bar-t">Payment</div><div className="m2-bar-s">{fmt(total)}</div></div>
        <div className="m2-bar-spacer" />
      </div>
      <div className="m2-pay">
        <div className="m2-pay-amt">
          <div className="m2-pay-amt-l">Total to pay</div>
          <div className="m2-pay-amt-v">{fmt(total)}</div>
        </div>
        <button className="m2-pay-method m2-pay-method-rec" onClick={() => push({ kind: 'paynow' })}>
          <div className="m2-pay-method-ic">PayNow</div>
          <div className="m2-pay-method-info">
            <div className="m2-pay-method-t">PayNow QR<span className="m2-pay-method-rec-tag">RECOMMENDED</span></div>
            <div className="m2-pay-method-s">Scan with any SG bank app · No fees</div>
          </div>
          {MI.chev}
        </button>
        <button className="m2-pay-method" onClick={() => push({ kind: 'success' })}>
          <div className="m2-pay-method-ic m2-pay-method-ic-card">💳</div>
          <div className="m2-pay-method-info">
            <div className="m2-pay-method-t">Credit / Debit card</div>
            <div className="m2-pay-method-s">Visa · Mastercard · Amex</div>
          </div>
          {MI.chev}
        </button>
        <button className="m2-pay-method" onClick={() => push({ kind: 'success' })}>
          <div className="m2-pay-method-ic m2-pay-method-ic-cash">💵</div>
          <div className="m2-pay-method-info">
            <div className="m2-pay-method-t">Pay at counter</div>
            <div className="m2-pay-method-s">Reserve and pay in person</div>
          </div>
          {MI.chev}
        </button>
      </div>
      <div className="m2-safe-bot" />
    </div>
  );
}

/* ---------- PAYNOW ---------- */
function PayNowScreen({ cart, pop, push, reset, setCart }) {
  const total = cart.reduce((s, it) => s + it.price * it.qty, 0);
  const [paid, setPaid] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setPaid(true), 2400);
    const t2 = setTimeout(() => { setCart([]); push({ kind: 'success' }); }, 3200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  return (
    <div className="m2-screen m2-screen-dark">
      <div className="m2-statuspad" />
      <div className="m2-bar m2-bar-dark">
        <button className="m2-bar-back" onClick={pop}>{MI.back}</button>
        <div className="m2-bar-c"><div className="m2-bar-t">PayNow</div><div className="m2-bar-s">{fmt(total)}</div></div>
        <div className="m2-bar-spacer" />
      </div>
      <div className="m2-paynow">
        <div className="m2-paynow-h">Scan to pay</div>
        <div className="m2-paynow-amt">{fmt(total)}</div>
        <div className="m2-paynow-qr">
          <div className="m2-paynow-qr-inner">
            {/* Simple QR-style placeholder */}
            <svg viewBox="0 0 100 100" width="220" height="220">
              {Array.from({ length: 100 }).map((_, i) => {
                const x = (i % 10) * 10; const y = Math.floor(i / 10) * 10;
                const fill = (i * 7919 % 13) > 5;
                if (!fill) return null;
                return <rect key={i} x={x} y={y} width="9" height="9" fill="#14201A" />;
              })}
              <rect x="0" y="0" width="30" height="30" fill="#fff" />
              <rect x="3" y="3" width="24" height="24" fill="none" stroke="#14201A" strokeWidth="3" />
              <rect x="9" y="9" width="12" height="12" fill="#14201A" />
              <rect x="70" y="0" width="30" height="30" fill="#fff" />
              <rect x="73" y="3" width="24" height="24" fill="none" stroke="#14201A" strokeWidth="3" />
              <rect x="79" y="9" width="12" height="12" fill="#14201A" />
              <rect x="0" y="70" width="30" height="30" fill="#fff" />
              <rect x="3" y="73" width="24" height="24" fill="none" stroke="#14201A" strokeWidth="3" />
              <rect x="9" y="79" width="12" height="12" fill="#14201A" />
            </svg>
          </div>
        </div>
        <div className="m2-paynow-status">
          {paid
            ? <><span style={{ background:'#2D7A4F' }}>{MI.check}</span> Payment received</>
            : <><span className="m2-paynow-ring" /> Waiting for payment…</>}
        </div>
        <div className="m2-paynow-help">UEN T08CC1234A · Miao Yin Temple Ltd</div>
      </div>
    </div>
  );
}

/* ---------- SUCCESS ---------- */
function SuccessScreen({ reset }) {
  return (
    <div className="m2-screen">
      <div className="m2-statuspad" />
      <div className="m2-success">
        <div className="m2-success-ic">{MI.check}</div>
        <div className="m2-success-t">Offering received</div>
        <div className="m2-success-cn">功德圆满 · 阿弥陀佛</div>
        <div className="m2-success-meta">
          <div><span>Order</span><span>#26-{Math.floor(Math.random()*9000+1000)}</span></div>
          <div><span>Status</span><span>Paid</span></div>
        </div>
        <button className="m2-btn-primary m2-btn-full" onClick={reset}>Back to home</button>
      </div>
      <div className="m2-safe-bot" />
    </div>
  );
}

/* ---------- BOTTOM NAV ---------- */
function BottomNav({ active, cartCount, push, loggedIn }) {
  return (
    <div className="m2-nav">
      <button className={'m2-nav-btn' + (active === 'home' ? ' on' : '')}>
        <span>{MI.home}</span>Browse
      </button>
      <button className="m2-nav-btn" onClick={() => push({ kind: 'cart' })}>
        <span style={{ position:'relative' }}>
          {MI.cart}
          {cartCount > 0 && <span className="m2-nav-badge">{cartCount}</span>}
        </span>
        Cart
      </button>
      <button className="m2-nav-btn"><span>{MI.user}</span>Account</button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<MobileV2 />);
