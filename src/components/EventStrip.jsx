import { I } from '../icons.jsx';
import { useLang } from '../i18n.jsx';

export function EventStrip({ events, eventId, setEventId }) {
  const { lang, pair } = useLang();
  const tagged = events.find(e => e.id === eventId);
  return (
    <div className="t2-evrow">
      <div className="t2-evlbl">
        <div className="t2-evlbl-en">{lang === 'en' ? 'Programme' : '法会'}</div>
        <div className="t2-evlbl-cn">{lang === 'en' ? '法会' : 'Programme'}</div>
        <div className="t2-evlbl-hint">{tagged
          ? (lang === 'en' ? 'Tagged to' : '已标注')
          : (lang === 'en' ? 'Optional' : '可选')}</div>
      </div>
      <div className="t2-evtabs">
        <button
          className={'t2-evtab' + (eventId === null ? ' t2-evtab-on' : '')}
          onClick={() => setEventId(null)}
        >
          <span className="t2-evtab-en">{lang === 'en' ? 'No event' : '未标注'}</span>
          <span className="t2-evtab-cn">{lang === 'en' ? '未标注' : 'No event'}</span>
        </button>
        {events.map(e => {
          const [primary, secondary] = pair(e.name, e.cn);
          return (
            <button
              key={e.id}
              className={'t2-evtab' + (eventId === e.id ? ' t2-evtab-on' : '')}
              onClick={() => setEventId(e.id)}
            >
              <span className="t2-evtab-en">
                {primary}
                {e.isDefault && <span className="t2-evtab-default">DEFAULT</span>}
              </span>
              <span className="t2-evtab-cn">{secondary} · {e.dates}</span>
            </button>
          );
        })}
      </div>
      {tagged && (
        <button className="t2-evclear" onClick={() => setEventId(null)} title="Clear event tag">
          {I.x} {lang === 'en' ? 'Clear' : '清除'}
        </button>
      )}
    </div>
  );
}
