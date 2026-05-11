import { useState, useMemo } from 'react';
import { I } from '../icons.jsx';
import { COUNTRY_CODES, MOCK_DIRECTORY } from '../data.js';
import { useLang } from '../i18n.jsx';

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

function makeInitials(name) {
  const parts = (name || '').trim().split(/\s+/).slice(0, 2);
  return parts.map(p => p[0]?.toUpperCase() || '').join('') || '?';
}

export function CustomerModal({ initial, onClose, onSave }) {
  const { lang } = useLang();
  const [dial, setDial] = useState(initial?.dial || '+65');
  const [phone, setPhone] = useState(initial?.phone || '');
  const [email, setEmail] = useState(initial?.email || '');
  const [name, setName] = useState(initial?.name || '');
  const [nameZh, setNameZh] = useState(initial?.nameZh || '');
  const [member, setMember] = useState(initial?.member ?? false);
  const [matched, setMatched] = useState(initial?.id ? initial : null);

  // Live auto-populate as the cashier types phone/email.
  useMemo(() => {
    const hit = lookup(dial, phone, email);
    if (hit && hit.id !== matched?.id) {
      setMatched(hit);
      setName(hit.name);
      setNameZh(hit.nameZh);
      setMember(hit.member);
      if (!email && hit.email) setEmail(hit.email);
      if (!phone && hit.phone) setPhone(hit.phone);
    }
    if (!hit && matched && (digitsOnly(phone) !== digitsOnly(matched.phone) || (email && email.toLowerCase() !== matched.email.toLowerCase()))) {
      setMatched(null);
    }
  }, [dial, phone, email]);

  function submit() {
    if (!name || !phone) return;
    onSave({
      id: matched?.id || `D-${Date.now().toString().slice(-5)}`,
      name, nameZh, dial, phone, email, member,
      initials: matched?.initials || makeInitials(name),
    });
  }

  return (
    <div className="t2-modal-bg" onClick={onClose}>
      <div className="t2-modal t2-modal-md" onClick={e => e.stopPropagation()}>
        <div className="t2-modal-head">
          <div>
            <div className="t2-modal-t">{lang === 'en' ? 'Devotee · Customer' : '信众 · Customer'}</div>
            <div className="t2-modal-s">{lang === 'en'
              ? 'Phone or email auto-populates an existing record. International numbers welcome.'
              : '输入手机或邮箱可自动调取已有资料 · 支持国际号码'}</div>
          </div>
          <button className="t2-modal-x" onClick={onClose}>{I.x}</button>
        </div>

        <div className="t2-cust-body">
          {matched && (
            <div className="t2-cust-match">
              <div className="t2-cart-customer-av">{matched.initials}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 14 }}>
                  {lang === 'en' ? 'Matched record · 已匹配' : '已匹配 · Matched record'}
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', fontWeight: 600 }}>
                  {matched.id} · {matched.name} · {matched.dial} {matched.phone}
                </div>
              </div>
              <span className="t2-pill" style={{ background: matched.member ? '#C9923D' : '#3F4D44' }}>
                {matched.member ? 'MEMBER' : 'GUEST'}
              </span>
            </div>
          )}

          <div className="t2-cust-row">
            <label className="t2-li-field" style={{ flex: '0 0 130px' }}>
              <span>{lang === 'en' ? 'Country · 国家' : '国家 · Country'}</span>
              <select value={dial} onChange={e => setDial(e.target.value)}>
                {COUNTRY_CODES.map(c => (
                  <option key={c.code} value={c.dial}>
                    {c.flag} {c.dial} {c.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="t2-li-field" style={{ flex: 1 }}>
              <span>{lang === 'en' ? 'Mobile · 手机' : '手机 · Mobile'}</span>
              <input
                type="tel" inputMode="numeric"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="91234567"
              />
            </label>
          </div>

          <label className="t2-li-field">
            <span>{lang === 'en' ? 'Email · 邮箱' : '邮箱 · Email'}</span>
            <input
              type="email" inputMode="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="devotee@example.com"
            />
          </label>

          <div className="t2-cust-row">
            <label className="t2-li-field" style={{ flex: 1 }}>
              <span>{lang === 'en' ? 'Name (English) · 英文姓名' : '英文姓名 · Name (English)'}</span>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Tan Tai Boon" />
            </label>
            <label className="t2-li-field" style={{ flex: 1 }}>
              <span>{lang === 'en' ? 'Name (中文) · 中文姓名' : '中文姓名 · Name (Chinese)'}</span>
              <input value={nameZh} onChange={e => setNameZh(e.target.value)} placeholder="陈大文" />
            </label>
          </div>

          <label className="t2-cust-member">
            <input type="checkbox" checked={member} onChange={e => setMember(e.target.checked)} />
            <span>{lang === 'en' ? 'Member · 会员' : '会员 · Member'}</span>
            <small>{lang === 'en' ? '(applies member discount on checkout)' : '（结账时自动应用会员折扣）'}</small>
          </label>
        </div>

        <div className="t2-modal-actions">
          <button className="t2-btn t2-btn-secondary" onClick={onClose}>
            {lang === 'en' ? 'Cancel' : '取消'}
          </button>
          <button
            className="t2-btn t2-btn-primary"
            onClick={submit}
            disabled={!name || !phone}
            style={{ padding: '12px 22px', fontSize: 14 }}
          >
            {matched
              ? (lang === 'en' ? 'Use this devotee' : '使用此信众')
              : (lang === 'en' ? 'Register & attach' : '注册并使用')}
          </button>
        </div>
      </div>
    </div>
  );
}
