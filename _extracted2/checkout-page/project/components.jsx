// components.jsx — shared primitives: Bilingual, Pill, Btn, Modal, Field, Sidebar, Cart, etc.

const { useState, useEffect, useRef, useMemo, useCallback } = React;

// Bilingual text helper — always shows both English + Chinese
function Bi({ en, zh, dir = 'col', className = '', enClass = '', zhClass = '', style }) {
  if (dir === 'row') {
    return (
      <span className={className} style={{ display:'inline-flex', alignItems:'baseline', gap:8, ...style }}>
        <span className={enClass}>{en}</span>
        <span className={zhClass} style={{ opacity: .7 }}>{zh}</span>
      </span>
    );
  }
  return (
    <span className={className} style={{ display:'flex', flexDirection:'column', lineHeight: 1.15, ...style }}>
      <span className={enClass}>{en}</span>
      <span className={zhClass} style={{ opacity: .65, fontSize:'.82em', marginTop: 2 }}>{zh}</span>
    </span>
  );
}

// SVG icon set — minimal, single-color, 24x24
function Icon({ name, size = 20, stroke = 1.8, style }) {
  const props = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round', style };
  switch (name) {
    case 'search': return (<svg {...props}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>);
    case 'cart':   return (<svg {...props}><path d="M3 4h2l2.4 12.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.5L22 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>);
    case 'plus':   return (<svg {...props}><path d="M12 5v14M5 12h14"/></svg>);
    case 'minus':  return (<svg {...props}><path d="M5 12h14"/></svg>);
    case 'x':      return (<svg {...props}><path d="m6 6 12 12M18 6 6 18"/></svg>);
    case 'check':  return (<svg {...props}><path d="m4 12 5 5L20 6"/></svg>);
    case 'arrow':  return (<svg {...props}><path d="M5 12h14m-5-5 5 5-5 5"/></svg>);
    case 'back':   return (<svg {...props}><path d="M19 12H5m5 5-5-5 5-5"/></svg>);
    case 'pause':  return (<svg {...props}><path d="M9 5v14M15 5v14"/></svg>);
    case 'card':   return (<svg {...props}><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/></svg>);
    case 'cash':   return (<svg {...props}><rect x="3" y="6" width="18" height="13" rx="2"/><circle cx="12" cy="12.5" r="3"/></svg>);
    case 'qr':     return (<svg {...props}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM21 14v7M14 21h7M17 17h4"/></svg>);
    case 'user':   return (<svg {...props}><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>);
    case 'users':  return (<svg {...props}><circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0"/><path d="M16 4a3.5 3.5 0 0 1 0 7M22 20a7 7 0 0 0-5-6.7"/></svg>);
    case 'tag':    return (<svg {...props}><path d="M3 12V4h8l10 10-8 8L3 12Z"/><circle cx="8" cy="8" r="1.5"/></svg>);
    case 'split':  return (<svg {...props}><path d="M5 4v4l5 5v7M19 4v4l-5 5"/></svg>);
    case 'receipt':return (<svg {...props}><path d="M5 3v18l3-2 3 2 3-2 3 2 3-2V3l-3 2-3-2-3 2-3-2-3 2Z"/><path d="M9 9h6M9 13h6M9 17h3"/></svg>);
    case 'menu':   return (<svg {...props}><path d="M4 6h16M4 12h16M4 18h16"/></svg>);
    case 'history':return (<svg {...props}><path d="M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5"/><path d="M12 7v5l3 2"/></svg>);
    case 'kbd':    return (<svg {...props}><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/></svg>);
    case 'lamp':   return (<svg {...props}><path d="M9 3h6l-1 7h-4Zm3 7v6m-4 4h8"/></svg>);
    case 'temple': return (<svg {...props}><path d="M3 10 12 4l9 6"/><path d="M5 10v9h14v-9M9 19v-5h6v5"/></svg>);
    case 'flame':  return (<svg {...props}><path d="M12 3c1 4 5 5 5 9a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3-1-3 0-6 1-8Z"/></svg>);
    case 'gift':   return (<svg {...props}><rect x="3" y="8" width="18" height="13" rx="1"/><path d="M3 12h18M12 8v13M8 8a2.5 2.5 0 1 1 0-5c2 0 4 5 4 5s-2 0-4 0ZM16 8a2.5 2.5 0 1 0 0-5c-2 0-4 5-4 5s2 0 4 0Z"/></svg>);
    case 'book':   return (<svg {...props}><path d="M4 5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 0-2 2V5Z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>);
    case 'urn':    return (<svg {...props}><path d="M8 3h8l-1 4H9Z"/><path d="M6 7h12l-1 5a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4Z"/><path d="M9 16v5h6v-5"/></svg>);
    case 'sparkle':return (<svg {...props}><path d="M12 3v18M3 12h18M6 6l12 12M18 6 6 18"/></svg>);
    case 'pin':    return (<svg {...props}><path d="M12 22v-7M8 4h8l-1 6 3 3H6l3-3Z"/></svg>);
    case 'star':   return (<svg {...props}><path d="m12 3 2.7 5.7L21 9.6l-4.5 4.4L17.5 21 12 17.7 6.5 21l1-7L3 9.6l6.3-.9Z"/></svg>);
    case 'trash':  return (<svg {...props}><path d="M5 7h14M10 11v6M14 11v6"/><path d="M6 7v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7M9 7V4h6v3"/></svg>);
    case 'discount':return(<svg {...props}><path d="M9 9h.01M15 15h.01"/><path d="m6 18 12-12"/><path d="M5 9.5C5 6.5 7 5 9.5 5L12 3l2.5 2c2.5 0 4.5 1.5 4.5 4.5L21 12l-2 2.5c0 3-2 4.5-4.5 4.5L12 21l-2.5-2C7 19 5 17.5 5 14.5L3 12Z"/></svg>);
    default: return null;
  }
}

const catGlyph = {
  all:'sparkle', events:'flame', lamp:'lamp', items:'gift', fund:'temple', funeral:'urn'
};

// Generic button — touch friendly
function Btn({ children, kind='ghost', size='md', wide, icon, iconRight, onClick, disabled, style, className='', title }) {
  const sizes = {
    sm: { h: 36, pad: '0 14px', fs: 13, gap: 6, r: 8 },
    md: { h: 48, pad: '0 18px', fs: 15, gap: 8, r: 10 },
    lg: { h: 60, pad: '0 22px', fs: 17, gap: 10, r: 12 },
    xl: { h: 72, pad: '0 26px', fs: 20, gap: 12, r: 14 },
  };
  const s = sizes[size];
  const kinds = {
    primary: { background:'var(--primary)', color:'#fff', border:'1px solid var(--primary-deep)', fontWeight:700 },
    deep:    { background:'var(--primary-deep)', color:'#fff', border:'1px solid var(--primary-deep)', fontWeight:700 },
    accent:  { background:'var(--accent)', color:'#fff', border:'1px solid #A87825', fontWeight:700 },
    soft:    { background:'var(--primary-soft)', color:'var(--primary-deep)', border:'1px solid transparent', fontWeight:600 },
    danger:  { background:'#fff', color:'var(--danger)', border:'1px solid #EAC5C2', fontWeight:600 },
    ghost:   { background:'#fff', color:'var(--ink)', border:'1px solid var(--line)', fontWeight:600 },
    bare:    { background:'transparent', color:'var(--ink)', border:'1px solid transparent', fontWeight:600 },
  };
  const k = kinds[kind] || kinds.ghost;
  return (
    <button
      onClick={onClick} disabled={disabled} title={title}
      className={"btn-press focus-ring " + className}
      style={{
        height: s.h, padding: s.pad, fontSize: s.fs, gap: s.gap,
        borderRadius: s.r,
        display:'inline-flex', alignItems:'center', justifyContent:'center',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? .5 : 1,
        width: wide ? '100%' : undefined,
        transition: 'transform .06s ease, background .14s ease, box-shadow .14s ease',
        ...k, ...style,
      }}
    >
      {icon && <Icon name={icon} size={s.fs + 4} />}
      <span>{children}</span>
      {iconRight && <Icon name={iconRight} size={s.fs + 4} />}
    </button>
  );
}

// Keyboard shortcut chip
function Kbd({ children, style }) {
  return (
    <span className="mono" style={{
      display:'inline-flex', alignItems:'center', justifyContent:'center',
      minWidth: 22, height: 22, padding:'0 6px',
      border:'1px solid var(--line-2)', borderBottom:'2px solid var(--line-2)',
      borderRadius: 6, background: '#fff', color: 'var(--ink-2)',
      fontSize: 11, fontWeight: 600,
      ...style,
    }}>{children}</span>
  );
}

// Modal shell
function Modal({ open, onClose, children, width=560, title, subtitle, footer, hideClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = e => { if (e.key === 'Escape' && !hideClose) onClose && onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, hideClose]);
  if (!open) return null;
  return (
    <div onClick={onClose} style={{
      position:'fixed', inset:0, background:'rgba(20,32,26,.45)',
      display:'flex', alignItems:'center', justifyContent:'center',
      zIndex: 90, animation: 'pop-in .14s ease',
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background:'var(--card)', borderRadius: 'var(--radius-lg)',
        width, maxWidth: 'calc(100vw - 32px)', maxHeight: 'calc(100vh - 64px)',
        boxShadow:'var(--shadow-lg)', display:'flex', flexDirection:'column',
        animation:'slide-up .18s ease',
      }}>
        {(title || !hideClose) && (
          <header style={{ padding:'22px 24px 0', display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:16 }}>
            <div>
              {title && <div style={{ fontSize: 22, fontWeight: 800, letterSpacing:'-.01em' }}>{title}</div>}
              {subtitle && <div style={{ fontSize: 14, color:'var(--ink-3)', marginTop: 4 }}>{subtitle}</div>}
            </div>
            {!hideClose && (
              <button onClick={onClose} aria-label="Close" className="focus-ring" style={{
                width: 36, height: 36, borderRadius: 10, border:'1px solid var(--line)',
                background:'#fff', cursor:'pointer', display:'inline-flex', alignItems:'center', justifyContent:'center',
              }}><Icon name="x" /></button>
            )}
          </header>
        )}
        <div className="scroll" style={{ padding:'18px 24px 22px', overflow:'auto' }}>
          {children}
        </div>
        {footer && (
          <footer style={{ borderTop:'1px solid var(--line)', padding:'14px 20px', display:'flex', gap:10, justifyContent:'flex-end' }}>
            {footer}
          </footer>
        )}
      </div>
    </div>
  );
}

// Form field
function Field({ label, hint, children, style }) {
  return (
    <label style={{ display:'block', ...style }}>
      <div style={{ fontSize: 13, fontWeight: 600, color:'var(--ink-2)', marginBottom: 6 }}>{label}</div>
      {children}
      {hint && <div style={{ fontSize: 12, color:'var(--ink-3)', marginTop: 6 }}>{hint}</div>}
    </label>
  );
}
function TextInput(props) {
  return (
    <input {...props}
      className={"focus-ring " + (props.className || '')}
      style={{
        width:'100%', height: 48, padding:'0 14px', borderRadius: 10,
        border:'1px solid var(--line-2)', background:'#fff', fontSize: 16,
        ...(props.style || {}),
      }}
    />
  );
}

// Cart item row — used by RightCart and others
function CartRow({ row, onQty, onRemove, onTapDed }) {
  return (
    <div style={{
      display:'grid', gridTemplateColumns:'1fr auto', gap: 8,
      padding:'12px 12px', borderRadius: 12,
      background:'var(--card)', border:'1px solid var(--line)',
      animation:'slide-up .18s ease',
    }}>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 14, lineHeight: 1.2, marginBottom: 2 }}>{row.zh}</div>
        <div style={{ fontSize: 12, color:'var(--ink-3)', lineHeight: 1.2 }}>{row.en}</div>
        {row.dedication && row.dedication !== 'none' && (
          <button onClick={() => onTapDed && onTapDed(row)} className="focus-ring" style={{
            marginTop: 6, fontSize: 11.5, fontWeight: 600,
            color: row.dedicateTo ? 'var(--primary-deep)' : 'var(--accent)',
            background: row.dedicateTo ? 'var(--primary-soft)' : 'var(--accent-soft)',
            padding:'3px 8px', borderRadius: 999, border:'none', cursor:'pointer',
            display:'inline-flex', alignItems:'center', gap: 4,
          }}>
            <Icon name="user" size={12} />
            {row.dedicateTo ? row.dedicateTo : <span>Add devotee · 添加信众</span>}
          </button>
        )}
      </div>
      <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap: 6 }}>
        <div className="money" style={{ fontWeight: 700, fontSize: 14 }}>{fmtMoney(row.price * row.qty)}</div>
        <div style={{ display:'inline-flex', alignItems:'center', border:'1px solid var(--line)', borderRadius: 999, overflow:'hidden' }}>
          <button onClick={() => onQty(row, row.qty - 1)} className="focus-ring" style={{
            width: 28, height: 28, border:'none', background:'#fff', cursor:'pointer',
            display:'inline-flex', alignItems:'center', justifyContent:'center',
          }}><Icon name="minus" size={14} /></button>
          <div className="num" style={{ minWidth: 28, textAlign:'center', fontWeight: 700, fontSize: 13 }}>{row.qty}</div>
          <button onClick={() => onQty(row, row.qty + 1)} className="focus-ring" style={{
            width: 28, height: 28, border:'none', background:'#fff', cursor:'pointer',
            display:'inline-flex', alignItems:'center', justifyContent:'center',
          }}><Icon name="plus" size={14} /></button>
        </div>
        <button onClick={() => onRemove(row)} className="focus-ring" style={{
          fontSize: 11, color:'var(--ink-4)', border:'none', background:'transparent', cursor:'pointer',
        }}>Remove</button>
      </div>
    </div>
  );
}

// Right cart panel (used by classic, search, festival)
function RightCart({ cart, totals, onQty, onRemove, onTapDed, onCheckout, onHold, onDiscount, onCoupon, onSplit, onClear, customer }) {
  const empty = cart.length === 0;
  return (
    <aside style={{
      width: 380, flexShrink: 0,
      background:'var(--surface-2)', borderLeft:'1px solid var(--line)',
      display:'flex', flexDirection:'column', minHeight: 0,
    }}>
      <header style={{ padding:'18px 20px 12px', borderBottom:'1px solid var(--line)' }}>
        <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
          <div>
            <div style={{ fontWeight:800, fontSize:16, letterSpacing:'-.01em' }}>Order Details</div>
            <div style={{ fontSize:12, color:'var(--ink-3)', marginTop:2 }}>订单详情 · {cart.length} items</div>
          </div>
          {!empty && (
            <button onClick={onClear} className="focus-ring" style={{
              fontSize: 12, color:'var(--ink-3)', border:'none', background:'transparent', cursor:'pointer',
            }}>Clear all</button>
          )}
        </div>
      </header>

      <div className="scroll" style={{ flex: 1, overflowY:'auto', padding:'12px 16px', display:'flex', flexDirection:'column', gap: 8, minHeight: 0 }}>
        {empty ? (
          <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center', padding:'48px 16px', color:'var(--ink-4)' }}>
            <div style={{
              width: 56, height: 56, borderRadius: 999, background:'var(--surface)',
              display:'inline-flex', alignItems:'center', justifyContent:'center',
              border:'1px solid var(--line)', marginBottom: 12,
            }}><Icon name="cart" size={24} /></div>
            <div style={{ fontWeight: 700, color:'var(--ink-2)' }}>No items yet</div>
            <div style={{ fontSize: 12, marginTop: 4 }}>Tap items on the left to add them.<br/>左侧点选商品加入订单。</div>
          </div>
        ) : cart.map(row => (
          <CartRow key={row.lineId} row={row} onQty={onQty} onRemove={onRemove} onTapDed={onTapDed} />
        ))}
      </div>

      {/* Quick action chips */}
      {!empty && (
        <div style={{ padding:'10px 14px 0', display:'flex', flexWrap:'wrap', gap:6 }}>
          <ChipBtn icon="discount" onClick={onDiscount} label="Discount" zh="折扣" active={totals.discount > 0} />
          <ChipBtn icon="tag"      onClick={onCoupon}   label="Coupon"   zh="优惠券" active={!!totals.coupon} />
          <ChipBtn icon="split"    onClick={onSplit}    label="Split"    zh="分单" />
          <ChipBtn icon="user"     onClick={() => onTapDed(null)} label="Devotee" zh="信众" active={!!customer} />
        </div>
      )}

      <div style={{ padding:'14px 20px 16px', borderTop:'1px solid var(--line)' }}>
        <div style={{ display:'flex', flexDirection:'column', gap: 6, marginBottom: 12 }}>
          <SumRow k="Sub Total"  zh="小计" v={fmtMoney(totals.sub)} />
          {totals.discount > 0 && <SumRow k="Discount" zh="折扣" v={'-' + fmtMoney(totals.discount)} accent />}
          {totals.coupon && <SumRow k={`Coupon · ${totals.coupon}`} zh="优惠券" v={'-' + fmtMoney(totals.couponAmt)} accent />}
          <SumRow k="Tax (GST 9%)" zh="税" v={fmtMoney(totals.tax)} />
        </div>
        <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom: 14 }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 22, letterSpacing:'-.02em' }}>Total</div>
            <div style={{ fontSize: 12, color:'var(--ink-3)' }}>总计</div>
          </div>
          <div className="money" style={{ fontWeight: 800, fontSize: 30, letterSpacing:'-.02em' }}>{fmtMoney(totals.total)}</div>
        </div>
        <Btn kind="primary" size="xl" wide icon="arrow" iconRight={null} onClick={onCheckout} disabled={empty}>
          <span style={{ display:'flex', flexDirection:'column', alignItems:'flex-start' }}>
            <span style={{ fontSize: 17, fontWeight:800 }}>Checkout</span>
            <span style={{ fontSize: 12, fontWeight: 600, opacity: .85 }}>结账 · F8</span>
          </span>
        </Btn>
        <div style={{ height: 8 }} />
        <Btn kind="soft" size="lg" wide icon="pause" onClick={onHold} disabled={empty}>
          Hold Order · 挂单
        </Btn>
      </div>
    </aside>
  );
}

function SumRow({ k, zh, v, accent }) {
  return (
    <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
      <div style={{ fontSize: 13, color:'var(--ink-2)' }}>
        {k} <span style={{ color:'var(--ink-4)', fontSize: 12 }}>· {zh}</span>
      </div>
      <div className="money" style={{ fontSize: 14, fontWeight: 700, color: accent ? 'var(--accent)' : 'var(--ink)' }}>{v}</div>
    </div>
  );
}

function ChipBtn({ icon, label, zh, onClick, active }) {
  return (
    <button onClick={onClick} className="focus-ring" style={{
      flex: 1, minWidth: 'calc(50% - 4px)',
      height: 36, borderRadius: 10,
      background: active ? 'var(--primary-soft)' : '#fff',
      border:'1px solid ' + (active ? 'var(--primary)' : 'var(--line)'),
      display:'inline-flex', alignItems:'center', justifyContent:'center', gap: 6,
      cursor:'pointer', fontWeight: 600, fontSize: 12,
      color: active ? 'var(--primary-deep)' : 'var(--ink-2)',
    }}>
      <Icon name={icon} size={14} />
      <span>{label} · {zh}</span>
    </button>
  );
}

// Vertical app rail (left side) — common across variations
function AppRail({ active, onSelect, heldCount }) {
  const items = [
    { id: 'home',    icon: 'temple',  label: 'Home' },
    { id: 'pos',     icon: 'cart',    label: 'POS' },
    { id: 'history', icon: 'history', label: 'History' },
    { id: 'held',    icon: 'pause',   label: 'Held', badge: heldCount || null },
    { id: 'menu',    icon: 'menu',    label: 'Menu' },
  ];
  return (
    <nav style={{
      width: 64, flexShrink: 0, background:'var(--card)',
      borderRight:'1px solid var(--line)',
      display:'flex', flexDirection:'column', alignItems:'center',
      padding:'14px 0', gap: 6,
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 10,
        background:'linear-gradient(135deg, var(--primary), var(--primary-deep))',
        color:'#fff', display:'inline-flex', alignItems:'center', justifyContent:'center',
        fontSize: 18, marginBottom: 8,
      }}>☸</div>
      {items.map(i => (
        <button key={i.id} onClick={() => onSelect && onSelect(i.id)} title={i.label} className="focus-ring" style={{
          width: 44, height: 44, borderRadius: 12, border:'none', cursor:'pointer',
          background: active === i.id ? 'var(--primary-soft)' : 'transparent',
          color: active === i.id ? 'var(--primary-deep)' : 'var(--ink-3)',
          display:'inline-flex', alignItems:'center', justifyContent:'center',
          position:'relative',
        }}>
          <Icon name={i.icon} size={20} />
          {i.badge && (
            <span style={{
              position:'absolute', top: 4, right: 4,
              minWidth: 16, height: 16, padding:'0 4px',
              borderRadius: 999, background:'var(--accent)', color:'#fff',
              fontSize: 10, fontWeight: 800, display:'inline-flex', alignItems:'center', justifyContent:'center',
            }}>{i.badge}</span>
          )}
        </button>
      ))}
      <div style={{ flex: 1 }} />
      <button title="Cashier" className="focus-ring" style={{
        width: 36, height: 36, borderRadius: 999, border:'none', cursor:'pointer',
        background: 'var(--surface)', color: 'var(--ink-2)', fontWeight: 800,
      }}>SL</button>
    </nav>
  );
}

// Item card (image variant) — used in classic/search
function ItemCard({ item, onAdd, showImage = true, lineCount = 0 }) {
  return (
    <button onClick={() => onAdd(item)} className="focus-ring btn-press" style={{
      textAlign:'left', cursor:'pointer',
      background:'var(--card)', border:'1px solid var(--line)',
      borderRadius: 14, padding: 0, overflow:'hidden',
      display:'flex', flexDirection:'column',
      transition:'transform .08s ease, box-shadow .12s ease, border-color .12s ease',
      position:'relative',
    }}
    onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow)'; e.currentTarget.style.borderColor = 'var(--primary)'; }}
    onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'var(--line)'; }}
    >
      {showImage && (
        <div style={{
          aspectRatio: '4 / 2.4', background: 'var(--surface)',
          borderBottom:'1px solid var(--line)',
          display:'flex', alignItems:'center', justifyContent:'center',
          position:'relative',
        }}>
          <Icon name={catGlyph[item.cat] || 'sparkle'} size={36} stroke={1.4} style={{ color: 'var(--ink-4)' }} />
          {item.dedication && item.dedication !== 'none' && (
            <span style={{
              position:'absolute', top: 8, left: 8,
              fontSize: 10, fontWeight: 700, color:'var(--accent)',
              background: 'var(--accent-soft)', padding:'2px 7px', borderRadius: 999,
              display:'inline-flex', alignItems:'center', gap: 4,
            }}><Icon name="user" size={10} /> Dedication</span>
          )}
        </div>
      )}
      <div style={{ padding: showImage ? '10px 12px 12px' : '14px 14px', flex: 1 }}>
        <div style={{ fontSize: 14.5, fontWeight: 700, lineHeight: 1.2 }}>{item.zh}</div>
        <div style={{ fontSize: 11.5, color:'var(--ink-3)', marginTop: 2, lineHeight: 1.2,
                      overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{item.en}</div>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop: 10 }}>
          <div className="money" style={{ fontWeight: 800, fontSize: 16, color:'var(--primary-deep)' }}>{fmtMoney(item.price)}</div>
          <div style={{
            width: 32, height: 32, borderRadius: 999,
            background:'var(--primary)', color:'#fff',
            display:'inline-flex', alignItems:'center', justifyContent:'center',
          }}><Icon name="plus" size={16} stroke={2.4} /></div>
        </div>
      </div>
      {lineCount > 0 && (
        <span style={{
          position:'absolute', top: 8, right: 8,
          minWidth: 22, height: 22, padding:'0 6px',
          borderRadius: 999, background:'var(--primary)', color:'#fff',
          fontSize: 11, fontWeight: 800, display:'inline-flex', alignItems:'center', justifyContent:'center',
          animation: 'pop-in .14s ease',
        }}>{lineCount}</span>
      )}
    </button>
  );
}

Object.assign(window, {
  Bi, Icon, catGlyph, Btn, Kbd, Modal, Field, TextInput,
  CartRow, RightCart, SumRow, ChipBtn, AppRail, ItemCard,
});
