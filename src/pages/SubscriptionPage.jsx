import { useState } from 'react'
import { FiCheckCircle } from 'react-icons/fi'
import SubscriptionCard from '../components/subscription/SubscriptionCard'
import subscriptions from '../data/subscriptions'
import useAuth from '../hooks/useAuth'

const SubscriptionPage = () => {
  const [currentPlan, setCurrentPlan] = useState(null)
  const [billing, setBilling] = useState('monthly')
  const { isAuthenticated } = useAuth()

  const handleSubscribe = (plan) => {
    setCurrentPlan(plan.id)
  }

  const perks = [
    'Cancel anytime, no questions asked',
    'Instant access to all plan benefits',
    'Priority customer support',
    'Money-back guarantee for 7 days',
  ]

  return (
    <div>
      {/* Hero */}
      <section style={{ background: 'var(--primary-light)', padding: '60px 24px', textAlign: 'center' }}>
        <span className="section-badge">Subscription Plans</span>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', marginBottom: '12px' }}>
          Save More with HomeServe Plans
        </h1>
        <p style={{ color: 'var(--gray-500)', fontSize: '1rem', maxWidth: '500px', margin: '0 auto 28px' }}>
          Get exclusive discounts, priority booking and more with our subscription plans
        </p>

        {/* Billing Toggle */}
        <div style={{ display: 'inline-flex', gap: '4px', background: '#fff', borderRadius: 'var(--radius-full)', padding: '4px', boxShadow: 'var(--shadow-sm)' }}>
          {['monthly', 'yearly'].map((type) => (
            <button
              key={type}
              onClick={() => setBilling(type)}
              style={{
                padding: '8px 20px', borderRadius: 'var(--radius-full)',
                border: 'none', cursor: 'pointer',
                background: billing === type ? 'var(--primary)' : 'transparent',
                color: billing === type ? '#fff' : 'var(--gray-600)',
                fontWeight: '600', fontSize: '0.875rem', textTransform: 'capitalize',
              }}
            >
              {type} {type === 'yearly' && '(Save 20%)'}
            </button>
          ))}
        </div>
      </section>

      <div className="container" style={{ paddingTop: '52px', paddingBottom: '60px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', alignItems: 'flex-start', marginBottom: '48px' }}>
          {subscriptions.map((plan) => (
            <SubscriptionCard
              key={plan.id}
              plan={{
                ...plan,
                price: billing === 'yearly' ? Math.round(plan.price * 0.8) : plan.price,
              }}
              currentPlan={currentPlan}
              onSubscribe={handleSubscribe}
            />
          ))}
        </div>

        {/* Perks */}
        <div style={{ textAlign: 'center', padding: '32px', background: 'var(--gray-50)', borderRadius: 'var(--radius-2xl)' }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', marginBottom: '20px', fontSize: '1.1rem', color: 'var(--gray-900)' }}>
            All plans include
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '16px 32px' }}>
            {perks.map((perk) => (
              <div key={perk} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                <FiCheckCircle size={15} color="var(--success)" /> {perk}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionPage