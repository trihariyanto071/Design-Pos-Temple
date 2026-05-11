// V1 — Express Tender (refined familiar layout, faster)
// • Compact left summary, big right payment area
// • Quick-tender chips visible by default; numpad just below
// • Method as horizontal segmented control at top of right panel
// SHOWN STATE: Cash, $200 chip pre-armed, change live

function PaymentV1Express() {
  const tendered = 200;
  const change = tendered - TOTALS.total;
  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', background:'var(--surface)' }}>
      <PaymentHeader />

      <div style={{ flex: 1, display:'grid', gridTemplateColumns:'440px 1fr', gap: 16, padding: 16, minHeight: 0 }}>
        {/* LEFT — collapsible info + items */}
        <div style={{ display:'flex', flexDirection:'column', gap: 12, minHeight: 0 }}>
            <Card style={{ padding: 14 }}>
              <div style={{ display:'flex', alignItems:'center', gap: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background:'var(--primary-soft)',
                  color:'var(--primary-deep)', display:'flex', alignItems:'center', justifyContent:'center',
                  fontWeight: 800, fontSize: 16 }}>DC</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 800 }}>{MOCK_ORDER.customer.name} <span style={{ color:'var(--ink-3)', fontWeight: 600 }}>· {MOCK_ORDER.customer.nameZh}</span></div>
                  <div style={{ fontSize: 12, color:'var(--ink-3)', marginTop: 2 }}>{MOCK_ORDER.customer.phone} · {MOCK_ORDER.customer.email}</div>
                </div>
                <Pill tone="accent" size="sm">
                  <Icon name="spark" size={11} /> Member
                </Pill>
              </div>
              <div style={{ marginTop: 12, padding: 10, borderRadius: 10, background:'var(--surface-2)',
                fontSize: 12, color:'var(--ink-2)', display:'flex', justifyContent:'space-between', gap: 8 }}>
                <div><span style={{ color:'var(--ink-3)', fontWeight: 700 }}>{MOCK_ORDER.ceremony.category}</span> · {MOCK_ORDER.ceremony.event}</div>
                <div style={{ color:'var(--ink-3)', fontWeight: 600 }}>{MOCK_ORDER.ceremony.date}</div>
              </div>
            </Card>

            <Card style={{ padding: 14, flex: 1, overflow:'hidden', display:'flex', flexDirection:'column' }}>
              <OrderSummary />
              <div style={{ marginTop: 10 }}>
                {MOCK_ORDER.fees.map((f, i) => <KV key={i} k={f.label.split(' · ')[0]} kZh={f.label.split(' · ')[1]} v={fmt(f.value)} />)}
                <KV k="Subtotal" kZh="小计" v={fmt(TOTALS.sub)} />
                <KV k="GST" kZh="消费税" v={fmt(TOTALS.tax)} />
                <KV k="Total" kZh="总额" v={fmt(TOTALS.total)} big />
              </div>
            </Card>
        </div>

        {/* RIGHT — payment */}
        <Card style={{ display:'flex', flexDirection:'column', padding: 22, minHeight: 0 }}>
          {/* Method tabs */}
          <div style={{ display:'flex', gap: 10 }}>
            <MethodTab active icon="cash" label="Cash · 现金" sub="Quick tender" />
            <MethodTab icon="qr" label="PayNow · 扫码" sub="Scan to pay" />
            <MethodTab icon="card" label="Card · 信用卡" sub="Tap or insert" />
          </div>

          {/* Amount + change strip */}
          <div style={{ marginTop: 22, display:'grid', gridTemplateColumns:'1fr 1fr', gap: 16, alignItems:'center' }}>
            <BigAmount value={TOTALS.total} size={72} />
            <div style={{
              padding:'18px 22px', borderRadius: 16,
              background: change > 0 ? 'var(--accent-soft)' : 'var(--surface-2)',
              border: '1px dashed var(--line-2)', textAlign:'center'
            }}>
              <div style={{ fontSize: 12, fontWeight: 700, color:'var(--ink-3)', letterSpacing:'.06em', textTransform:'uppercase' }}>
                Change · 找零
              </div>
              <div className="money" style={{ marginTop: 4, fontSize: 44, fontWeight: 800, color: change > 0 ? '#7A5618' : 'var(--ink-4)', letterSpacing:'-.03em' }}>
                {fmt(change)}
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, color:'var(--ink-3)', marginTop: 2 }}>Tendered · 实收 <strong className="money" style={{ color:'var(--ink)' }}>{fmt(tendered)}</strong></div>
            </div>
          </div>

          {/* Quick tender chips */}
          <div style={{ marginTop: 22 }}>
            <SectionTitle hint="Tap once to set tendered amount">Quick tender · 快捷收款</SectionTitle>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap: 10 }}>
              <ChipTender value={TOTALS.total} current={tendered} suffix="exact" />
              <ChipTender value={350} current={tendered} />
              <ChipTender value={400} current={tendered} />
              <ChipTender value={500} current={tendered} />
              <ChipTender value={1000} current={tendered} />
            </div>
          </div>

          {/* Numpad + confirm */}
          <div style={{ marginTop: 18, flex: 1, display:'grid', gridTemplateColumns:'auto 1fr', gap: 18, alignItems:'end' }}>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 76px)', gap: 8 }}>
              {[1,2,3,4,5,6,7,8,9].map(n => <NumKey key={n}>{n}</NumKey>)}
              <NumKey kind="danger">C</NumKey>
              <NumKey>0</NumKey>
              <NumKey kind="op">00</NumKey>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap: 10 }}>
              <div style={{ display:'flex', gap: 10 }}>
                <PrimaryButton tone="ghost" size="md" icon="pause" style={{ flex: 1 }}>Hold · 暂存</PrimaryButton>
                <PrimaryButton tone="ghost" size="md" icon="split" style={{ flex: 1 }}>Split · 分单</PrimaryButton>
              </div>
              <PrimaryButton size="xl" icon="check-circle">
                Confirm · {fmt(tendered)} →
              </PrimaryButton>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

window.PaymentV1Express = PaymentV1Express;
