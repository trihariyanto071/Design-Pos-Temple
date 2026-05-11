// variation-numpad.jsx — V3: SKU keypad. Cashier types item code or last 4 digits.
// Always-visible numpad on left. Live cart center. Customers see paper menu.
// Optimized for fastest possible entry by experienced cashiers.

function VariationNumpad({ ui, state, actions }) {
  const [code, setCode] = useState('');
  const [matches, setMatches] = useState([]);
  const [activeCat, setActiveCat] = useState('events');
  const [flash, setFlash] = useState(null);

  useEffect(() => {
    if (!code) { setMatches([]); return; }
    const m = ITEMS.filter(i => i.sku.includes(code) || i.sku.endsWith(code));
    setMatches(m.slice(0, 6));
  }, [code]);

  function press(k) {
    setCode(c => (c + k).slice(0, 9));
  }
  function back() { setCode(c => c.slice(0, -1)); }
  function clear() { setCode(''); }
  function commit() {
    if (matches.length >= 1) {
      const it = matches[0];
      actions.addItem(it);
      setFlash(it.sku);
      setTimeout(() => setFlash(null), 600);
      setCode('');
    }
  }

  // Quick category items grid
  const catItems = useMemo(() => {
    return activeCat === 'all' ? ITEMS : ITEMS.filter(i => i.cat === activeCat);
  }, [activeCat]);

  const lineByCat = useMemo(() => {
    const m = {};
    state.cart.forEach(r => { m[r.sku] = (m[r.sku] || 0) + r.qty; });
    return m;
  }, [state.cart]);

  return (
    <div style={{ display:'flex', flex: 1, minHeight: 0 }}>
      {/* Numpad column */}
      <div style={{
        width: 320, flexShrink: 0,
        background:'var(--card)', borderRight:'1px solid var(--line)',
        display:'flex', flexDirection:'column', padding: 18,
      }}>
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontWeight: 800, fontSize: 14, letterSpacing:'-.005em' }}>SKU Entry · 编号输入</div>
          <div style={{ fontSize: 11, color:'var(--ink-3)', marginTop: 2 }}>Type last 4 digits and press ↵</div>
        </div>
        <div style={{
          background:'var(--surface)', border:'1px solid var(--line)', borderRadius: 14,
          padding:'16px 16px', textAlign:'center', marginBottom: 14,
        }}>
          <div style={{ fontSize: 11, color:'var(--ink-3)', fontWeight: 600, marginBottom: 6 }}>SKU</div>
          <div className="mono" style={{ fontSize: 28, fontWeight: 800, letterSpacing: '.06em', minHeight: 36, color: code ? 'var(--ink)' : 'var(--ink-4)' }}>
            {code || '— — — —'}
          </div>
          {matches.length > 0 && (
            <div style={{ marginTop: 8, fontSize: 12 }}>
              <div style={{ color:'var(--primary-deep)', fontWeight: 700 }}>{matches[0].zh}</div>
              <div style={{ color:'var(--ink-3)', fontSize: 11 }}>{matches[0].en}</div>
              <div className="money" style={{ marginTop: 4, fontWeight: 800, color:'var(--primary)' }}>{fmtMoney(matches[0].price)}</div>
            </div>
          )}
        </div>

        {/* Pad */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 8, marginBottom: 8 }}>
          {[1,2,3,4,5,6,7,8,9].map(n => (
            <PadKey key={n} onClick={() => press(String(n))}>{n}</PadKey>
          ))}
          <PadKey kind="warn" onClick={back}>⌫</PadKey>
          <PadKey onClick={() => press('0')}>0</PadKey>
          <PadKey kind="primary" onClick={commit} disabled={matches.length === 0}>↵</PadKey>
        </div>
        <Btn kind="ghost" size="md" wide onClick={clear} disabled={!code}>Clear · 清除</Btn>

        {/* Match drop down */}
        {matches.length > 1 && (
          <div className="scroll" style={{
            marginTop: 12, padding: 8, background:'var(--surface-2)', borderRadius: 12,
            border:'1px solid var(--line)', maxHeight: 180, overflowY:'auto',
          }}>
            <div style={{ fontSize: 11, fontWeight: 700, color:'var(--ink-3)', padding:'4px 6px' }}>{matches.length} matches</div>
            {matches.map(m => (
              <button key={m.sku} onClick={() => { actions.addItem(m); setCode(''); }} className="focus-ring" style={{
                display:'block', width:'100%', textAlign:'left',
                padding:'8px 10px', borderRadius: 8, border:'none', background:'transparent', cursor:'pointer',
              }}>
                <div className="mono" style={{ fontSize: 11, color:'var(--ink-3)' }}>{m.sku}</div>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{m.zh}</div>
              </button>
            ))}
          </div>
        )}

        <div style={{ flex: 1 }} />
        <div style={{ marginTop: 14, padding:'10px 12px', background:'var(--surface)', borderRadius: 10, fontSize: 11, color:'var(--ink-3)', lineHeight: 1.5 }}>
          <div style={{ fontWeight: 700, color:'var(--ink-2)', marginBottom: 4 }}>Tip · 提示</div>
          Use the SKU pad for fastest entry. Customers can call out item numbers from the printed menu.
        </div>
      </div>

      {/* Center: quick category grid (text-first, no images, dense) */}
      <div style={{ flex: 1, display:'flex', flexDirection:'column', minWidth: 0 }}>
        <header style={{ padding:'14px 22px', borderBottom:'1px solid var(--line)', display:'flex', gap: 8, alignItems:'center', overflowX:'auto', background:'var(--card)' }}>
          {CATS.map(c => (
            <button key={c.id} onClick={() => setActiveCat(c.id)} className="focus-ring" style={{
              height: 44, padding:'0 14px', borderRadius: 10, whiteSpace:'nowrap',
              border:'1px solid ' + (activeCat === c.id ? 'var(--primary-deep)' : 'var(--line)'),
              background: activeCat === c.id ? 'var(--primary)' : '#fff',
              color: activeCat === c.id ? '#fff' : 'var(--ink)', fontWeight: 700, fontSize: 13,
              display:'inline-flex', alignItems:'center', gap: 8, cursor:'pointer',
            }}>
              <Icon name={catGlyph[c.id]} size={16} />
              <span>{c.en} · {c.zh}</span>
            </button>
          ))}
        </header>
        <div className="scroll" style={{ flex: 1, overflowY:'auto', padding:'14px 22px', minHeight: 0 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase', color:'var(--ink-3)', marginBottom: 10 }}>
            Tap to add · 点击添加 — {catItems.length} items
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(180px, 1fr))', gap: 10 }}>
            {catItems.map(it => (
              <DenseTile key={it.sku} item={it} onAdd={actions.addItem} flashing={flash === it.sku} count={lineByCat[it.sku] || 0} />
            ))}
          </div>
        </div>
      </div>

      <RightCart
        cart={state.cart} totals={state.totals}
        onQty={actions.setQty} onRemove={actions.remove} onTapDed={actions.openDedication}
        onCheckout={actions.checkout} onHold={actions.hold}
        onDiscount={actions.openDiscount} onCoupon={actions.openCoupon} onSplit={actions.openSplit}
        onClear={actions.clearCart} customer={state.customer}
      />
    </div>
  );
}

function PadKey({ children, kind = 'plain', onClick, disabled }) {
  const k = {
    plain:   { background:'#fff', color:'var(--ink)',    border:'1px solid var(--line)' },
    primary: { background:'var(--primary)', color:'#fff', border:'1px solid var(--primary-deep)' },
    warn:    { background:'#fff', color:'var(--warn)',  border:'1px solid var(--line)' },
  }[kind];
  return (
    <button onClick={onClick} disabled={disabled} className="focus-ring btn-press" style={{
      height: 56, borderRadius: 12, fontSize: 22, fontWeight: 800, cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .4 : 1,
      ...k,
    }}>{children}</button>
  );
}

function DenseTile({ item, onAdd, flashing, count }) {
  return (
    <button onClick={() => onAdd(item)} className="focus-ring btn-press" style={{
      textAlign:'left', cursor:'pointer', padding:'12px 12px',
      background: flashing ? 'var(--primary-soft)' : '#fff',
      border:'1px solid ' + (flashing ? 'var(--primary)' : 'var(--line)'),
      borderRadius: 12, position:'relative',
      transition:'background .3s ease, border-color .2s ease',
      animation: flashing ? 'ring .6s ease' : 'none',
    }}>
      <div style={{ fontSize: 14, fontWeight: 800, lineHeight: 1.15 }}>{item.zh}</div>
      <div style={{ fontSize: 11, color:'var(--ink-3)', marginTop: 2, lineHeight: 1.2,
        overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{item.en}</div>
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginTop: 8 }}>
        <div className="mono" style={{ fontSize: 10, color:'var(--ink-4)' }}>{item.sku.slice(-4)}</div>
        <div className="money" style={{ fontWeight: 800, fontSize: 14, color:'var(--primary-deep)' }}>{fmtMoney(item.price)}</div>
      </div>
      {item.dedication && item.dedication !== 'none' && (
        <div style={{ position:'absolute', bottom: 6, left: 12, width: 5, height: 5, borderRadius: 999, background:'var(--accent)' }} />
      )}
      {count > 0 && (
        <span style={{
          position:'absolute', top: 8, right: 8,
          minWidth: 22, height: 22, padding:'0 6px',
          borderRadius: 999, background:'var(--primary)', color:'#fff',
          fontSize: 11, fontWeight: 800, display:'inline-flex', alignItems:'center', justifyContent:'center',
        }}>{count}</span>
      )}
    </button>
  );
}

Object.assign(window, { VariationNumpad, PadKey, DenseTile });
