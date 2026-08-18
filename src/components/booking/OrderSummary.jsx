import { FiCalendar, FiClock, FiMapPin, FiUser, FiCreditCard } from 'react-icons/fi'
import { formatPrice, formatDate, calculateTax } from '../../utils/helpers'
import useLanguage from '../../hooks/useLanguage'

const OrderSummary = ({ booking, showPaymentMethod = false }) => {
  const { t } = useLanguage()

  if (!booking || !booking.service) return null

  const { service, provider, selectedDate, selectedTime, address, paymentMethod } = booking

  const serviceCost = service.discountedPrice || service.price
  const discount = service.price - (service.discountedPrice || service.price)
  const tax = calculateTax(serviceCost)
  const total = serviceCost + tax

  return (
    <div style={{
      background: '#fff', borderRadius: 'var(--radius-xl)',
      border: '1px solid var(--gray-200)', overflow: 'hidden',
    }}>
      {/* Service Header */}
      <div style={{ padding: '18px', borderBottom: '1px solid var(--gray-100)', display: 'flex', gap: '12px' }}>
        <img
          src={service.image} alt={service.name}
          style={{ width: '64px', height: '64px', borderRadius: 'var(--radius-md)', objectFit: 'cover', flexShrink: 0 }}
          onError={(e) => { e.target.style.display = 'none' }}
        />
        <div>
          <h4 style={{ margin: '0 0 4px', fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '0.95rem', color: 'var(--gray-900)' }}>
            {service.name}
          </h4>
          <span style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: '600', textTransform: 'capitalize' }}>
            {service.category.replace('_', ' ')}
          </span>
        </div>
      </div>

      {/* Details */}
      <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {selectedDate && selectedTime && (
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <FiCalendar size={15} color="var(--primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
            <div>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--gray-400)' }}>Date & Time</p>
              <p style={{ margin: 0, fontSize: '0.875rem', fontWeight: '600', color: 'var(--gray-800)' }}>
                {formatDate(selectedDate)} at {selectedTime}
              </p>
            </div>
          </div>
        )}

        {provider && (
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <FiUser size={15} color="var(--primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
            <div>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--gray-400)' }}>Professional</p>
              <p style={{ margin: 0, fontSize: '0.875rem', fontWeight: '600', color: 'var(--gray-800)' }}>
                {provider.name} ⭐ {provider.rating}
              </p>
            </div>
          </div>
        )}

        {address && (
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <FiMapPin size={15} color="var(--primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
            <div>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--gray-400)' }}>Service Address</p>
              <p style={{ margin: 0, fontSize: '0.875rem', fontWeight: '600', color: 'var(--gray-800)', lineHeight: '1.5' }}>
                {address.line1}{address.line2 ? `, ${address.line2}` : ''}, {address.city} - {address.pincode}
              </p>
            </div>
          </div>
        )}

        {showPaymentMethod && paymentMethod && (
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <FiCreditCard size={15} color="var(--primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
            <div>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--gray-400)' }}>Payment Method</p>
              <p style={{ margin: 0, fontSize: '0.875rem', fontWeight: '600', color: 'var(--gray-800)', textTransform: 'capitalize' }}>
                {paymentMethod.replace('_', ' ')}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Price Breakdown */}
      <div style={{ padding: '18px', background: 'var(--gray-50)', borderTop: '1px solid var(--gray-100)' }}>
        <div style={priceRow}>
          <span>{t('serviceFee')}</span>
          <span>{formatPrice(service.price)}</span>
        </div>
        {discount > 0 && (
          <div style={{ ...priceRow, color: 'var(--success)' }}>
            <span>{t('discount')}</span>
            <span>- {formatPrice(discount)}</span>
          </div>
        )}
        <div style={priceRow}>
          <span>{t('taxes')} (18%)</span>
          <span>{formatPrice(tax)}</span>
        </div>
        <div style={{
          ...priceRow, borderTop: '1.5px dashed var(--gray-300)',
          paddingTop: '12px', marginTop: '6px',
          fontSize: '1.1rem', fontWeight: '800', color: 'var(--primary)',
        }}>
          <span>{t('totalPayable')}</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  )
}

const priceRow = {
  display: 'flex', justifyContent: 'space-between',
  fontSize: '0.875rem', color: 'var(--gray-600)', padding: '6px 0',
}

export default OrderSummary