import { FiAward } from 'react-icons/fi'
import { getUserTier, getNextTier, getProgressToNextTier, formatPoints, getRedeemableAmount } from '../../utils/loyaltyUtils'
import { formatPrice } from '../../utils/helpers'

const LoyaltyCard = ({ points = 0 }) => {
  const tier = getUserTier(points)
  const nextTier = getNextTier(points)
  const progress = getProgressToNextTier(points)
  const redeemable = getRedeemableAmount(points)

  return (
    <div style={{
      background: `linear-gradient(135deg, ${tier.color}22 0%, ${tier.color}44 100%)`,
      border: `2px solid ${tier.color}`,
      borderRadius: 'var(--radius-2xl)', padding: '24px',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <p style={{ margin: '0 0 4px', fontSize: '0.8rem', color: 'var(--gray-500)', fontWeight: '600' }}>LOYALTY TIER</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '1.8rem' }}>{tier.icon}</span>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontWeight: '800', fontSize: '1.4rem', color: tier.color }}>
              {tier.name}
            </h3>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ margin: '0 0 2px', fontSize: '0.8rem', color: 'var(--gray-500)' }}>Total Points</p>
          <p style={{ margin: 0, fontSize: '1.8rem', fontWeight: '800', color: 'var(--gray-900)', fontFamily: 'var(--font-heading)' }}>
            {formatPoints(points)}
          </p>
        </div>
      </div>

      <div style={{ background: 'rgba(255,255,255,0.6)', borderRadius: 'var(--radius-lg)', padding: '14px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: '600', color: 'var(--gray-700)' }}>
            Redeemable Value
          </span>
          <span style={{ fontSize: '0.9rem', fontWeight: '800', color: 'var(--primary)' }}>
            {formatPrice(redeemable)}
          </span>
        </div>
        <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--gray-500)' }}>
          10 points = ₹1 discount on your next booking
        </p>
      </div>

      {nextTier && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>Progress to {nextTier.icon} {nextTier.name}</span>
            <span style={{ fontSize: '0.78rem', fontWeight: '700', color: 'var(--gray-700)' }}>{progress}%</span>
          </div>
          <div style={{ height: '8px', background: 'rgba(255,255,255,0.5)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${progress}%`, background: tier.color, borderRadius: 'var(--radius-full)', transition: 'width 0.5s ease' }} />
          </div>
          <p style={{ margin: '6px 0 0', fontSize: '0.75rem', color: 'var(--gray-500)' }}>
            {nextTier.minPoints - points} more points to reach {nextTier.name}
          </p>
        </div>
      )}

      {!nextTier && (
        <div style={{ textAlign: 'center', padding: '8px', background: 'rgba(255,255,255,0.6)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ margin: 0, fontWeight: '700', color: tier.color, fontSize: '0.9rem' }}>
            🎉 You've reached the highest tier!
          </p>
        </div>
      )}
    </div>
  )
}

export default LoyaltyCard