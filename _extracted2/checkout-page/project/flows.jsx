// flows.jsx — Modals and screens for full checkout flow:
// Dedication, Discount, Coupon, Split, Held Orders panel, Payment, Receipt, Shortcuts

const PAYMENT_METHODS = [
  { id: 'cash',    label: 'Cash',         zh: '现金',    icon: 'cash',  hint: 'Open drawer'  },
  { id: 'paynow',  label: 'PayNow QR',    zh: '扫码',    icon: 'qr',    hint: 'Show on screen' },
  { id: 'card',    label: 'Credit Card',  zh: '信用卡',  icon: 'card',  hint: 'Tap or insert' },
  { id: 'nets',    label: 'NETS',         zh: 'NETS',    icon: 'card',  hint: 'EFTPOS' },
];

const COUPONS = [
  { code: 'MEMBER10',  off: .10, label: '10% off · Devotee member' },
  { code: 'STAFF20',   off: .20, label: '20% off · Temple staff' },
  { code: 'SENIOR15',  off: .15, label: '15% off · Senior 65+' },
];

// ---- Dedication modal ----
function DedicationModal({ open, line, onClose, onSave }) {
  const [name, setName] = useState('');
  const [type, setType] = useState('single');
  const [extra, setExtra] = useState('');

  useEffect(() => {
    if (open && line) {
      setName(line.dedicateTo || '');
      setType(line.dedication || 'single');
      setExtra(line.dedicateExtra || '');
    }
  }, [open, line]);

  if (!line) return null;

  return (
    <Modal open={open} onClose={onClose}
      title={<span>Dedication info <span style={{ fontWeight:600, color:'var(--ink-3)', fontSize:16 }}>· 信众资料</span></span>}
      subtitle={<span>{line.zh} · {line.en} · <span className="mono">{line.sku}</span></span>}
      width={520}
      footer={<>
        <Btn kind="ghost" size="md" onClick={onClose}>Skip · 跳过</Btn>
        <Btn kind="primary" size="md" icon="check" onClick={() => onSave({ name, type, extra })} disabled={!name.trim()}>Save · 保存</Btn>
      </>}
    >
      <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
        <Field label="Dedication type · 类型">
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 6 }}>
            {[
              { id:'single', en:'Single', zh:'单名' },
              { id:'family', en:'Family', zh:'阖家' },
              { id:'group',  en:'Group',  zh:'集体' },
              { id:'other',  en:'Other',  zh:'其他' },
            ].map(t => (
              <button key={t.id} onClick={() => setType(t.id)} className="focus-ring" style={{
                height: 56, borderRadius: 10, cursor:'pointer',
                border:'1px solid ' + (type === t.id ? 'var(--primary)' : 'var(--line)'),
                background: type === t.id ? 'var(--primary-soft)' : '#fff',
                color: type === t.id ? 'var(--primary-deep)' : 'var(--ink),',
                fontWeight: 700, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap: 2,
              }}>
                <span style={{ fontSize: 14 }}>{t.en}</span>
                <span style={{ fontSize: 11, opacity: .7 }}>{t.zh}</span>
              </button>
            ))}
          </div>
        </Field>

        <Field label={type === 'family' ? 'Family head · 户主' : type === 'group' ? 'Group name · 集体名称' : 'Devotee name · 信众姓名'}>
          <TextInput autoFocus placeholder={type === 'family' ? 'e.g. Lim Family · 林家' : 'e.g. Lim Wei Ming 林伟明'} value={name} onChange={e => setName(e.target.value)} />
        </Field>

        {(type === 'family' || type === 'group') && (
          <Field label="Members · 成员 (optional)" hint="Separate names with comma · 用逗号分隔多个姓名">
            <TextInput placeholder="林伟明, 林美兰, 林子轩…" value={extra} onChange={e => setExtra(e.target.value)} />
          </Field>
        )}

        {type === 'other' && (
          <Field label="Note · 备注">
            <TextInput placeholder="e.g. 'For all sentient beings · 普为众生'" value={extra} onChange={e => setExtra(e.target.value)} />
          </Field>
        )}

        <div style={{ display:'flex', alignItems:'center', gap: 8, padding:'10px 12px', background:'var(--accent-soft)', borderRadius: 10, fontSize: 12, color:'#5A3D0E' }}>
          <Icon name="user" size={14} /> Will be printed on the dedication tablet · 将印于牌位
        </div>
      </div>
    </Modal>
  );
}

// ---- Discount modal ----
function DiscountModal({ open, onClose, onApply, current = 0 }) {
  const [pct, setPct] = useState(current || 0);
  const presets = [0, 5, 10, 15, 20];
  return (
    <Modal open={open} onClose={onClose} title="Quick discount · 折扣" subtitle="Member, monk, or staff" width={420}
      footer={<>
        <Btn kind="ghost" size="md" onClick={() => { onApply(0); onClose(); }}>Remove</Btn>
        <Btn kind="primary" size="md" icon="check" onClick={() => { onApply(pct); onClose(); }}>Apply {pct}%</Btn>
      </>}
    >
      <div style={{ display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap: 8, marginBottom: 14 }}>
        {presets.map(p => (
          <button key={p} onClick={() => setPct(p)} className="focus-ring" style={{
            height: 56, borderRadius: 10, cursor:'pointer',
            border:'1px solid ' + (pct === p ? 'var(--primary)' : 'var(--line)'),
            background: pct === p ? 'var(--primary-soft)' : '#fff',
            color: pct === p ? 'var(--primary-deep)' : 'var(--ink)',
            fontWeight: 800, fontSize: 16,
          }}>{p}%</button>
        ))}
      </div>
      <Field label="Custom · 自定义">
        <TextInput type="number" min={0} max={100} value={pct} onChange={e => setPct(parseInt(e.target.value || 0))} />
      </Field>
    </Modal>
  );
}

// ---- Coupon modal ----
function CouponModal({ open, onClose, onApply, current }) {
  const [code, setCode] = useState(current || '');
  const valid = COUPONS.find(c => c.code === code.toUpperCase().trim());
  return (
    <Modal open={open} onClose={onClose} title="Apply coupon · 优惠券" width={460}
      footer={<>
        <Btn kind="ghost" size="md" onClick={() => { onApply(null); onClose(); }}>Remove</Btn>
        <Btn kind="primary" size="md" icon="check" onClick={() => { onApply(valid); onClose(); }} disabled={!valid}>Apply</Btn>
      </>}
    >
      <Field label="Coupon code · 优惠码">
        <TextInput autoFocus placeholder="e.g. MEMBER10" value={code} onChange={e => setCode(e.target.value)} style={{ textTransform:'uppercase', letterSpacing: '.05em' }} />
      </Field>
      <div style={{ marginTop: 14, display:'flex', flexDirection:'column', gap: 6 }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing:'.08em', textTransform:'uppercase', color:'var(--ink-3)' }}>Available</div>
        {COUPONS.map(c => (
          <button key={c.code} onClick={() => setCode(c.code)} className="focus-ring" style={{
            display:'flex', alignItems:'center', gap: 12, padding:'10px 12px',
            borderRadius: 10, border:'1px solid ' + (code === c.code ? 'var(--primary)' : 'var(--line)'),
            background: code === c.code ? 'var(--primary-soft)' : '#fff',
            cursor:'pointer', textAlign:'left',
          }}>
            <Icon name="tag" size={16} style={{ color:'var(--accent)' }} />
            <div className="mono" style={{ fontWeight: 800, fontSize: 13, minWidth: 100 }}>{c.code}</div>
            <div style={{ fontSize: 13, color:'var(--ink-2)' }}>{c.label}</div>
          </button>
        ))}
      </div>
      {code && !valid && <div style={{ marginTop: 12, fontSize: 12, color:'var(--danger)' }}>Code not recognized · 无效优惠码</div>}
    </Modal>
  );
}

// ---- Split order modal ----
function SplitModal({ open, onClose, cart, onCommit }) {
  // For each line, pick which devotee bucket it goes into
  const [buckets, setBuckets] = useState(() => ['Devotee A', 'Devotee B']);
  const [assign, setAssign] = useState(() => {
    const m = {}; cart.forEach(l => m[l.lineId] = 0); return m;
  });

  useEffect(() => {
    if (open) {
      setAssign(() => { const m = {}; cart.forEach(l => m[l.lineId] = 0); return m; });
    }
  }, [open, cart]);

  function setBucket(i, name) { setBuckets(b => b.map((x, j) => j === i ? name : x)); }

  const totals = buckets.map((_, i) => {
    const lines = cart.filter(l => assign[l.lineId] === i);
    const sub = lines.reduce((s, l) => s + l.price * l.qty, 0);
    return { lines, sub };
  });

  return (
    <Modal open={open} onClose={onClose} title="Split order · 分单" subtitle="Assign each line to a devotee bucket" width={720}
      footer={<>
        <Btn kind="ghost" size="md" onClick={onClose}>Cancel</Btn>
        <Btn kind="primary" size="md" icon="check" onClick={() => { onCommit(buckets, assign); onClose(); }}>Print {buckets.length} tablets</Btn>
      </>}
    >
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 12, marginBottom: 14 }}>
        {buckets.map((b, i) => (
          <Field key={i} label={`Bucket ${i + 1}`}>
            <TextInput value={b} onChange={e => setBucket(i, e.target.value)} />
          </Field>
        ))}
      </div>
      <Btn kind="ghost" size="sm" icon="plus" onClick={() => setBuckets(b => [...b, `Devotee ${String.fromCharCode(65 + b.length)}`])}>Add bucket</Btn>

      <div style={{ marginTop: 16, border:'1px solid var(--line)', borderRadius: 12, overflow:'hidden' }}>
        <div style={{ display:'grid', gridTemplateColumns:`1.6fr repeat(${buckets.length}, 1fr)`, padding:'10px 12px', background:'var(--surface)', fontSize: 11, fontWeight: 800, letterSpacing:'.06em', textTransform:'uppercase', color:'var(--ink-3)' }}>
          <div>Item</div>
          {buckets.map((b, i) => <div key={i} style={{ textAlign:'center' }}>{b}</div>)}
        </div>
        {cart.map(l => (
          <div key={l.lineId} style={{ display:'grid', gridTemplateColumns:`1.6fr repeat(${buckets.length}, 1fr)`, padding:'10px 12px', borderTop:'1px solid var(--line)', alignItems:'center' }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{l.zh}</div>
              <div style={{ fontSize: 11, color:'var(--ink-3)' }}>{l.en} · {l.qty}× {fmtMoney(l.price)}</div>
            </div>
            {buckets.map((_, i) => (
              <div key={i} style={{ textAlign:'center' }}>
                <button onClick={() => setAssign(a => ({ ...a, [l.lineId]: i }))} className="focus-ring" style={{
                  width: 32, height: 32, borderRadius: 999, border:'1px solid var(--line)',
                  background: assign[l.lineId] === i ? 'var(--primary)' : '#fff',
                  color: assign[l.lineId] === i ? '#fff' : 'var(--ink-4)',
                  cursor:'pointer', display:'inline-flex', alignItems:'center', justifyContent:'center',
                }}>
                  {assign[l.lineId] === i && <Icon name="check" size={16} stroke={3} />}
                </button>
              </div>
            ))}
          </div>
        ))}
        <div style={{ display:'grid', gridTemplateColumns:`1.6fr repeat(${buckets.length}, 1fr)`, padding:'10px 12px', borderTop:'1px solid var(--line)', background:'var(--surface-2)', fontWeight: 800 }}>
          <div style={{ fontSize: 13 }}>Subtotal</div>
          {totals.map((t, i) => <div key={i} className="money" style={{ textAlign:'center', fontSize: 14 }}>{fmtMoney(t.sub)}</div>)}
        </div>
      </div>
    </Modal>
  );
}

// ---- Payment screen (full takeover) ----
function PaymentScreen({ state, totals, onBack, onComplete }) {
  const [method, setMethod] = useState('cash');
  const [tendered, setTendered] = useState(totals.total);
  const [stage, setStage] = useState('select'); // select | processing | done

  useEffect(() => {
    if (method === 'cash') {
      setTendered(Math.max(totals.total, Math.ceil(totals.total / 10) * 10));
    } else {
      setTendered(totals.total);
    }
  }, [method, totals.total]);

  const change = Math.max(0, tendered - totals.total);

  function pay() {
    setStage('processing');
    setTimeout(() => setStage('done'), method === 'card' ? 1400 : 700);
    setTimeout(() => onComplete({ method, tendered, change }), method === 'card' ? 2200 : 1500);
  }

  function pressNum(n) {
    if (method !== 'cash') return;
    setTendered(t => parseInt((String(t === totals.total ? '' : t) + String(n)).slice(0, 8) || 0));
  }
  function clearTendered() { setTendered(0); }

  return (
    <div style={{ position:'fixed', inset: 0, background:'var(--surface)', zIndex: 80, display:'flex', flexDirection:'column' }}>
      <header style={{ padding:'14px 24px', borderBottom:'1px solid var(--line)', display:'flex', alignItems:'center', justifyContent:'space-between', background:'var(--card)' }}>
        <div style={{ display:'flex', alignItems:'center', gap: 14 }}>
          <Btn icon="back" size="md" onClick={onBack}>Back · 返回</Btn>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18 }}>Payment · 付款</div>
            <div style={{ fontSize: 12, color:'var(--ink-3)' }}>{state.cart.length} items · Order #{state.orderId}</div>
          </div>
        </div>
        <div style={{ textAlign:'right' }}>
          <div style={{ fontSize: 12, color:'var(--ink-3)' }}>Total due · 应付</div>
          <div className="money" style={{ fontSize: 30, fontWeight: 800, letterSpacing:'-.02em' }}>{fmtMoney(totals.total)}</div>
        </div>
      </header>

      <div style={{ flex: 1, display:'grid', gridTemplateColumns:'380px 1fr', minHeight: 0 }}>
        {/* Methods */}
        <aside style={{ padding: 22, borderRight:'1px solid var(--line)', background:'var(--card)', overflowY:'auto' }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing:'.08em', textTransform:'uppercase', color:'var(--ink-3)', marginBottom: 10 }}>Method · 付款方式</div>
          <div style={{ display:'flex', flexDirection:'column', gap: 10 }}>
            {PAYMENT_METHODS.map(m => (
              <button key={m.id} onClick={() => setMethod(m.id)} className="focus-ring btn-press" style={{
                textAlign:'left', cursor:'pointer', padding:'14px 16px', borderRadius: 14,
                border:'2px solid ' + (method === m.id ? 'var(--primary)' : 'var(--line)'),
                background: method === m.id ? 'var(--primary-soft)' : '#fff',
                display:'flex', alignItems:'center', gap: 14,
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 10,
                  background: method === m.id ? 'var(--primary)' : 'var(--surface)',
                  color: method === m.id ? '#fff' : 'var(--ink-2)',
                  display:'inline-flex', alignItems:'center', justifyContent:'center',
                }}><Icon name={m.icon} size={22} /></div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, fontSize: 16 }}>{m.label} <span style={{ fontWeight: 500, color:'var(--ink-3)', fontSize: 14, marginLeft: 4 }}>{m.zh}</span></div>
                  <div style={{ fontSize: 12, color:'var(--ink-3)', marginTop: 2 }}>{m.hint}</div>
                </div>
              </button>
            ))}
          </div>

          <div style={{ marginTop: 22, padding:'12px 14px', background:'var(--surface)', borderRadius: 10, fontSize: 12, color:'var(--ink-3)', lineHeight: 1.5 }}>
            <div style={{ fontWeight: 700, color:'var(--ink-2)', marginBottom: 4 }}>Order summary · 订单</div>
            {state.cart.slice(0, 3).map(l => (
              <div key={l.lineId} style={{ display:'flex', justifyContent:'space-between', padding:'2px 0' }}>
                <span style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{l.qty}× {l.zh}</span>
                <span className="money">{fmtMoney(l.price * l.qty)}</span>
              </div>
            ))}
            {state.cart.length > 3 && <div style={{ color:'var(--ink-4)', marginTop: 4 }}>+ {state.cart.length - 3} more lines</div>}
          </div>
        </aside>

        {/* Tender area */}
        <div style={{ padding: 28, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap: 22 }}>
          {stage === 'select' && method === 'cash' && (
            <>
              <div style={{ textAlign:'center' }}>
                <div style={{ fontSize: 13, color:'var(--ink-3)', fontWeight: 600 }}>Tendered · 实收</div>
                <div className="money" style={{ fontSize: 64, fontWeight: 800, letterSpacing:'-.03em', color:'var(--primary-deep)' }}>{fmtMoney(tendered)}</div>
                <div style={{ marginTop: 8, fontSize: 14, color:'var(--ink-3)' }}>Change · 找零</div>
                <div className="money" style={{ fontSize: 28, fontWeight: 800, color: change > 0 ? 'var(--accent)' : 'var(--ink-4)' }}>{fmtMoney(change)}</div>
              </div>
              <div style={{ display:'flex', gap: 8, flexWrap:'wrap', justifyContent:'center', maxWidth: 480 }}>
                {[totals.total, Math.ceil(totals.total / 10) * 10, Math.ceil(totals.total / 50) * 50, Math.ceil(totals.total / 100) * 100, 1000].filter((v, i, a) => a.indexOf(v) === i && v >= totals.total).map(v => (
                  <button key={v} onClick={() => setTendered(v)} className="money focus-ring" style={{
                    height: 50, padding:'0 20px', borderRadius: 12, border:'1px solid var(--line)',
                    background:'#fff', cursor:'pointer', fontWeight: 800, fontSize: 16,
                  }}>{fmtMoney(v)}</button>
                ))}
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 88px)', gap: 8 }}>
                {[1,2,3,4,5,6,7,8,9].map(n => <PadKey key={n} onClick={() => pressNum(n)}>{n}</PadKey>)}
                <PadKey kind="warn" onClick={clearTendered}>C</PadKey>
                <PadKey onClick={() => pressNum(0)}>0</PadKey>
                <PadKey onClick={() => setTendered(t => t * 10)}>00</PadKey>
              </div>
              <Btn kind="primary" size="xl" icon="check" onClick={pay} disabled={tendered < totals.total}>Confirm cash · 确认现金</Btn>
            </>
          )}

          {stage === 'select' && method === 'paynow' && (
            <>
              <div style={{ width: 220, height: 220, borderRadius: 20, background:'#fff', border:'1px solid var(--line)', padding: 14,
                display:'grid', gridTemplateColumns:'repeat(13, 1fr)', gridTemplateRows:'repeat(13, 1fr)', gap: 1.5 }}>
                {Array.from({ length: 169 }).map((_, i) => (
                  <div key={i} style={{ background: ((i * 17 + i % 7) % 3 === 0 || (i + i * 11) % 5 === 0) ? '#14201A' : 'transparent' }} />
                ))}
              </div>
              <div style={{ textAlign:'center' }}>
                <div style={{ fontSize: 18, fontWeight: 800 }}>Scan to pay {fmtMoney(totals.total)}</div>
                <div style={{ fontSize: 13, color:'var(--ink-3)', marginTop: 4 }}>请扫码付款 · PayNow / GrabPay / WeChat</div>
              </div>
              <Btn kind="primary" size="xl" icon="check" onClick={pay}>Mark as paid · 已收款</Btn>
            </>
          )}

          {stage === 'select' && (method === 'card' || method === 'nets') && (
            <>
              <div style={{ width: 220, height: 220, borderRadius: 999, border:'2px dashed var(--line-2)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Icon name="card" size={64} style={{ color:'var(--ink-4)' }} />
              </div>
              <div style={{ textAlign:'center' }}>
                <div style={{ fontSize: 18, fontWeight: 800 }}>Tap or insert card on terminal</div>
                <div style={{ fontSize: 13, color:'var(--ink-3)', marginTop: 4 }}>请在读卡器上拍卡或插卡</div>
              </div>
              <Btn kind="primary" size="xl" icon="check" onClick={pay}>Card approved · 卡已批准</Btn>
            </>
          )}

          {stage === 'processing' && (
            <div style={{ textAlign:'center' }}>
              <div style={{ width: 80, height: 80, border:'5px solid var(--line)', borderTopColor:'var(--primary)', borderRadius: 999, animation:'spin 1s linear infinite', margin:'0 auto' }} />
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
              <div style={{ marginTop: 16, fontSize: 18, fontWeight: 700 }}>Processing… 处理中</div>
            </div>
          )}

          {stage === 'done' && (
            <div style={{ textAlign:'center' }}>
              <div style={{ width: 100, height: 100, borderRadius: 999, background:'var(--primary)', color:'#fff',
                display:'inline-flex', alignItems:'center', justifyContent:'center', animation:'pop-in .25s ease' }}>
                <Icon name="check" size={56} stroke={3} />
              </div>
              <div style={{ marginTop: 16, fontSize: 22, fontWeight: 800 }}>Payment complete · 付款成功</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---- Receipt screen ----
function ReceiptScreen({ order, onNew }) {
  return (
    <div style={{ position:'fixed', inset: 0, background:'var(--surface)', zIndex: 80,
      display:'grid', gridTemplateColumns:'1fr 1fr', minHeight: 0 }}>
      {/* Success side */}
      <div style={{ padding: 36, display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', textAlign:'center', gap: 18,
        background:'linear-gradient(180deg, var(--card), var(--surface-2))' }}>
        <div style={{ width: 96, height: 96, borderRadius: 999, background:'var(--primary)', color:'#fff',
          display:'inline-flex', alignItems:'center', justifyContent:'center', animation:'pop-in .25s ease' }}>
          <Icon name="check" size={52} stroke={3} />
        </div>
        <div>
          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing:'-.015em' }}>Order complete</div>
          <div style={{ fontSize: 18, color:'var(--ink-3)', marginTop: 4 }}>订单完成 · {order.orderId}</div>
        </div>
        <div style={{ fontSize: 13, color:'var(--ink-3)', maxWidth: 320 }}>
          Receipt printed and dedication tablet queued. Next customer please.<br/>收据已打印，下一位请。
        </div>

        <div style={{ display:'flex', gap: 10, marginTop: 14 }}>
          <Btn kind="ghost" size="lg" icon="receipt">Reprint · 补印</Btn>
          <Btn kind="primary" size="lg" iconRight="arrow" onClick={onNew}>New order · 新订单 (F1)</Btn>
        </div>
        <div style={{ fontSize: 11, color:'var(--ink-4)', marginTop: 22 }}>
          <Kbd>F1</Kbd> new · <Kbd>P</Kbd> reprint · auto-clears in 8s
        </div>
      </div>

      {/* Receipt preview */}
      <div style={{ padding: 36, display:'flex', alignItems:'center', justifyContent:'center', overflow:'auto' }}>
        <div style={{
          width: 320, background:'#fff', padding:'22px 22px 28px',
          fontFamily:"'JetBrains Mono', monospace", fontSize: 12,
          boxShadow:'var(--shadow-lg)', position:'relative',
          backgroundImage:'repeating-linear-gradient(transparent 0 23px, var(--surface) 23px 24px)',
        }}>
          <div style={{ textAlign:'center', marginBottom: 12, fontFamily:'Manrope, sans-serif' }}>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing:'.15em' }}>☸ TEMPLE</div>
            <div style={{ fontSize: 10, color:'var(--ink-3)' }}>Tax Receipt · 收据</div>
          </div>
          <div style={{ display:'flex', justifyContent:'space-between', marginBottom: 8 }}>
            <span>{order.orderId}</span>
            <span>{new Date().toLocaleString('en-SG', { hour:'2-digit', minute:'2-digit', day:'2-digit', month:'short' })}</span>
          </div>
          <div style={{ borderTop:'1px dashed #000', paddingTop: 8, marginBottom: 8 }}>
            {order.cart.map(l => (
              <div key={l.lineId} style={{ display:'flex', justifyContent:'space-between', padding:'2px 0' }}>
                <div style={{ flex: 1, paddingRight: 8 }}>
                  {l.qty}× {l.en}
                  {l.dedicateTo && <div style={{ fontSize: 10, opacity: .7 }}>  ↳ {l.dedicateTo}</div>}
                </div>
                <span>{fmtMoney(l.price * l.qty)}</span>
              </div>
            ))}
          </div>
          <div style={{ borderTop:'1px dashed #000', paddingTop: 8 }}>
            <Row k="Sub total"  v={fmtMoney(order.totals.sub)} />
            {order.totals.discount > 0 && <Row k="Discount" v={'-' + fmtMoney(order.totals.discount)} />}
            {order.totals.coupon && <Row k={`Coupon ${order.totals.coupon}`} v={'-' + fmtMoney(order.totals.couponAmt)} />}
            <Row k="GST 9%" v={fmtMoney(order.totals.tax)} />
            <Row k="TOTAL"  v={fmtMoney(order.totals.total)} bold />
            <Row k={`Paid · ${order.method}`} v={fmtMoney(order.tendered)} />
            {order.change > 0 && <Row k="Change" v={fmtMoney(order.change)} />}
          </div>
          <div style={{ marginTop: 12, textAlign:'center', fontFamily:'Manrope, sans-serif', fontSize: 10, color:'var(--ink-3)' }}>
            南无阿弥陀佛 · Thank you for your offering
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ k, v, bold }) {
  return (
    <div style={{ display:'flex', justifyContent:'space-between', padding:'2px 0', fontWeight: bold ? 800 : 400 }}>
      <span>{k}</span><span>{v}</span>
    </div>
  );
}

// ---- Held orders panel (drawer over current screen) ----
function HeldDrawer({ open, held, onClose, onResume, onDiscard }) {
  return (
    <Modal open={open} onClose={onClose} title="Held orders · 挂单" subtitle={`${held.length} parked tickets`} width={680}
      footer={<Btn kind="ghost" size="md" onClick={onClose}>Close</Btn>}
    >
      {held.length === 0 ? (
        <div style={{ padding:'32px 0', textAlign:'center', color:'var(--ink-4)' }}>
          <Icon name="pause" size={36} stroke={1.4} />
          <div style={{ marginTop: 10, fontWeight: 700, color:'var(--ink-2)' }}>No parked orders</div>
          <div style={{ fontSize: 12 }}>Use Hold · 挂单 to park an order if a customer steps away.</div>
        </div>
      ) : (
        <div style={{ display:'flex', flexDirection:'column', gap: 8 }}>
          {held.map(h => (
            <div key={h.id} style={{
              display:'grid', gridTemplateColumns:'auto 1fr auto auto', gap: 14, alignItems:'center',
              padding:'12px 14px', borderRadius: 12, border:'1px solid var(--line)', background:'#fff',
            }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background:'var(--accent-soft)', color:'#5A3D0E',
                display:'inline-flex', alignItems:'center', justifyContent:'center' }}>
                <Icon name="pause" size={18} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{h.id} · <span style={{ fontWeight: 500, color:'var(--ink-3)' }}>{h.devotee || 'Unnamed'}</span></div>
                <div style={{ fontSize: 12, color:'var(--ink-3)', marginTop: 2 }}>{h.items} items · held {h.when} · {h.whenZh}</div>
              </div>
              <div className="money" style={{ fontWeight: 800, fontSize: 16 }}>{fmtMoney(h.total)}</div>
              <div style={{ display:'flex', gap: 6 }}>
                <Btn size="sm" kind="ghost" icon="trash" onClick={() => onDiscard(h)}>Discard</Btn>
                <Btn size="sm" kind="primary" iconRight="arrow" onClick={() => onResume(h)}>Resume</Btn>
              </div>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}

// ---- Shortcuts modal ----
function ShortcutsModal({ open, onClose }) {
  const rows = [
    ['/',    'Focus search'],
    ['↵',    'Add top result'],
    ['F1',   'New order'],
    ['F2',   'Add today\'s featured (festival mode)'],
    ['F4',   'Hold order'],
    ['F5',   'Held orders'],
    ['F6',   'Discount'],
    ['F7',   'Coupon'],
    ['F8',   'Checkout'],
    ['Esc',  'Close modal / cancel'],
  ];
  return (
    <Modal open={open} onClose={onClose} title="Shortcuts · 快捷键" width={460}>
      <div style={{ display:'flex', flexDirection:'column', gap: 6 }}>
        {rows.map(([k, label]) => (
          <div key={k} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'6px 4px' }}>
            <span style={{ fontSize: 13, color:'var(--ink-2)' }}>{label}</span>
            <Kbd>{k}</Kbd>
          </div>
        ))}
      </div>
    </Modal>
  );
}

Object.assign(window, {
  PAYMENT_METHODS, COUPONS,
  DedicationModal, DiscountModal, CouponModal, SplitModal,
  PaymentScreen, ReceiptScreen, HeldDrawer, ShortcutsModal,
});
