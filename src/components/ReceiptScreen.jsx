import { useState } from 'react';
import { I } from '../icons.jsx';
import { fmt, UOMS, DEDS } from '../data.js';
import { useLang } from '../i18n.jsx';

export function ReceiptScreen({ receipt, onDone }) {
  const { lang } = useLang();
  const [destination, setDestination] = useState('print');

  const dt = new Date();
  const stamp = dt.toLocaleString(lang === 'en' ? 'en-SG' : 'zh-CN', {
    dateStyle: 'medium', timeStyle: 'short',
  });

  return (
    <div className="t2-receipt-bg">
      <div className="t2-receipt">
        <div className="t2-receipt-head">
          <div className="t2-receipt-mark">
            <span className="t2-receipt-mark-ring">{I.check}</span>
          </div>
          <div className="t2-receipt-htitle">
            {lang === 'en' ? 'Payment received · 收款成功' : '收款成功 · Payment received'}
          </div>
          <div className="t2-receipt-hsub">
            {lang === 'en'
              ? `Order ${receipt.orderId} · ${receipt.method.toUpperCase()} · ${stamp}`
              : `订单 ${receipt.orderId} · ${receipt.methodCn || receipt.method} · ${stamp}`}
          </div>
        </div>

        <div className="t2-receipt-body">
          <div className="t2-receipt-temple">
            <div className="t2-receipt-logo">妙</div>
            <div>
              <div className="t2-receipt-temple-en">Miao Fa Temple · 妙法寺</div>
              <div className="t2-receipt-temple-addr">15 Sin Ming Drive, Singapore 575709 · Counter A</div>
            </div>
          </div>

          {receipt.customer && (
            <div className="t2-receipt-block">
              <div className="t2-receipt-block-l">{lang === 'en' ? 'Devotee · 信众' : '信众 · Devotee'}</div>
              <div>
                <div className="t2-receipt-block-v">
                  {receipt.customer.name} · <span style={{ fontFamily: 'Noto Sans SC, sans-serif' }}>{receipt.customer.nameZh}</span>
                </div>
                <div className="t2-receipt-block-s">{receipt.customer.dial} {receipt.customer.phone} · {receipt.customer.email || '—'}</div>
              </div>
            </div>
          )}

          {receipt.event && (
            <div className="t2-receipt-block">
              <div className="t2-receipt-block-l">{lang === 'en' ? 'Programme · 法会' : '法会 · Programme'}</div>
              <div>
                <div className="t2-receipt-block-v">{receipt.event.name}</div>
                <div className="t2-receipt-block-s">{receipt.event.cn} · {receipt.event.dates}</div>
              </div>
            </div>
          )}

          {receipt.orderStartDate && (
            <div className="t2-receipt-block">
              <div className="t2-receipt-block-l">{lang === 'en' ? 'Effective from · 生效日' : '生效日 · Effective from'}</div>
              <div className="t2-receipt-block-v">{receipt.orderStartDate}</div>
            </div>
          )}

          <table className="t2-receipt-table">
            <thead>
              <tr>
                <th>{lang === 'en' ? 'Item' : '项目'}</th>
                <th>UOM</th>
                <th>Qty</th>
                <th style={{ textAlign: 'right' }}>{lang === 'en' ? 'Amount' : '金额'}</th>
              </tr>
            </thead>
            <tbody>
              {(receipt.items || []).map(it => (
                <tr key={it._key}>
                  <td>
                    <div style={{ fontWeight: 700 }}>
                      {lang === 'en' ? it.en : it.cn}
                    </div>
                    <div className="t2-receipt-meta">
                      {lang === 'en' ? it.cn : it.en}
                      {it.dedicationName && <> · {it.dedicationName}</>}
                      {it.startDate && <> · {it.startDate}{it.endDate ? ` → ${it.endDate}` : ''}</>}
                      {it.mode === 'donate' && <> · DONATE</>}
                    </div>
                  </td>
                  <td>{UOMS.find(u => u.id === it.uom)?.en} / {DEDS.find(d => d.id === it.ded)?.en}</td>
                  <td>{it.mode === 'donate' ? '—' : it.qty}</td>
                  <td className="num" style={{ textAlign: 'right', fontWeight: 700 }}>
                    {fmt(it.mode === 'donate' ? (Number(it.donateAmount) || 0) : it.qty * it.price)}
                  </td>
                </tr>
              ))}
              {receipt.donation && (
                <tr>
                  <td>
                    <div style={{ fontWeight: 700 }}>
                      {lang === 'en' ? `Donation – ${receipt.donation.purpose.en}` : `捐款 – ${receipt.donation.purpose.cn}`}
                    </div>
                    <div className="t2-receipt-meta">{receipt.donation.donor?.anonymous ? 'Anonymous · 无名氏' : '—'}</div>
                  </td>
                  <td>—</td>
                  <td>1</td>
                  <td className="num" style={{ textAlign: 'right', fontWeight: 700 }}>
                    {fmt(receipt.donation.amount)}
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {receipt.orderRemarks && (
            <div className="t2-receipt-remarks">
              <strong>{lang === 'en' ? 'Remarks · 备注' : '备注 · Remarks'}:</strong> {receipt.orderRemarks}
            </div>
          )}

          <div className="t2-receipt-totals">
            <div><span>{lang === 'en' ? 'Subtotal · 小计' : '小计 · Subtotal'}</span><span className="num">{fmt(receipt.subTotal)}</span></div>
            <div className="t2-receipt-totals-grand">
              <span>{lang === 'en' ? 'Total paid · 实收' : '实收 · Total paid'}</span>
              <span className="num">{fmt(receipt.tendered)}</span>
            </div>
            {receipt.method === 'cash' && receipt.change > 0 && (
              <div className="t2-receipt-change">
                <span>{lang === 'en' ? 'Change returned · 找零' : '找零 · Change returned'}</span>
                <span className="num">{fmt(receipt.change)}</span>
              </div>
            )}
          </div>

          <div className="t2-receipt-footnote">
            {lang === 'en'
              ? 'Thank you for your offering. May your wishes be fulfilled. · 感恩您的供养，祝您所求皆遂。'
              : '感恩您的供养，祝您所求皆遂。 · Thank you for your offering.'}
          </div>
        </div>

        <div className="t2-receipt-actions">
          <div className="t2-receipt-dest">
            <span>{lang === 'en' ? 'Send receipt to:' : '收据发送方式：'}</span>
            <button className={destination === 'print' ? 'on' : ''} onClick={() => setDestination('print')}>
              {I.note} {lang === 'en' ? 'Print' : '打印'}
            </button>
            <button className={destination === 'sms' ? 'on' : ''} onClick={() => setDestination('sms')}>
              📱 SMS
            </button>
            <button className={destination === 'email' ? 'on' : ''} onClick={() => setDestination('email')}>
              ✉️ Email
            </button>
            <button className={destination === 'none' ? 'on' : ''} onClick={() => setDestination('none')}>
              {I.x} {lang === 'en' ? 'None' : '不发送'}
            </button>
          </div>
          <button className="t2-btn t2-btn-primary" onClick={() => onDone(destination)}>
            {lang === 'en' ? 'Done · New order' : '完成 · 新订单'}
          </button>
        </div>
      </div>
    </div>
  );
}
