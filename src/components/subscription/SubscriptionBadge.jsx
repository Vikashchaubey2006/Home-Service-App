const SubscriptionBadge = ({ planName, size = 'sm' }) => {
  if (!planName) return null

  const colors = {
    'Basic Plan': { bg: 'var(--info-light)', color: 'var(--info)' },
    'Pro Plan': { bg: 'var(--primary-light)', color: 'var(--primary)' },
    'Elite Plan': { bg: 'var(--secondary-light)', color: 'var(--secondary-dark)' },
  }

  const config = colors[planName] || { bg: 'var(--gray-100)', color: 'var(--gray-600)' }

  const sizes = {
    sm: { padding: '2px 10px', fontSize: '0.72rem' },
    md: { padding: '4px 14px', fontSize: '0.82rem' },
  }

  const s = sizes[size] || sizes.sm

  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '4px',
      background: config.bg, color: config.color,
      borderRadius: 'var(--radius-full)',
      fontWeight: '700',
      ...s,
    }}>
      ⭐ {planName}
    </span>
  )
}

export default SubscriptionBadge