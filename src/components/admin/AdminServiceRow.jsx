import { useState } from 'react'
import { FiEdit2, FiTrash2, FiEye } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import { formatPrice } from '../../utils/helpers'
import StarRating from '../common/StarRating'
import ROUTES from '../../constants/routes'

const AdminServiceRow = ({ service, onDelete }) => {
  const [deleting, setDeleting] = useState(false)
  const navigate = useNavigate()

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${service.name}"?`)) return
    setDeleting(true)
    await new Promise((res) => setTimeout(res, 600))
    onDelete && onDelete(service.id)
    setDeleting(false)
  }

  return (
    <tr style={{ borderBottom: '1px solid var(--gray-100)' }}>
      <td style={td}>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <img src={service.image} alt={service.name} style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', objectFit: 'cover', flexShrink: 0 }} onError={(e) => { e.target.style.display = 'none' }} />
          <div>
            <p style={{ margin: 0, fontWeight: '600', fontSize: '0.875rem', color: 'var(--gray-900)' }}>{service.name}</p>
            <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--gray-400)', textTransform: 'capitalize' }}>{service.category.replace('_', ' ')}</p>
          </div>
        </div>
      </td>
      <td style={td}>{formatPrice(service.discountedPrice || service.price)}</td>
      <td style={td}><StarRating rating={service.rating} size={12} showNumber /></td>
      <td style={td}>{service.bookingCount.toLocaleString()}</td>
      <td style={td}>
        <span style={{ background: service.isPopular ? 'var(--success-light)' : 'var(--gray-100)', color: service.isPopular ? 'var(--success)' : 'var(--gray-500)', padding: '2px 10px', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: '600' }}>
          {service.isPopular ? 'Popular' : 'Regular'}
        </span>
      </td>
      <td style={td}>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button onClick={() => navigate(ROUTES.SERVICE_DETAIL_PATH(service.id))} style={iconBtn}><FiEye size={14} /></button>
          <button style={iconBtn}><FiEdit2 size={14} /></button>
          <button onClick={handleDelete} disabled={deleting} style={{ ...iconBtn, color: 'var(--error)' }}>
            <FiTrash2 size={14} />
          </button>
        </div>
      </td>
    </tr>
  )
}

const td = { padding: '12px 16px', fontSize: '0.875rem', color: 'var(--gray-700)' }
const iconBtn = { background: 'var(--gray-100)', border: 'none', borderRadius: 'var(--radius-sm)', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--gray-600)' }

export default AdminServiceRow