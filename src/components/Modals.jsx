import { useState } from 'react';
import { I } from '../icons.jsx';
import { fmt } from '../data.js';

export function RetrieveModal({ saved, onClose, onLoad }) {
  const [tab, setTab] = useState('All');
  const filtered = tab === 'All' ? saved : saved.filter(s => s.status === tab);
  return (
    <div className="t2-modal-bg" onClick={onClose}>
      <div className="t2-modal" onClick={e => e.stopPropagation()}>
        <div className="t2-modal-head">
          <div>
            <div className="t2-modal-t">Retrieve transaction</div>
            <div className="t2-modal-s">提取交易 · drafts and held orders</div>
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
          {filtered.map(s => (
            <button key={s.id} className="t2-modal-row" onClick={() => onLoad(s)}>
              <div className="t2-modal-row-l">
                <div className="t2-modal-row-id">{s.id}</div>
                <div className="t2-modal-row-meta">
                  {s.items} items · {s.by}{s.customer ? ' · ' + s.customer : ''}
                </div>
              </div>
              <div className="t2-modal-row-r">
                <div className={'t2-modal-row-status t2-modal-row-status-' + s.status.replace(' ', '')}>
                  {s.status}
                </div>
                <div className="t2-modal-row-time">{s.updatedAt}</div>
                <div className="t2-modal-row-total num">{fmt(s.total)}</div>
                <span className="t2-modal-row-chev">{I.chev}</span>
              </div>
            </button>
          ))}
        </div>
        <div className="t2-modal-foot">
          Drafts and On-Hold orders can be edited. Cancelled orders are read-only.
        </div>
      </div>
    </div>
  );
}

const CONFIRM_COPY = {
  cancel: {
    t: 'Cancel this order?',
    s: 'Status will become Cancelled. The order will be archived (read-only) and removed from the active list.',
    cta: 'Yes, cancel order',
    danger: true,
  },
  clear: {
    t: 'Clear all items?',
    s: 'This will reset the cart back to a fresh Draft. Item dedications and dates will be lost.',
    cta: 'Yes, clear',
    danger: true,
  },
};

export function ConfirmModal({ kind, onCancel, onConfirm }) {
  const copy = CONFIRM_COPY[kind];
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
          <button className="t2-btn t2-btn-secondary" onClick={onCancel}>Keep editing</button>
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
