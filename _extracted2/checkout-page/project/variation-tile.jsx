// variation-tile.jsx — V4: Color-coded dense tile grid (no images, restaurant POS style).
// 5-6 columns of color tiles by category, big bilingual text, hyper-fast scanning.

function VariationTile({ ui, state, actions }) {
  const [activeCat, setActiveCat] = useState('events');
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    let arr = activeCat === 'all' ? ITEMS : ITEMS.filter(i => i.cat === activeCat);
    return searchItems(arr, query);
  }, [activeCat, query]);

  const lineByCat = useMemo(() => {
    const m = {};
    state.cart.forEach(r => { m[r.sku] = (m[r.sku] || 0) + r.qty; });
    return m;
  }, [state.cart]);

  return (
    <div style={{ display:'flex', flex: 1, minHeight: 0 }}>
      {/* Left fat category rail */}
      <aside style={{
        width: 168, flexShrink: 0, background:'var(--card)',
        borderRight:'1px solid var(--line)',
        display:'flex', flexDirection:'column', padding: 12, gap: 8, overflow:'auto',
      }}>
        {CATS.map(c => {
          const isActive = activeCat === c.id;
          const count = c.id === 'all' ? ITEMS.length : ITEMS.filter(i => i.cat === c.id).length;
          const tone = catTone(c.id);
          return (
            <button key={c.id} onClick={() => setActiveCat(c.id)} className="focus-ring btn-press" style={{
              height: 88, padding:'10px 12px', borderRadius: 14, textAlign:'left',
              border:'1px solid ' + (isActive ? tone.border : 'var(--line)'),
              background: isActive ? tone.bg : '#fff',
              color: isActive ? tone.ink : 'var(--ink)',
              cursor:'pointer',
              display:'flex', flexDirection:'column', justifyContent:'space-between',
              boxShadow: isActive ? '0 4px 0 ' + tone.border : 'none',
            }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <Icon name={catGlyph[c.id]} size={22} />
                <span style={{
                  fontSize: 11, fontWeight: 800, padding:'2px 7px', borderRadius: 999,
                  background: isActive ? 'rgba(255,255,255,.7)' : 'var(--surface)',
                  color: isActive ? tone.ink : 'var(--ink-3)',
                }} className="num">{count}</span>
              </div>
              <div style={{ lineHeight: 1.1 }}>
                <div style={{ fontWeight: 800, fontSize: 14 }}>{c.en}</div>
                <div style={{ fontSize: 12, opacity: .7, marginTop: 2 }}>{c.zh}</div>
              </div>
            </button>
          );
        })}
      </aside>

      {/* Center: tile grid */}
      <div style={{ flex: 1, display:'flex', flexDirection:'column', minWidth: 0 }}>
        <header style={{
          padding:'12px 22px', borderBottom:'1px solid var(--line)',
          display:'grid', gridTemplateColumns:'1fr auto', gap: 12, alignItems:'center', background:'var(--card)',
        }}>
          <div>
            <Bi en={categoryOf(activeCat).en} zh={categoryOf(activeCat).zh} dir="row" enClass="" style={{ fontSize: 18, fontWeight: 800 }} />
            <div style={{ fontSize: 12, color:'var(--ink-3)', marginTop: 2 }}>{filtered.length} items · tap to add</div>
          </div>
          <div style={{ position:'relative' }}>
            <Icon name="search" size={16} style={{ position:'absolute', left: 12, top: '50%', transform:'translateY(-50%)', color:'var(--ink-4)' }} />
            <input placeholder="Search · 搜索"
              value={query} onChange={e => setQuery(e.target.value)} className="focus-ring"
              style={{ width: 320, height: 40, padding:'0 14px 0 36px', borderRadius: 10,
                       border:'1px solid var(--line-2)', background: 'var(--surface)', fontSize: 14 }} />
          </div>
        </header>

        <div className="scroll" style={{ flex: 1, overflowY:'auto', padding: 14, minHeight: 0 }}>
          {filtered.length === 0 ? <EmptyResults q={query} /> : (
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(160px, 1fr))', gap: 10 }}>
              {filtered.map(it => (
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

function catTone(id) {
  switch (id) {
    case 'events':  return { bg:'#FBEEDB', border:'#D9A85B', ink:'#5A3D0E' };
    case 'lamp':    return { bg:'#F6E9D6', border:'#C9923D', ink:'#5A3D0E' };
    case 'items':   return { bg:'#E5F0E9', border:'#2D7A4F', ink:'#1F5D3A' };
    case 'fund':    return { bg:'#E0EBF5', border:'#3D6FA8', ink:'#1E3F66' };
    case 'funeral': return { bg:'#EAE6F2', border:'#7257A8', ink:'#3F2E66' };
    case 'all':
    default:        return { bg:'var(--primary-soft)', border:'var(--primary)', ink:'var(--primary-deep)' };
  }
}

function ColorTile({ item, onAdd, count }) {
  const tone = catTone(item.cat);
  return (
    <button onClick={() => onAdd(item)} className="focus-ring btn-press" style={{
      textAlign:'left', cursor:'pointer',
      background:'#fff', border:'1px solid var(--line)', borderTop:'4px solid ' + tone.border,
      borderRadius: 14, padding:'14px 14px 12px', minHeight: 116, position:'relative',
      display:'flex', flexDirection:'column', justifyContent:'space-between',
      transition:'border-color .12s ease, transform .08s ease',
    }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = tone.border; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--line)'; e.currentTarget.style.borderTopColor = tone.border; }}
    >
      <div>
        <div style={{ fontSize: 16, fontWeight: 800, lineHeight: 1.15 }}>{item.zh}</div>
        <div style={{ fontSize: 11.5, color:'var(--ink-3)', marginTop: 3, lineHeight: 1.25 }}>{item.en}</div>
      </div>
      <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginTop: 10 }}>
        <div className="money" style={{ fontWeight: 800, fontSize: 17, color: tone.ink }}>{fmtMoney(item.price)}</div>
        {item.dedication && item.dedication !== 'none' && (
          <span style={{ fontSize: 10, fontWeight: 800, color: 'var(--accent)', display:'inline-flex', alignItems:'center', gap: 3 }}>
            <Icon name="user" size={10} /> DED
          </span>
        )}
      </div>
      {count > 0 && (
        <span style={{
          position:'absolute', top: 6, right: 8,
          minWidth: 22, height: 22, padding:'0 6px',
          borderRadius: 999, background:'var(--primary)', color:'#fff',
          fontSize: 11, fontWeight: 800, display:'inline-flex', alignItems:'center', justifyContent:'center',
        }}>{count}</span>
      )}
    </button>
  );
}

Object.assign(window, { VariationTile, catTone, ColorTile });
