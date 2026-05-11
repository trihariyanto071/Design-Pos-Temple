import { I } from '../icons.jsx';
import { UOMS, DEDS } from '../data.js';
import { useLang } from '../i18n.jsx';

export function Accordion({ accordion, setAccordion, uom, setUom, uomObj, ded, setDed, dedObj }) {
  const { lang } = useLang();
  return (
    <div className="t2-acc">
      <AccordionRow
        label={lang === 'en' ? 'UOM' : '计量单位'}
        labelCn={lang === 'en' ? '计量单位' : 'UOM'}
        valueLabel={lang === 'en' ? `${uomObj.en} · ${uomObj.cn}` : `${uomObj.cn} · ${uomObj.en}`}
        valueDefault={uomObj.default}
        open={accordion.uom}
        onToggle={() => setAccordion(a => ({ ...a, uom: !a.uom }))}
      >
        <div className="t2-acc-opts">
          {UOMS.map(u => (
            <button
              key={u.id}
              className={'t2-acc-opt' + (uom === u.id ? ' t2-acc-opt-on' : '')}
              onClick={() => setUom(u.id)}
            >
              <div className="t2-acc-opt-name">
                {lang === 'en' ? u.en : u.cn}
                <span className="t2-acc-opt-cn">{lang === 'en' ? u.cn : u.en}</span>
              </div>
              <div className="t2-acc-opt-hint">{lang === 'en' ? u.hint : (u.hintCn || u.hint)}</div>
              {u.default && <span className="t2-acc-opt-tag t2-acc-opt-tag-default">DEFAULT</span>}
              {u.mostUsed && <span className="t2-acc-opt-tag">MOST USED</span>}
            </button>
          ))}
        </div>
      </AccordionRow>
      <AccordionRow
        label={lang === 'en' ? 'Dedication' : '供奉对象'}
        labelCn={lang === 'en' ? '供奉对象' : 'Dedication'}
        valueLabel={lang === 'en' ? `${dedObj.en} · ${dedObj.cn}` : `${dedObj.cn} · ${dedObj.en}`}
        valueDefault={dedObj.default}
        open={accordion.ded}
        onToggle={() => setAccordion(a => ({ ...a, ded: !a.ded }))}
      >
        <div className="t2-acc-opts">
          {DEDS.map(d => (
            <button
              key={d.id}
              className={'t2-acc-opt' + (ded === d.id ? ' t2-acc-opt-on' : '')}
              onClick={() => setDed(d.id)}
            >
              <div className="t2-acc-opt-name">
                {lang === 'en' ? d.en : d.cn}
                <span className="t2-acc-opt-cn">{lang === 'en' ? d.cn : d.en}</span>
              </div>
              <div className="t2-acc-opt-hint">{lang === 'en' ? d.hint : (d.hintCn || d.hint)}</div>
              {d.default && <span className="t2-acc-opt-tag t2-acc-opt-tag-default">DEFAULT</span>}
              {d.mostUsed && !d.default && <span className="t2-acc-opt-tag">MOST USED</span>}
            </button>
          ))}
        </div>
      </AccordionRow>
    </div>
  );
}

function AccordionRow({ label, labelCn, valueLabel, valueDefault, open, onToggle, children }) {
  return (
    <div className={'t2-acc-row' + (open ? ' t2-acc-open' : '')}>
      <button className="t2-acc-head" onClick={onToggle}>
        <div className="t2-acc-head-l">
          <span className="t2-acc-head-lbl">{label}</span>
          <span className="t2-acc-head-cn">{labelCn}</span>
        </div>
        <div className="t2-acc-head-r">
          <span className="t2-acc-head-val">
            {valueLabel}
            {valueDefault && <span className="t2-acc-head-default">DEFAULT</span>}
          </span>
          <span className={'t2-acc-head-chev' + (open ? ' t2-acc-head-chev-open' : '')}>{I.chevDn}</span>
        </div>
      </button>
      {open && <div className="t2-acc-body">{children}</div>}
    </div>
  );
}
