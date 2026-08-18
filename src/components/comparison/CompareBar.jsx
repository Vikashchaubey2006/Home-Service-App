import { FiX, FiBarChart2 } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import { formatPrice } from '../../utils/helpers'
import ROUTES from '../../constants/routes'
import Button from '../common/Button'

const CompareBar = ({ compareList, onRemove, onClear }) => {
  const navigate = useNavigate()

  if (compareList.length === 0) return null

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0,
      background: '#fff', borderTop: '2px solid var(--primary)',
      boxShadow: '0 -4px 20px rgba(0,0,0,0.1)',
      zIndex: 800, padding: '12px 24px',
      display: 'flex', alignItems: 'center', gap: '16px',
      flexWrap: 'wrap',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, flexWrap: 'wrap' }}>
        <span style={{ fontWeight: '700', color: 'var(--gray-900)', fontSize: '0.9rem', flexShrink: 0 }}>
          Compare ({compareList.length}/3):
        </span>
        {compareList.map((service) => (
          <div
            key={service.id}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              background: 'var(--primary-light)', borderRadius: 'var(--radius-md)',
              padding: '6px 10px',
            }}
          >
            <span style={{ fontSize: '0.82rem', fontWeight: '600', color: 'var(--primary)' }}>
              {service.name.length > 20 ? service.name.slice(0, 20) + '...' : service.name}
            </span>
            <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>
              {formatPrice(service.discountedPrice || service.price)}
            </span>
            <button
              onClick={() => onRemove(service.id)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-500)', display: 'flex', alignItems: 'center', padding: 0 }}
            >
              <FiX size={14} />
            </button>
          </div>
        ))}
        {compareList.length < 3 && (
          <span style={{ fontSize: '0.82rem', color: 'var(--gray-400)', fontStyle: 'italic' }}>
            Add {3 - compareList.length} more to compare
          </span>
        )}
      </div>
      <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
        <Button variant="ghost" size="sm" onClick={onClear}>Clear All</Button>
        <Button
          size="sm"
          icon={<FiBarChart2 size={14} />}
          disabled={compareList.length < 2}
          onClick={() => navigate(ROUTES.COMPARISON)}
        >
          Compare Now
        </Button>
      </div>
    </div>
  )
}

export default CompareBar