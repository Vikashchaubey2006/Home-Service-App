import { useState } from 'react'
import useToast from '../../hooks/useToast'

const defaultPreferences = {
  bookingConfirmed: true,
  bookingCancelled: true,
  providerAssigned: true,
  serviceStarted: true,
  serviceCompleted: true,
  paymentSuccess: true,
  offers: false,
  reminders: true,
  newsletter: false,
}

const preferenceLabels = {
  bookingConfirmed: { label: 'Booking Confirmed', desc: 'When your booking is confirmed' },
  bookingCancelled: { label: 'Booking Cancelled', desc: 'When a booking is cancelled' },
  providerAssigned: { label: 'Provider Assigned', desc: 'When a professional is assigned' },
  serviceStarted: { label: 'Service Started', desc: 'When your service begins' },
  serviceCompleted: { label: 'Service Completed', desc: 'When your service is done' },
  paymentSuccess: { label: 'Payment Success', desc: 'When payment is processed' },
  offers: { label: 'Offers & Discounts', desc: 'Promotions and special deals' },
  reminders: { label: 'Service Reminders', desc: 'Reminders before scheduled services' },
  newsletter: { label: 'Newsletter', desc: 'Monthly tips and updates' },
}

const NotificationPreferences = () => {
  const [prefs, setPrefs] = useState(() => {
    try {
      const saved = localStorage.getItem('homeserve_notif_prefs')
      return saved ? JSON.parse(saved) : defaultPreferences
    } catch {
      return defaultPreferences
    }
  })
  const toast = useToast()

  const handleToggle = (key) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleSave = () => {
    localStorage.setItem('homeserve_notif_prefs', JSON.stringify(prefs))
    toast.success('Notification preferences saved!')
  }

  return (
    <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', padding: '24px' }}>
      <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', marginBottom: '20px', fontSize: '1.1rem', color: 'var(--gray-900)' }}>
        Notification Preferences
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
        {Object.entries(preferenceLabels).map(([key, { label, desc }]) => (
          <div key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
            <div>
              <p style={{ margin: 0, fontWeight: '600', fontSize: '0.9rem', color: 'var(--gray-900)' }}>{label}</p>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--gray-400)' }}>{desc}</p>
            </div>
            <button
              onClick={() => handleToggle(key)}
              style={{
                width: '44px', height: '24px', borderRadius: '12px',
                background: prefs[key] ? 'var(--primary)' : 'var(--gray-200)',
                border: 'none', cursor: 'pointer', position: 'relative',
                transition: 'background 0.3s ease', flexShrink: 0,
              }}
            >
              <div style={{
                width: '18px', height: '18px', borderRadius: '50%',
                background: '#fff', position: 'absolute',
                top: '3px', left: prefs[key] ? '23px' : '3px',
                transition: 'left 0.3s ease',
                boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
              }} />
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={handleSave}
        style={{
          padding: '10px 24px', background: 'var(--primary)',
          color: '#fff', border: 'none', borderRadius: 'var(--radius-md)',
          fontWeight: '600', cursor: 'pointer', fontSize: '0.9rem',
        }}
      >
        Save Preferences
      </button>
    </div>
  )
}

export default NotificationPreferences