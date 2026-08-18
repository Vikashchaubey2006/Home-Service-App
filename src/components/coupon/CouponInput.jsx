import { useState } from 'react'
import { FiTag, FiX, FiCheck } from 'react-icons/fi'
import useCoupon from '../../hooks/useCoupon'
import { formatPrice } from '../../utils/helpers'

const CouponInput = ({ orderAmount }) => {
  const [code, setCode] = useState('')
  const { appliedCoupon, error, success, applyCoupon, removeCoupon } = useCoupon()

  const handleApply = () => {
    if (!code.trim()) return
    applyCoupon(code, orderAmount)
  }

  const handleRemove = () => {
    removeCoupon()
    setCode('')
  }

  return (
    <div style={{ marginBottom: '16px' }}>
      {!appliedCoupon ? (
        <div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <FiTag size={15} color="var(--gray-400)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="Enter coupon code"
                onKeyDown={(e) => e.key === 'Enter' && handleApply()}
                style={{
                  width: '100%', padding: '10px 12px 10px 36px',
                  border: `1.5px solid ${error ? 'var(--error)' : 'var(--gray-200)'}`,
                  borderRadius: 'var(--radius-md)', fontSize: '0.875rem',
                  fontFamily: 'var(--font-primary)', outline: 'none',
                  letterSpacing: '0.05em', fontWeight: '600',
                }}
              />
            </div>
            <button
              onClick={handleApply}
              style={{
                padding: '10px 18px', background: 'var(--primary)',
                color: '#fff', border: 'none', borderRadius: 'var(--radius-md)',
                fontWeight: '600', cursor: 'pointer', fontSize: '0.875rem', flexShrink: 0,
              }}
            >
              Apply
            </button>
          </div>
          {error && <p style={{ margin: '6px 0 0', fontSize: '0.78rem', color: 'var(--error)' }}>{error}</p>}
        </div>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--success-light)', border: '1px solid var(--success)', borderRadius: 'var(--radius-md)', padding: '10px 14px' }}>
          <FiCheck size={16} color="var(--success)" />
          <div style={{ flex: 1 }}>
            <p style={{ margin: 0, fontWeight: '700', fontSize: '0.875rem', color: 'var(--gray-900)' }}>
              {appliedCoupon.code} applied!
            </p>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--success)' }}>
              {appliedCoupon.description}
            </p>
          </div>
          <button onClick={handleRemove} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-500)', display: 'flex', alignItems: 'center' }}>
            <FiX size={16} />
          </button>
        </div>
      )}
      {success && !appliedCoupon && (
        <p style={{ margin: '6px 0 0', fontSize: '0.78rem', color: 'var(--success)' }}>{success}</p>
      )}
    </div>
  )
}

export default CouponInput