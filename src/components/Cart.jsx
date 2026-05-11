import { useState } from 'react';
import { I } from '../icons.jsx';
import { UOMS, DEDS, fmt } from '../data.js';

export function Cart({
  cart, uomObj, dedObj, subTotal, tax, total,
  orderRemarks, setOrderRemarks, status,
  setQty, removeItem, patchItem,
  onHold, onCancel, onClear, onCheckout,
  event, onClearEvent,
}) {
  return (
    <aside className="t2-cart">
      <div className="t2-cart-head">
        <div>
          <div className="t2-cart-title">Order Details · 订单详情</div>
          <div className="t2-cart-sub">
            {cart.length} item{cart.length !== 1 ? 's' : ''} · UOM {uomObj.en} · {dedObj.en} dedication
          </div>
        </div>
        {cart.length > 0 && (
          <button className="t2-cart-clear" onClick={onClear} title="Clear all items">
            {I.bin}
          </button>
        )}
      </div>

      {event && (
        <div className="t2-cart-event">
          <div>
            <div className="t2-cart-event-l">EVENT TAG · 活动标签</div>
            <div className="t2-cart-event-n">{event.name}</div>
            <div className="t2-cart-event-cn">{event.cn} · {event.dates}</div>
          </div>
          <button onClick={onClearEvent} title="Clear event">{I.x}</button>
        </div>
      )}

      <div className="t2-cart-list">
        {cart.length === 0 ? (
          <div className="t2-cart-empty">
            <div className="t2-cart-empty-ic">🛒</div>
            <div className="t2-cart-empty-t">Empty cart</div>
            <div className="t2-cart-empty-s">
              Tap a product to add it. Order will save as <b>Draft</b>.
            </div>
          </div>
        ) : cart.map(it => (
          <CartItem key={it._key} it={it} setQty={setQty} removeItem={removeItem} patchItem={patchItem} />
        ))}
      </div>

      <div className="t2-cart-remarks">
        <div className="t2-cart-remarks-l">
          {I.note} <span>Order-level remarks · 订单备注</span>
        </div>
        <textarea
          rows="2"
          placeholder="Notes for the whole order (visible on receipt)…"
          value={orderRemarks}
          onChange={e => setOrderRemarks(e.target.value)}
        />
      </div>

      <div className="t2-cart-totals">
        <div><span>Subtotal · 小计</span><span className="num">{fmt(subTotal)}</span></div>
        <div><span>Tax · 税</span><span className="num">{fmt(tax)}</span></div>
        <div className="t2-cart-totals-grand">
          <span>Total · 总计</span><span className="num">{fmt(total)}</span>
        </div>
      </div>

      <div className="t2-cart-actions">
        <button className="t2-btn t2-btn-primary" onClick={onCheckout} disabled={cart.length === 0}>
          Checkout · 结账 → {fmt(total)}
        </button>
        <div className="t2-cart-action-row">
          <button
            className="t2-btn t2-btn-secondary"
            onClick={onHold}
            disabled={cart.length === 0 || status === 'On Hold'}
          >
            Hold Order<span className="t2-btn-cn">暂存</span>
          </button>
          <button
            className="t2-btn t2-btn-danger"
            onClick={onCancel}
            disabled={cart.length === 0 || status === 'Cancelled'}
          >
            Cancel<span className="t2-btn-cn">取消</span>
          </button>
        </div>
        <div className="t2-cart-foot">
          Status updates automatically · Draft (auto) · On Hold (officer) · Cancelled (officer)
        </div>
      </div>
    </aside>
  );
}

function CartItem({ it, setQty, removeItem, patchItem }) {
  const [open, setOpen] = useState(false);
  const hasMeta = it.dedicationName || it.startDate || it.endDate || it.remarks;
  return (
    <div className={'t2-li' + (open ? ' t2-li-open' : '')}>
      <div className="t2-li-row">
        <div className="t2-li-info">
          <div className="t2-li-cn">{it.cn}</div>
          <div className="t2-li-en">{it.en}</div>
          <div className="t2-li-meta">
            <span>SKU {it.sku}</span>
            <span className="t2-li-meta-dot">·</span>
            <span>{UOMS.find(u => u.id === it.uom).en}</span>
            <span className="t2-li-meta-dot">·</span>
            <span>{DEDS.find(d => d.id === it.ded).en}</span>
          </div>
        </div>
        <div className="t2-li-stepper">
          <button onClick={() => setQty(it._key, -1)}>{I.minus}</button>
          <span className="num">{it.qty}</span>
          <button onClick={() => setQty(it._key, 1)}>{I.plus}</button>
        </div>
        <div className="t2-li-price num">{fmt(it.price * it.qty)}</div>
      </div>
      <div className="t2-li-actions">
        <button
          className={'t2-li-toggle' + (open ? ' t2-li-toggle-on' : '')}
          onClick={() => setOpen(o => !o)}
        >
          {open ? I.chevDn : I.chev} {open ? 'Hide' : 'Add'} dedication & dates
          {hasMeta && !open && <span className="t2-li-meta-dot t2-li-toggle-flag">●</span>}
        </button>
        <button className="t2-li-rm" onClick={() => removeItem(it._key)}>{I.bin} Remove</button>
      </div>
      {open && (
        <div className="t2-li-detail">
          <label className="t2-li-field">
            <span>{I.user} Dedication name · 名字</span>
            <input
              value={it.dedicationName}
              onChange={e => patchItem(it._key, { dedicationName: e.target.value })}
              placeholder="e.g. 陳大文 / Tan Tai Boon"
            />
          </label>
          <div className="t2-li-row2">
            <label className="t2-li-field">
              <span>{I.cal} Start date</span>
              <input
                type="date"
                value={it.startDate}
                onChange={e => patchItem(it._key, { startDate: e.target.value })}
              />
            </label>
            <label className="t2-li-field">
              <span>{I.cal} End date</span>
              <input
                type="date"
                value={it.endDate}
                onChange={e => patchItem(it._key, { endDate: e.target.value })}
              />
            </label>
          </div>
          <label className="t2-li-field">
            <span>{I.note} Item remarks · 备注</span>
            <input
              value={it.remarks}
              onChange={e => patchItem(it._key, { remarks: e.target.value })}
              placeholder="Any special note for this item…"
            />
          </label>
        </div>
      )}
    </div>
  );
}
