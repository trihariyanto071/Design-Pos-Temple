import { useState, useMemo } from 'react';
import { I } from '../icons.jsx';
import { COUNTRY_CODES, MOCK_DIRECTORY, fmt } from '../data.js';
import { useLang } from '../i18n.jsx';

const QUICK_AMOUNTS = [38, 88, 188, 388, 888, 1888];

const PURPOSES = [
  { id: 'general',  en: 'General donation', cn: '随喜功德' },
  { id: 'lamp',     en: 'Light offering',   cn: '燃灯供养' },
  { id: 'sangha',   en: 'Sangha support',   cn: '供僧' },
  { id: 'building', en: 'Temple building',  cn: '建寺基金' },
  { id: 'medical',  en: 'Medical care',     cn: '医疗援助' },
];

function digitsOnly(s) { return (s || '').replace(/\D+/g, ''); }

function lookup(dial, phone, email) {
  const p = digitsOnly(phone);
  const e = (email || '').trim().toLowerCase();
  return MOCK_DIRECTORY.find(c => {
    const phoneMatch = p && digitsOnly(c.phone) === p && c.dial === dial;
    const emailMatch = e && c.email.toLowerCase() === e;
    return phoneMatch || emailMatch;
  });
}

export function DonationModal({ onClose, onSubmit }) {
  const { lang } = useLang();
  const [purpose, setPurpose] = useState('general');
  const [amount, setAmount] = useState(88);
  const [customAmount, setCustomAmount] = useState('');
  const [dial, setDial] = useState('+65');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [nameZh, setNameZh] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [matched, setMatched] = useState(null);

  useMemo(() => {
    const hit = lookup(dial, phone, email);
    if (hit && hit.id !== matched?.id) {
      setMatched(hit);
      if (!name) setName(hit.name);
      if (!nameZh) setNameZh(hit.nameZh);
      if (!email && hit.email) setEmail(hit.email);
    }
    if (!hit && matched) setMatched(null);
  }, [dial, phone, email]);

  const total = customAmount ? Number(customAmount) || 0 : amount;
  const purposeObj = PURPOSES.find(p => p.id === purpose);

  function submit() {
    if (total <= 0) return;
    if (!anonymous && !name && !phone) return;
    onSubmit({
      kind: 'donation',
      purpose: purposeObj,
      amount: total,
      donor: anonymous
        ? { anonymous: true }
        : { name, nameZh, dial, phone, email, member: matched?.member },
    });
  }

  return (
    <div className="t2-modal-bg" onClick={onClose}>
      <div className="t2-modal t2-modal-md" onClick={e => e.stopPropagation()}>
        <div className="t2-modal-head">
          <div>
            <div className="t2-modal-t">{lang === 'en' ? 'Donation · 捐款' : '捐款 · Donation'}</div>
            <div className="t2-modal-s">
              {lang === 'en'
                ? 'Quick donation form · phone or email auto-fills the donor · receipt without tax detail'
                : '快速捐款表 · 手机/邮箱自动填入资料 · 收据不含税务细节'}
            </div>
          </div>
          <button className="t2-modal-x" onClick={onClose}>{I.x}</button>
        </div>

        <div className="t2-don-body">
          <div className="t2-don-section">
            <div className="t2-don-label">{lang === 'en' ? 'Purpose · 用途' : '用途 · Purpose'}</div>
            <div className="t2-don-purposes">
              {PURPOSES.map(p => (
                <button
                  key={p.id}
                  className={'t2-don-purpose' + (purpose === p.id ? ' t2-don-purpose-on' : '')}
                  onClick={() => setPurpose(p.id)}
                >
                  <div>{p.en}</div>
                  <small>{p.cn}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="t2-don-section">
            <div className="t2-don-label">{lang === 'en' ? 'Amount · 金额' : '金额 · Amount'}</div>
            <div className="t2-don-amounts">
              {QUICK_AMOUNTS.map(v => (
                <button
                  key={v}
                  className={'t2-don-amt money' + (!customAmount && amount === v ? ' t2-don-amt-on' : '')}
                  onClick={() => { setAmount(v); setCustomAmount(''); }}
                >
                  {fmt(v)}
                </button>
              ))}
              <div className={'t2-don-amt-custom' + (customAmount ? ' t2-don-amt-on' : '')}>
                <span>$</span>
                <input
                  type="number" min="0" inputMode="decimal"
                  value={customAmount}
                  onChange={e => setCustomAmount(e.target.value)}
                  placeholder={lang === 'en' ? 'Custom' : '自定义'}
                />
              </div>
            </div>
          </div>

          <div className="t2-don-section">
            <div className="t2-don-label">
              {lang === 'en' ? 'Donor · 捐赠人' : '捐赠人 · Donor'}
              <label className="t2-don-anon">
                <input type="checkbox" checked={anonymous} onChange={e => setAnonymous(e.target.checked)} />
                <span>{lang === 'en' ? 'Anonymous · 无名氏' : '无名氏 · Anonymous'}</span>
              </label>
            </div>

            {!anonymous && (
              <div className="t2-don-fields">
                {matched && (
                  <div className="t2-cust-match">
                    <div className="t2-cart-customer-av">{matched.initials}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 800, fontSize: 14 }}>
                        {lang === 'en' ? 'Existing donor matched' : '已匹配现有捐赠人'}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--ink-3)', fontWeight: 600 }}>
                        {matched.id} · {matched.name}
                      </div>
                    </div>
                  </div>
                )}

                <div className="t2-cust-row">
                  <label className="t2-li-field" style={{ flex: '0 0 130px' }}>
                    <span>{lang === 'en' ? 'Country' : '国家'}</span>
                    <select value={dial} onChange={e => setDial(e.target.value)}>
                      {COUNTRY_CODES.map(c => (
                        <option key={c.code} value={c.dial}>{c.flag} {c.dial}</option>
                      ))}
                    </select>
                  </label>
                  <label className="t2-li-field" style={{ flex: 1 }}>
                    <span>{lang === 'en' ? 'Mobile' : '手机'}</span>
                    <input type="tel" inputMode="numeric" value={phone} onChange={e => setPhone(e.target.value)} placeholder="91234567" />
                  </label>
                </div>
                <label className="t2-li-field">
                  <span>{lang === 'en' ? 'Email (optional) · 邮箱' : '邮箱 · Email (optional)'}</span>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="donor@example.com" />
                </label>
                <div className="t2-cust-row">
                  <label className="t2-li-field" style={{ flex: 1 }}>
                    <span>{lang === 'en' ? 'Name (English)' : '英文姓名'}</span>
                    <input value={name} onChange={e => setName(e.target.value)} placeholder="Tan Tai Boon" />
                  </label>
                  <label className="t2-li-field" style={{ flex: 1 }}>
                    <span>{lang === 'en' ? 'Name (中文)' : '中文姓名'}</span>
                    <input value={nameZh} onChange={e => setNameZh(e.target.value)} placeholder="陈大文" />
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="t2-modal-actions">
          <div style={{ flex: 1, fontWeight: 800, fontSize: 18 }} className="num">
            {lang === 'en' ? 'Total · 总计' : '总计 · Total'}: {fmt(total)}
          </div>
          <button className="t2-btn t2-btn-secondary" onClick={onClose}>
            {lang === 'en' ? 'Cancel' : '取消'}
          </button>
          <button
            className="t2-btn t2-btn-primary"
            onClick={submit}
            disabled={total <= 0 || (!anonymous && (!name || !phone))}
            style={{ padding: '12px 22px', fontSize: 14 }}
          >
            {lang === 'en' ? `Charge ${fmt(total)} → Receipt` : `收款 ${fmt(total)} → 收据`}
          </button>
        </div>
      </div>
    </div>
  );
}
