import { I } from '../icons.jsx';
import { fmt } from '../data.js';

export function ProductGrid({ items, onAdd, cart, uom, ded }) {
  if (!items.length) {
    return (
      <div className="t2-empty">
        <div className="t2-empty-ic">{I.search}</div>
        <div className="t2-empty-t">No products at this level</div>
        <div className="t2-empty-s">Pick a sub-category from the breadcrumb above</div>
      </div>
    );
  }
  return (
    <div className="t2-grid">
      {items.map(it => {
        const k = `${it.sku}|${uom}|${ded}`;
        const inCart = cart.find(x => x._key === k);
        return (
          <button
            key={it.sku}
            className={'t2-card' + (inCart ? ' t2-card-in' : '')}
            onClick={() => onAdd(it)}
          >
            <div className="t2-card-sku">{it.sku}</div>
            <div className="t2-card-cn">{it.cn}</div>
            <div className="t2-card-en">{it.en}</div>
            <div className="t2-card-foot">
              <div className="t2-card-price">{fmt(it.price)}</div>
              {inCart
                ? <div className="t2-card-qty">{I.check} {inCart.qty} in cart</div>
                : <div className="t2-card-add">{I.plus} Add</div>}
            </div>
          </button>
        );
      })}
    </div>
  );
}
