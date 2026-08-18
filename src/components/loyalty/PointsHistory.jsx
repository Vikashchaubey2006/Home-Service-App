import loyaltyRewards from '../../data/loyaltyRewards'
import { formatPoints } from '../../utils/loyaltyUtils'

const mockHistory = [
  { id: 1, type: 'earned', description: 'Service Completed - AC Service', points: 50, date: '2025-01-25' },
  { id: 2, type: 'earned', description: 'Review Posted', points: 30, date: '2025-01-25' },
  { id: 3, type: 'redeemed', description: 'Redeemed on Booking #HS123456', points: -100, date: '2025-01-20' },
  { id: 4, type: 'earned', description: 'Service Completed - Deep Cleaning', points: 50, date: '2025-01-15' },
  { id: 5, type: 'earned', description: 'Referral Bonus - Friend Joined', points: 150, date: '2025-01-10' },
  { id: 6, type: 'earned', description: 'Welcome Bonus', points: 100, date: '2025-01-01' },
]

const PointsHistory = () => {
  return (
    <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', padding: '20px' }}>
      <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', marginBottom: '16px', fontSize: '1rem', color: 'var(--gray-900)' }}>
        Points History
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {mockHistory.map((item) => (
          <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--gray-100)' }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '50%',
                background: item.type === 'earned' ? 'var(--success-light)' : 'var(--error-light)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1rem', flexShrink: 0,
              }}>
                {item.type === 'earned' ? '⬆️' : '⬇️'}
              </div>
              <div>
                <p style={{ margin: 0, fontSize: '0.875rem', fontWeight: '600', color: 'var(--gray-900)' }}>{item.description}</p>
                <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--gray-400)' }}>{item.date}</p>
              </div>
            </div>
            <span style={{ fontWeight: '800', fontSize: '0.95rem', color: item.type === 'earned' ? 'var(--success)' : 'var(--error)', flexShrink: 0 }}>
              {item.points > 0 ? '+' : ''}{formatPoints(item.points)} pts
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PointsHistory