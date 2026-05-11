import { useState, useMemo } from 'react';
import { TAX, EVENTS, UOMS, DEDS } from './data.js';
import { Header } from './components/Header.jsx';
import { EventStrip } from './components/EventStrip.jsx';
import { Accordion } from './components/Accordion.jsx';
import { Breadcrumb, Browser } from './components/Browser.jsx';
import { ProductGrid } from './components/ProductGrid.jsx';
import { Cart } from './components/Cart.jsx';
import { RetrieveModal, ConfirmModal } from './components/Modals.jsx';
import { I } from './icons.jsx';
import { PaymentScreen } from './payment/PaymentScreen.jsx';
import { buildPaymentOrder } from './payment/order.js';

export default function App() {
  // Order state
  const [orderId] = useState(() => '#26' + Math.floor(Math.random() * 9000 + 1000));
  const [status, setStatus] = useState('Draft'); // Draft | On Hold | Cancelled
  const [eventId, setEventId] = useState(EVENTS.find(e => e.isDefault)?.id || null);
  const [uom, setUom] = useState(UOMS.find(u => u.default)?.id);
  const [ded, setDed] = useState(DEDS.find(d => d.default)?.id);
  const [accordion, setAccordion] = useState({ uom: false, ded: false });

  // Browse state
  const [path, setPath] = useState(['Products', 'Blessing', 'Lamp']);
  const [query, setQuery] = useState('');

  // Cart state
  const [cart, setCart] = useState([]);
  const [orderRemarks, setOrderRemarks] = useState('');
  const [retrieveOpen, setRetrieveOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);
  const [view, setView] = useState('cart'); // 'cart' | 'payment'

  // Saved drafts/holds (mock)
  const [saved] = useState([
    { id: '#260112', status: 'Draft',   updatedAt: 'Today 09:14',     items: 3, total: 384, by: 'Counter A' },
    { id: '#260109', status: 'On Hold', updatedAt: 'Today 08:42',     items: 1, total: 128, by: 'Counter B', customer: 'Mr. Tan' },
    { id: '#260107', status: 'Draft',   updatedAt: 'Yesterday 17:08', items: 5, total: 942, by: 'Counter A' },
  ]);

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

  const subTotal = cart.reduce((s, it) => s + it.price * it.qty, 0);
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
      }];
    });
  }
  function setQty(key, delta) {
    setCart(c => c.map(x => x._key === key ? { ...x, qty: Math.max(1, x.qty + delta) } : x));
  }
  function removeItem(key)         { setCart(c => c.filter(x => x._key !== key)); }
  function patchItem(key, patch)   { setCart(c => c.map(x => x._key === key ? { ...x, ...patch } : x)); }
  function holdOrder()              { setStatus('On Hold'); }
  function cancelOrder()            { setStatus('Cancelled'); }
  function clearAll()               { setCart([]); setStatus('Draft'); setOrderRemarks(''); }

  if (view === 'payment') {
    const { order, totals } = buildPaymentOrder({
      orderId, cart, event, orderRemarks,
    });
    return (
      <PaymentScreen
        order={order}
        totals={totals}
        onBack={() => setView('cart')}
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
                placeholder="Search by name / SKU / 中文"
              />
              {query && (
                <button className="t2-search-clear" onClick={() => setQuery('')}>
                  {I.x}
                </button>
              )}
            </div>
            <div className="t2-counter">
              {filteredItems.length} <span>items</span>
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
          status={status}
          setQty={setQty}
          removeItem={removeItem}
          patchItem={patchItem}
          onHold={holdOrder}
          onCancel={() => setConfirmAction({ kind: 'cancel', do: cancelOrder })}
          onClear={() => setConfirmAction({ kind: 'clear', do: clearAll })}
          onCheckout={() => cart.length > 0 && setView('payment')}
          event={event}
          onClearEvent={() => setEventId(null)}
        />
      </div>

      {retrieveOpen && (
        <RetrieveModal
          saved={saved}
          onClose={() => setRetrieveOpen(false)}
          onLoad={(s) => { setStatus(s.status); setRetrieveOpen(false); }}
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
