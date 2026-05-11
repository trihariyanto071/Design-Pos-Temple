// variation-search.jsx — V2: Command bar / search-first. Massive search dominates.
// Live results, top suggestions, bilingual matches, recent SKUs.

function VariationSearch({ ui, state, actions }) {
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState('all');
  const inputRef = useRef(null);

  useEffect(() => {
    const f = () => inputRef.current && inputRef.current.focus();
    f();
    const t = setInterval(() => { if (document.activeElement === document.body) f(); }, 1000);
    return () => clearInterval(t);
  }, []);

  const lineByCat = useMemo(() => {
    const m = {};
    state.cart.forEach(r => { m[r.sku] = (m[r.sku] || 0) + r.qty; });
    return m;
  }, [state.cart]);

  const filtered = useMemo(() => {
    let arr = activeCat === 'all' ? ITEMS : ITEMS.filter(i => i.cat === activeCat);
    return searchItems(arr, query);
  }, [activeCat, query]);

  // Top result for one-tap enter
  const topResult = filtered[0];

  function onKey(e) {
    if (e.key === 'Enter' && topResult) {
      actions.addItem(topResult);
      setQuery('');
    }
  }

  return (
    <div style={{ display:'flex', flex: 1, minHeight: 0 }}>
      <div style={{ flex: 1, display:'flex', flexDirection:'column', minWidth: 0 }}>
        {/* Hero search */}
        <header style={{
          padding:'18px 28px 14px', borderBottom:'1px solid var(--line)',
          background: 'linear-gradient(180deg, var(--card), var(--surface-2))',
        }}>
          <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom: 12 }}>
            <div>
              <div style={{ fontWeight: 800, fontSize: 22, letterSpacing:'-.015em' }}>Type to find an item</div>
              <div style={{ fontSize: 13, color:'var(--ink-3)' }}>输入关键字或编码快速查找 · supports English, 中文, SKU</div>
            </div>
            <div style={{ display:'flex', gap: 8 }}>
              <Btn icon="history" size="md" onClick={() => actions.gotoHeld()}>Held · 挂单 ({state.held.length})</Btn>
            </div>
          </div>
          <div style={{ position:'relative' }}>
            <Icon name="search" size={22} style={{ position:'absolute', left: 18, top: '50%', transform:'translateY(-50%)', color:'var(--primary)' }} />
            <input
              ref={inputRef}
              placeholder="e.g. lamp, 观音, 2BEAF0001…"
              value={query} onChange={e => setQuery(e.target.value)} onKeyDown={onKey}
              className="focus-ring"
              style={{
                width: '100%', height: 64, padding:'0 18px 0 56px', borderRadius: 16,
                border:'1px solid var(--line-2)', background:'#fff', fontSize: 22, fontWeight: 600,
                boxShadow:'var(--shadow-sm)',
              }}
            />
            <div style={{ position:'absolute', right: 14, top: '50%', transform:'translateY(-50%)', display:'flex', gap: 6, alignItems:'center', color:'var(--ink-4)', fontSize: 12 }}>
              <Kbd>↵</Kbd> add top result
            </div>
          </div>
          {/* Category filter strip */}
          <div style={{ marginTop: 12, display:'flex', gap: 8, overflowX:'auto' }}>
            {CATS.map(c => (
              <button key={c.id} onClick={() => setActiveCat(c.id)} className="focus-ring" style={{
                height: 36, padding:'0 14px', borderRadius: 999,
                border:'1px solid ' + (activeCat === c.id ? 'var(--primary)' : 'var(--line)'),
                background: activeCat === c.id ? 'var(--primary-soft)' : '#fff',
                color: activeCat === c.id ? 'var(--primary-deep)' : 'var(--ink-2)',
                fontWeight: 600, fontSize: 13, cursor:'pointer', whiteSpace:'nowrap',
                display:'inline-flex', alignItems:'center', gap: 6,
              }}>
                <Icon name={catGlyph[c.id]} size={14} />
                {c.en} · {c.zh}
              </button>
            ))}
          </div>
        </header>

        {/* Results — top result hero, then grid */}
        <div className="scroll" style={{ flex: 1, overflowY:'auto', padding:'18px 28px 22px', minHeight: 0 }}>
          {!query && (
            <PopularRow items={popularItems()} onAdd={actions.addItem} lineByCat={lineByCat} showImages={ui.showImages} />
          )}

          {query && topResult && (
            <div style={{ marginBottom: 24 }}>
              <div style={{ display:'flex', alignItems:'baseline', gap: 10, marginBottom: 10 }}>
                <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase', color:'var(--primary)' }}>Top match</span>
                <span style={{ fontSize: 12, color:'var(--ink-3)' }}>Press <Kbd>↵</Kbd> to add</span>
              </div>
              <button onClick={() => { actions.addItem(topResult); setQuery(''); }} className="focus-ring btn-press" style={{
                width:'100%', textAlign:'left',
                background:'#fff', border:'2px solid var(--primary)', borderRadius: 16,
                padding:'18px 20px', cursor:'pointer',
                display:'grid', gridTemplateColumns:'auto 1fr auto', gap: 18, alignItems:'center',
              }}>
                <div style={{
                  width: 58, height: 58, borderRadius: 14,
                  background:'var(--primary-soft)', color:'var(--primary-deep)',
                  display:'inline-flex', alignItems:'center', justifyContent:'center',
                }}><Icon name={catGlyph[topResult.cat]} size={28} /></div>
                <div>
                  <div style={{ fontSize: 19, fontWeight: 800, lineHeight: 1.1 }}>{topResult.zh}</div>
                  <div style={{ fontSize: 14, color:'var(--ink-3)', marginTop: 2 }}>{topResult.en}</div>
                  <div style={{ fontSize: 11, color:'var(--ink-4)', marginTop: 4 }} className="mono">{topResult.sku}</div>
                </div>
                <div style={{ textAlign:'right' }}>
                  <div className="money" style={{ fontWeight: 800, fontSize: 24, color:'var(--primary-deep)' }}>{fmtMoney(topResult.price)}</div>
                  <div style={{ fontSize: 12, color:'var(--ink-3)', marginTop: 4 }}>+ Add to order</div>
                </div>
              </button>
            </div>
          )}

          {query && filtered.length > 1 && (
            <>
              <div style={{ display:'flex', alignItems:'baseline', gap: 10, marginBottom: 10 }}>
                <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase', color:'var(--ink-3)' }}>Other matches · {filtered.length - 1}</span>
              </div>
              <ResultsList list={filtered.slice(1)} onAdd={actions.addItem} lineByCat={lineByCat} />
            </>
          )}

          {!query && (
            <>
              <div style={{ display:'flex', alignItems:'baseline', gap: 10, margin:'24px 0 10px' }}>
                <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase', color:'var(--ink-3)' }}>All items · {filtered.length}</span>
              </div>
              <ResultsList list={filtered} onAdd={actions.addItem} lineByCat={lineByCat} />
            </>
          )}

          {query && filtered.length === 0 && <EmptyResults q={query} />}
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

function PopularRow({ items, onAdd, lineByCat, showImages }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display:'flex', alignItems:'baseline', gap: 10, marginBottom: 12 }}>
        <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase', color:'var(--accent)' }}>★ Popular today</span>
        <span style={{ fontSize: 12, color:'var(--ink-3)' }}>今日热门 · most-ordered</span>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(200px, 1fr))', gap: 10 }}>
        {items.map(it => (
          <ItemCard key={it.sku} item={it} onAdd={onAdd} showImage={showImages} lineCount={lineByCat[it.sku] || 0} />
        ))}
      </div>
    </div>
  );
}

function ResultsList({ list, onAdd, lineByCat }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap: 8 }}>
      {list.map(it => (
        <button key={it.sku} onClick={() => onAdd(it)} className="focus-ring btn-press" style={{
          textAlign:'left', cursor:'pointer',
          background:'#fff', border:'1px solid var(--line)', borderRadius: 12,
          padding:'14px 16px',
          display:'grid', gridTemplateColumns:'auto 1fr auto auto', gap: 14, alignItems:'center',
        }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background:'var(--surface)', color:'var(--ink-3)',
            display:'inline-flex', alignItems:'center', justifyContent:'center',
          }}><Icon name={catGlyph[it.cat]} size={20} /></div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 15, fontWeight: 700 }}>{it.zh} <span style={{ fontWeight: 500, color:'var(--ink-3)', marginLeft: 6 }}>{it.en}</span></div>
            <div style={{ fontSize: 11, color:'var(--ink-4)', marginTop: 2 }} className="mono">{it.sku} · {it.sub}</div>
          </div>
          {it.dedication && it.dedication !== 'none' && (
            <span style={{ fontSize: 11, color:'var(--accent)', fontWeight: 700 }}>· dedication</span>
          )}
          <div style={{ display:'flex', alignItems:'center', gap: 12 }}>
            <div className="money" style={{ fontWeight: 800, fontSize: 16, color:'var(--primary-deep)' }}>{fmtMoney(it.price)}</div>
            <div style={{ width: 32, height: 32, borderRadius: 999, background:'var(--primary)', color:'#fff',
              display:'inline-flex', alignItems:'center', justifyContent:'center' }}>
              <Icon name="plus" size={16} stroke={2.4} />
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

Object.assign(window, { VariationSearch, PopularRow, ResultsList });
