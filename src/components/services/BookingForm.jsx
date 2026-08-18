import { useState } from 'react'
import { FiCalendar, FiClock, FiMessageSquare } from 'react-icons/fi'
import Button from '../common/Button'
import providers from '../../data/providers'
import ProviderCard from './ProviderCard'
import { TIME_SLOTS } from '../../constants/appConstants'
import { getDaysFromToday } from '../../utils/helpers'

const BookingForm = ({ service, onProceed }) => {
  const [selectedDate, setSelectedDate] = useState(getDaysFromToday(1))
  const [selectedTime, setSelectedTime] = useState('')
  const [selectedProvider, setSelectedProvider] = useState(null)
  const [instructions, setInstructions] = useState('')
  const [error, setError] = useState('')

  const availableProviders = providers.filter((p) =>
    p.specializations.includes(service?.category)
  )

  const dateOptions = Array.from({ length: 7 }, (_, i) => getDaysFromToday(i + 1))

  const handleSubmit = () => {
    if (!selectedDate || !selectedTime) {
      setError('Please select a date and time slot')
      return
    }
    if (!selectedProvider) {
      setError('Please select a service provider')
      return
    }
    setError('')
    onProceed({
      date: selectedDate,
      time: selectedTime,
      provider: selectedProvider,
      instructions,
    })
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* Date Selection */}
      <div>
        <h4 style={sectionTitle}><FiCalendar size={16} /> Select Date</h4>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {dateOptions.map((date) => {
            const d = new Date(date)
            const active = selectedDate === date
            return (
              <button
                key={date}
                onClick={() => setSelectedDate(date)}
                style={{
                  flexShrink: 0, minWidth: '64px', padding: '10px 8px',
                  borderRadius: 'var(--radius-lg)',
                  border: `1.5px solid ${active ? 'var(--primary)' : 'var(--gray-200)'}`,
                  background: active ? 'var(--primary)' : '#fff',
                  color: active ? '#fff' : 'var(--gray-700)',
                  cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s',
                }}
              >
                <div style={{ fontSize: '0.7rem', fontWeight: '600', opacity: 0.8 }}>
                  {d.toLocaleDateString('en-IN', { weekday: 'short' })}
                </div>
                <div style={{ fontSize: '1.1rem', fontWeight: '800' }}>
                  {d.getDate()}
                </div>
                <div style={{ fontSize: '0.68rem', opacity: 0.8 }}>
                  {d.toLocaleDateString('en-IN', { month: 'short' })}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Time Selection */}
      <div>
        <h4 style={sectionTitle}><FiClock size={16} /> Select Time Slot</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(90px, 1fr))', gap: '8px' }}>
          {TIME_SLOTS.map((slot) => {
            const active = selectedTime === slot
            return (
              <button
                key={slot}
                onClick={() => setSelectedTime(slot)}
                style={{
                  padding: '9px 6px', borderRadius: 'var(--radius-md)',
                  border: `1.5px solid ${active ? 'var(--primary)' : 'var(--gray-200)'}`,
                  background: active ? 'var(--primary-light)' : '#fff',
                  color: active ? 'var(--primary)' : 'var(--gray-600)',
                  fontWeight: active ? '700' : '500', fontSize: '0.8rem',
                  cursor: 'pointer', transition: 'all 0.2s',
                }}
              >
                {slot}
              </button>
            )
          })}
        </div>
      </div>

      {/* Provider Selection */}
      <div>
        <h4 style={sectionTitle}>👤 Select Professional</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '12px' }}>
          {availableProviders.map((provider) => (
            <ProviderCard
              key={provider.id}
              provider={provider}
              selected={selectedProvider?.id === provider.id}
              onSelect={setSelectedProvider}
            />
          ))}
        </div>
      </div>

      {/* Special Instructions */}
      <div>
        <h4 style={sectionTitle}><FiMessageSquare size={16} /> Special Instructions (Optional)</h4>
        <textarea
          className="form-textarea"
          placeholder="E.g. Please call before arriving, gate code is 1234..."
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          style={{ minHeight: '80px' }}
        />
      </div>

      {error && (
        <p style={{ color: 'var(--error)', fontSize: '0.875rem', margin: 0 }}>{error}</p>
      )}

      <Button size="lg" fullWidth onClick={handleSubmit}>
        Continue to Address
      </Button>
    </div>
  )
}

const sectionTitle = {
  display: 'flex', alignItems: 'center', gap: '8px',
  fontFamily: 'var(--font-heading)', fontWeight: '700',
  fontSize: '0.95rem', color: 'var(--gray-900)', marginBottom: '12px',
}

export default BookingForm