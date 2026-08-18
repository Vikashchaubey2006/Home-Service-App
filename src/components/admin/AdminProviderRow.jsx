import { FiCheckCircle, FiXCircle, FiEye } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import StarRating from '../common/StarRating'
import { getInitials } from '../../utils/helpers'
import ROUTES from '../../constants/routes'

const AdminProviderRow = ({ provider }) => {
  const navigate = useNavigate()

  return (
    <tr style={{ borderBottom: '1px solid var(--gray-100)' }}>
      <td style={td}>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '0.82rem', flexShrink: 0, overflow: 'hidden' }}>
            {provider.avatar ? <img src={provider.avatar} alt={provider.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={(e) => { e.target.style.display = 'none' }} /> : getInitials(provider.name)}
          </div>
          <div>
            <p style={{ margin: 0, fontWeight: '600', fontSize: '0.875rem', color: 'var(--gray-900)' }}>{provider.name}</p>
            <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--gray-400)' }}>{provider.location}</p>
          </div>
        </div>
      </td>
      <td style={td}>{provider.specializations.map((s) => s.replace('_', ' ')).join(', ')}</td>
      <td style={td}><StarRating rating={provider.rating} size={12} showNumber /></td>
      <td style={td}>{provider.completedJobs}+</td>
      <td style={td}>
        {provider.isVerified
          ? <FiCheckCircle size={18} color="var(--success)" />
          : <FiXCircle size={18} color="var(--error)" />
        }
      </td>
      <td style={td}>
        <button onClick={() => navigate(ROUTES.PROVIDER_PROFILE_PATH(provider.id))} style={iconBtn}>
          <FiEye size={14} />
        </button>
      </td>
    </tr>
  )
}

const td = { padding: '12px 16px', fontSize: '0.875rem', color: 'var(--gray-700)' }
const iconBtn = { background: 'var(--gray-100)', border: 'none', borderRadius: 'var(--radius-sm)', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--gray-600)' }

export default AdminProviderRow