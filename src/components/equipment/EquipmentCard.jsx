import { useState } from 'react'
import { FiCheckCircle, FiAlertCircle, FiTool } from 'react-icons/fi'
import Button from '../common/Button'
import { formatPrice } from '../../utils/helpers'
import { RENTAL_STATUS } from '../../constants/appConstants'

const statusConfig = {
  [RENTAL_STATUS.AVAILABLE]: { label: 'Available', color: 'var(--success)', bg: 'var(--success-light)', Icon: FiCheckCircle },
  [RENTAL_STATUS.RENTED]: { label: 'Currently Rented', color: 'var(--warning)', bg: 'var(--warning-light)', Icon: FiAlertCircle },
  [RENTAL_STATUS.MAINTENANCE]: { label: 'Under Maintenance', color: 'var(--error)', bg: 'var(--error-light)', Icon: FiTool },
}

const EquipmentCard = ({ equipment, onRent }) => {
  const [imgError, setImgError] = useState(false)
  const [hovered, setHovered] = useState(false)

  if (!equipment) return null

  const status = statusConfig[equipment.availability] || statusConfig.available
  const isAvailable = equipment.availability === RENTAL_STATUS.AVAILABLE && equipment.availableUnits > 0

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fff', borderRadius: 'var(--radius-xl)',
        overflow: 'hidden', boxShadow: hovered ? 'var(--shadow-hover)' : 'var(--shadow-card)',
        transform: hovered ? 'translateY(-4px)' : 'none',
        transition: 'all 0.3s ease', display: 'flex', flexDirection: 'column',
      }}
    >
      {/* Image */}
      <div style={{ position: 'relative', paddingTop: '58%', overflow: 'hidden', background: 'var(--gray-100)' }}>
        {!imgError ? (
          <img
            src={equipment.image} alt={equipment.name}
            onError={() => setImgError(true)}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: hovered ? 'scale(1.06)' : 'scale(1)', transition: 'transform 0.4s ease' }}
          />
        ) : (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>
            🔧
          </div>
        )}
        <span style={{
          position: 'absolute', top: '12px', right: '12px',
          display: 'flex', alignItems: 'center', gap: '4px',
          background: status.bg, color: status.color,
          fontSize: '0.7rem', fontWeight: '700',
          padding: '4px 10px', borderRadius: 'var(--radius-full)',
        }}>
          <status.Icon size={11} /> {status.label}
        </span>
      </div>

      {/* Content */}
      <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--primary)', textTransform: 'capitalize', marginBottom: '5px' }}>
          {equipment.brand} • {equipment.model}
        </span>

        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: '700', color: 'var(--gray-900)', margin: '0 0 8px', lineHeight: '1.3' }}>
          {equipment.name}
        </h3>

        <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)', lineHeight: '1.6', margin: '0 0 12px' }}>
          {equipment.description}
        </p>

        {/* Features */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
          {equipment.features.slice(0, 3).map((feature) => (
            <span key={feature} style={{
              fontSize: '0.72rem', background: 'var(--gray-100)',
              color: 'var(--gray-600)', padding: '3px 9px',
              borderRadius: 'var(--radius-full)',
            }}>
              {feature}
            </span>
          ))}
        </div>

        {/* Pricing */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', padding: '10px 12px', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)' }}>
          <div>
            <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--gray-400)' }}>Daily Rate</p>
            <p style={{ margin: 0, fontSize: '1rem', fontWeight: '800', color: 'var(--gray-900)' }}>{formatPrice(equipment.dailyRate)}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--gray-400)' }}>Weekly Rate</p>
            <p style={{ margin: 0, fontSize: '1rem', fontWeight: '800', color: 'var(--gray-900)' }}>{formatPrice(equipment.weeklyRate)}</p>
          </div>
        </div>

        <p style={{ fontSize: '0.78rem', color: 'var(--gray-400)', marginBottom: '12px' }}>
          Deposit: {formatPrice(equipment.depositAmount)} • {equipment.availableUnits}/{equipment.totalUnits} units available
        </p>

        <Button
          fullWidth
          disabled={!isAvailable}
          onClick={() => onRent && onRent(equipment)}
          style={{ marginTop: 'auto' }}
        >
          {isAvailable ? 'Rent Now' : 'Not Available'}
        </Button>
      </div>
    </div>
  )
}

export default EquipmentCard