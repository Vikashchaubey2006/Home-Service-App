import { useState, useMemo } from 'react'
import { FiCalendar, FiInfo } from 'react-icons/fi'
import Button from '../common/Button'
import { formatPrice, getDaysFromToday, formatDate } from '../../utils/helpers'

const RentalForm = ({ equipment, onConfirm, onCancel }) => {
  const [duration, setDuration] = useState('daily')
  const [days, setDays] = useState(1)
  const [startDate, setStartDate] = useState(getDaysFromToday(1))
  const [error, setError] = useState('')

  const rate = duration === 'weekly' ? equipment.weeklyRate : equipment.dailyRate
  const unit = duration === 'weekly' ? 'week(s)' : 'day(s)'

  const rentalCost = useMemo(() => {
    return rate * days
  }, [rate, days])

  const totalPayable = rentalCost + equipment.depositAmount

  const handleConfirm = () => {
    if (days < 1) {
      setError('Please select valid duration')
      return
    }
    setError('')
    onConfirm({
      equipment,
      duration,
      days,
      startDate,
      rentalCost,
      depositAmount: equipment.depositAmount,
      totalPayable,
    })
  }

  return (
    <div>
      {/* Equipment Preview */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid var(--gray-100)' }}>
        <img
          src={equipment.image} alt={equipment.name}
          style={{ width: '64px', height: '64px', borderRadius: 'var(--radius-md)', objectFit: 'cover', flexShrink: 0 }}
          onError={(e) => { e.target.style.display = 'none' }}
        />
        <div>
          <h4 style={{ margin: '0 0 4px', fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '0.95rem', color: 'var(--gray-900)' }}>
            {equipment.name}
          </h4>
          <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--gray-500)' }}>{equipment.brand} • {equipment.model}</p>
        </div>
      </div>

      {/* Duration Type */}
      <div className="form-group">
        <label className="form-label">Rental Type</label>
        <div style={{ display: 'flex', gap: '10px' }}>
          {['daily', 'weekly'].map((type) => (
            <button
              key={type}
              onClick={() => { setDuration(type); setDays(1) }}
              style={{
                flex: 1, padding: '10px', borderRadius: 'var(--radius-md)',
                border: `1.5px solid ${duration === type ? 'var(--primary)' : 'var(--gray-200)'}`,
                background: duration === type ? 'var(--primary-light)' : '#fff',
                color: duration === type ? 'var(--primary)' : 'var(--gray-600)',
                cursor: 'pointer', fontWeight: '600', fontSize: '0.875rem', textTransform: 'capitalize',
              }}
            >
              {type} — {formatPrice(type === 'daily' ? equipment.dailyRate : equipment.weeklyRate)}
            </button>
          ))}
        </div>
      </div>

      {/* Start Date */}
      <div className="form-group">
        <label className="form-label"><FiCalendar size={13} style={{ marginRight: '4px' }} />Start Date</label>
        <input
          type="date"
          className="form-input"
          value={startDate}
          min={getDaysFromToday(1)}
          onChange={(e) => setStartDate(e.target.value)}
        />
        <p style={{ fontSize: '0.78rem', color: 'var(--gray-400)', margin: '4px 0 0' }}>
          Pickup: {formatDate(startDate)}
        </p>
      </div>

      {/* Duration Count */}
      <div className="form-group">
        <label className="form-label">Number of {unit}</label>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={() => setDays((d) => Math.max(1, d - 1))}
            style={qtyBtnStyle}
          >−</button>
          <span style={{ fontWeight: '700', fontSize: '1.1rem', minWidth: '30px', textAlign: 'center' }}>{days}</span>
          <button
            onClick={() => setDays((d) => Math.min(30, d + 1))}
            style={qtyBtnStyle}
          >+</button>
        </div>
      </div>

      {/* Cost Breakdown */}
      <div style={{ background: 'var(--gray-50)', borderRadius: 'var(--radius-lg)', padding: '16px', marginTop: '20px' }}>
        <div style={rowStyle}>
          <span>Rental Cost ({days} {unit})</span>
          <span>{formatPrice(rentalCost)}</span>
        </div>
        <div style={rowStyle}>
          <span>Refundable Deposit</span>
          <span>{formatPrice(equipment.depositAmount)}</span>
        </div>
        <div style={{ ...rowStyle, borderTop: '1.5px dashed var(--gray-300)', paddingTop: '10px', marginTop: '6px', fontWeight: '800', fontSize: '1.05rem', color: 'var(--primary)' }}>
          <span>Total Payable Now</span>
          <span>{formatPrice(totalPayable)}</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginTop: '12px', padding: '10px', background: 'var(--info-light)', borderRadius: 'var(--radius-md)' }}>
        <FiInfo size={14} color="var(--info)" style={{ flexShrink: 0, marginTop: '1px' }} />
        <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--gray-600)', lineHeight: '1.5' }}>
          Deposit of {formatPrice(equipment.depositAmount)} will be refunded upon return of equipment in good condition.
        </p>
      </div>

      {error && (
        <p style={{ color: 'var(--error)', fontSize: '0.875rem', marginTop: '12px' }}>{error}</p>
      )}

      <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
        <Button variant="outline" onClick={onCancel} fullWidth>Cancel</Button>
        <Button onClick={handleConfirm} fullWidth>Confirm Rental</Button>
      </div>
    </div>
  )
}

const qtyBtnStyle = {
  width: '34px', height: '34px', borderRadius: '50%',
  border: '1px solid var(--gray-200)', background: '#fff',
  cursor: 'pointer', fontSize: '1.1rem', fontWeight: '700',
  color: 'var(--gray-600)', display: 'flex', alignItems: 'center', justifyContent: 'center',
}

const rowStyle = {
  display: 'flex', justifyContent: 'space-between',
  fontSize: '0.875rem', color: 'var(--gray-600)', padding: '5px 0',
}

export default RentalForm