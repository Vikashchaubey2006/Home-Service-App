const features = [
  {
    icon: '📋',
    title: 'Full Material Cost Breakdown',
    description: 'See exactly what parts and materials are used and their individual costs before the service begins. Zero hidden charges guaranteed.',
    highlight: true,
    badge: 'Unique Feature',
  },
  {
    icon: '🎙️',
    title: 'Voice Booking in Your Language',
    description: 'Book services using voice commands in Hindi, Tamil, Telugu, Bengali, Marathi or English. Truly accessible for everyone.',
    highlight: true,
    badge: 'Unique Feature',
  },
  {
    icon: '🔧',
    title: 'Equipment Rental for Pros',
    description: 'Service providers can rent professional tools directly through the app — better tools means better quality service for you.',
    highlight: true,
    badge: 'Unique Feature',
  },
  {
    icon: '✅',
    title: 'Verified Professionals',
    description: 'Every professional is background-verified, skill-tested and certified before they serve any customer on our platform.',
    highlight: false,
  },
  {
    icon: '🛡️',
    title: 'Service Guarantee',
    description: 'Not satisfied? We offer free re-service or a full refund under our 100% satisfaction guarantee policy.',
    highlight: false,
  },
  {
    icon: '💳',
    title: 'Flexible Payment Options',
    description: 'Pay via UPI, debit/credit card, net banking, cash, or a UPI + cash split — whatever works best for you.',
    highlight: false,
  },
]

const WhyChooseUs = () => {
  return (
    <section style={{ padding: 'var(--space-20) 0', background: 'var(--gray-50)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 24px' }}>

        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <span className="section-badge">Why HomeServe</span>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', marginBottom: '12px', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)' }}>
            Why Choose Us
          </h2>
          <p style={{ color: 'var(--gray-500)', fontSize: '1.05rem', maxWidth: '520px', margin: '0 auto' }}>
            We are not just another home services app — we are built differently
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
        }}>
          {features.map((feature) => (
            <div
              key={feature.title}
              style={{
                background: '#fff',
                borderRadius: 'var(--radius-xl)',
                padding: '28px',
                border: feature.highlight ? '2px solid var(--primary)' : '1px solid var(--gray-200)',
                position: 'relative',
                boxShadow: feature.highlight ? '0 4px 20px rgba(27,107,147,0.1)' : 'var(--shadow-sm)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = 'var(--shadow-hover)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none'
                e.currentTarget.style.boxShadow = feature.highlight ? '0 4px 20px rgba(27,107,147,0.1)' : 'var(--shadow-sm)'
              }}
            >
              {feature.badge && (
                <span style={{
                  position: 'absolute', top: '-13px', left: '24px',
                  background: 'var(--primary)', color: '#fff',
                  fontSize: '0.68rem', fontWeight: '700',
                  padding: '3px 12px', borderRadius: 'var(--radius-full)',
                  textTransform: 'uppercase', letterSpacing: '0.06em',
                }}>
                  {feature.badge}
                </span>
              )}
              <div style={{ fontSize: '2.2rem', marginBottom: '16px' }}>{feature.icon}</div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--gray-900)', marginBottom: '10px', fontSize: '1.05rem', lineHeight: '1.4' }}>
                {feature.title}
              </h3>
              <p style={{ color: 'var(--gray-500)', fontSize: '0.88rem', lineHeight: '1.75', margin: 0 }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default WhyChooseUs