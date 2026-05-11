import { useState } from 'react';
import { PaymentV1Express } from './V1Express.jsx';
import { PaymentV2QRHero } from './V2QRHero.jsx';
import { PaymentV3Stack } from './V3Stack.jsx';
import { PaymentV4Compact } from './V4Compact.jsx';

const VARIATIONS = [
  { id: 'v4', label: 'V4 · Compact',     hint: 'Speed champion ★',     Cmp: PaymentV4Compact },
  { id: 'v3', label: 'V3 · Method Stack', hint: 'New cashiers ★',       Cmp: PaymentV3Stack },
  { id: 'v1', label: 'V1 · Express',     hint: 'Refined familiar',     Cmp: PaymentV1Express },
  { id: 'v2', label: 'V2 · QR Hero',     hint: 'PayNow first',         Cmp: PaymentV2QRHero },
];

export function PaymentScreen({ order, totals, onBack, onConfirm }) {
  const [active, setActive] = useState('v4');
  const Cmp = VARIATIONS.find(v => v.id === active).Cmp;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#f0eee9' }}>
      <div style={{
        flex: '0 0 auto',
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '8px 14px',
        background: 'var(--ink)', color: '#fff',
        borderBottom: '1px solid rgba(255,255,255,.08)',
      }}>
        <span style={{
          fontSize: 11, fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase',
          color: 'rgba(255,255,255,.55)', marginRight: 8,
        }}>Direction</span>
        {VARIATIONS.map(v => (
          <button
            key={v.id}
            onClick={() => setActive(v.id)}
            className="focus-ring btn-press"
            style={{
              padding: '7px 12px', borderRadius: 8, border: 'none', cursor: 'pointer',
              background: active === v.id ? '#fff' : 'rgba(255,255,255,.08)',
              color: active === v.id ? 'var(--ink)' : '#fff',
              fontWeight: 800, fontSize: 12,
              display: 'inline-flex', alignItems: 'baseline', gap: 6,
            }}
          >
            {v.label}
            <span style={{ fontWeight: 600, fontSize: 11, opacity: 0.7 }}>{v.hint}</span>
          </button>
        ))}
        <span style={{ flex: 1 }} />
        <span style={{ fontSize: 11, color: 'rgba(255,255,255,.55)', fontWeight: 600 }}>
          Switch direction · same order, four UX takes
        </span>
      </div>

      <div style={{ flex: 1, minHeight: 0 }}>
        <Cmp order={order} totals={totals} onBack={onBack} onConfirm={onConfirm} />
      </div>
    </div>
  );
}
