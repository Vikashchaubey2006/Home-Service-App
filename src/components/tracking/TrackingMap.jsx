import { useState, useEffect } from 'react'
import { FiMapPin, FiNavigation } from 'react-icons/fi'

const TrackingMap = ({ providerName, estimatedArrival = 15 }) => {
  const [dots, setDots] = useState(1)

  useEffect(() => {
    const timer = setInterval(() => {
      setDots((d) => (d === 3 ? 1 : d + 1))
    }, 500)
    return () => clearInterval(timer)
  }, [])

  return (
    <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', overflow: 'hidden' }}>
      {/* Map Placeholder */}
      <div style={{ position: 'relative', height: '220px', background: 'linear-gradient(135deg, #e8f4fb 0%, #d0e8f5 100%)', overflow: 'hidden' }}>

        {/* Grid lines to simulate map */}
        {[...Array(6)].map((_, i) => (
          <div key={`h${i}`} style={{ position: 'absolute', left: 0, right: 0, top: `${(i + 1) * 14}%`, height: '1px', background: 'rgba(27,107,147,0.1)' }} />
        ))}
        {[...Array(8)].map((_, i) => (
          <div key={`v${i}`} style={{ position: 'absolute', top: 0, bottom: 0, left: `${(i + 1) * 12}%`, width: '1px', background: 'rgba(27,107,147,0.1)' }} />
        ))}

        {/* Route Line */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          <path d="M 60 180 Q 150 120 200 100 Q 250 80 300 60" stroke="var(--primary)" strokeWidth="3" fill="none" strokeDasharray="8 4" opacity="0.6" />
        </svg>

        {/* Provider Location */}
        <div style={{ position: 'absolute', top: '65%', left: '18%', transform: 'translate(-50%, -50%)' }}>
          <div style={{ position: 'relative' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid #fff', boxShadow: 'var(--shadow-md)', animation: 'pulse 2s ease infinite' }}>
              <FiNavigation size={18} color="#fff" />
            </div>
            <div style={{ position: 'absolute', top: '-28px', left: '50%', transform: 'translateX(-50%)', background: 'var(--primary)', color: '#fff', fontSize: '0.65rem', fontWeight: '700', padding: '3px 8px', borderRadius: 'var(--radius-full)', whiteSpace: 'nowrap' }}>
              {providerName?.split(' ')[0] || 'Provider'}
            </div>
          </div>
        </div>

        {/* Destination */}
        <div style={{ position: 'absolute', top: '22%', left: '78%', transform: 'translate(-50%, -50%)' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid #fff', boxShadow: 'var(--shadow-md)' }}>
            <FiMapPin size={16} color="#fff" />
          </div>
          <div style={{ position: 'absolute', top: '-26px', left: '50%', transform: 'translateX(-50%)', background: 'var(--success)', color: '#fff', fontSize: '0.65rem', fontWeight: '700', padding: '3px 8px', borderRadius: 'var(--radius-full)', whiteSpace: 'nowrap' }}>
            Your Location
          </div>
        </div>

        {/* Live Badge */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', alignItems: 'center', gap: '5px', background: '#fff', borderRadius: 'var(--radius-full)', padding: '4px 10px', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--error)', animation: 'pulse 1s ease infinite' }} />
          <span style={{ fontSize: '0.72rem', fontWeight: '700', color: 'var(--gray-800)' }}>LIVE</span>
        </div>
      </div>

      {/* ETA Info */}
      <div style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <p style={{ margin: '0 0 2px', fontSize: '0.78rem', color: 'var(--gray-400)' }}>Estimated Arrival</p>
          <p style={{ margin: 0, fontWeight: '800', color: 'var(--gray-900)', fontSize: '1.1rem', fontFamily: 'var(--font-heading)' }}>
            {estimatedArrival} mins
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--primary)' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)', animation: 'pulse 1.2s ease infinite' }} />
          <span style={{ fontSize: '0.82rem', fontWeight: '600' }}>
            Updating{''.padEnd(dots, '.')}
          </span>
        </div>
      </div>
    </div>
  )
}

export default TrackingMap