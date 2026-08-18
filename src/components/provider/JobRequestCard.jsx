import { useState } from 'react'
import { FiCheckCircle, FiXCircle, FiClock, FiMapPin } from 'react-icons/fi'
import { formatPrice, formatDate } from '../../utils/helpers'
import useToast from '../../hooks/useToast'

const JobRequestCard = ({ job }) => {
  const [status, setStatus] = useState('pending')
  const [loading, setLoading] = useState(null)
  const toast = useToast()

  const handleAccept = async () => {
    setLoading('accept')
    await new Promise((res) => setTimeout(res, 800))
    setStatus('accepted')
    setLoading(null)
    toast.success('Job accepted! Customer has been notified.')
  }

  const handleDecline = async () => {
    setLoading('decline')
    await new Promise((res) => setTimeout(res, 800))
    setStatus('declined')
    setLoading(null)
    toast.info('Job declined.')
  }

  const statusColors = {
    pending: { bg: 'var(--warning-light)', color: 'var(--warning)', label: 'Pending' },
    accepted: { bg: 'var(--success-light)', color: 'var(--success)', label: 'Accepted' },
    declined: { bg: 'var(--error-light)', color: 'var(--error)', label: 'Declined' },
  }

  const statusConfig = statusColors[status]

  return (
    <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', padding: '18px', transition: 'box-shadow 0.2s' }}
      onMouseEnter={(e) => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
      onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
        <h4 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '0.95rem', color: 'var(--gray-900)' }}>
          {job.serviceName}
        </h4>
        <span style={{ background: statusConfig.bg, color: statusConfig.color, fontSize: '0.72rem', fontWeight: '700', padding: '2px 10px', borderRadius: 'var(--radius-full)' }}>
          {statusConfig.label}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', marginBottom: '14px' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.82rem', color: 'var(--gray-500)' }}>
          <FiClock size={13} /> {formatDate(job.date)} at {job.time}
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.82rem', color: 'var(--gray-500)' }}>
          <FiMapPin size={13} /> {job.address}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontWeight: '800', color: 'var(--primary)', fontSize: '1rem' }}>
          {formatPrice(job.earnings)}
        </span>
        {status === 'pending' && (
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={handleDecline}
              disabled={!!loading}
              style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '7px 14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--error)', background: 'none', color: 'var(--error)', fontWeight: '600', cursor: 'pointer', fontSize: '0.82rem' }}
            >
              <FiXCircle size={13} /> {loading === 'decline' ? '...' : 'Decline'}
            </button>
            <button
              onClick={handleAccept}
              disabled={!!loading}
              style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '7px 14px', borderRadius: 'var(--radius-md)', border: 'none', background: 'var(--success)', color: '#fff', fontWeight: '600', cursor: 'pointer', fontSize: '0.82rem' }}
            >
              <FiCheckCircle size={13} /> {loading === 'accept' ? '...' : 'Accept'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default JobRequestCard