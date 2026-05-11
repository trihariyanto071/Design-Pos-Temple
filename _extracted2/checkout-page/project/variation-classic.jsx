// variation-classic.jsx — V1: Refined classic. Same as current layout but polished.
// Big bilingual tap targets, icon-first category pills, prominent search, badge counts.

function VariationClassic({ ui, state, actions }) {
  const [activeCat, setActiveCat] = useState('events');
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    let arr = activeCat === 'all' ? ITEMS : ITEMS.filter(i => i.cat === activeCat);
    return searchItems(arr, query);
  }, [activeCat, query]);
  const groups = useMemo(() => groupBySub(filtered), [filtered]);
  const lineByCat = useMemo(() => {
    const m = {};
    state.cart.forEach(r => { m[r.sku] = (m[r.sku] || 0) + r.qty; });
    return m;
  }, [state.cart]);

  return (
    <div style={{ display:'flex', flex: 1, minHeight: 0 }}>
      <div style={{ flex: 1, display:'flex', flexDirection:'column', minWidth: 0 }}>
        {/* Top toolbar */}
        <header style={{
          padding:'14px 22px', borderBottom:'1px solid var(--line)',
          display:'grid', gridTemplateColumns:'1fr auto auto', gap: 14, alignItems:'center',
          background: 'var(--card)',
        }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 20, letterSpacing:'-.01em' }}>Shop Items</div>
            <div style={{ fontSize: 12, color:'var(--ink-3)' }}>商品 · Add items into cart</div>
          </div>
          <div style={{ position:'relative' }}>
            <Icon name="search" size={18} style={{ position:'absolute', left: 14, top: '50%', transform:'translateY(-50%)', color:'var(--ink-4)' }} />
            <input
              autoFocus
              placeholder="Search · 搜索 (English / 中文 / SKU)"
              value={query} onChange={e => setQuery(e.target.value)}
              className="focus-ring"
              style={{
                width: 460, height: 44, padding:'0 14px 0 42px', borderRadius: 12,
                border:'1px solid var(--line-2)', background: 'var(--surface)', fontSize: 14,
              }}
            />
            <span style={{ position:'absolute', right: 8, top: '50%', transform:'translateY(-50%)' }}>
              <Kbd>/</Kbd>
            </span>
          </div>
          <div style={{ display:'flex', gap: 8 }}>
            <Btn icon="kbd" size="md" onClick={() => actions.openShortcuts && actions.openShortcuts()}>Shortcuts</Btn>
            <Btn icon="history" size="md" onClick={() => actions.gotoHeld()}>Held · 挂单 ({state.held.length})</Btn>
          </div>
        </header>

        {/* Category pills */}
        <div style={{ padding:'14px 22px 0', display:'flex', gap: 10, flexWrap:'wrap' }}>
          {CATS.map(c => {
            const isActive = activeCat === c.id;
            const count = c.id === 'all' ? ITEMS.length : ITEMS.filter(i => i.cat === c.id).length;
            return (
              <button key={c.id} onClick={() => setActiveCat(c.id)} className="focus-ring btn-press" style={{
                height: 50, padding:'0 18px', borderRadius: 14,
                border:'1px solid ' + (isActive ? 'var(--primary-deep)' : 'var(--line)'),
                background: isActive ? 'var(--primary)' : '#fff',
                color: isActive ? '#fff' : 'var(--ink)',
                cursor:'pointer', fontWeight: 700, fontSize: 14,
                display:'inline-flex', alignItems:'center', gap: 10,
              }}>
                <Icon name={catGlyph[c.id]} size={18} />
                <span style={{ display:'flex', flexDirection:'column', alignItems:'flex-start', lineHeight: 1.1 }}>
                  <span>{c.en}</span>
                  <span style={{ fontSize: 11, opacity: .75, fontWeight: 500 }}>{c.zh}</span>
                </span>
                <span style={{
                  marginLeft: 4, padding:'2px 7px', borderRadius: 999, fontSize: 11, fontWeight: 700,
                  background: isActive ? 'rgba(255,255,255,.2)' : 'var(--surface)',
                  color: isActive ? '#fff' : 'var(--ink-3)',
                }} className="num">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Item grid */}
        <div className="scroll" style={{ flex: 1, overflowY:'auto', padding:'18px 22px 22px', minHeight: 0 }}>
          {groups.length === 0 && <EmptyResults q={query} />}
          {groups.map(([sub, list]) => (
            <section key={sub} style={{ marginBottom: 22 }}>
              <header style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom: 10 }}>
                <div>
                  <span style={{ fontWeight: 800, fontSize: 15 }}>{sub}</span>
                  <span style={{ fontSize: 12, color:'var(--ink-3)', marginLeft: 8 }}>{list.length} items</span>
                </div>
              </header>
              <div style={{
                display:'grid', gap: 12,
                gridTemplateColumns:'repeat(auto-fill, minmax(220px, 1fr))',
              }}>
                {list.map(it => (
                  <ItemCard key={it.sku} item={it} onAdd={actions.addItem} showImage={ui.showImages} lineCount={lineByCat[it.sku] || 0} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Right cart */}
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

function EmptyResults({ q }) {
  return (
    <div style={{ padding:'48px 24px', textAlign:'center', color:'var(--ink-4)' }}>
      <Icon name="search" size={36} stroke={1.4} />
      <div style={{ fontWeight: 700, color:'var(--ink-2)', marginTop: 12 }}>No items match "{q}"</div>
      <div style={{ fontSize: 13, marginTop: 4 }}>找不到相关商品。Try a different keyword or SKU.</div>
    </div>
  );
}

Object.assign(window, { VariationClassic });
