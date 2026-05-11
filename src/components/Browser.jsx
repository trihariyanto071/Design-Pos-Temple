import React from 'react';
import { I } from '../icons.jsx';
import { TAX } from '../data.js';

export function Breadcrumb({ path, setPath }) {
  return (
    <nav className="t2-crumb">
      <button className="t2-crumb-home" onClick={() => setPath([])}>All</button>
      {path.map((seg, i) => {
        const node =
          i === 0 ? TAX[seg]
          : i === 1 ? TAX[path[0]]?.children?.[seg]
          : TAX[path[0]]?.children?.[path[1]]?.children?.[seg];
        const cn = node?.cn || '';
        return (
          <React.Fragment key={i}>
            <span className="t2-crumb-sep">{I.chev}</span>
            <button
              className={'t2-crumb-seg' + (i === path.length - 1 ? ' t2-crumb-seg-active' : '')}
              onClick={() => setPath(path.slice(0, i + 1))}
            >
              {seg}<span className="t2-crumb-cn">{cn}</span>
            </button>
          </React.Fragment>
        );
      })}
    </nav>
  );
}

export function Browser({ path, setPath }) {
  let node;
  let level;
  if (path.length === 0)      { node = TAX; level = 'group'; }
  else if (path.length === 1) { node = TAX[path[0]]?.children || {}; level = 'category'; }
  else if (path.length === 2) { node = TAX[path[0]]?.children?.[path[1]]?.children || {}; level = 'subcategory'; }
  else return null;

  const labels = {
    group: 'Group · 群组',
    category: 'Category · 类别',
    subcategory: 'Sub-category · 子类',
  };

  return (
    <div className="t2-browser">
      <div className="t2-browser-lbl">{labels[level]}</div>
      <div className="t2-browser-pills">
        {Object.entries(node).map(([k, v]) => (
          <button key={k} className="t2-browser-pill" onClick={() => setPath([...path, k])}>
            <span className="t2-browser-pill-en">{k}</span>
            <span className="t2-browser-pill-cn">{v.cn}</span>
            {I.chev}
          </button>
        ))}
      </div>
    </div>
  );
}
