// variation-festival.jsx — V5: Festival mode. One-tap "today's offering" hero + chip rows.
// Optimized for festival days where 80% of customers want the same thing.

function VariationFestival({ ui, state, actions }) {
  const featured = useMemo(() => ITEMS.find(i => i.sku === '2BEAF0007') || ITEMS[0], []);
  const popular = useMemo(() => popularItems(), []);
  const [activeCat, setActiveCat] = useState('all');
  const [query, setQuery] = useState('');

  const lineByCat = useMemo(() => {
    const m = {};
    state.cart.forEach(r => { m[r.sku] = (m[r.sku] || 0) + r.qty; });
    return m;
  }, [state.cart]);

  const others = useMemo(() => {
    let arr = activeCat === 'all' ? ITEMS : ITEMS.filter(i => i.cat === activeCat);
    if (query) arr = searchItems(arr, query);
    return arr.filter(i => i.sku !== featured.sku && !popular.find(p => p.sku === i.sku));
  }, [activeCat, query, featured, popular]);

  return (
    <div style={{ display:'flex', flex: 1, minHeight: 0 }}>
      <div style={{ flex: 1, display:'flex', flexDirection:'column', minWidth: 0 }}>
        {/* Festival banner + featured */}
        <div style={{
          padding:'16px 22px',
          background: 'linear-gradient(135deg, var(--primary), var(--primary-deep))',
          color:'#fff', position:'relative', overflow:'hidden',
        }}>
          <div style={{ position:'absolute', top:-30, right:-30, width: 200, height: 200, opacity: .12,
            background:'radial-gradient(circle, #fff, transparent)' }} />
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap: 24, position:'relative' }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, letterSpacing:'.18em', textTransform:'uppercase', opacity: .85 }}>
                ◆ Today · 今日 · 农历七月卅
              </div>
              <div style={{ fontSize: 24, fontWeight: 800, marginTop: 4, letterSpacing:'-.02em' }}>
                Di Zang Bodhisattva Birthday <span style={{ opacity: .7, fontWeight: 600, fontSize: 18 }}>地藏菩萨圣诞</span>
              </div>
              <div style={{ fontSize: 13, opacity: .8, marginTop: 4 }}>Festival mode active · all customers default to today's ceremony</div>
            </div>
            <button onClick={() => { actions.addItem(featured); }} className="focus-ring btn-press" style={{
              padding:'14px 22px', borderRadius: 14, border:'2px solid #fff',
              background:'#fff', color:'var(--primary-deep)',
              fontWeight: 800, fontSize: 16, cursor:'pointer',
              display:'inline-flex', alignItems:'center', gap: 12,
            }}>
              <span style={{ display:'flex', flexDirection:'column', alignItems:'flex-start', lineHeight: 1.1 }}>
                <span>+ Add 1×</span>
                <span style={{ fontSize: 11, fontWeight: 600, opacity: .7 }}>{fmtMoney(featured.price)} · F2</span>
              </span>
              <Icon name="arrow" size={18} />
            </button>
          </div>
        </div>

        {/* Quick-add chips: popular */}
        <div style={{ padding:'16px 22px 10px', borderBottom:'1px solid var(--line)' }}>
          <div style={{ display:'flex', alignItems:'baseline', gap: 10, marginBottom: 10 }}>
            <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase', color:'var(--accent)' }}>★ Quick add</span>
            <span style={{ fontSize: 12, color:'var(--ink-3)' }}>快速添加 · most-ordered today</span>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(220px, 1fr))', gap: 10 }}>
            {popular.map(it => (
              <button key={it.sku} onClick={() => actions.addItem(it)} className="focus-ring btn-press" style={{
                textAlign:'left', cursor:'pointer',
                background:'var(--accent-soft)', border:'1px solid #E8C880',
                borderRadius: 14, padding:'12px 14px', position:'relative',
                display:'flex', alignItems:'center', gap: 12,
              }}>
                <Icon name={catGlyph[it.cat]} size={22} style={{ color:'var(--accent)', flexShrink:0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 800, lineHeight: 1.15,
                    overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{it.zh}</div>
                  <div style={{ fontSize: 11, color:'var(--ink-3)', lineHeight: 1.2,
                    overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{it.en}</div>
                </div>
                <div className="money" style={{ fontWeight: 800, fontSize: 14, color:'#5A3D0E' }}>{fmtMoney(it.price)}</div>
                {(lineByCat[it.sku] || 0) > 0 && (
                  <span style={{
                    position:'absolute', top: -6, right: -6, minWidth: 20, height: 20, padding:'0 5px',
                    borderRadius: 999, background:'var(--primary)', color:'#fff', fontSize: 11, fontWeight: 800,
                    display:'inline-flex', alignItems:'center', justifyContent:'center',
                  }}>{lineByCat[it.sku]}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Browse all (collapsed by default-ish) */}
        <div style={{ padding:'12px 22px 8px', display:'grid', gridTemplateColumns:'1fr auto', gap: 12, alignItems:'center', borderBottom:'1px solid var(--line)' }}>
          <div style={{ display:'flex', gap: 6, overflowX:'auto' }}>
            {CATS.map(c => (
              <button key={c.id} onClick={() => setActiveCat(c.id)} className="focus-ring" style={{
                height: 36, padding:'0 12px', borderRadius: 999, whiteSpace:'nowrap',
                border:'1px solid ' + (activeCat === c.id ? 'var(--primary)' : 'var(--line)'),
                background: activeCat === c.id ? 'var(--primary-soft)' : '#fff',
                color: activeCat === c.id ? 'var(--primary-deep)' : 'var(--ink-2)',
                fontWeight: 600, fontSize: 13, cursor:'pointer',
              }}>{c.en} · {c.zh}</button>
            ))}
          </div>
          <div style={{ position:'relative' }}>
            <Icon name="search" size={14} style={{ position:'absolute', left: 10, top: '50%', transform:'translateY(-50%)', color:'var(--ink-4)' }} />
            <input placeholder="Search…" value={query} onChange={e => setQuery(e.target.value)} className="focus-ring"
              style={{ width: 200, height: 36, padding:'0 12px 0 30px', borderRadius: 999, border:'1px solid var(--line-2)', background:'var(--surface)', fontSize: 13 }} />
          </div>
        </div>

        <div className="scroll" style={{ flex: 1, overflowY:'auto', padding:'14px 22px 22px', minHeight: 0 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase', color:'var(--ink-3)', marginBottom: 10 }}>
            More items · 更多商品
          </div>
          {others.length === 0 ? <EmptyResults q={query} /> : (
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(170px, 1fr))', gap: 10 }}>
              {others.map(it => (
                <ColorTile key={it.sku} item={it} onAdd={actions.addItem} count={lineByCat[it.sku] || 0} />
              ))}
            </div>
          )}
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

Object.assign(window, { VariationFestival });
