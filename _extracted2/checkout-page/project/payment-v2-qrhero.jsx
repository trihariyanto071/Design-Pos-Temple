// V2 — QR-Hero PayNow Default
// • PayNow is dominant (Singapore default); QR fills right panel
// • Cash/Card are subordinate tabs
// • Live "waiting for payment" indicator with phone preview
// SHOWN STATE: PayNow active, QR scannable, awaiting confirmation

function PaymentV2QRHero() {
  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'var(--surface)' }}>
      <PaymentHeader />

      <div style={{ flex: 1, display:'grid', gridTemplateColumns:'1fr 520px', gap: 16, padding: 16, minHeight: 0 }}>
        {/* LEFT — order context */}
        <div style={{ display:'flex', flexDirection:'column', gap: 12, minHeight: 0 }}>
          <Card style={{ padding: 18 }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
              <div>
                <div style={{ fontSize: 12, color:'var(--ink-3)', fontWeight: 700, letterSpacing:'.06em', textTransform:'uppercase' }}>Devotee · 信众</div>
                <div style={{ fontSize: 22, fontWeight: 800, marginTop: 2, letterSpacing:'-.01em' }}>
                  {MOCK_ORDER.customer.name} <span style={{ color:'var(--ink-3)', fontWeight: 600 }}>· {MOCK_ORDER.customer.nameZh}</span>
                </div>
                <div style={{ marginTop: 6, fontSize: 13, color:'var(--ink-3)' }}>
                  {MOCK_ORDER.customer.phone} · <span style={{ color:'var(--ink-2)' }}>{MOCK_ORDER.ceremony.event}</span>
                </div>
              </div>
              <Pill tone="accent">
                <Icon name="spark" size={12} /> Member −$10
              </Pill>
            </div>
          </Card>

          <Card style={{ padding: 18, flex: 1, overflow:'hidden', display:'flex', flexDirection:'column' }}>
            <OrderSummary />
            <div style={{ marginTop: 14, paddingTop: 14, borderTop:'1px solid var(--line)' }}>
              {MOCK_ORDER.fees.map((f, i) => <KV key={i} k={f.label.split(' · ')[0]} kZh={f.label.split(' · ')[1]} v={fmt(f.value)} />)}
              <KV k="Subtotal" kZh="小计" v={fmt(TOTALS.sub)} />
              <KV k="GST 0%" kZh="消费税" v={fmt(TOTALS.tax)} />
            </div>
            <div style={{
              marginTop: 14, padding: '18px 20px', borderRadius: 14,
              background:'var(--ink)', color:'#fff',
              display:'flex', alignItems:'center', justifyContent:'space-between'
            }}>
              <div>
                <div style={{ fontSize: 11, color:'rgba(255,255,255,.55)', fontWeight: 700, letterSpacing:'.06em', textTransform:'uppercase' }}>Total to pay · 应付总额</div>
                <div className="money" style={{ fontSize: 38, fontWeight: 800, letterSpacing:'-.03em', marginTop: 2 }}>{fmt(TOTALS.total)}</div>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap: 6, alignItems:'flex-end' }}>
                <button className="focus-ring btn-press" style={{
                  background:'rgba(255,255,255,.12)', color:'#fff', border:'none',
                  borderRadius: 10, padding:'8px 14px', fontWeight: 700, fontSize: 13, cursor:'pointer',
                  display:'inline-flex', alignItems:'center', gap: 6
                }}><Icon name="tag" size={14} /> Add coupon</button>
                <button className="focus-ring btn-press" style={{
                  background:'rgba(255,255,255,.12)', color:'#fff', border:'none',
                  borderRadius: 10, padding:'8px 14px', fontWeight: 700, fontSize: 13, cursor:'pointer',
                  display:'inline-flex', alignItems:'center', gap: 6
                }}><Icon name="split" size={14} /> Split</button>
              </div>
            </div>
          </Card>
        </div>

        {/* RIGHT — QR hero */}
        <Card style={{ display:'flex', flexDirection:'column', padding: 0, overflow:'hidden',
          background:'linear-gradient(180deg, #FFFFFF 0%, #FBF9F2 100%)' }}>
          {/* Method switcher pinned top */}
          <div style={{ display:'flex', gap: 6, padding: 12, borderBottom:'1px solid var(--line)' }}>
            <button className="focus-ring btn-press" style={{
              flex: 2, height: 48, borderRadius: 10, border:'1.5px solid var(--ink)',
              background:'var(--ink)', color:'#fff', fontWeight: 800, fontSize: 14, cursor:'pointer',
              display:'inline-flex', alignItems:'center', justifyContent:'center', gap: 8
            }}><Icon name="qr" size={16} /> PayNow · 扫码</button>
            <button className="focus-ring btn-press" style={{
              flex: 1, height: 48, borderRadius: 10, border:'1.5px solid var(--line)',
              background:'#fff', color:'var(--ink-2)', fontWeight: 700, fontSize: 14, cursor:'pointer',
              display:'inline-flex', alignItems:'center', justifyContent:'center', gap: 6
            }}><Icon name="cash" size={16} /> Cash</button>
            <button className="focus-ring btn-press" style={{
              flex: 1, height: 48, borderRadius: 10, border:'1.5px solid var(--line)',
              background:'#fff', color:'var(--ink-2)', fontWeight: 700, fontSize: 14, cursor:'pointer',
              display:'inline-flex', alignItems:'center', justifyContent:'center', gap: 6
            }}><Icon name="card" size={16} /> Card</button>
          </div>

          {/* Hero QR area */}
          <div style={{ flex: 1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding: 20, gap: 14 }}>
            <BigAmount value={TOTALS.total} size={48} />

            <div style={{ position:'relative', padding: 16, background:'#fff', borderRadius: 22,
              border:'1.5px solid var(--line)', boxShadow:'var(--shadow)' }}>
              <FauxQR size={296} />
              {/* corner brackets */}
              {[[0,0],[1,0],[0,1],[1,1]].map(([x,y]) => (
                <div key={x+'-'+y} style={{
                  position:'absolute',
                  [x ? 'right' : 'left']: -4, [y ? 'bottom' : 'top']: -4,
                  width: 32, height: 32,
                  borderTop: y ? 'none' : '4px solid var(--primary)',
                  borderBottom: y ? '4px solid var(--primary)' : 'none',
                  borderLeft: x ? 'none' : '4px solid var(--primary)',
                  borderRight: x ? '4px solid var(--primary)' : 'none',
                  borderTopLeftRadius: !x && !y ? 12 : 0,
                  borderTopRightRadius: x && !y ? 12 : 0,
                  borderBottomLeftRadius: !x && y ? 12 : 0,
                  borderBottomRightRadius: x && y ? 12 : 0,
                }} />
              ))}
            </div>

            <div style={{ display:'inline-flex', alignItems:'center', gap: 8,
              padding:'10px 16px', borderRadius: 999, background:'var(--primary-soft)', color:'var(--primary-deep)',
              fontSize: 13, fontWeight: 800 }}>
              <span style={{ width: 10, height: 10, borderRadius:'50%', background:'var(--primary)', boxShadow:'0 0 0 4px rgba(45,122,79,.18)', animation:'ring 1.6s ease-out infinite' }} />
              Waiting for payment · 等待付款 · <span className="mono">00:42</span>
            </div>

            <div style={{ display:'flex', gap: 12, alignItems:'center', fontSize: 12, color:'var(--ink-3)', textAlign:'center', maxWidth: 320 }}>
              <Icon name="phone" size={36} stroke={1.5} style={{ flex:'0 0 auto' }} />
              <div>
                Show QR to devotee. Scan with PayNow, OCBC, DBS or any SGQR-compatible app.
                <span style={{ color:'var(--ink-4)' }}> · 出示二维码给信众扫描</span>
              </div>
            </div>
          </div>

          {/* Footer actions */}
          <div style={{ padding: 14, display:'grid', gridTemplateColumns:'1fr 1fr 1.4fr', gap: 10, borderTop:'1px solid var(--line)' }}>
            <PrimaryButton tone="ghost" size="md" icon="pause">Hold · 暂存</PrimaryButton>
            <PrimaryButton tone="ghost" size="md" icon="receipt">Manual confirm</PrimaryButton>
            <PrimaryButton size="md" tone="dark" icon="check-circle">Auto-detect on</PrimaryButton>
          </div>
        </Card>
      </div>
    </div>
  );
}

window.PaymentV2QRHero = PaymentV2QRHero;
