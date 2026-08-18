import { useState } from 'react'
import { FiCalendar, FiClock } from 'react-icons/fi'
import { TIME_SLOTS } from '../../constants/appConstants'
import { getDaysFromToday } from '../../utils/helpers'

const DateTimePicker = ({ value, onChange, daysAhead = 14 }) => {
  const [selectedDate, setSelectedDate] = useState(value?.date || getDaysFromToday(1))
  const [selectedTime, setSelectedTime] = useState(value?.time || '')

  const dateOptions = Array.from({ length: daysAhead }, (_, i) => getDaysFromToday(i + 1))

  const handleDateSelect = (date) => {
    setSelectedDate(date)
    onChange && onChange({ date, time: selectedTime })
  }

  const handleTimeSelect = (time) => {
    setSelectedTime(time)
    onChange && onChange({ date: selectedDate, time })
  }

  return (
    <div>
      {/* Date Selection */}
      <div style={{ marginBottom: '20px' }}>
        <h4 style={sectionTitle}><FiCalendar size={16} /> Select Date</h4>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {dateOptions.map((date) => {
            const d = new Date(date)
            const active = selectedDate === date
            return (
              <button
                key={date}
                onClick={() => handleDateSelect(date)}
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
                onClick={() => handleTimeSelect(slot)}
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
    </div>
  )
}

const sectionTitle = {
  display: 'flex', alignItems: 'center', gap: '8px',
  fontFamily: 'var(--font-heading)', fontWeight: '700',
  fontSize: '0.95rem', color: 'var(--gray-900)', marginBottom: '12px',
}

export default DateTimePicker