import { useState, useMemo } from 'react'
import { FiPlus, FiMinus, FiInfo } from 'react-icons/fi'
import { formatPrice, calculateTax } from '../../utils/helpers'

const PriceCalculator = ({ basePrice = 0, materials = [], laborCost = 0 }) => {
  const [quantity, setQuantity] = useState(1)
  const [includeAddon, setIncludeAddon] = useState(false)

  const addonCost = 199

  const subtotal = useMemo(() => {
    const base = basePrice * quantity
    const addon = includeAddon ? addonCost * quantity : 0
    return base + addon
  }, [basePrice, quantity, includeAddon])

  const tax = calculateTax(subtotal)
  const total = subtotal + tax

  return (
    <div style={{
      background: '#fff', borderRadius: 'var(--radius-xl)',
      border: '1px solid var(--gray-200)', padding: '20px',
    }}>
      <h4 style={{ margin: '0 0 16px', fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '1rem', color: 'var(--gray-900)' }}>
        Estimate Your Cost
      </h4>

      {/* Quantity */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <span style={{ fontSize: '0.9rem', color: 'var(--gray-600)' }}>Number of units / rooms</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            style={qtyBtnStyle}
          >
            <FiMinus size={14} />
          </button>
          <span style={{ fontWeight: '700', fontSize: '1rem', minWidth: '24px', textAlign: 'center' }}>{quantity}</span>
          <button
            onClick={() => setQuantity((q) => Math.min(10, q + 1))}
            style={qtyBtnStyle}
          >
            <FiPlus size={14} />
          </button>
        </div>
      </div>

      {/* Add-on */}
      <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', cursor: 'pointer', padding: '10px', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)' }}>
        <input
          type="checkbox"
          checked={includeAddon}
          onChange={(e) => setIncludeAddon(e.target.checked)}
          style={{ accentColor: 'var(--primary)', width: '16px', height: '16px' }}
        />
        <span style={{ fontSize: '0.875rem', color: 'var(--gray-700)', flex: 1 }}>
          Add Sanitization Service
        </span>
        <span style={{ fontSize: '0.875rem', fontWeight: '700', color: 'var(--primary)' }}>
          +{formatPrice(addonCost)}
        </span>
      </label>

      {/* Breakdown */}
      <div style={{ borderTop: '1px solid var(--gray-100)', paddingTop: '12px' }}>
        <div style={rowStyle}>
          <span>Service Cost ({quantity}x)</span>
          <span>{formatPrice(basePrice * quantity)}</span>
        </div>
        {includeAddon && (
          <div style={rowStyle}>
            <span>Add-on ({quantity}x)</span>
            <span>{formatPrice(addonCost * quantity)}</span>
          </div>
        )}
        <div style={rowStyle}>
          <span>Taxes & Fees (18%)</span>
          <span>{formatPrice(tax)}</span>
        </div>
        <div style={{ ...rowStyle, borderTop: '1.5px dashed var(--gray-300)', paddingTop: '10px', marginTop: '6px', fontWeight: '800', fontSize: '1.05rem', color: 'var(--primary)' }}>
          <span>Estimated Total</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginTop: '14px', padding: '10px', background: 'var(--info-light)', borderRadius: 'var(--radius-md)' }}>
        <FiInfo size={14} color="var(--info)" style={{ flexShrink: 0, marginTop: '1px' }} />
        <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--gray-600)', lineHeight: '1.5' }}>
          This is an estimate. Final pricing depends on actual material usage as shown in the cost breakdown.
        </p>
      </div>
    </div>
  )
}

const qtyBtnStyle = {
  width: '28px', height: '28px', borderRadius: '50%',
  border: '1px solid var(--gray-200)', background: '#fff',
  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: 'var(--gray-600)',
}

const rowStyle = {
  display: 'flex', justifyContent: 'space-between',
  fontSize: '0.875rem', color: 'var(--gray-600)', padding: '5px 0',
}

export default PriceCalculator