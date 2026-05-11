import { useState } from 'react';
import { I } from '../icons.jsx';
import { UOMS, DEDS, fmt } from '../data.js';
import { useLang } from '../i18n.jsx';

export function Cart({
  cart, uomObj, dedObj, subTotal, tax, total,
  orderRemarks, setOrderRemarks,
  orderStartDate, setOrderStartDate,
  status, customer,
  setQty, removeItem, patchItem,
  onHold, onCancel, onClear, onCheckout,
  event, onClearEvent,
}) {
  const { lang } = useLang();
  const isCancelled = status === 'Cancelled';
  return (
    <aside className="t2-cart">
      <div className="t2-cart-head">
        <div>
          <div className="t2-cart-title">{lang === 'en' ? 'Order Details' : '订单详情'}</div>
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

      {customer && (
        <div className="t2-cart-customer">
          <div className="t2-cart-customer-av">{customer.initials}</div>
          <div className="t2-cart-customer-info">
            <div className="t2-cart-customer-n">{customer.name} <span>· {customer.nameZh}</span></div>
            <div className="t2-cart-customer-m">{customer.dial} {customer.phone} · {customer.member ? 'Member · 会员' : 'Guest · 访客'}</div>
          </div>
        </div>
      )}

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
            <div className="t2-cart-empty-t">{lang === 'en' ? 'Empty cart' : '购物车为空'}</div>
            <div className="t2-cart-empty-s">
              {lang === 'en'
                ? <>Tap a product to add it. Order will save as <b>Draft</b>.</>
                : <>点击商品加入购物车。订单将自动保存为 <b>草稿</b>。</>}
            </div>
          </div>
        ) : cart.map(it => (
          <CartItem key={it._key} it={it} setQty={setQty} removeItem={removeItem} patchItem={patchItem} />
        ))}
      </div>

      <div className="t2-cart-orderdate">
        <label className="t2-li-field">
          <span>{I.cal} {lang === 'en' ? 'Order start date · 订单生效日' : '订单生效日 · Order start date'}</span>
          <input type="date" value={orderStartDate} onChange={e => setOrderStartDate(e.target.value)} />
        </label>
      </div>

      <div className="t2-cart-remarks">
        <div className="t2-cart-remarks-l">
          {I.note} <span>{lang === 'en' ? 'Order-level remarks · 订单备注' : '订单备注 · Order remarks'}</span>
        </div>
        <textarea
          rows="2"
          placeholder={lang === 'en' ? 'Notes for the whole order (visible on receipt)…' : '整笔订单备注（将显示在收据上）…'}
          value={orderRemarks}
          onChange={e => setOrderRemarks(e.target.value)}
        />
      </div>

      <div className="t2-cart-totals">
        <div><span>{lang === 'en' ? 'Subtotal · 小计' : '小计 · Subtotal'}</span><span className="num">{fmt(subTotal)}</span></div>
        <div><span>{lang === 'en' ? 'Tax · 税' : '税 · Tax'}</span><span className="num">{fmt(tax)}</span></div>
        <div className="t2-cart-totals-grand">
          <span>{lang === 'en' ? 'Total · 总计' : '总计 · Total'}</span><span className="num">{fmt(total)}</span>
        </div>
      </div>

      <div className="t2-cart-actions">
        <button
          className="t2-btn t2-btn-primary"
          onClick={onCheckout}
          disabled={cart.length === 0 || isCancelled}
          title={isCancelled ? 'Cancelled orders cannot be paid' : ''}
        >
          {isCancelled
            ? (lang === 'en' ? 'Order cancelled — cannot pay' : '订单已取消 — 无法收款')
            : <>{lang === 'en' ? 'Checkout · 结账' : '结账 · Checkout'} → {fmt(total)}</>}
        </button>
        <div className="t2-cart-action-row">
          <button
            className="t2-btn t2-btn-secondary"
            onClick={onHold}
            disabled={cart.length === 0 || status === 'On Hold' || isCancelled}
          >
            {lang === 'en' ? 'Hold Order' : '暂存订单'}<span className="t2-btn-cn">{lang === 'en' ? '暂存' : 'Hold'}</span>
          </button>
          <button
            className="t2-btn t2-btn-danger"
            onClick={onCancel}
            disabled={cart.length === 0 || isCancelled}
          >
            {lang === 'en' ? 'Cancel' : '取消'}<span className="t2-btn-cn">{lang === 'en' ? '取消' : 'Cancel'}</span>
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
  const { lang, pair } = useLang();
  const [open, setOpen] = useState(false);
  const hasMeta = it.dedicationName || it.startDate || it.endDate || it.remarks || it.donateAmount;
  const [primary, secondary] = pair(it.en, it.cn);
  const isDonateMode = it.mode === 'donate';
  const lineTotal = isDonateMode ? (Number(it.donateAmount) || 0) : it.price * it.qty;

  return (
    <div className={'t2-li' + (open ? ' t2-li-open' : '')}>
      <div className="t2-li-row">
        <div className="t2-li-info">
          <div className="t2-li-cn">{primary}</div>
          <div className="t2-li-en">{secondary}</div>
          <div className="t2-li-meta">
            <span>SKU {it.sku}</span>
            <span className="t2-li-meta-dot">·</span>
            <span>{UOMS.find(u => u.id === it.uom).en}</span>
            <span className="t2-li-meta-dot">·</span>
            <span>{DEDS.find(d => d.id === it.ded).en}</span>
            {it.donateAllowed && (
              <>
                <span className="t2-li-meta-dot">·</span>
                <span className={'t2-li-mode ' + (isDonateMode ? 't2-li-mode-donate' : 't2-li-mode-outright')}>
                  {isDonateMode ? 'DONATE · 随喜' : 'OUTRIGHT · 标价'}
                </span>
              </>
            )}
          </div>
        </div>
        {!isDonateMode ? (
          <div className="t2-li-stepper">
            <button onClick={() => setQty(it._key, -1)}>{I.minus}</button>
            <span className="num">{it.qty}</span>
            <button onClick={() => setQty(it._key, 1)}>{I.plus}</button>
          </div>
        ) : (
          <div className="t2-li-donate-input">
            <span>$</span>
            <input
              type="number" min="0" inputMode="decimal"
              value={it.donateAmount || ''}
              onChange={e => patchItem(it._key, { donateAmount: e.target.value })}
              placeholder="any"
            />
          </div>
        )}
        <div className="t2-li-price num">{fmt(lineTotal)}</div>
      </div>
      <div className="t2-li-actions">
        <button
          className={'t2-li-toggle' + (open ? ' t2-li-toggle-on' : '')}
          onClick={() => setOpen(o => !o)}
        >
          {open ? I.chevDn : I.chev} {open ? (lang === 'en' ? 'Hide' : '收起') : (lang === 'en' ? 'Add' : '添加')} {lang === 'en' ? 'dedication & dates' : '名字与日期'}
          {hasMeta && !open && <span className="t2-li-meta-dot t2-li-toggle-flag">●</span>}
        </button>
        <button className="t2-li-rm" onClick={() => removeItem(it._key)}>{I.bin} {lang === 'en' ? 'Remove' : '移除'}</button>
      </div>
      {open && (
        <div className="t2-li-detail">
          {it.donateAllowed && (
            <div className="t2-li-modeswitch">
              <button
                className={'t2-li-modebtn' + (!isDonateMode ? ' t2-li-modebtn-on' : '')}
                onClick={() => patchItem(it._key, { mode: 'outright', donateAmount: '' })}
              >
                {lang === 'en' ? 'Outright purchase' : '标价购买'}
                <span>{fmt(it.price)} · per unit</span>
              </button>
              <button
                className={'t2-li-modebtn' + (isDonateMode ? ' t2-li-modebtn-on' : '')}
                onClick={() => patchItem(it._key, { mode: 'donate' })}
              >
                {lang === 'en' ? 'Donate (any amount)' : '随喜 (任意金额)'}
                <span>{lang === 'en' ? 'Devotee picks the amount' : '由信众决定金额'}</span>
              </button>
            </div>
          )}
          <label className="t2-li-field">
            <span>{I.user} {lang === 'en' ? 'Dedication name · 名字' : '名字 · Dedication name'}</span>
            <input
              value={it.dedicationName}
              onChange={e => patchItem(it._key, { dedicationName: e.target.value })}
              placeholder="e.g. 陳大文 / Tan Tai Boon"
            />
          </label>
          <div className="t2-li-row2">
            <label className="t2-li-field">
              <span>{I.cal} {lang === 'en' ? 'Start date' : '开始日期'}</span>
              <input
                type="date"
                value={it.startDate}
                onChange={e => patchItem(it._key, { startDate: e.target.value })}
              />
            </label>
            <label className="t2-li-field">
              <span>{I.cal} {lang === 'en' ? 'End date' : '结束日期'}</span>
              <input
                type="date"
                value={it.endDate}
                onChange={e => patchItem(it._key, { endDate: e.target.value })}
              />
            </label>
          </div>
          <label className="t2-li-field">
            <span>{I.note} {lang === 'en' ? 'Item remarks · 备注' : '备注 · Item remarks'}</span>
            <input
              value={it.remarks}
              onChange={e => patchItem(it._key, { remarks: e.target.value })}
              placeholder={lang === 'en' ? 'Any special note for this item…' : '此商品的特别备注…'}
            />
          </label>
        </div>
      )}
    </div>
  );
}
