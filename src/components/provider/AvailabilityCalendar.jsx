import { useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import useToast from '../../hooks/useToast'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const AvailabilityCalendar = () => {
  const today = new Date()
  const [currentMonth, setCurrentMonth] = useState(today.getMonth())
  const [currentYear, setCurrentYear] = useState(today.getFullYear())
  const [availableDays, setAvailableDays] = useState([])
  const toast = useToast()

  const getDaysInMonth = (month, year) => new Date(year, month + 1, 0).getDate()
  const getFirstDayOfMonth = (month, year) => new Date(year, month, 1).getDay()

  const daysInMonth = getDaysInMonth(currentMonth, currentYear)
  const firstDay = getFirstDayOfMonth(currentMonth, currentYear)

  const toggleDay = (day) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    const today = new Date().toISOString().split('T')[0]
    if (dateStr < today) return

    setAvailableDays((prev) =>
      prev.includes(dateStr) ? prev.filter((d) => d !== dateStr) : [...prev, dateStr]
    )
  }

  const handleSave = () => {
    toast.success(`Availability saved for ${availableDays.length} days!`)
  }

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear((y) => y - 1) }
    else setCurrentMonth((m) => m - 1)
  }

  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear((y) => y + 1) }
    else setCurrentMonth((m) => m + 1)
  }

  return (
    <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', padding: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h3 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '1rem', color: 'var(--gray-900)' }}>
          Set Availability
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button onClick={prevMonth} style={navBtn}><FiChevronLeft size={16} /></button>
          <span style={{ fontWeight: '600', fontSize: '0.9rem', color: 'var(--gray-800)', minWidth: '130px', textAlign: 'center' }}>
            {MONTHS[currentMonth]} {currentYear}
          </span>
          <button onClick={nextMonth} style={navBtn}><FiChevronRight size={16} /></button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '8px' }}>
        {DAYS.map((day) => (
          <div key={day} style={{ textAlign: 'center', fontSize: '0.72rem', fontWeight: '700', color: 'var(--gray-400)', padding: '4px' }}>
            {day}
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '16px' }}>
        {[...Array(firstDay)].map((_, i) => <div key={`empty-${i}`} />)}
        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1
          const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
          const todayStr = new Date().toISOString().split('T')[0]
          const isPast = dateStr < todayStr
          const isAvailable = availableDays.includes(dateStr)

          return (
            <button
              key={day}
              onClick={() => toggleDay(day)}
              disabled={isPast}
              style={{
                padding: '8px 4px', borderRadius: 'var(--radius-md)',
                border: 'none', cursor: isPast ? 'not-allowed' : 'pointer',
                background: isAvailable ? 'var(--primary)' : isPast ? 'var(--gray-50)' : 'var(--gray-100)',
                color: isAvailable ? '#fff' : isPast ? 'var(--gray-300)' : 'var(--gray-700)',
                fontWeight: isAvailable ? '700' : '400',
                fontSize: '0.82rem', transition: 'all 0.15s',
              }}
            >
              {day}
            </button>
          )
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'var(--primary)' }} />
          <span style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>Available</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'var(--gray-100)' }} />
          <span style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>Unavailable</span>
        </div>
      </div>

      <button
        onClick={handleSave}
        style={{ width: '100%', padding: '10px', background: 'var(--primary)', color: '#fff', border: 'none', borderRadius: 'var(--radius-md)', fontWeight: '600', cursor: 'pointer', fontSize: '0.875rem' }}
      >
        Save Availability ({availableDays.length} days selected)
      </button>
    </div>
  )
}

const navBtn = { background: 'var(--gray-100)', border: 'none', borderRadius: '50%', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--gray-600)' }

export default AvailabilityCalendar