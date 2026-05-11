import { I } from '../icons.jsx';

const STATUS_STYLE = {
  'Draft':     { bg: '#FFF6E0', fg: '#8E6206', dot: '#D9A23A', label: 'Draft · 草稿' },
  'On Hold':   { bg: '#E5EBF7', fg: '#274488', dot: '#3A6CD9', label: 'On Hold · 暂存' },
  'Cancelled': { bg: '#FBE7E5', fg: '#8E1D14', dot: '#B73A2E', label: 'Cancelled · 已取消' },
};

export function Header({ orderId, status, onRetrieve, savedCount }) {
  const s = STATUS_STYLE[status];
  return (
    <header className="t2-header">
      <div className="t2-h-left">
        <div className="t2-logo">妙</div>
        <div className="t2-h-titles">
          <div className="t2-h-title">Order {orderId}</div>
          <div className="t2-h-sub">Counter A · 柜台 A · officer.tan</div>
        </div>
        <div className="t2-status" style={{ background: s.bg, color: s.fg }}>
          <span className="t2-status-dot" style={{ background: s.dot }} />
          {s.label}
        </div>
      </div>
      <div className="t2-h-right">
        <button className="t2-btn t2-btn-ghost" onClick={onRetrieve}>
          {I.history} Retrieve <span className="t2-cn">提取订单</span>
          <span className="t2-pill">{savedCount}</span>
        </button>
        <div className="t2-lang">
          <button className="t2-lang-on">EN</button>
          <button>中文</button>
        </div>
      </div>
    </header>
  );
}
