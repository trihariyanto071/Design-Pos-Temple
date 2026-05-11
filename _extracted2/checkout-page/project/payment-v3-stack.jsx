// V3 — Method-First Stack
// • Three giant method tiles dominate; one tap arms the optimized subflow
// • Order context lives as a slim ribbon along the top
// • The selected tile expands into its dedicated subflow
// SHOWN STATE: Card method active, "Tap card on reader" prompt with reader graphic

function PaymentV3Stack() {
  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'var(--surface)' }}>
      <PaymentHeader>
        <Pill tone="primary" size="sm">
          <Icon name="lotus" size={12} /> Festival rate
        </Pill>
      </PaymentHeader>

      {/* Slim order ribbon */}
      <div style={{ background:'#fff', borderBottom:'1px solid var(--line)', padding:'14px 24px',
        display:'grid', gridTemplateColumns:'1fr auto 1fr', gap: 24, alignItems:'center' }}>
        <div style={{ display:'flex', gap: 14, alignItems:'center', minWidth: 0 }}>
          <div style={{ width: 46, height: 46, borderRadius: 12, background:'var(--primary-soft)',
            color:'var(--primary-deep)', display:'flex', alignItems:'center', justifyContent:'center',
            fontWeight: 800, fontSize: 17 }}>DC</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 15, fontWeight: 800 }}>{MOCK_ORDER.customer.name} · {MOCK_ORDER.customer.nameZh}</div>
            <div style={{ fontSize: 12, color:'var(--ink-3)', marginTop: 1 }}>
              {MOCK_ORDER.items.length} items · {MOCK_ORDER.ceremony.event}
            </div>
          </div>
        </div>
        <div style={{ display:'flex', gap: 8 }}>
          {MOCK_ORDER.items.slice(0, 3).map(it => (
            <Pill key={it.sku} tone="neutral" size="sm">×{it.qty} {it.nameZh}</Pill>
          ))}
        </div>
        <div style={{ textAlign:'right' }}>
          <div style={{ fontSize: 11, color:'var(--ink-3)', fontWeight: 700, letterSpacing:'.06em', textTransform:'uppercase' }}>Total</div>
          <div className="money" style={{ fontSize: 32, fontWeight: 800, letterSpacing:'-.02em', color:'var(--primary-deep)' }}>{fmt(TOTALS.total)}</div>
        </div>
      </div>

      <div style={{ flex: 1, display:'grid', gridTemplateColumns:'320px 1fr', gap: 16, padding: 16, minHeight: 0 }}>
        {/* LEFT — method picker as stacked tiles */}
        <div style={{ display:'flex', flexDirection:'column', gap: 12, minHeight: 0 }}>
          <SectionTitle>Choose method · 选择付款方式</SectionTitle>
          <MethodTile icon="cash" label="Cash" labelZh="现金" hint="Quick tender + change" hotkey="F1" />
          <MethodTile icon="qr" label="PayNow" labelZh="扫码付款" hint="SGQR · DBS · OCBC · UOB" hotkey="F2" tone="paynow" />
          <MethodTile icon="card" label="Card" labelZh="信用卡" hint="Tap, insert or swipe" hotkey="F3" active tone="card" />
          <div style={{ flex: 1 }} />
          <PrimaryButton tone="ghost" size="md" icon="pause">Hold order · 暂存</PrimaryButton>
        </div>

        {/* RIGHT — subflow for the active method (CARD) */}
        <Card style={{ display:'flex', flexDirection:'column', overflow:'hidden',
          background:'linear-gradient(180deg, #FFFFFF 0%, #F1F5F8 100%)' }}>
          <div style={{ padding:'18px 24px', borderBottom:'1px solid var(--line)',
            display:'flex', alignItems:'center', justifyContent:'space-between', background:'#fff' }}>
            <div>
              <div style={{ fontSize: 11, color:'var(--ink-3)', fontWeight: 700, letterSpacing:'.06em', textTransform:'uppercase' }}>Step 2 of 3</div>
              <div style={{ fontSize: 20, fontWeight: 800, marginTop: 2 }}>Card payment · 信用卡支付</div>
            </div>
            <Pill tone="primary"><Icon name="lock" size={12} /> PCI-secure session</Pill>
          </div>

          <div style={{ flex: 1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding: 24, gap: 22 }}>
            <BigAmount value={TOTALS.total} size={64} />

            {/* Tap-card visual */}
            <div style={{ position:'relative', width: 380, height: 200 }}>
              {/* Card */}
              <div style={{
                position:'absolute', left: 30, top: 30, width: 280, height: 170,
                borderRadius: 18,
                background:'linear-gradient(135deg, #1E2A3A 0%, #2D7A4F 100%)',
                boxShadow:'0 24px 50px -16px rgba(20,32,26,.55), 0 6px 14px -6px rgba(20,32,26,.3)',
                padding: 18, color:'#fff', display:'flex', flexDirection:'column', justifyContent:'space-between',
                animation:'slide-up .4s ease-out',
              }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                  <Icon name="wifi" size={22} stroke={2} style={{ transform:'rotate(90deg)', opacity:.9 }} />
                  <div style={{ fontSize: 11, fontWeight: 800, opacity:.8, letterSpacing:'.1em' }}>VISA</div>
                </div>
                <div className="mono" style={{ fontSize: 16, letterSpacing:'.18em', fontWeight: 700 }}>•••• •••• •••• 4421</div>
              </div>
              {/* Reader pulse */}
              <div style={{ position:'absolute', right: 0, top: 60, width: 110, height: 80, borderRadius: 14,
                background:'#fff', border:'2px solid var(--ink)', display:'flex', alignItems:'center', justifyContent:'center',
                boxShadow:'0 12px 28px -10px rgba(20,32,26,.45)' }}>
                <Icon name="tap" size={42} stroke={1.7} style={{ color:'var(--ink)' }} />
              </div>
              {/* ripple */}
              {[0, 0.4, 0.8].map(d => (
                <div key={d} style={{
                  position:'absolute', right: 25, top: 75, width: 60, height: 60, borderRadius:'50%',
                  border:'2px solid var(--primary)', opacity: 0.5,
                  animation:`ring 1.6s ease-out ${d}s infinite`,
                }} />
              ))}
            </div>

            <div style={{ textAlign:'center', maxWidth: 460 }}>
              <div style={{ fontSize: 22, fontWeight: 800, letterSpacing:'-.01em' }}>Tap, insert or swipe card on reader</div>
              <div style={{ fontSize: 14, color:'var(--ink-3)', marginTop: 4 }}>请将卡片靠近读卡器</div>
            </div>

            <div style={{ display:'flex', gap: 10 }}>
              <button className="focus-ring btn-press" style={{
                height: 44, padding:'0 16px', borderRadius: 10, border:'1.5px solid var(--line)',
                background:'#fff', cursor:'pointer', fontWeight: 700, fontSize: 13,
                display:'inline-flex', alignItems:'center', gap: 6
              }}><Icon name="x" size={14} /> Cancel</button>
              <button className="focus-ring btn-press" style={{
                height: 44, padding:'0 16px', borderRadius: 10, border:'1.5px solid var(--line)',
                background:'#fff', cursor:'pointer', fontWeight: 700, fontSize: 13,
                display:'inline-flex', alignItems:'center', gap: 6
              }}><Icon name="edit" size={14} /> Manual entry</button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function MethodTile({ icon, label, labelZh, hint, hotkey, active, tone = 'default' }) {
  const tones = {
    default: { bg: '#fff',                    fg: 'var(--ink)',         iconBg: 'var(--surface-2)' },
    paynow:  { bg: '#fff',                    fg: 'var(--ink)',         iconBg: '#EBE3F4' },
    card:    { bg: '#fff',                    fg: 'var(--ink)',         iconBg: '#E5F0E9' },
  };
  const t = tones[tone];
  return (
    <button className="focus-ring btn-press" style={{
      width:'100%', padding: 18, borderRadius: 16,
      background: active ? 'var(--ink)' : t.bg,
      color: active ? '#fff' : t.fg,
      border: active ? '1.5px solid var(--ink)' : '1.5px solid var(--line)',
      boxShadow: active ? '0 18px 38px -16px rgba(20,32,26,.55)' : 'var(--shadow-sm)',
      cursor:'pointer', display:'flex', alignItems:'center', gap: 14, textAlign:'left',
      transform: active ? 'scale(1.01)' : 'none', transition:'all .15s'
    }}>
      <div style={{ width: 56, height: 56, borderRadius: 14,
        background: active ? 'rgba(255,255,255,.14)' : t.iconBg,
        display:'flex', alignItems:'center', justifyContent:'center',
        color: active ? '#fff' : 'var(--ink)' }}>
        <Icon name={icon} size={28} stroke={1.8} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 18, fontWeight: 800, letterSpacing:'-.005em' }}>{label} · <span style={{ fontWeight: 700, opacity: active ? .8 : .65 }}>{labelZh}</span></div>
        <div style={{ fontSize: 12, fontWeight: 600, color: active ? 'rgba(255,255,255,.7)' : 'var(--ink-3)', marginTop: 3 }}>{hint}</div>
      </div>
      <div style={{
        padding:'4px 8px', borderRadius: 6,
        background: active ? 'rgba(255,255,255,.14)' : 'var(--surface-2)',
        color: active ? '#fff' : 'var(--ink-3)',
        fontSize: 11, fontWeight: 800, fontFamily:'JetBrains Mono, monospace'
      }}>{hotkey}</div>
    </button>
  );
}

window.PaymentV3Stack = PaymentV3Stack;
