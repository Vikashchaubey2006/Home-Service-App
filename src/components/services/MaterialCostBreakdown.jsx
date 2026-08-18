import { FiInfo, FiPackage } from 'react-icons/fi'
import { formatPrice, calculateMaterialTotal, calculateGrandTotal } from '../../utils/helpers'
import useLanguage from '../../hooks/useLanguage'

const MaterialCostBreakdown = ({ materials = [], laborCost = 0 }) => {
  const { t } = useLanguage()

  if (!materials || materials.length === 0) return null

  const materialTotal = calculateMaterialTotal(materials)
  const grandTotal = calculateGrandTotal(materials, laborCost)

  return (
    <div style={{
      background: '#fff', borderRadius: 'var(--radius-xl)',
      border: '1.5px solid var(--primary)', overflow: 'hidden',
      boxShadow: '0 4px 16px rgba(27,107,147,0.08)',
    }}>
      {/* Header */}
      <div style={{
        background: 'var(--primary-light)', padding: '18px 24px',
        display: 'flex', alignItems: 'flex-start', gap: '12px',
      }}>
        <div style={{
          width: '38px', height: '38px', borderRadius: '50%',
          background: 'var(--primary)', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <FiPackage size={18} />
        </div>
        <div>
          <h3 style={{ margin: '0 0 4px', fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--gray-900)', fontSize: '1.05rem' }}>
            {t('materialCostBreakdown')}
          </h3>
          <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--gray-600)' }}>
            {t('materialCostDesc')}
          </p>
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '420px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--gray-200)' }}>
              <th style={thStyle('left')}>{t('item')}</th>
              <th style={thStyle('center')}>{t('quantity')}</th>
              <th style={thStyle('right')}>{t('unitPrice')}</th>
              <th style={thStyle('right')}>{t('total')}</th>
            </tr>
          </thead>
          <tbody>
            {materials.map((mat, index) => (
              <tr key={index} style={{ borderBottom: '1px solid var(--gray-100)' }}>
                <td style={tdStyle('left')}>{mat.item}</td>
                <td style={tdStyle('center')}>{mat.quantity}</td>
                <td style={tdStyle('right')}>{formatPrice(mat.unitPrice)}</td>
                <td style={{ ...tdStyle('right'), fontWeight: '600', color: 'var(--gray-900)' }}>{formatPrice(mat.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div style={{ padding: '16px 24px', background: 'var(--gray-50)', borderTop: '1px solid var(--gray-200)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: '0.9rem', color: 'var(--gray-600)' }}>
          <span>Materials & Parts Total</span>
          <span style={{ fontWeight: '600' }}>{formatPrice(materialTotal)}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: '0.9rem', color: 'var(--gray-600)' }}>
          <span>{t('laborCost')} / Service Charge</span>
          <span style={{ fontWeight: '600' }}>{formatPrice(laborCost)}</span>
        </div>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          padding: '12px 0 0', marginTop: '6px',
          borderTop: '1.5px dashed var(--gray-300)',
          fontSize: '1.05rem', fontWeight: '800', color: 'var(--primary)',
        }}>
          <span>{t('grandTotal')}</span>
          <span>{formatPrice(grandTotal)}</span>
        </div>
      </div>

      {/* Note */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', padding: '12px 24px', background: 'var(--info-light)', borderTop: '1px solid var(--gray-200)' }}>
        <FiInfo size={15} color="var(--info)" style={{ marginTop: '2px', flexShrink: 0 }} />
        <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--gray-600)', lineHeight: '1.6' }}>
          Actual material usage may vary slightly based on the condition of your home/appliance. Final cost will be confirmed by the professional before starting work — with no hidden charges.
        </p>
      </div>
    </div>
  )
}

const thStyle = (align) => ({
  padding: '12px 24px', textAlign: align,
  fontSize: '0.78rem', fontWeight: '700',
  color: 'var(--gray-500)', textTransform: 'uppercase',
  letterSpacing: '0.04em',
})

const tdStyle = (align) => ({
  padding: '12px 24px', textAlign: align,
  fontSize: '0.875rem', color: 'var(--gray-700)',
})

export default MaterialCostBreakdown