// TabletV2 — officer POS, meeting-notes revision
// Loaded as type="text/babel" by TabletV2.html
const { useState, useMemo, useEffect, useRef } = React;

/* ---------- TAXONOMY (Group → Category → Sub-category → Products) ---------- */
const TAX = {
  Products: {
    cn: '商品', icon: 'box',
    children: {
      Blessing: { cn: '祈福', children: {
        Lamp:    { cn: '灯', items: [
          { sku: 'BLP-LMP-001', en: 'Buddha Light Lamp',   cn: '佛光灯',     price: 128 },
          { sku: 'BLP-LMP-002', en: 'Wisdom Lamp',         cn: '智慧灯',     price: 168 },
          { sku: 'BLP-LMP-003', en: 'Longevity Lamp',      cn: '消灾延寿灯', price: 88  },
          { sku: 'BLP-LMP-004', en: 'Family Blessing Lamp',cn: '阖家平安灯', price: 268 },
          { sku: 'BLP-LMP-005', en: 'Health Lamp',         cn: '健康灯',     price: 88  },
          { sku: 'BLP-LMP-006', en: 'Career Lamp',         cn: '事业灯',     price: 128 }] },
        Other:   { cn: '其他', items: [
          { sku: 'BLP-OTH-001', en: 'Blessing Tablet',  cn: '祈福牌位', price: 38 },
          { sku: 'BLP-OTH-002', en: 'Blessing Pouch',   cn: '福袋',     price: 18 }] },
      }},
      Prayer: { cn: '祈祷', children: {
        Other: { cn: '其他', items: [
          { sku: 'PRY-OTH-001', en: 'Sutra Recital',  cn: '诵经', price: 58 },
          { sku: 'PRY-OTH-002', en: 'Repentance Rite',cn: '忏法', price: 88 }] },
      }},
      Afterlife: { cn: '往生', children: {
        Other: { cn: '其他', items: [
          { sku: 'AFL-OTH-001', en: 'Memorial Tablet (Permanent)', cn: '永久牌位', price: 1880 },
          { sku: 'AFL-OTH-002', en: 'Memorial Tablet (Annual)',    cn: '年度牌位', price: 188  }] },
      }},
      Funeral: { cn: '往生后事服务', children: {
        Other: { cn: '其他', items: [
          { sku: 'FNR-OTH-001', en: 'Cremation Service Coordination', cn: '火化服务协调', price: 580 },
          { sku: 'FNR-OTH-002', en: 'Memorial Hall Booking',          cn: '灵堂预订',    price: 380 }] },
      }},
      Other: { cn: '其他', children: {
        Other: { cn: '其他', items: [
          { sku: 'OTH-OTH-001', en: 'Donation – General', cn: '随喜功德', price: 0 }] },
      }},
    }
  },
  Services: { cn: '服务', icon: 'hand', children: {
    Other: { cn: '其他', children: {
      Other: { cn: '其他', items: [
        { sku: 'SVC-OTH-001', en: 'Home Blessing Visit',     cn: '上门祈福', price: 388 },
        { sku: 'SVC-OTH-002', en: 'Vehicle Blessing',        cn: '安车仪式', price: 88  },
        { sku: 'SVC-OTH-003', en: 'Newborn Naming Ceremony', cn: '取名仪式', price: 188 }] },
    }}
  }},
  Set: { cn: '套装', icon: 'gift', children: {
    Other: { cn: '其他', children: {
      Other: { cn: '其他', items: [
        { sku: 'SET-OTH-001', en: 'Family Annual Set',  cn: '阖家年度套装', price: 588 },
        { sku: 'SET-OTH-002', en: 'Memorial Combo Set', cn: '追思套装',    price: 488 }] },
    }}
  }},
};

/* ---------- EVENTS (transaction-level tag, optional) ---------- */
const EVENTS = [
  { id: 'qmf-2026',  name: 'Qing Ming Dharma Assembly', cn: '清明法会',         dates: 'Apr 4 – 6, 2026',  isDefault: false },
  { id: 'qyf-2026',  name: '7th Month Dharma Assembly', cn: '盂兰盆法会',       dates: 'Aug 5 – 25, 2026', isDefault: true },
  { id: 'cny-2026',  name: 'Lunar New Year Blessing',   cn: '新春祈福法会',     dates: 'Feb 17 – 19, 2026',isDefault: false },
  { id: 'wesak-2026',name: 'Wesak Day Celebration',     cn: '卫塞节庆典',       dates: 'May 12, 2026',     isDefault: false },
  { id: 'med-2026',  name: 'Medicine Buddha Puja',      cn: '药师法会',         dates: 'Oct 12 – 14, 2026',isDefault: false },
];

/* ---------- UOM & DEDICATION ---------- */
const UOMS = [
  { id: 'annual',   en: 'Annual',     cn: '全年', default: true,  hint: 'Once per year, 12-month coverage' },
  { id: 'session',  en: 'Session',    cn: '单次', default: false, hint: 'Most-used · per ceremony', mostUsed: true },
  { id: 'monthly',  en: 'Monthly',    cn: '每月', default: false, hint: 'Once per month' },
  { id: 'daily',    en: 'Daily',      cn: '每日', default: false, hint: 'Once per day' },
  { id: 'unit',     en: 'Per Unit',   cn: '每单位', default: false, hint: 'Per piece / item' },
];
const DEDS = [
  { id: 'single',  en: 'Single', cn: '单名', default: true, mostUsed: true, hint: 'One devotee per item' },
  { id: 'family',  en: 'Family', cn: '合家', default: false,                hint: 'Whole household' },
  { id: 'group',   en: 'Group',  cn: '集体', default: false,                hint: 'Up to 10 devotees' },
  { id: 'other',   en: 'Other',  cn: '其他', default: false,                hint: 'Custom dedication' },
];

/* ---------- ICONS ---------- */
const I = {
  search:  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>,
  chev:    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6"/></svg>,
  chevDn:  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>,
  x:       <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6l-6 12"/></svg>,
  plus:    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>,
  minus:   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 12h14"/></svg>,
  check:   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L20 7"/></svg>,
  bin:     <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 7h16"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13"/></svg>,
  cal:     <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>,
  note:    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 5h16v14a2 2 0 0 1-2 2H4z"/><path d="M8 9h8M8 13h8M8 17h5"/></svg>,
  history: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 8v5l3 2"/><circle cx="12" cy="12" r="9"/></svg>,
  user:    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 5-7 8-7s7 2 8 7"/></svg>,
  dot:     <svg width="6" height="6" viewBox="0 0 6 6"><circle cx="3" cy="3" r="3" fill="currentColor"/></svg>,
};

const fmt = n => '$' + n.toLocaleString('en-US');

/* ---------- ROOT ---------- */
function TabletV2() {
  // Order state
  const [orderId] = useState(() => '#26' + Math.floor(Math.random()*9000+1000));
  const [status, setStatus] = useState('Draft'); // Draft | On Hold | Cancelled
  const [eventId, setEventId] = useState(EVENTS.find(e => e.isDefault)?.id || null);
  const [uom, setUom] = useState(UOMS.find(u => u.default)?.id);
  const [ded, setDed] = useState(DEDS.find(d => d.default)?.id);
  const [accordion, setAccordion] = useState({ uom: false, ded: false });

  // Browse state
  const [path, setPath] = useState(['Products', 'Blessing', 'Lamp']); // group, category, subcategory
  const [query, setQuery] = useState('');

  // Cart state
  const [cart, setCart] = useState([]);
  const [orderRemarks, setOrderRemarks] = useState('');
  const [retrieveOpen, setRetrieveOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);

  // Saved drafts/holds (mock)
  const [saved, setSaved] = useState([
    { id: '#260112', status: 'Draft',   updatedAt: 'Today 09:14',   items: 3, total: 384, by: 'Counter A' },
    { id: '#260109', status: 'On Hold', updatedAt: 'Today 08:42',   items: 1, total: 128, by: 'Counter B', customer: 'Mr. Tan' },
    { id: '#260107', status: 'Draft',   updatedAt: 'Yesterday 17:08', items: 5, total: 942, by: 'Counter A' },
  ]);

  /* derived */
  const event = EVENTS.find(e => e.id === eventId);
  const uomObj = UOMS.find(u => u.id === uom);
  const dedObj = DEDS.find(d => d.id === ded);

  const itemsAtPath = useMemo(() => {
    let n = TAX[path[0]];
    if (!n) return [];
    if (path[1]) n = n.children?.[path[1]];
    if (!n) return [];
    if (path[2]) n = n.children?.[path[2]];
    if (!n) return [];
    return n.items || [];
  }, [path]);

  const filteredItems = useMemo(() => {
    if (!query.trim()) return itemsAtPath;
    const q = query.trim().toLowerCase();
    // Search across all leaf items
    const all = [];
    Object.entries(TAX).forEach(([gk, g]) => {
      Object.entries(g.children).forEach(([ck, c]) => {
        Object.entries(c.children).forEach(([sk, s]) => {
          (s.items || []).forEach(it => all.push({ ...it, _path: [gk, ck, sk] }));
        });
      });
    });
    return all.filter(it => it.en.toLowerCase().includes(q) || it.cn.includes(query) || it.sku.toLowerCase().includes(q));
  }, [itemsAtPath, query]);

  const subTotal = cart.reduce((s, it) => s + it.price * it.qty, 0);
  const tax = 0;
  const total = subTotal + tax;

  /* actions */
  function addToCart(item) {
    setCart(c => {
      const k = `${item.sku}|${uom}|${ded}`;
      const found = c.find(x => x._key === k);
      if (found) return c.map(x => x._key === k ? { ...x, qty: x.qty + 1 } : x);
      return [...c, {
        _key: k, ...item, qty: 1, uom, ded,
        startDate: '', endDate: '',
        remarks: '',
        dedicationName: '',
      }];
    });
  }
  function setQty(key, delta) {
    setCart(c => c.map(x => x._key === key ? { ...x, qty: Math.max(1, x.qty + delta) } : x));
  }
  function removeItem(key) { setCart(c => c.filter(x => x._key !== key)); }
  function patchItem(key, patch) { setCart(c => c.map(x => x._key === key ? { ...x, ...patch } : x)); }

  function holdOrder()    { setStatus('On Hold'); }
  function cancelOrder()  { setStatus('Cancelled'); }
  function clearAll()     { setCart([]); setStatus('Draft'); setOrderRemarks(''); }

  return (
    <div className="t2-root">
      <Header
        orderId={orderId}
        status={status}
        onRetrieve={() => setRetrieveOpen(true)}
        savedCount={saved.length}
      />

      <EventStrip
        events={EVENTS}
        eventId={eventId}
        setEventId={setEventId}
      />

      <Accordion
        accordion={accordion}
        setAccordion={setAccordion}
        uom={uom} setUom={setUom} uomObj={uomObj}
        ded={ded} setDed={setDed} dedObj={dedObj}
      />

      <div className="t2-body">
        <main className="t2-main">
          <div className="t2-search-row">
            <div className="t2-search">
              <span className="t2-search-ic">{I.search}</span>
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by name / SKU / 中文" />
              {query && <button className="t2-search-clear" onClick={() => setQuery('')}>{I.x}</button>}
            </div>
            <div className="t2-counter">
              {filteredItems.length} <span>items</span>
            </div>
          </div>

          {!query && <Breadcrumb path={path} setPath={setPath} />}

          {!query && (
            <Browser
              path={path}
              setPath={setPath}
            />
          )}

          <ProductGrid items={filteredItems} onAdd={addToCart} cart={cart} uom={uom} ded={ded} query={query} />
        </main>

        <Cart
          cart={cart}
          uomObj={uomObj}
          dedObj={dedObj}
          subTotal={subTotal}
          tax={tax}
          total={total}
          orderRemarks={orderRemarks}
          setOrderRemarks={setOrderRemarks}
          status={status}
          setQty={setQty}
          removeItem={removeItem}
          patchItem={patchItem}
          onHold={holdOrder}
          onCancel={() => setConfirmAction({ kind: 'cancel', do: cancelOrder })}
          onClear={() => setConfirmAction({ kind: 'clear', do: clearAll })}
          onCheckout={() => alert('→ Payment screen (see Payment.html for variations)')}
          event={event}
          onClearEvent={() => setEventId(null)}
        />
      </div>

      {retrieveOpen && (
        <RetrieveModal
          saved={saved}
          onClose={() => setRetrieveOpen(false)}
          onLoad={(s) => { setStatus(s.status); setRetrieveOpen(false); }}
        />
      )}
      {confirmAction && (
        <ConfirmModal
          kind={confirmAction.kind}
          onCancel={() => setConfirmAction(null)}
          onConfirm={() => { confirmAction.do(); setConfirmAction(null); }}
        />
      )}
    </div>
  );
}

/* ---------- HEADER ---------- */
function Header({ orderId, status, onRetrieve, savedCount }) {
  const STATUS_STYLE = {
    'Draft':     { bg: '#FFF6E0', fg: '#8E6206', dot: '#D9A23A', label: 'Draft · 草稿' },
    'On Hold':   { bg: '#E5EBF7', fg: '#274488', dot: '#3A6CD9', label: 'On Hold · 暂存' },
    'Cancelled': { bg: '#FBE7E5', fg: '#8E1D14', dot: '#B73A2E', label: 'Cancelled · 已取消' },
  }[status];
  return (
    <header className="t2-header">
      <div className="t2-h-left">
        <div className="t2-logo">妙</div>
        <div className="t2-h-titles">
          <div className="t2-h-title">Order {orderId}</div>
          <div className="t2-h-sub">Counter A · 柜台 A · officer.tan</div>
        </div>
        <div className="t2-status" style={{ background: STATUS_STYLE.bg, color: STATUS_STYLE.fg }}>
          <span className="t2-status-dot" style={{ background: STATUS_STYLE.dot }} />
          {STATUS_STYLE.label}
        </div>
      </div>
      <div className="t2-h-right">
        <button className="t2-btn t2-btn-ghost" onClick={onRetrieve}>
          {I.history} Retrieve <span className="t2-cn">提取订单</span>
          <span className="t2-pill">{savedCount}</span>
        </button>
        <div className="t2-lang">
          <button className="t2-lang-on">EN</button>
          <button>中文</button>
        </div>
      </div>
    </header>
  );
}

/* ---------- EVENT STRIP (transaction-level tag, optional) ---------- */
function EventStrip({ events, eventId, setEventId }) {
  const tagged = events.find(e => e.id === eventId);
  return (
    <div className="t2-evrow">
      <div className="t2-evlbl">
        <div className="t2-evlbl-en">Event tag</div>
        <div className="t2-evlbl-cn">活动标签</div>
        <div className="t2-evlbl-hint">{tagged ? 'Tagged to' : 'Optional'}</div>
      </div>
      <div className="t2-evtabs">
        <button className={'t2-evtab' + (eventId === null ? ' t2-evtab-on' : '')} onClick={() => setEventId(null)}>
          <span className="t2-evtab-en">No event</span>
          <span className="t2-evtab-cn">未标注</span>
        </button>
        {events.map(e => (
          <button key={e.id} className={'t2-evtab' + (eventId === e.id ? ' t2-evtab-on' : '')} onClick={() => setEventId(e.id)}>
            <span className="t2-evtab-en">{e.name}{e.isDefault && <span className="t2-evtab-default">DEFAULT</span>}</span>
            <span className="t2-evtab-cn">{e.cn} · {e.dates}</span>
          </button>
        ))}
      </div>
      {tagged && (
        <button className="t2-evclear" onClick={() => setEventId(null)} title="Clear event tag">
          {I.x} Clear
        </button>
      )}
    </div>
  );
}

/* ---------- ACCORDION (UOM + Dedication) ---------- */
function Accordion({ accordion, setAccordion, uom, setUom, uomObj, ded, setDed, dedObj }) {
  return (
    <div className="t2-acc">
      <AccordionRow
        label="UOM"
        labelCn="计量单位"
        valueLabel={`${uomObj.en} · ${uomObj.cn}`}
        valueDefault={uomObj.default}
        open={accordion.uom}
        onToggle={() => setAccordion(a => ({ ...a, uom: !a.uom }))}
      >
        <div className="t2-acc-opts">
          {UOMS.map(u => (
            <button key={u.id}
              className={'t2-acc-opt' + (uom === u.id ? ' t2-acc-opt-on' : '')}
              onClick={() => setUom(u.id)}>
              <div className="t2-acc-opt-name">{u.en}<span className="t2-acc-opt-cn">{u.cn}</span></div>
              <div className="t2-acc-opt-hint">{u.hint}</div>
              {u.default && <span className="t2-acc-opt-tag t2-acc-opt-tag-default">DEFAULT</span>}
              {u.mostUsed && <span className="t2-acc-opt-tag">MOST USED</span>}
            </button>
          ))}
        </div>
      </AccordionRow>
      <AccordionRow
        label="Dedication"
        labelCn="供奉对象"
        valueLabel={`${dedObj.en} · ${dedObj.cn}`}
        valueDefault={dedObj.default}
        open={accordion.ded}
        onToggle={() => setAccordion(a => ({ ...a, ded: !a.ded }))}
      >
        <div className="t2-acc-opts">
          {DEDS.map(d => (
            <button key={d.id}
              className={'t2-acc-opt' + (ded === d.id ? ' t2-acc-opt-on' : '')}
              onClick={() => setDed(d.id)}>
              <div className="t2-acc-opt-name">{d.en}<span className="t2-acc-opt-cn">{d.cn}</span></div>
              <div className="t2-acc-opt-hint">{d.hint}</div>
              {d.default && <span className="t2-acc-opt-tag t2-acc-opt-tag-default">DEFAULT</span>}
              {d.mostUsed && !d.default && <span className="t2-acc-opt-tag">MOST USED</span>}
            </button>
          ))}
        </div>
      </AccordionRow>
    </div>
  );
}
function AccordionRow({ label, labelCn, valueLabel, valueDefault, open, onToggle, children }) {
  return (
    <div className={'t2-acc-row' + (open ? ' t2-acc-open' : '')}>
      <button className="t2-acc-head" onClick={onToggle}>
        <div className="t2-acc-head-l">
          <span className="t2-acc-head-lbl">{label}</span>
          <span className="t2-acc-head-cn">{labelCn}</span>
        </div>
        <div className="t2-acc-head-r">
          <span className="t2-acc-head-val">
            {valueLabel}
            {valueDefault && <span className="t2-acc-head-default">DEFAULT</span>}
          </span>
          <span className={'t2-acc-head-chev' + (open ? ' t2-acc-head-chev-open' : '')}>{I.chevDn}</span>
        </div>
      </button>
      {open && <div className="t2-acc-body">{children}</div>}
    </div>
  );
}

/* ---------- BREADCRUMB ---------- */
function Breadcrumb({ path, setPath }) {
  return (
    <nav className="t2-crumb">
      <button className="t2-crumb-home" onClick={() => setPath([])}>All</button>
      {path.map((seg, i) => {
        const node = i === 0 ? TAX[seg] : (i === 1 ? TAX[path[0]]?.children?.[seg] : TAX[path[0]]?.children?.[path[1]]?.children?.[seg]);
        const cn = node?.cn || '';
        return (
          <React.Fragment key={i}>
            <span className="t2-crumb-sep">{I.chev}</span>
            <button
              className={'t2-crumb-seg' + (i === path.length - 1 ? ' t2-crumb-seg-active' : '')}
              onClick={() => setPath(path.slice(0, i + 1))}>
              {seg}<span className="t2-crumb-cn">{cn}</span>
            </button>
          </React.Fragment>
        );
      })}
    </nav>
  );
}

/* ---------- BROWSER (drilldown pills) ---------- */
function Browser({ path, setPath }) {
  // Render the children at current path as pills. If at leaf-products level, return null.
  let node = TAX;
  let level = 'group';
  if (path.length === 0) { node = TAX; level = 'group'; }
  else if (path.length === 1) { node = TAX[path[0]]?.children || {}; level = 'category'; }
  else if (path.length === 2) { node = TAX[path[0]]?.children?.[path[1]]?.children || {}; level = 'subcategory'; }
  else return null;

  const labels = { group: 'Group · 群组', category: 'Category · 类别', subcategory: 'Sub-category · 子类' };
  return (
    <div className="t2-browser">
      <div className="t2-browser-lbl">{labels[level]}</div>
      <div className="t2-browser-pills">
        {Object.entries(node).map(([k, v]) => (
          <button key={k} className="t2-browser-pill" onClick={() => setPath([...path, k])}>
            <span className="t2-browser-pill-en">{k}</span>
            <span className="t2-browser-pill-cn">{v.cn}</span>
            {I.chev}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- PRODUCT GRID ---------- */
function ProductGrid({ items, onAdd, cart, uom, ded, query }) {
  if (!items.length) {
    return (
      <div className="t2-empty">
        <div className="t2-empty-ic">{I.search}</div>
        <div className="t2-empty-t">No products at this level</div>
        <div className="t2-empty-s">Pick a sub-category from the breadcrumb above</div>
      </div>
    );
  }
  return (
    <div className="t2-grid">
      {items.map(it => {
        const k = `${it.sku}|${uom}|${ded}`;
        const inCart = cart.find(x => x._key === k);
        return (
          <button key={it.sku} className={'t2-card' + (inCart ? ' t2-card-in' : '')} onClick={() => onAdd(it)}>
            <div className="t2-card-sku">{it.sku}</div>
            <div className="t2-card-cn">{it.cn}</div>
            <div className="t2-card-en">{it.en}</div>
            <div className="t2-card-foot">
              <div className="t2-card-price">{fmt(it.price)}</div>
              {inCart
                ? <div className="t2-card-qty">{I.check} {inCart.qty} in cart</div>
                : <div className="t2-card-add">{I.plus} Add</div>}
            </div>
          </button>
        );
      })}
    </div>
  );
}

/* ---------- CART ---------- */
function Cart({ cart, uomObj, dedObj, subTotal, tax, total, orderRemarks, setOrderRemarks, status, setQty, removeItem, patchItem, onHold, onCancel, onClear, onCheckout, event, onClearEvent }) {
  return (
    <aside className="t2-cart">
      <div className="t2-cart-head">
        <div>
          <div className="t2-cart-title">Order Details · 订单详情</div>
          <div className="t2-cart-sub">{cart.length} item{cart.length !== 1 ? 's' : ''} · UOM {uomObj.en} · {dedObj.en} dedication</div>
        </div>
        {cart.length > 0 && (
          <button className="t2-cart-clear" onClick={onClear} title="Clear all items">
            {I.bin}
          </button>
        )}
      </div>

      {event && (
        <div className="t2-cart-event">
          <div>
            <div className="t2-cart-event-l">EVENT TAG · 活动标签</div>
            <div className="t2-cart-event-n">{event.name}</div>
            <div className="t2-cart-event-cn">{event.cn} · {event.dates}</div>
          </div>
          <button onClick={onClearEvent} title="Clear event">{I.x}</button>
        </div>
      )}

      <div className="t2-cart-list">
        {cart.length === 0 ? (
          <div className="t2-cart-empty">
            <div className="t2-cart-empty-ic">🛒</div>
            <div className="t2-cart-empty-t">Empty cart</div>
            <div className="t2-cart-empty-s">Tap a product to add it. Order will save as <b>Draft</b>.</div>
          </div>
        ) : cart.map(it => (
          <CartItem key={it._key} it={it} setQty={setQty} removeItem={removeItem} patchItem={patchItem} />
        ))}
      </div>

      <div className="t2-cart-remarks">
        <div className="t2-cart-remarks-l">
          {I.note} <span>Order-level remarks · 订单备注</span>
        </div>
        <textarea
          rows="2"
          placeholder="Notes for the whole order (visible on receipt)…"
          value={orderRemarks}
          onChange={e => setOrderRemarks(e.target.value)}
        />
      </div>

      <div className="t2-cart-totals">
        <div><span>Subtotal · 小计</span><span className="num">{fmt(subTotal)}</span></div>
        <div><span>Tax · 税</span><span className="num">{fmt(tax)}</span></div>
        <div className="t2-cart-totals-grand">
          <span>Total · 总计</span><span className="num">{fmt(total)}</span>
        </div>
      </div>

      <div className="t2-cart-actions">
        <button className="t2-btn t2-btn-primary" onClick={onCheckout} disabled={cart.length === 0}>
          Checkout · 结账 → {fmt(total)}
        </button>
        <div className="t2-cart-action-row">
          <button className="t2-btn t2-btn-secondary" onClick={onHold} disabled={cart.length === 0 || status === 'On Hold'}>
            Hold Order<span className="t2-btn-cn">暂存</span>
          </button>
          <button className="t2-btn t2-btn-danger" onClick={onCancel} disabled={cart.length === 0 || status === 'Cancelled'}>
            Cancel<span className="t2-btn-cn">取消</span>
          </button>
        </div>
        <div className="t2-cart-foot">
          Status updates automatically · Draft (auto) · On Hold (officer) · Cancelled (officer)
        </div>
      </div>
    </aside>
  );
}

function CartItem({ it, setQty, removeItem, patchItem }) {
  const [open, setOpen] = useState(false);
  const hasMeta = it.dedicationName || it.startDate || it.endDate || it.remarks;
  return (
    <div className={'t2-li' + (open ? ' t2-li-open' : '')}>
      <div className="t2-li-row">
        <div className="t2-li-info">
          <div className="t2-li-cn">{it.cn}</div>
          <div className="t2-li-en">{it.en}</div>
          <div className="t2-li-meta">
            <span>SKU {it.sku}</span>
            <span className="t2-li-meta-dot">·</span>
            <span>{UOMS.find(u => u.id === it.uom).en}</span>
            <span className="t2-li-meta-dot">·</span>
            <span>{DEDS.find(d => d.id === it.ded).en}</span>
          </div>
        </div>
        <div className="t2-li-stepper">
          <button onClick={() => setQty(it._key, -1)}>{I.minus}</button>
          <span className="num">{it.qty}</span>
          <button onClick={() => setQty(it._key, 1)}>{I.plus}</button>
        </div>
        <div className="t2-li-price num">{fmt(it.price * it.qty)}</div>
      </div>
      <div className="t2-li-actions">
        <button className={'t2-li-toggle' + (open ? ' t2-li-toggle-on' : '')} onClick={() => setOpen(o => !o)}>
          {open ? I.chevDn : I.chev} {open ? 'Hide' : 'Add'} dedication & dates
          {hasMeta && !open && <span className="t2-li-meta-dot t2-li-toggle-flag">●</span>}
        </button>
        <button className="t2-li-rm" onClick={() => removeItem(it._key)}>{I.bin} Remove</button>
      </div>
      {open && (
        <div className="t2-li-detail">
          <label className="t2-li-field">
            <span>{I.user} Dedication name · 名字</span>
            <input value={it.dedicationName} onChange={e => patchItem(it._key, { dedicationName: e.target.value })} placeholder="e.g. 陳大文 / Tan Tai Boon" />
          </label>
          <div className="t2-li-row2">
            <label className="t2-li-field">
              <span>{I.cal} Start date</span>
              <input type="date" value={it.startDate} onChange={e => patchItem(it._key, { startDate: e.target.value })} />
            </label>
            <label className="t2-li-field">
              <span>{I.cal} End date</span>
              <input type="date" value={it.endDate} onChange={e => patchItem(it._key, { endDate: e.target.value })} />
            </label>
          </div>
          <label className="t2-li-field">
            <span>{I.note} Item remarks · 备注</span>
            <input value={it.remarks} onChange={e => patchItem(it._key, { remarks: e.target.value })} placeholder="Any special note for this item…" />
          </label>
        </div>
      )}
    </div>
  );
}

/* ---------- MODALS ---------- */
function RetrieveModal({ saved, onClose, onLoad }) {
  const [tab, setTab] = useState('All');
  const filtered = tab === 'All' ? saved : saved.filter(s => s.status === tab);
  return (
    <div className="t2-modal-bg" onClick={onClose}>
      <div className="t2-modal" onClick={e => e.stopPropagation()}>
        <div className="t2-modal-head">
          <div>
            <div className="t2-modal-t">Retrieve transaction</div>
            <div className="t2-modal-s">提取交易 · drafts and held orders</div>
          </div>
          <button className="t2-modal-x" onClick={onClose}>{I.x}</button>
        </div>
        <div className="t2-modal-tabs">
          {['All', 'Draft', 'On Hold'].map(t => (
            <button key={t} className={'t2-modal-tab' + (tab === t ? ' t2-modal-tab-on' : '')} onClick={() => setTab(t)}>
              {t}
              <span className="t2-modal-tab-n">{t === 'All' ? saved.length : saved.filter(s => s.status === t).length}</span>
            </button>
          ))}
        </div>
        <div className="t2-modal-list">
          {filtered.map(s => (
            <button key={s.id} className="t2-modal-row" onClick={() => onLoad(s)}>
              <div className="t2-modal-row-l">
                <div className="t2-modal-row-id">{s.id}</div>
                <div className="t2-modal-row-meta">
                  {s.items} items · {s.by}{s.customer ? ' · ' + s.customer : ''}
                </div>
              </div>
              <div className="t2-modal-row-r">
                <div className={'t2-modal-row-status t2-modal-row-status-' + s.status.replace(' ', '')}>{s.status}</div>
                <div className="t2-modal-row-time">{s.updatedAt}</div>
                <div className="t2-modal-row-total num">{fmt(s.total)}</div>
                <span className="t2-modal-row-chev">{I.chev}</span>
              </div>
            </button>
          ))}
        </div>
        <div className="t2-modal-foot">
          Drafts and On-Hold orders can be edited.
          Cancelled orders are read-only.
        </div>
      </div>
    </div>
  );
}

function ConfirmModal({ kind, onCancel, onConfirm }) {
  const COPY = {
    cancel: { t: 'Cancel this order?', s: 'Status will become Cancelled. The order will be archived (read-only) and removed from the active list.', cta: 'Yes, cancel order', danger: true },
    clear:  { t: 'Clear all items?',   s: 'This will reset the cart back to a fresh Draft. Item dedications and dates will be lost.', cta: 'Yes, clear', danger: true },
  }[kind];
  return (
    <div className="t2-modal-bg" onClick={onCancel}>
      <div className="t2-modal t2-modal-sm" onClick={e => e.stopPropagation()}>
        <div className="t2-modal-head">
          <div>
            <div className="t2-modal-t">{COPY.t}</div>
            <div className="t2-modal-s">{COPY.s}</div>
          </div>
        </div>
        <div className="t2-modal-actions">
          <button className="t2-btn t2-btn-secondary" onClick={onCancel}>Keep editing</button>
          <button className={'t2-btn ' + (COPY.danger ? 't2-btn-danger' : 't2-btn-primary')} onClick={onConfirm}>{COPY.cta}</button>
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<TabletV2 />);
