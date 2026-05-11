import { UOMS } from '../data.js';

// The payment screens were designed against MOCK_ORDER (customer + ceremony + items).
// The TabletV2 cart only captures items + dedications. We synthesize the missing
// fields from sensible defaults so the variations stay visually meaningful and the
// totals/items reflect what the cashier actually rang up.

const FALLBACK_CUSTOMER = {
  name: 'Walk-in Devotee', nameZh: '现场信众', initials: 'WI',
  phone: '—', email: '—', member: 'Devotee · 信众',
};

const FALLBACK_CEREMONY = {
  category: 'Daily Offering · 日常',
  event: 'No event tagged',
  eventEn: '',
  date: '—',
};

function uomLabel(id) {
  return UOMS.find(u => u.id === id)?.en || id || 'Per session';
}

function inferCeremony(event) {
  if (!event) return FALLBACK_CEREMONY;
  return {
    category: '法會 · Puja',
    event: event.cn,
    eventEn: event.name,
    date: event.dates,
  };
}

export function buildPaymentOrder({ orderId, cart, event, orderRemarks }) {
  const items = cart.map(it => ({
    sku: it.sku,
    nameZh: it.cn,
    nameEn: it.en,
    dedication: it.dedicationName?.trim() || '—',
    qty: it.qty,
    price: it.price,
    uom: uomLabel(it.uom),
  }));

  const sub = items.reduce((s, i) => s + i.qty * i.price, 0);
  const fees = []; // hook for member discounts, coupons, etc.
  const tax = 0;
  const totals = {
    sub,
    fees: fees.reduce((s, f) => s + f.value, 0),
    tax,
    total: sub + fees.reduce((s, f) => s + f.value, 0) + tax,
  };

  return {
    order: {
      id: orderId,
      cashier: 'officer.tan',
      station: 'Counter A',
      customer: FALLBACK_CUSTOMER,
      ceremony: inferCeremony(event),
      items,
      fees,
      tax,
      remarks: orderRemarks || '',
      suggestedTender: nextRoundTender(totals.total),
    },
    totals,
  };
}

function nextRoundTender(total) {
  if (total <= 0) return 0;
  const steps = [50, 100, 150, 200, 300, 400, 500, 750, 1000, 1500, 2000];
  return steps.find(s => s >= total) || Math.ceil(total / 100) * 100;
}
