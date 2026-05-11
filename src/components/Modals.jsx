import { useState } from 'react';
import { I } from '../icons.jsx';
import { fmt } from '../data.js';
import { useLang } from '../i18n.jsx';

function rowTotal(s) {
  if (typeof s.total === 'number') return s.total;
  return (s.cart || []).reduce((acc, it) => {
    if (it.mode === 'donate') return acc + (Number(it.donateAmount) || 0);
    return acc + it.price * it.qty;
  }, 0);
}
function rowItems(s) {
  if (typeof s.items === 'number') return s.items;
  return (s.cart || []).length;
}

export function RetrieveModal({ saved, onClose, onLoad }) {
  const { lang } = useLang();
  const [tab, setTab] = useState('All');
  const filtered = tab === 'All' ? saved : saved.filter(s => s.status === tab);
  return (
    <div className="t2-modal-bg" onClick={onClose}>
      <div className="t2-modal" onClick={e => e.stopPropagation()}>
        <div className="t2-modal-head">
          <div>
            <div className="t2-modal-t">{lang === 'en' ? 'Retrieve transaction' : '提取交易'}</div>
            <div className="t2-modal-s">
              {lang === 'en' ? '提取交易 · drafts and held orders' : 'Drafts and held orders · 草稿与暂存订单'}
            </div>
          </div>
          <button className="t2-modal-x" onClick={onClose}>{I.x}</button>
        </div>
        <div className="t2-modal-tabs">
          {['All', 'Draft', 'On Hold'].map(t => (
            <button
              key={t}
              className={'t2-modal-tab' + (tab === t ? ' t2-modal-tab-on' : '')}
              onClick={() => setTab(t)}
            >
              {t}
              <span className="t2-modal-tab-n">
                {t === 'All' ? saved.length : saved.filter(s => s.status === t).length}
              </span>
            </button>
          ))}
        </div>
        <div className="t2-modal-list">
          {filtered.length === 0 && (
            <div style={{ padding: '24px', textAlign: 'center', color: 'var(--ink-3)', fontWeight: 600 }}>
              {lang === 'en' ? 'No saved transactions in this view.' : '此视图暂无保存的订单。'}
            </div>
          )}
          {filtered.map(s => (
            <button key={s.id} className="t2-modal-row" onClick={() => onLoad(s)}>
              <div className="t2-modal-row-l">
                <div className="t2-modal-row-id">{s.id}</div>
                <div className="t2-modal-row-meta">
                  {rowItems(s)} {lang === 'en' ? 'items' : '项'} · {s.by}{s.customer ? ' · ' + (s.customer.name || s.customer) : ''}
                </div>
              </div>
              <div className="t2-modal-row-r">
                <div className={'t2-modal-row-status t2-modal-row-status-' + s.status.replace(' ', '')}>{s.status}</div>
                <div className="t2-modal-row-time">{s.updatedAt}</div>
                <div className="t2-modal-row-total num">{fmt(rowTotal(s))}</div>
                <span className="t2-modal-row-chev">{I.chev}</span>
              </div>
            </button>
          ))}
        </div>
        <div className="t2-modal-foot">
          {lang === 'en'
            ? 'Drafts and On-Hold orders can be edited. Cancelled orders are read-only.'
            : '草稿与暂存订单可继续编辑 · 已取消订单仅可查看。'}
        </div>
      </div>
    </div>
  );
}

const CONFIRM_COPY_EN = {
  cancel: { t: 'Cancel this order?', s: 'Status will become Cancelled. The order will be archived (read-only) and removed from the active list.', cta: 'Yes, cancel order', danger: true },
  clear:  { t: 'Clear all items?',   s: 'This will reset the cart back to a fresh Draft. Item dedications and dates will be lost.', cta: 'Yes, clear', danger: true },
};
const CONFIRM_COPY_ZH = {
  cancel: { t: '取消此订单？', s: '订单状态将变为「已取消」，归档后无法编辑，并将从活动列表移除。', cta: '是，取消订单', danger: true },
  clear:  { t: '清空所有商品？', s: '购物车将恢复为新的草稿，已填写的名字与日期将一并清除。', cta: '是，清空', danger: true },
};

export function ConfirmModal({ kind, onCancel, onConfirm }) {
  const { lang } = useLang();
  const copy = (lang === 'en' ? CONFIRM_COPY_EN : CONFIRM_COPY_ZH)[kind];
  return (
    <div className="t2-modal-bg" onClick={onCancel}>
      <div className="t2-modal t2-modal-sm" onClick={e => e.stopPropagation()}>
        <div className="t2-modal-head">
          <div>
            <div className="t2-modal-t">{copy.t}</div>
            <div className="t2-modal-s">{copy.s}</div>
          </div>
        </div>
        <div className="t2-modal-actions">
          <button className="t2-btn t2-btn-secondary" onClick={onCancel}>
            {lang === 'en' ? 'Keep editing' : '继续编辑'}
          </button>
          <button
            className={'t2-btn ' + (copy.danger ? 't2-btn-danger' : 't2-btn-primary')}
            onClick={onConfirm}
          >
            {copy.cta}
          </button>
        </div>
      </div>
    </div>
  );
}
