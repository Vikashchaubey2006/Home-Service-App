import { FiCheckCircle, FiXCircle } from 'react-icons/fi'
import StarRating from '../common/StarRating'
import Button from '../common/Button'
import { formatPrice } from '../../utils/helpers'
import { useNavigate } from 'react-router-dom'
import ROUTES from '../../constants/routes'

const CompareTable = ({ services }) => {
  const navigate = useNavigate()

  if (!services || services.length < 2) return null

  const rows = [
    { label: 'Price', key: 'price', render: (s) => formatPrice(s.discountedPrice || s.price) },
    { label: 'Rating', key: 'rating', render: (s) => <StarRating rating={s.rating} reviewCount={s.reviewCount} size={13} /> },
    { label: 'Duration', key: 'duration', render: (s) => s.duration },
    { label: 'Providers', key: 'providersAvailable', render: (s) => `${s.providersAvailable} available` },
    { label: 'Category', key: 'category', render: (s) => s.category.replace('_', ' ') },
    { label: 'Popular', key: 'isPopular', render: (s) => s.isPopular ? <FiCheckCircle color="var(--success)" size={18} /> : <FiXCircle color="var(--error)" size={18} /> },
    { label: 'Featured', key: 'isFeatured', render: (s) => s.isFeatured ? <FiCheckCircle color="var(--success)" size={18} /> : <FiXCircle color="var(--error)" size={18} /> },
  ]

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '500px' }}>
        <thead>
          <tr>
            <th style={th}>Feature</th>
            {services.map((s) => (
              <th key={s.id} style={{ ...th, textAlign: 'center' }}>
                <img src={s.image} alt={s.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '8px', display: 'block', margin: '0 auto 8px' }} onError={(e) => { e.target.style.display = 'none' }} />
                <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: '700', color: 'var(--gray-900)' }}>{s.name}</p>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.key} style={{ background: i % 2 === 0 ? 'var(--gray-50)' : '#fff' }}>
              <td style={td}>{row.label}</td>
              {services.map((s) => (
                <td key={s.id} style={{ ...td, textAlign: 'center' }}>
                  {row.render(s)}
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <td style={td} />
            {services.map((s) => (
              <td key={s.id} style={{ ...td, textAlign: 'center' }}>
                <Button size="sm" onClick={() => navigate(ROUTES.SERVICE_DETAIL_PATH(s.id))}>
                  Book Now
                </Button>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  )
}

const th = { padding: '14px 16px', textAlign: 'left', fontWeight: '700', fontSize: '0.85rem', color: 'var(--gray-700)', borderBottom: '2px solid var(--gray-200)' }
const td = { padding: '12px 16px', fontSize: '0.875rem', color: 'var(--gray-700)', borderBottom: '1px solid var(--gray-100)', textTransform: 'capitalize' }

export default CompareTable