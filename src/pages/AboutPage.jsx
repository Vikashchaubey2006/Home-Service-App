import { useNavigate } from 'react-router-dom'
import Button from '../components/common/Button'
import { APP_NAME } from '../constants/appConstants'
import ROUTES from '../constants/routes'

const stats = [
  { value: '50,000+', label: 'Happy Customers' },
  { value: '1,200+', label: 'Verified Professionals' },
  { value: '25+', label: 'Cities Covered' },
  { value: '4.8★', label: 'Average Rating' },
]

const values = [
  { icon: '🔍', title: 'Transparency', description: 'We show you the exact cost of every part and material used in your service — no surprises.' },
  { icon: '✅', title: 'Trust', description: 'Every professional is background-verified, trained and certified before they join our platform.' },
  { icon: '🎙️', title: 'Accessibility', description: 'Voice booking in regional languages makes our services accessible to everyone across India.' },
  { icon: '🔧', title: 'Quality', description: 'Providers can rent professional equipment through us — ensuring top quality tools for every job.' },
]

const AboutPage = () => {
  const navigate = useNavigate()

  return (
    <div>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #0f4c75 0%, var(--primary) 100%)', padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
          <span style={{ display: 'inline-block', background: 'rgba(255,255,255,0.15)', color: '#fff', padding: '5px 16px', borderRadius: 'var(--radius-full)', fontSize: '0.85rem', fontWeight: '600', marginBottom: '20px' }}>
            About {APP_NAME}
          </span>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: '#fff', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', marginBottom: '16px', lineHeight: '1.2' }}>
            Redefining Home Services in India
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.05rem', lineHeight: '1.8', marginBottom: '28px' }}>
            {APP_NAME} was built with one mission — to make home services transparent, accessible and trustworthy for every Indian household.
          </p>
          <Button variant="white" onClick={() => navigate(ROUTES.SERVICES)}>
            Explore Services
          </Button>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: '#fff', padding: '48px 24px' }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '24px', textAlign: 'center' }}>
          {stats.map((stat) => (
            <div key={stat.label}>
              <p style={{ margin: '0 0 6px', fontSize: '2.2rem', fontWeight: '800', color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>{stat.value}</p>
              <p style={{ margin: 0, color: 'var(--gray-500)', fontSize: '0.9rem' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section style={{ background: 'var(--gray-50)', padding: '80px 24px' }}>
        <div style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center' }}>
          <span className="section-badge">Our Story</span>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', marginBottom: '16px' }}>
            Why We Built {APP_NAME}
          </h2>
          <p style={{ color: 'var(--gray-600)', lineHeight: '1.9', fontSize: '1rem', marginBottom: '16px' }}>
            We noticed a common frustration among homeowners — you book a service, someone arrives, does the work, and hands you a bill with vague charges you don't understand. You have no idea what parts were used or what they cost.
          </p>
          <p style={{ color: 'var(--gray-600)', lineHeight: '1.9', fontSize: '1rem', marginBottom: '16px' }}>
            We also noticed that millions of Indians prefer to speak and interact in their native language — Hindi, Tamil, Telugu, Bengali, Marathi — but most service apps only work well in English.
          </p>
          <p style={{ color: 'var(--gray-600)', lineHeight: '1.9', fontSize: '1rem' }}>
            So we built {APP_NAME} — the first home services platform with full material cost transparency, regional voice booking, and an equipment rental system for service professionals.
          </p>
        </div>
      </section>

      {/* Values */}
      <section style={{ background: '#fff', padding: '80px 24px' }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span className="section-badge">Our Values</span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', marginBottom: '8px' }}>
              What We Stand For
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
            {values.map((value) => (
              <div key={value.title} style={{ background: 'var(--gray-50)', borderRadius: 'var(--radius-xl)', padding: '28px', textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '14px' }}>{value.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--gray-900)', marginBottom: '10px', fontSize: '1.05rem' }}>{value.title}</h3>
                <p style={{ color: 'var(--gray-500)', fontSize: '0.875rem', lineHeight: '1.7', margin: 0 }}>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--primary)', padding: '60px 24px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: '#fff', fontSize: 'clamp(1.4rem, 3vw, 2rem)', marginBottom: '12px' }}>
          Ready to Experience the Difference?
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '28px' }}>
          Book your first service today and see why thousands trust {APP_NAME}.
        </p>
        <Button variant="white" size="lg" onClick={() => navigate(ROUTES.SERVICES)}>
          Book a Service Now
        </Button>
      </section>
    </div>
  )
}

export default AboutPage