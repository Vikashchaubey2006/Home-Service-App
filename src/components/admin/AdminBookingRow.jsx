import { FiEye } from 'react-icons/fi'
import { formatPrice, formatDate, getStatusBadgeClass } from '../../utils/helpers'
import { BOOKING_STATUS_LABELS } from '../../constants/appConstants'

const AdminBookingRow = ({ booking }) => {
  return (
    <tr style={{ borderBottom: '1px solid var(--gray-100)' }}>
      <td style={td}>
        <span style={{ fontWeight: '700', color: 'var(--primary)', fontSize: '0.82rem' }}>{booking.bookingId}</span>
      </td>
      <td style={td}>
        <p style={{ margin: 0, fontWeight: '600', fontSize: '0.875rem' }}>{booking.service?.name || 'N/A'}</p>
      </td>
      <td style={td}>{booking.provider?.name || 'Unassigned'}</td>
      <td style={td}>{booking.selectedDate ? formatDate(booking.selectedDate) : 'N/A'}</td>
      <td style={td}>{formatPrice(booking.totalAmount || 0)}</td>
      <td style={td}>
        <span className={`badge ${getStatusBadgeClass(booking.status)}`}>
          {BOOKING_STATUS_LABELS[booking.status] || booking.status}
        </span>
      </td>
      <td style={td}>
        <button style={iconBtn}><FiEye size={14} /></button>
      </td>
    </tr>
  )
}

const td = { padding: '12px 16px', fontSize: '0.875rem', color: 'var(--gray-700)' }
const iconBtn = { background: 'var(--gray-100)', border: 'none', borderRadius: 'var(--radius-sm)', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--gray-600)' }

export default AdminBookingRow