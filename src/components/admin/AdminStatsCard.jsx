const AdminStatsCard = ({ title, value, icon, color, change, changeType }) => {
  return (
    <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', padding: '20px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
      <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-lg)', background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0 }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <p style={{ margin: '0 0 4px', fontSize: '0.78rem', color: 'var(--gray-500)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{title}</p>
        <p style={{ margin: '0 0 4px', fontSize: '1.5rem', fontWeight: '800', color: 'var(--gray-900)', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>{value}</p>
        {change && (
          <p style={{ margin: 0, fontSize: '0.75rem', color: changeType === 'up' ? 'var(--success)' : 'var(--error)', fontWeight: '600' }}>
            {changeType === 'up' ? '↑' : '↓'} {change} vs last month
          </p>
        )}
      </div>
    </div>
  )
}

export default AdminStatsCard