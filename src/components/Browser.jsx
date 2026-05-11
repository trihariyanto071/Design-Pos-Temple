import React from 'react';
import { I } from '../icons.jsx';
import { TAX } from '../data.js';
import { useLang } from '../i18n.jsx';

export function Breadcrumb({ path, setPath }) {
  const { lang } = useLang();
  return (
    <nav className="t2-crumb">
      <button className="t2-crumb-home" onClick={() => setPath([])}>
        {lang === 'en' ? 'All' : '全部'}
      </button>
      {path.map((seg, i) => {
        const node =
          i === 0 ? TAX[seg]
          : i === 1 ? TAX[path[0]]?.children?.[seg]
          : TAX[path[0]]?.children?.[path[1]]?.children?.[seg];
        const cn = node?.cn || '';
        const [primary, secondary] = lang === 'en' ? [seg, cn] : [cn, seg];
        return (
          <React.Fragment key={i}>
            <span className="t2-crumb-sep">{I.chev}</span>
            <button
              className={'t2-crumb-seg' + (i === path.length - 1 ? ' t2-crumb-seg-active' : '')}
              onClick={() => setPath(path.slice(0, i + 1))}
            >
              {primary}<span className="t2-crumb-cn">{secondary}</span>
            </button>
          </React.Fragment>
        );
      })}
    </nav>
  );
}

export function Browser({ path, setPath }) {
  const { lang } = useLang();
  let node;
  let level;
  if (path.length === 0)      { node = TAX; level = 'group'; }
  else if (path.length === 1) { node = TAX[path[0]]?.children || {}; level = 'category'; }
  else if (path.length === 2) { node = TAX[path[0]]?.children?.[path[1]]?.children || {}; level = 'subcategory'; }
  else return null;

  const labels = {
    en: { group: 'Group · 群组', category: 'Category · 类别', subcategory: 'Sub-category · 子类' },
    zh: { group: '群组 · Group', category: '类别 · Category', subcategory: '子类 · Sub-category' },
  };

  return (
    <div className="t2-browser">
      <div className="t2-browser-lbl">{labels[lang][level]}</div>
      <div className="t2-browser-pills">
        {Object.entries(node).map(([k, v]) => {
          const [primary, secondary] = lang === 'en' ? [k, v.cn] : [v.cn, k];
          return (
            <button key={k} className="t2-browser-pill" onClick={() => setPath([...path, k])}>
              {v.icon && <span style={{ fontSize: 16, lineHeight: 1 }}>{v.icon}</span>}
              <span className="t2-browser-pill-en">{primary}</span>
              <span className="t2-browser-pill-cn">{secondary}</span>
              {I.chev}
            </button>
          );
        })}
      </div>
    </div>
  );
}
