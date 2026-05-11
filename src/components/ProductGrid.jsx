import { I } from '../icons.jsx';
import { fmt } from '../data.js';
import { useLang } from '../i18n.jsx';

export function ProductGrid({ items, onAdd, cart, uom, ded }) {
  const { lang, pair } = useLang();

  if (!items.length) {
    return (
      <div className="t2-empty">
        <div className="t2-empty-ic">{I.search}</div>
        <div className="t2-empty-t">{lang === 'en' ? 'No products at this level' : '此层级暂无商品'}</div>
        <div className="t2-empty-s">{lang === 'en' ? 'Pick a sub-category from the breadcrumb above' : '请从上方面包屑选择子类'}</div>
      </div>
    );
  }

  return (
    <div className="t2-grid">
      {items.map(it => {
        const k = `${it.sku}|${uom}|${ded}`;
        const inCart = cart.find(x => x._key === k);
        const [primary, secondary] = pair(it.en, it.cn);
        const helper = lang === 'en' ? it.desc : (it.descCn || it.desc);
        return (
          <button key={it.sku} className={'t2-card' + (inCart ? ' t2-card-in' : '')} onClick={() => onAdd(it)}>
            <div className="t2-card-head">
              <div className="t2-card-thumb" aria-hidden>{it.icon || '🏮'}</div>
              <div className="t2-card-sku">{it.sku}</div>
            </div>
            <div className="t2-card-cn">{primary}</div>
            <div className="t2-card-en">{secondary}</div>
            {helper && <div className="t2-card-desc">{helper}</div>}
            <div className="t2-card-foot">
              <div className="t2-card-price">{it.price === 0 ? (lang === 'en' ? 'Open · Donate' : '随喜') : fmt(it.price)}</div>
              {inCart
                ? <div className="t2-card-qty">{I.check} {inCart.qty} {lang === 'en' ? 'in cart' : '已加入'}</div>
                : <div className="t2-card-add">{I.plus} {lang === 'en' ? 'Add' : '加入'}</div>}
            </div>
          </button>
        );
      })}
    </div>
  );
}
