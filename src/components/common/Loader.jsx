const spinnerStyle = (size, color) => ({
  width: `${size}px`,
  height: `${size}px`,
  border: `3px solid ${color}22`,
  borderTop: `3px solid ${color}`,
  borderRadius: '50%',
  animation: 'spin 0.8s linear infinite',
})

const Loader = ({ type = 'spinner', size = 40, text = 'Loading...' }) => {
  if (type === 'fullpage') {
    return (
      <div style={{
        position: 'fixed', inset: 0,
        background: 'rgba(255,255,255,0.92)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        zIndex: 9999, gap: '16px',
      }}>
        <div style={spinnerStyle(size, 'var(--primary)')} />
        {text && (
          <p style={{ color: 'var(--gray-500)', fontWeight: '500', margin: 0 }}>
            {text}
          </p>
        )}
      </div>
    )
  }

  if (type === 'inline') {
    return (
      <div style={{
        display: 'flex', alignItems: 'center',
        justifyContent: 'center', padding: '48px',
      }}>
        <div style={spinnerStyle(size, 'var(--primary)')} />
      </div>
    )
  }

  if (type === 'skeleton') {
    return (
      <div style={{ padding: '16px' }}>
        {[...Array(3)].map((_, i) => (
          <div key={i} style={{ marginBottom: '20px' }}>
            <div
              className="skeleton"
              style={{ height: '200px', borderRadius: 'var(--radius-xl)', marginBottom: '10px' }}
            />
            <div className="skeleton" style={{ height: '20px', width: '70%', marginBottom: '8px' }} />
            <div className="skeleton" style={{ height: '14px', width: '45%' }} />
          </div>
        ))}
      </div>
    )
  }

  return <div style={spinnerStyle(size, 'var(--primary)')} />
}

export default Loader