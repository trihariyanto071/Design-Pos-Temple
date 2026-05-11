import { useState, useMemo } from 'react';
import { TAX, EVENTS, UOMS, DEDS } from './data.js';
import { LangProvider, useLang } from './i18n.jsx';
import { Header } from './components/Header.jsx';
import { EventStrip } from './components/EventStrip.jsx';
import { Accordion } from './components/Accordion.jsx';
import { Breadcrumb, Browser } from './components/Browser.jsx';
import { ProductGrid } from './components/ProductGrid.jsx';
import { Cart } from './components/Cart.jsx';
import { RetrieveModal, ConfirmModal } from './components/Modals.jsx';
import { CustomerModal } from './components/CustomerModal.jsx';
import { DonationModal } from './components/DonationModal.jsx';
import { ReceiptScreen } from './components/ReceiptScreen.jsx';
import { I } from './icons.jsx';
import { PaymentScreen } from './payment/PaymentScreen.jsx';
import { buildPaymentOrder } from './payment/order.js';

const SEED_SAVED = [
  {
    id: '#260112', status: 'Draft', updatedAt: 'Today 09:14',
    by: 'Counter A', customer: null, eventId: 'qyf-2026',
    orderRemarks: 'Devotee will pick up tablet next visit.',
    orderStartDate: '',
    cart: [
      { _key: 'BLP-LMP-001|annual|single', sku: 'BLP-LMP-001', en: 'Buddha Light Lamp',   cn: '佛光灯',     icon: '🪔', price: 128, qty: 1, uom: 'annual', ded: 'single', dedicationName: '陈大文', startDate: '2026-04-04', endDate: '2027-04-03', remarks: '' },
      { _key: 'BLP-LMP-002|annual|single', sku: 'BLP-LMP-002', en: 'Wisdom Lamp',         cn: '智慧灯',     icon: '🪔', price: 168, qty: 1, uom: 'annual', ded: 'single', dedicationName: '陈大文', startDate: '', endDate: '', remarks: '' },
      { _key: 'BLP-OTH-001|annual|single', sku: 'BLP-OTH-001', en: 'Blessing Tablet',     cn: '祈福牌位',   icon: '🪧', price: 38,  qty: 2, uom: 'annual', ded: 'single', dedicationName: '陈氏全家', startDate: '', endDate: '', remarks: '' },
    ],
  },
  {
    id: '#260109', status: 'On Hold', updatedAt: 'Today 08:42',
    by: 'Counter B', customer: { id: 'D-0001', name: 'Tan Tai Boon', nameZh: '陈大文', dial: '+65', phone: '91234567', email: 'tantb@example.com', member: true, initials: 'TT' },
    eventId: 'qyf-2026', orderRemarks: '', orderStartDate: '',
    cart: [
      { _key: 'BLP-LMP-001|annual|single', sku: 'BLP-LMP-001', en: 'Buddha Light Lamp', cn: '佛光灯', icon: '🪔', price: 128, qty: 1, uom: 'annual', ded: 'single', dedicationName: 'Mr. Tan', startDate: '', endDate: '', remarks: '' },
    ],
  },
];

function totalsForCart(c) {
  return c.reduce((s, it) => {
    if (it.mode === 'donate') return s + (Number(it.donateAmount) || 0);
    return s + it.price * it.qty;
  }, 0);
}

function newOrderId() {
  return '#26' + Math.floor(Math.random() * 9000 + 1000);
}

function AppInner() {
  // Order state
  const [orderId, setOrderId] = useState(newOrderId);
  const [status, setStatus] = useState('Draft');
  const [eventId, setEventId] = useState(EVENTS.find(e => e.isDefault)?.id || null);
  const [uom, setUom] = useState(UOMS.find(u => u.default)?.id);
  const [ded, setDed] = useState(DEDS.find(d => d.default)?.id);
  const [accordion, setAccordion] = useState({ uom: false, ded: false });
  const [customer, setCustomer] = useState(null);

  // Browse state
  const [path, setPath] = useState(['Products', 'Blessing', 'Lamp']);
  const [query, setQuery] = useState('');

  // Cart state
  const [cart, setCart] = useState([]);
  const [orderRemarks, setOrderRemarks] = useState('');
  const [orderStartDate, setOrderStartDate] = useState('');
  const [retrieveOpen, setRetrieveOpen] = useState(false);
  const [customerOpen, setCustomerOpen] = useState(false);
  const [donationOpen, setDonationOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);
  const [view, setView] = useState('cart'); // 'cart' | 'payment' | 'receipt'
  const [receipt, setReceipt] = useState(null);

  const [saved, setSaved] = useState(SEED_SAVED);
  const { lang } = useLang();

  const event = EVENTS.find(e => e.id === eventId);
  const uomObj = UOMS.find(u => u.id === uom);
  const dedObj = DEDS.find(d => d.id === ded);

  const itemsAtPath = useMemo(() => {
    let n = TAX[path[0]];
    if (!n) return [];
    if (path[1]) n = n.children?.[path[1]];
    if (!n) return [];
    if (path[2]) n = n.children?.[path[2]];
    if (!n) return [];
    return n.items || [];
  }, [path]);

  const filteredItems = useMemo(() => {
    if (!query.trim()) return itemsAtPath;
    const q = query.trim().toLowerCase();
    const all = [];
    Object.entries(TAX).forEach(([gk, g]) => {
      Object.entries(g.children).forEach(([ck, c]) => {
        Object.entries(c.children).forEach(([sk, s]) => {
          (s.items || []).forEach(it => all.push({ ...it, _path: [gk, ck, sk] }));
        });
      });
    });
    return all.filter(
      it => it.en.toLowerCase().includes(q) || it.cn.includes(query) || it.sku.toLowerCase().includes(q)
    );
  }, [itemsAtPath, query]);

  const subTotal = totalsForCart(cart);
  const tax = 0;
  const total = subTotal + tax;

  function addToCart(item) {
    setCart(c => {
      const k = `${item.sku}|${uom}|${ded}`;
      const found = c.find(x => x._key === k);
      if (found) return c.map(x => x._key === k ? { ...x, qty: x.qty + 1 } : x);
      return [...c, {
        _key: k, ...item, qty: 1, uom, ded,
        startDate: '', endDate: '', remarks: '', dedicationName: '',
        mode: item.donateAllowed ? 'outright' : undefined,
        donateAmount: '',
      }];
    });
  }
  function setQty(key, delta) {
    setCart(c => c.map(x => x._key === key ? { ...x, qty: Math.max(1, x.qty + delta) } : x));
  }
  function removeItem(key)       { setCart(c => c.filter(x => x._key !== key)); }
  function patchItem(key, patch) { setCart(c => c.map(x => x._key === key ? { ...x, ...patch } : x)); }

  function snapshot(stat) {
    return {
      id: orderId, status: stat,
      updatedAt: 'Just now',
      by: 'Counter A',
      customer, eventId,
      orderRemarks, orderStartDate,
      cart,
    };
  }

  function holdOrder() {
    if (cart.length === 0) return;
    setStatus('On Hold');
    setSaved(s => [snapshot('On Hold'), ...s.filter(x => x.id !== orderId)]);
  }
  function cancelOrder() {
    setStatus('Cancelled');
    setSaved(s => s.filter(x => x.id !== orderId));
  }
  function clearAll() {
    setCart([]);
    setStatus('Draft');
    setOrderRemarks('');
    setOrderStartDate('');
    setOrderId(newOrderId());
    setSaved(s => s.filter(x => x.id !== orderId));
  }

  function loadSaved(s) {
    setOrderId(s.id);
    setStatus(s.status);
    setEventId(s.eventId || null);
    setOrderRemarks(s.orderRemarks || '');
    setOrderStartDate(s.orderStartDate || '');
    setCustomer(s.customer || null);
    setCart(s.cart || []);
    setRetrieveOpen(false);
  }

  function finishPayment({ method, methodCn, tendered, change, items, donation }) {
    setReceipt({
      orderId,
      method, methodCn,
      subTotal,
      tendered, change,
      customer, event,
      orderRemarks, orderStartDate,
      items, donation,
    });
    setSaved(s => s.filter(x => x.id !== orderId));
    setView('receipt');
  }

  function startNewOrder() {
    setReceipt(null);
    setCart([]);
    setOrderRemarks('');
    setOrderStartDate('');
    setStatus('Draft');
    setCustomer(null);
    setOrderId(newOrderId());
    setView('cart');
  }

  if (view === 'receipt' && receipt) {
    return <ReceiptScreen receipt={receipt} onDone={startNewOrder} />;
  }

  if (view === 'payment') {
    const { order, totals } = buildPaymentOrder({
      orderId, cart, event, orderRemarks, customer,
    });
    return (
      <PaymentScreen
        order={order}
        totals={totals}
        onBack={() => setView('cart')}
        onConfirm={(payload) => finishPayment({ ...payload, items: cart })}
      />
    );
  }

  return (
    <div className="t2-root">
      <Header
        orderId={orderId}
        status={status}
        onRetrieve={() => setRetrieveOpen(true)}
        savedCount={saved.length}
        customer={customer}
        onOpenCustomer={() => setCustomerOpen(true)}
        onOpenDonation={() => setDonationOpen(true)}
      />

      <EventStrip events={EVENTS} eventId={eventId} setEventId={setEventId} />

      <Accordion
        accordion={accordion}
        setAccordion={setAccordion}
        uom={uom} setUom={setUom} uomObj={uomObj}
        ded={ded} setDed={setDed} dedObj={dedObj}
      />

      <div className="t2-body">
        <main className="t2-main">
          <div className="t2-search-row">
            <div className="t2-search">
              <span className="t2-search-ic">{I.search}</span>
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder={lang === 'en' ? 'Search by name / SKU / 中文' : '搜索名称 / SKU / English'}
              />
              {query && (
                <button className="t2-search-clear" onClick={() => setQuery('')}>
                  {I.x}
                </button>
              )}
            </div>
            <div className="t2-counter">
              {filteredItems.length} <span>{lang === 'en' ? 'items' : '商品'}</span>
            </div>
          </div>

          {!query && <Breadcrumb path={path} setPath={setPath} />}
          {!query && <Browser path={path} setPath={setPath} />}

          <ProductGrid items={filteredItems} onAdd={addToCart} cart={cart} uom={uom} ded={ded} />
        </main>

        <Cart
          cart={cart}
          uomObj={uomObj}
          dedObj={dedObj}
          subTotal={subTotal}
          tax={tax}
          total={total}
          orderRemarks={orderRemarks}
          setOrderRemarks={setOrderRemarks}
          orderStartDate={orderStartDate}
          setOrderStartDate={setOrderStartDate}
          status={status}
          customer={customer}
          setQty={setQty}
          removeItem={removeItem}
          patchItem={patchItem}
          onHold={holdOrder}
          onCancel={() => setConfirmAction({ kind: 'cancel', do: cancelOrder })}
          onClear={() => setConfirmAction({ kind: 'clear', do: clearAll })}
          onCheckout={() => cart.length > 0 && status !== 'Cancelled' && setView('payment')}
          event={event}
          onClearEvent={() => setEventId(null)}
        />
      </div>

      {retrieveOpen && (
        <RetrieveModal
          saved={saved}
          onClose={() => setRetrieveOpen(false)}
          onLoad={loadSaved}
        />
      )}
      {customerOpen && (
        <CustomerModal
          initial={customer}
          onClose={() => setCustomerOpen(false)}
          onSave={(c) => { setCustomer(c); setCustomerOpen(false); }}
        />
      )}
      {donationOpen && (
        <DonationModal
          onClose={() => setDonationOpen(false)}
          onSubmit={(don) => {
            setDonationOpen(false);
            setReceipt({
              orderId, method: 'cash', methodCn: '现金',
              subTotal: don.amount, tendered: don.amount, change: 0,
              customer: don.donor?.anonymous ? null : {
                name: don.donor.name, nameZh: don.donor.nameZh,
                dial: don.donor.dial, phone: don.donor.phone, email: don.donor.email,
              },
              event: null, orderRemarks: '', orderStartDate: '',
              items: [], donation: don,
            });
            setView('receipt');
          }}
        />
      )}
      {confirmAction && (
        <ConfirmModal
          kind={confirmAction.kind}
          onCancel={() => setConfirmAction(null)}
          onConfirm={() => { confirmAction.do(); setConfirmAction(null); }}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <LangProvider initial="zh">
      <AppInner />
    </LangProvider>
  );
}
