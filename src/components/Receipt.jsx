import { won } from '../data/receipts.js'

// 감열지 영수증 모양. children 자리에 도장을 겹쳐 올린다.
export default function Receipt({ receipt, size = 'md', children }) {
  return (
    <div className={`receipt-shadow receipt-${size}`}>
      <div className="receipt">
        <p className="rc-vendor">{receipt.vendor}</p>
        <p className="rc-meta">{receipt.date} · 카드 영수증</p>
        <p className="rc-rule" aria-hidden="true" />
        <p className="rc-item">{receipt.item}</p>
        <p className="rc-rule" aria-hidden="true" />
        <p className="rc-total">
          <span>합계</span>
          <span>{won(receipt.amount)}</span>
        </p>
        {children !== undefined && (
          <div className="rc-check">
            <span className="rc-check-label">판정</span>
            <div className="rc-stamp">{children}</div>
          </div>
        )}
      </div>
    </div>
  )
}
