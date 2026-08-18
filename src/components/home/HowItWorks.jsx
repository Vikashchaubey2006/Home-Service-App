const steps = [
  {
    step: '01', icon: '🔍',
    title: 'Search or Speak',
    description: 'Search for any service by text or use voice search in Hindi, Tamil, Telugu and more regional languages.',
  },
  {
    step: '02', icon: '📋',
    title: 'See Full Cost Breakdown',
    description: 'View a complete breakdown of parts, materials and labor cost before confirming your booking.',
  },
  {
    step: '03', icon: '📅',
    title: 'Book a Slot',
    description: 'Pick your preferred date, time slot and address. Choose from available verified professionals.',
  },
  {
    step: '04', icon: '🏠',
    title: 'Get It Done',
    description: 'Our pro arrives on time, completes the job with quality, and shares a completion report.',
  },
]

const HowItWorks = () => {
  return (
    <section style={{ padding: 'var(--space-20) 0', background: '#fff' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 24px' }}>

        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="section-badge">Simple Process</span>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', marginBottom: '12px', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)' }}>
            How It Works
          </h2>
          <p style={{ color: 'var(--gray-500)', fontSize: '1.05rem', maxWidth: '480px', margin: '0 auto' }}>
            Book any home service in 4 simple steps
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '32px',
        }}>
          {steps.map((step, index) => (
            <div key={step.step} style={{ textAlign: 'center', position: 'relative' }}>

              {/* Connector */}
              {index < steps.length - 1 && (
                <div style={{
                  position: 'absolute', top: '38px',
                  left: 'calc(50% + 52px)', right: 'calc(-50% + 52px)',
                  height: '2px',
                  background: 'linear-gradient(to right, var(--primary), var(--gray-200))',
                  zIndex: 0,
                }} />
              )}

              {/* Icon */}
              <div style={{
                width: '78px', height: '78px', borderRadius: '50%',
                background: 'var(--primary-light)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 20px', fontSize: '2rem',
                border: '3px solid var(--primary)',
                position: 'relative', zIndex: 1,
                boxShadow: '0 4px 16px rgba(27,107,147,0.15)',
              }}>
                {step.icon}
                <span style={{
                  position: 'absolute', top: '-8px', right: '-8px',
                  background: 'var(--primary)', color: '#fff',
                  width: '26px', height: '26px', borderRadius: '50%',
                  fontSize: '0.68rem', fontWeight: '800',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '2px solid #fff',
                }}>
                  {step.step}
                </span>
              </div>

              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--gray-900)', marginBottom: '10px', fontSize: '1.05rem' }}>
                {step.title}
              </h3>
              <p style={{ color: 'var(--gray-500)', fontSize: '0.88rem', lineHeight: '1.7', maxWidth: '210px', margin: '0 auto' }}>
                {step.description}
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default HowItWorks