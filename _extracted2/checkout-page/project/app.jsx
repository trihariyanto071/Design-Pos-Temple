// app.jsx — Top-level app: state, screen routing, variation switcher, Tweaks panel.

const { useState: useS, useEffect: useE, useMemo: useM, useRef: useR, useCallback: useC } = React;

const VARIATIONS = [
  { id: 'classic',  label: 'Classic',  zh: '经典布局',     desc: 'Refined version of current layout',         comp: 'VariationClassic'  },
  { id: 'search',   label: 'Command',  zh: '命令搜索',     desc: 'Search-first, type-to-find',                comp: 'VariationSearch'   },
  { id: 'numpad',   label: 'SKU Pad',  zh: '编号键盘',     desc: 'Numpad on left for SKU entry',              comp: 'VariationNumpad'   },
  { id: 'tile',     label: 'Tiles',    zh: '色块网格',     desc: 'Color-coded restaurant POS tiles',          comp: 'VariationTile'     },
  { id: 'festival', label: 'Festival', zh: '法会模式',     desc: 'Today-featured + popular chips, festival',  comp: 'VariationFestival' },
];

const THEMES = {
  jade: {
    name: 'Jade Green', zh: '青翠',
    primary:'#2D7A4F', deep:'#1F5D3A', soft:'#E5F0E9',
    accent:'#C9923D', accentSoft:'#F7EBD2',
  },
  gold: {
    name: 'Temple Gold', zh: '宝金',
    primary:'#B8860B', deep:'#8C6306', soft:'#F8EFD3',
    accent:'#7A4F1A', accentSoft:'#EFD8B8',
  },
  vermillion: {
    name: 'Vermillion', zh: '朱红',
    primary:'#A62828', deep:'#7C1D1D', soft:'#F4DEDB',
    accent:'#C9923D', accentSoft:'#F7EBD2',
  },
};

function applyTheme(theme) {
  const t = THEMES[theme] || THEMES.jade;
  const r = document.documentElement.style;
  r.setProperty('--primary', t.primary);
  r.setProperty('--primary-deep', t.deep);
  r.setProperty('--primary-soft', t.soft);
  r.setProperty('--accent', t.accent);
  r.setProperty('--accent-soft', t.accentSoft);
}

function applyFontScale(s) {
  document.documentElement.style.setProperty('--font-ui', String(s));
}

// =================== APP =====================
function App() {
  const [tweaks, setTweak] = useTweaks(/*EDITMODE-BEGIN*/{
    "variation": "classic",
    "theme": "jade",
    "showImages": true,
    "fontScale": 1
  }/*EDITMODE-END*/);

  useE(() => applyTheme(tweaks.theme), [tweaks.theme]);
  useE(() => applyFontScale(tweaks.fontScale), [tweaks.fontScale]);

  // ---- core POS state ----
  const [orderId, setOrderId] = useS(() => 'INV-' + Math.floor(1000 + Math.random() * 9000));
  const [cart, setCart] = useS([]);
  const [held, setHeld] = useS(HELD_ORDERS_FIXTURE);
  const [discount, setDiscount] = useS(0); // pct
  const [coupon, setCoupon] = useS(null); // {code, off}
  const [customer, setCustomer] = useS(null);
  const [screen, setScreen] = useS('pos'); // pos | payment | receipt
  const [completedOrder, setCompletedOrder] = useS(null);

  // ---- modals ----
  const [dedicationLine, setDedicationLine] = useS(null);
  const [discountOpen, setDiscountOpen] = useS(false);
  const [couponOpen, setCouponOpen] = useS(false);
  const [splitOpen, setSplitOpen] = useS(false);
  const [heldOpen, setHeldOpen] = useS(false);
  const [shortcutsOpen, setShortcutsOpen] = useS(false);
  const [toast, setToast] = useS(null);

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }

  // ---- cart actions ----
  const addItem = useC((it) => {
    setCart(c => {
      // For items that need dedication, always add a new line.
      // For simple items, increment quantity if line already exists.
      if (it.dedication && it.dedication !== 'none') {
        const newLine = {
          ...it, qty: 1, lineId: 'L' + Date.now() + Math.random().toString(36).slice(2, 6),
          dedicateTo: customer?.name || '', dedicateExtra: '',
        };
        return [...c, newLine];
      }
      const idx = c.findIndex(r => r.sku === it.sku && !r.dedicateTo);
      if (idx >= 0) {
        return c.map((r, i) => i === idx ? { ...r, qty: r.qty + 1 } : r);
      }
      return [...c, { ...it, qty: 1, lineId: 'L' + Date.now() + Math.random().toString(36).slice(2, 6) }];
    });
    showToast(`Added · ${it.zh}`);
  }, [customer]);

  const setQty = useC((row, q) => {
    if (q <= 0) return setCart(c => c.filter(r => r.lineId !== row.lineId));
    setCart(c => c.map(r => r.lineId === row.lineId ? { ...r, qty: q } : r));
  }, []);

  const remove = useC((row) => {
    setCart(c => c.filter(r => r.lineId !== row.lineId));
  }, []);

  const clearCart = useC(() => {
    if (cart.length && !confirm('Clear all items from this order?')) return;
    setCart([]); setDiscount(0); setCoupon(null); setCustomer(null);
  }, [cart.length]);

  const totals = useM(() => {
    const sub = cart.reduce((s, r) => s + r.price * r.qty, 0);
    const discAmt = sub * (discount / 100);
    const couponAmt = coupon ? sub * coupon.off : 0;
    const after = Math.max(0, sub - discAmt - couponAmt);
    const tax = Math.round(after * 0.09 * 100) / 100;
    const total = after + tax;
    return {
      sub, discount: discAmt, coupon: coupon?.code, couponAmt, tax, total,
    };
  }, [cart, discount, coupon]);

  // ---- modal openers ----
  const openDedication = useC((row) => {
    if (!row) {
      // open a generic devotee binder for whole order — simplified: pick first dedication line
      const target = cart.find(l => l.dedication && l.dedication !== 'none');
      if (target) setDedicationLine(target);
      else showToast('No items in this order need a devotee name');
      return;
    }
    setDedicationLine(row);
  }, [cart]);

  function saveDedication({ name, type, extra }) {
    setCart(c => c.map(r => r.lineId === dedicationLine.lineId ? { ...r, dedicateTo: name, dedication: type, dedicateExtra: extra } : r));
    if (!customer) setCustomer({ name });
    setDedicationLine(null);
  }

  // ---- order actions ----
  function checkout() {
    if (cart.length === 0) return;
    setScreen('payment');
  }
  function hold() {
    if (cart.length === 0) return;
    const id = 'H-' + (1043 + held.length);
    const sub = totals.sub;
    setHeld(h => [{ id, when: 'just now', whenZh: '刚刚', items: cart.length, total: Math.round(totals.total), devotee: customer?.name || 'Unnamed' }, ...h]);
    setCart([]); setDiscount(0); setCoupon(null); setCustomer(null);
    showToast(`Held as ${id}`);
  }
  function resumeHeld(h) {
    // Demo — in a real app we'd restore the cart contents
    showToast(`Resumed ${h.id} (demo)`);
    setHeldOpen(false);
  }
  function discardHeld(h) {
    setHeld(prev => prev.filter(x => x.id !== h.id));
  }

  function onPaymentComplete({ method, tendered, change }) {
    setCompletedOrder({ orderId, cart, totals, method, tendered, change });
    setScreen('receipt');
  }
  function newOrder() {
    setCart([]); setDiscount(0); setCoupon(null); setCustomer(null);
    setOrderId('INV-' + Math.floor(1000 + Math.random() * 9000));
    setCompletedOrder(null);
    setScreen('pos');
  }

  // Auto-clear receipt after 8s
  useE(() => {
    if (screen === 'receipt') {
      const t = setTimeout(() => newOrder(), 8000);
      return () => clearTimeout(t);
    }
  }, [screen]);

  // ---- keyboard shortcuts ----
  useE(() => {
    function onKey(e) {
      if (screen === 'payment' || screen === 'receipt') {
        if (e.key === 'F1' && screen === 'receipt') { e.preventDefault(); newOrder(); }
        return;
      }
      // Skip when typing in input
      const tag = (e.target?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea') {
        if (e.key === 'F4' || e.key === 'F5' || e.key === 'F6' || e.key === 'F7' || e.key === 'F8') e.preventDefault();
        else return;
      }
      if (e.key === '/') { e.preventDefault();
        const inp = document.querySelector('input[placeholder*="Search"], input[placeholder*="Type"]'); inp && inp.focus(); }
      if (e.key === 'F1') { e.preventDefault(); newOrder(); }
      if (e.key === 'F2' && tweaks.variation === 'festival') {
        e.preventDefault(); const f = ITEMS.find(i => i.sku === '2BEAF0007'); if (f) addItem(f);
      }
      if (e.key === 'F4') { e.preventDefault(); hold(); }
      if (e.key === 'F5') { e.preventDefault(); setHeldOpen(true); }
      if (e.key === 'F6') { e.preventDefault(); setDiscountOpen(true); }
      if (e.key === 'F7') { e.preventDefault(); setCouponOpen(true); }
      if (e.key === 'F8') { e.preventDefault(); checkout(); }
      if (e.key === 'Escape') {
        setHeldOpen(false); setDiscountOpen(false); setCouponOpen(false); setSplitOpen(false); setShortcutsOpen(false); setDedicationLine(null);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen, tweaks.variation, cart, totals]);

  // ---- compose ----
  const state = { cart, held, totals, customer, orderId, discount, coupon };
  const actions = {
    addItem, setQty, remove, clearCart,
    openDedication: (row) => openDedication(row),
    openDiscount: () => setDiscountOpen(true),
    openCoupon: () => setCouponOpen(true),
    openSplit: () => setSplitOpen(true),
    gotoHeld: () => setHeldOpen(true),
    openShortcuts: () => setShortcutsOpen(true),
    checkout, hold,
  };
  const ui = { showImages: tweaks.showImages };

  const Variation = window[VARIATIONS.find(v => v.id === tweaks.variation)?.comp || 'VariationClassic'];

  return (
    <div style={{ display:'flex', height:'100vh', overflow:'hidden' }}>
      <AppRail active="pos" heldCount={held.length} onSelect={(id) => { if (id === 'held') setHeldOpen(true); }} />

      <main style={{ flex: 1, display:'flex', flexDirection:'column', minWidth: 0, position:'relative' }}>
        <TopBar variation={tweaks.variation} setVariation={(v) => setTweak('variation', v)} orderId={orderId} customer={customer} onShortcuts={() => setShortcutsOpen(true)} />
        {Variation ? <Variation ui={ui} state={state} actions={actions} /> : null}
      </main>

      {/* Modals */}
      <DedicationModal open={!!dedicationLine} line={dedicationLine} onClose={() => setDedicationLine(null)} onSave={saveDedication} />
      <DiscountModal open={discountOpen} onClose={() => setDiscountOpen(false)} onApply={(p) => setDiscount(p)} current={discount} />
      <CouponModal open={couponOpen} onClose={() => setCouponOpen(false)} onApply={(c) => setCoupon(c)} current={coupon?.code} />
      <SplitModal open={splitOpen} onClose={() => setSplitOpen(false)} cart={cart} onCommit={() => showToast('Split tablets queued for print')} />
      <HeldDrawer open={heldOpen} held={held} onClose={() => setHeldOpen(false)} onResume={resumeHeld} onDiscard={discardHeld} />
      <ShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />

      {/* Payment + Receipt full takeovers */}
      {screen === 'payment' && <PaymentScreen state={state} totals={totals} onBack={() => setScreen('pos')} onComplete={onPaymentComplete} />}
      {screen === 'receipt' && completedOrder && <ReceiptScreen order={completedOrder} onNew={newOrder} />}

      {/* Toast */}
      {toast && (
        <div style={{
          position:'fixed', bottom: 24, left: '50%', transform:'translateX(-50%)',
          background:'var(--ink)', color:'#fff', padding:'10px 18px', borderRadius: 999,
          fontSize: 13, fontWeight: 600, animation:'slide-up .15s ease', zIndex: 95,
          boxShadow:'var(--shadow-lg)',
        }}>{toast}</div>
      )}

      {/* Tweaks panel */}
      <Tweaks tweaks={tweaks} setTweak={setTweak} />
    </div>
  );
}

// ---- top bar shared across variations ----
function TopBar({ variation, setVariation, orderId, customer, onShortcuts }) {
  const v = VARIATIONS.find(x => x.id === variation);
  return (
    <div style={{
      padding:'10px 18px', borderBottom:'1px solid var(--line)',
      display:'flex', alignItems:'center', justifyContent:'space-between', gap: 16,
      background:'var(--card)', flexShrink: 0,
    }}>
      <div style={{ display:'flex', alignItems:'center', gap: 10 }}>
        <div style={{ display:'flex', gap: 4, padding: 3, background:'var(--surface)', borderRadius: 999, border:'1px solid var(--line)' }}>
          {VARIATIONS.map(o => (
            <button key={o.id} onClick={() => setVariation(o.id)} className="focus-ring" style={{
              padding:'6px 12px', borderRadius: 999, border:'none', cursor:'pointer',
              background: variation === o.id ? 'var(--card)' : 'transparent',
              color: variation === o.id ? 'var(--primary-deep)' : 'var(--ink-3)',
              fontWeight: 700, fontSize: 12,
              boxShadow: variation === o.id ? 'var(--shadow-sm)' : 'none',
            }}>{o.label}</button>
          ))}
        </div>
        <div style={{ fontSize: 12, color:'var(--ink-3)' }}>{v?.desc}</div>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap: 14 }}>
        <div style={{ fontSize: 12, color:'var(--ink-3)' }}>
          <span className="mono" style={{ fontWeight: 700, color:'var(--ink-2)' }}>{orderId}</span>
          {customer && <span> · 👤 {customer.name}</span>}
        </div>
        <button onClick={onShortcuts} className="focus-ring" title="Shortcuts" style={{
          width: 36, height: 36, borderRadius: 10, border:'1px solid var(--line)', background:'#fff', cursor:'pointer',
          display:'inline-flex', alignItems:'center', justifyContent:'center',
        }}><Icon name="kbd" size={18} /></button>
      </div>
    </div>
  );
}

// ---- Tweaks panel ----
function Tweaks({ tweaks, setTweak }) {
  return (
    <TweaksPanel>
      <TweakSection label="Layout · 布局" />
      <TweakSelect
        label="Variation"
        value={tweaks.variation}
        onChange={(v) => setTweak('variation', v)}
        options={VARIATIONS.map(v => ({ value: v.id, label: `${v.label} · ${v.zh}` }))}
      />

      <TweakSection label="Theme · 配色" />
      <TweakSelect
        label="Palette"
        value={tweaks.theme}
        onChange={(v) => setTweak('theme', v)}
        options={Object.entries(THEMES).map(([id, t]) => ({ value: id, label: `${t.name} · ${t.zh}` }))}
      />

      <TweakSection label="Display · 显示" />
      <TweakToggle label="Show item images" value={tweaks.showImages} onChange={(v) => setTweak('showImages', v)} />
      <TweakSlider label="Font size" min={85} max={125} step={5} unit="%" value={Math.round(tweaks.fontScale * 100)} onChange={(v) => setTweak('fontScale', v / 100)} />
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
