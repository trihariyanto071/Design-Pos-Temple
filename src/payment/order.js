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

export function buildPaymentOrder({ orderId, cart, event, orderRemarks, customer }) {
  const items = cart.map(it => ({
    sku: it.sku,
    nameZh: it.cn,
    nameEn: it.en,
    dedication: it.dedicationName?.trim() || '—',
    qty: it.qty,
    price: it.mode === 'donate' ? (Number(it.donateAmount) || 0) : it.price,
    uom: uomLabel(it.uom),
  }));

  const sub = items.reduce((s, i) => s + i.qty * i.price, 0);
  const memberDiscount = customer?.member && sub > 0 ? -10 : 0;
  const fees = memberDiscount ? [{ label: 'Member discount · 会员折扣', value: memberDiscount }] : [];
  const tax = 0;
  const total = sub + fees.reduce((s, f) => s + f.value, 0) + tax;
  const totals = { sub, fees: fees.reduce((s, f) => s + f.value, 0), tax, total };

  const cust = customer
    ? { name: customer.name, nameZh: customer.nameZh || '—', initials: customer.initials, phone: `${customer.dial} ${customer.phone}`, email: customer.email || '—', member: customer.member }
    : FALLBACK_CUSTOMER;

  return {
    order: {
      id: orderId,
      cashier: 'officer.tan',
      station: 'Counter A',
      customer: cust,
      ceremony: inferCeremony(event),
      items,
      fees,
      tax,
      remarks: orderRemarks || '',
      suggestedTender: nextRoundTender(total),
    },
    totals,
  };
}

function nextRoundTender(total) {
  if (total <= 0) return 0;
  const steps = [50, 100, 150, 200, 300, 400, 500, 750, 1000, 1500, 2000];
  return steps.find(s => s >= total) || Math.ceil(total / 100) * 100;
}
