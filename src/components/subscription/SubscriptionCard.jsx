import { useState } from 'react'
import { FiCheck, FiX } from 'react-icons/fi'
import Button from '../common/Button'
import { formatPrice } from '../../utils/helpers'
import useAuth from '../../hooks/useAuth'
import useToast from '../../hooks/useToast'

const SubscriptionCard = ({ plan, currentPlan, onSubscribe }) => {
  const [loading, setLoading] = useState(false)
  const { isAuthenticated } = useAuth()
  const toast = useToast()

  const isCurrentPlan = currentPlan === plan.id
  const isPopular = plan.isPopular

  const handleSubscribe = async () => {
    if (!isAuthenticated) {
      toast.warning('Please login to subscribe')
      return
    }
    setLoading(true)
    await new Promise((res) => setTimeout(res, 1000))
    setLoading(false)
    onSubscribe && onSubscribe(plan)
    toast.success(`Successfully subscribed to ${plan.name}!`)
  }

  return (
    <div style={{
      background: isPopular ? 'var(--primary)' : '#fff',
      borderRadius: 'var(--radius-2xl)',
      border: `2px solid ${isPopular ? 'var(--primary)' : 'var(--gray-200)'}`,
      padding: '28px',
      position: 'relative',
      transform: isPopular ? 'scale(1.03)' : 'none',
      boxShadow: isPopular ? '0 12px 40px rgba(27,107,147,0.25)' : 'var(--shadow-card)',
      transition: 'transform 0.3s ease',
    }}>
      {isPopular && (
        <span style={{
          position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
          background: 'var(--secondary)', color: '#fff',
          padding: '4px 18px', borderRadius: 'var(--radius-full)',
          fontSize: '0.75rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.06em',
          whiteSpace: 'nowrap',
        }}>
          Most Popular
        </span>
      )}

      <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', fontSize: '1.2rem', color: isPopular ? '#fff' : 'var(--gray-900)', marginBottom: '6px' }}>
        {plan.name}
      </h3>
      <p style={{ fontSize: '0.85rem', color: isPopular ? 'rgba(255,255,255,0.8)' : 'var(--gray-500)', marginBottom: '20px' }}>
        {plan.description}
      </p>

      <div style={{ marginBottom: '24px' }}>
        <span style={{ fontSize: '2.2rem', fontWeight: '800', color: isPopular ? '#fff' : 'var(--gray-900)', fontFamily: 'var(--font-heading)' }}>
          {formatPrice(plan.price)}
        </span>
        <span style={{ fontSize: '0.875rem', color: isPopular ? 'rgba(255,255,255,0.7)' : 'var(--gray-400)', marginLeft: '4px' }}>
          /{plan.duration}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
        {plan.features.map((feature) => (
          <div key={feature} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <FiCheck size={15} color={isPopular ? '#fff' : 'var(--success)'} style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '0.875rem', color: isPopular ? 'rgba(255,255,255,0.9)' : 'var(--gray-600)' }}>{feature}</span>
          </div>
        ))}
        {plan.notIncluded.map((feature) => (
          <div key={feature} style={{ display: 'flex', gap: '10px', alignItems: 'center', opacity: 0.5 }}>
            <FiX size={15} color={isPopular ? 'rgba(255,255,255,0.5)' : 'var(--gray-400)'} style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '0.875rem', color: isPopular ? 'rgba(255,255,255,0.6)' : 'var(--gray-400)', textDecoration: 'line-through' }}>{feature}</span>
          </div>
        ))}
      </div>

      <Button
        fullWidth
        variant={isPopular ? 'white' : isCurrentPlan ? 'outline' : 'primary'}
        loading={loading}
        disabled={isCurrentPlan}
        onClick={handleSubscribe}
      >
        {isCurrentPlan ? 'Current Plan' : `Get ${plan.name}`}
      </Button>
    </div>
  )
}

export default SubscriptionCard