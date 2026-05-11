import {
  fmt, fmtBig, Card, Icon, NumKey, PrimaryButton, SectionTitle, PaymentHeader,
} from './primitives.jsx';

export function PaymentV4Compact({ order, totals, onBack, onConfirm }) {
  const tendered = Math.max(order.suggestedTender ?? 400, totals.total);
  const change = tendered - totals.total;
  const charge = () => onConfirm?.({ method: 'cash', methodCn: '现金', tendered, change });
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--surface)' }}>
      <PaymentHeader order={order} onBack={onBack} />

      <div style={{ flex: 1, padding: 16, display: 'grid', gridTemplateColumns: '1fr', gap: 14, minHeight: 0 }}>
        <Card style={{ padding: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{
            background: 'linear-gradient(180deg, #14201A 0%, #1F3329 100%)',
            color: '#fff', padding: '20px 28px',
            display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: 24, alignItems: 'center',
          }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,.55)', letterSpacing: '.08em', textTransform: 'uppercase' }}>
                Order {order.id} · {order.items.length} items
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, marginTop: 4, letterSpacing: '-.005em' }}>
                {order.customer.name} · {order.customer.nameZh}
              </div>
              <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
                {order.items.map(it => (
                  <span key={it.sku} style={{
                    fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 999,
                    background: 'rgba(255,255,255,.10)', color: 'rgba(255,255,255,.92)',
                  }}>×{it.qty} {it.nameZh}</span>
                ))}
              </div>
            </div>

            <div style={{
              textAlign: 'center',
              borderLeft: '1px solid rgba(255,255,255,.12)',
              borderRight: '1px solid rgba(255,255,255,.12)',
              padding: '4px 8px',
            }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,.55)', letterSpacing: '.08em', textTransform: 'uppercase' }}>Due · 应付</div>
              <BigAmountInverse value={totals.total} />
              <div style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,.55)', marginTop: 2 }}>
                Sub {fmt(totals.sub)}
                {totals.fees ? ` · Adj ${fmt(totals.fees)}` : ''}
              </div>
            </div>

            <div style={{ textAlign: 'center', padding: '4px 8px' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,.55)', letterSpacing: '.08em', textTransform: 'uppercase' }}>Tendered · 实收</div>
              <div className="money" style={{ fontSize: 56, fontWeight: 800, letterSpacing: '-.04em', lineHeight: 1 }}>{fmt(tendered)}</div>
              <div style={{
                marginTop: 6, display: 'inline-flex', alignItems: 'baseline', gap: 6,
                padding: '5px 12px', borderRadius: 999,
                background: 'rgba(201,146,61,.22)', color: '#F4D88A',
                fontWeight: 800, fontSize: 13,
              }}>
                Change · 找零 <span className="money" style={{ fontSize: 18 }}>{fmt(change)}</span>
              </div>
            </div>
          </div>

          <div style={{
            flex: 1, padding: 16, display: 'grid',
            gridTemplateColumns: '1fr auto 320px', gap: 16, alignItems: 'stretch',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <SectionTitle>Method · 付款方式</SectionTitle>
              <MethodIconBtn icon="cash" label="Cash · 现金" hotkey="F1" active />
              <MethodIconBtn icon="qr" label="PayNow · 扫码" hotkey="F2" />
              <MethodIconBtn icon="card" label="Card · 信用卡" hotkey="F3" />

              <div style={{ marginTop: 14 }}>
                <SectionTitle>Quick tender · 快捷收款</SectionTitle>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  {[totals.total, 350, 400, 500, 1000, 'CUSTOM'].map(v => {
                    const isCustom = v === 'CUSTOM';
                    const active = v === tendered;
                    return (
                      <button key={v} className="focus-ring btn-press money" style={{
                        height: 48, borderRadius: 10,
                        background: active ? 'var(--ink)' : '#fff',
                        color: active ? '#fff' : 'var(--ink)',
                        border: active ? '1.5px solid var(--ink)' : '1.5px solid var(--line)',
                        fontWeight: 800, fontSize: 15, cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                      }}>
                        {isCustom
                          ? (<><Icon name="edit" size={13} /> Custom</>)
                          : v === totals.total
                            ? (<><Icon name="check" size={13} /> ${v}</>)
                            : `$${v}`}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <SectionTitle>Numpad</SectionTitle>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 76px)', gap: 8 }}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => <NumKey key={n}>{n}</NumKey>)}
                <NumKey kind="danger">⌫</NumKey>
                <NumKey>0</NumKey>
                <NumKey kind="op">.</NumKey>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <SectionTitle>Order actions · 操作</SectionTitle>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <SmallActionBtn icon="pause" label="Hold" />
                <SmallActionBtn icon="split" label="Split" />
                <SmallActionBtn icon="tag" label="Coupon" />
                <SmallActionBtn icon="spark" label="Discount" />
              </div>

              <div style={{ flex: 1 }} />

              <Card style={{ padding: 12, background: 'var(--primary-soft)', border: '1.5px solid #BBD9C4' }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--primary-deep)', letterSpacing: '.06em', textTransform: 'uppercase' }}>Receipt · 收据</div>
                <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                  <ReceiptToggle icon="receipt" label="Print" active />
                  <ReceiptToggle icon="phone" label="SMS" />
                  <ReceiptToggle icon="x" label="None" />
                </div>
              </Card>

              <PrimaryButton size="xl" icon="check-circle" style={{ width: '100%' }} onClick={charge}>
                Charge {fmt(tendered)}
              </PrimaryButton>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function BigAmountInverse({ value }) {
  const f = fmtBig(value);
  return (
    <div className="money" style={{ fontWeight: 800, lineHeight: 1, letterSpacing: '-.04em', color: '#fff' }}>
      <span style={{ fontSize: 36, verticalAlign: 'top', marginRight: 2 }}>$</span>
      <span style={{ fontSize: 76 }}>{f.whole}</span>
      <span style={{ fontSize: 28, color: 'rgba(255,255,255,.55)', marginLeft: 3 }}>.{f.cents}</span>
    </div>
  );
}

function MethodIconBtn({ icon, label, hotkey, active }) {
  return (
    <button className="focus-ring btn-press" style={{
      height: 56, padding: '0 14px', borderRadius: 12,
      background: active ? 'var(--ink)' : '#fff',
      color: active ? '#fff' : 'var(--ink)',
      border: active ? '1.5px solid var(--ink)' : '1.5px solid var(--line)',
      cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left',
      boxShadow: active ? '0 10px 22px -10px rgba(20,32,26,.5)' : 'var(--shadow-sm)',
    }}>
      <Icon name={icon} size={22} stroke={1.9} />
      <div style={{ flex: 1, fontSize: 14, fontWeight: 800 }}>{label}</div>
      <span style={{
        padding: '3px 7px', borderRadius: 6,
        background: active ? 'rgba(255,255,255,.14)' : 'var(--surface-2)',
        color: active ? '#fff' : 'var(--ink-3)',
        fontSize: 10, fontWeight: 800, fontFamily: 'JetBrains Mono, monospace',
      }}>{hotkey}</span>
    </button>
  );
}

function SmallActionBtn({ icon, label }) {
  return (
    <button className="focus-ring btn-press" style={{
      height: 56, borderRadius: 12, background: '#fff', border: '1.5px solid var(--line)',
      cursor: 'pointer', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: 4,
      fontWeight: 700, fontSize: 12, color: 'var(--ink)',
    }}>
      <Icon name={icon} size={18} />
      {label}
    </button>
  );
}

function ReceiptToggle({ icon, label, active }) {
  return (
    <button className="focus-ring btn-press" style={{
      flex: 1, height: 38, borderRadius: 8,
      background: active ? 'var(--primary)' : '#fff',
      color: active ? '#fff' : 'var(--ink-2)',
      border: active ? '1.5px solid var(--primary-deep)' : '1.5px solid var(--line)',
      cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
      fontWeight: 800, fontSize: 12,
    }}>
      <Icon name={icon} size={13} /> {label}
    </button>
  );
}
