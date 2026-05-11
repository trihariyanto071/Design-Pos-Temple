import { I } from '../icons.jsx';

export function EventStrip({ events, eventId, setEventId }) {
  const tagged = events.find(e => e.id === eventId);
  return (
    <div className="t2-evrow">
      <div className="t2-evlbl">
        <div className="t2-evlbl-en">Event tag</div>
        <div className="t2-evlbl-cn">活动标签</div>
        <div className="t2-evlbl-hint">{tagged ? 'Tagged to' : 'Optional'}</div>
      </div>
      <div className="t2-evtabs">
        <button
          className={'t2-evtab' + (eventId === null ? ' t2-evtab-on' : '')}
          onClick={() => setEventId(null)}
        >
          <span className="t2-evtab-en">No event</span>
          <span className="t2-evtab-cn">未标注</span>
        </button>
        {events.map(e => (
          <button
            key={e.id}
            className={'t2-evtab' + (eventId === e.id ? ' t2-evtab-on' : '')}
            onClick={() => setEventId(e.id)}
          >
            <span className="t2-evtab-en">
              {e.name}
              {e.isDefault && <span className="t2-evtab-default">DEFAULT</span>}
            </span>
            <span className="t2-evtab-cn">{e.cn} · {e.dates}</span>
          </button>
        ))}
      </div>
      {tagged && (
        <button className="t2-evclear" onClick={() => setEventId(null)} title="Clear event tag">
          {I.x} Clear
        </button>
      )}
    </div>
  );
}
