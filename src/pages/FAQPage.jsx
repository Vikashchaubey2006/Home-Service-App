import { useState } from 'react'
import { FiChevronDown, FiChevronUp } from 'react-icons/fi'

const FAQ_DATA = [
  {
    category: 'General',
    questions: [
      { q: 'What is HomeServe?', a: 'HomeServe is a professional home services platform that connects you with verified, trained service professionals for cleaning, repairs, beauty and more — with full transparency on material costs.' },
      { q: 'Which cities does HomeServe operate in?', a: 'We currently operate in 25+ cities across India including Varanasi, Delhi, Mumbai, Bangalore, Hyderabad, Chennai, Kolkata and more.' },
      { q: 'Are all professionals verified?', a: 'Yes. Every professional goes through a background check, skill test and certification process before they are allowed to take bookings on our platform.' },
    ],
  },
  {
    category: 'Booking',
    questions: [
      { q: 'How do I book a service?', a: 'Search for the service you need, select a date and time, choose a professional, enter your address and proceed to payment. You can also use voice search in your regional language.' },
      { q: 'Can I reschedule or cancel a booking?', a: 'Yes. You can reschedule or cancel a booking up to 2 hours before the scheduled time from your dashboard without any charges.' },
      { q: 'What if I am not satisfied with the service?', a: 'We offer a 7-day service guarantee. If you are not satisfied, raise a complaint within 7 days and we will arrange a free re-service or issue a full refund.' },
    ],
  },
  {
    category: 'Material Cost Breakdown',
    questions: [
      { q: 'What is the material cost breakdown feature?', a: 'Before your service begins, you can see the exact list of parts and materials that will be used, their quantities and individual costs. This ensures 100% price transparency with no hidden charges.' },
      { q: 'Can the actual cost differ from the estimate?', a: 'The estimate is based on typical usage. Actual material consumption may vary slightly. However, the professional will always inform you of any changes before starting work — nothing is done without your approval.' },
    ],
  },
  {
    category: 'Payment',
    questions: [
      { q: 'What payment methods are accepted?', a: 'We accept UPI, credit/debit cards, net banking, cash and even UPI + cash split payment for your convenience.' },
      { q: 'Is online payment secure?', a: 'Yes. All payments are processed through secure, encrypted payment gateways. We never store your card or UPI details on our servers.' },
      { q: 'When am I charged?', a: 'Payment is collected at the time of booking confirmation. For cash payments, you pay the professional directly after service completion.' },
    ],
  },
  {
    category: 'Equipment Rental',
    questions: [
      { q: 'What is equipment rental?', a: 'Our equipment rental feature allows service professionals to rent professional-grade tools and equipment on a daily or weekly basis — so they always have the right tool for every job.' },
      { q: 'Who can rent equipment?', a: 'Equipment rental is currently available for registered service providers on our platform. Customers cannot rent equipment directly.' },
      { q: 'How is the deposit refunded?', a: 'The refundable deposit is returned to your registered payment method within 3-5 business days after the equipment is returned in good condition.' },
    ],
  },
]

const FAQItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false)

  return (
    <div style={{ borderBottom: '1px solid var(--gray-100)' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%', display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', padding: '18px 0', background: 'none',
          border: 'none', cursor: 'pointer', textAlign: 'left', gap: '16px',
        }}
      >
        <span style={{ fontWeight: '600', color: 'var(--gray-900)', fontSize: '0.95rem', lineHeight: '1.5' }}>
          {question}
        </span>
        <div style={{ flexShrink: 0, color: 'var(--primary)' }}>
          {open ? <FiChevronUp size={18} /> : <FiChevronDown size={18} />}
        </div>
      </button>
      {open && (
        <div style={{ paddingBottom: '16px', animation: 'slideDown 0.2s ease' }}>
          <p style={{ margin: 0, color: 'var(--gray-600)', fontSize: '0.9rem', lineHeight: '1.8' }}>
            {answer}
          </p>
        </div>
      )}
    </div>
  )
}

const FAQPage = () => {
  const [activeCategory, setActiveCategory] = useState('General')
  const categories = FAQ_DATA.map((f) => f.category)
  const activeData = FAQ_DATA.find((f) => f.category === activeCategory)

  return (
    <div>
      {/* Hero */}
      <section style={{ background: 'var(--primary-light)', padding: '60px 24px', textAlign: 'center' }}>
        <span className="section-badge">Help Center</span>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', marginBottom: '12px' }}>
          Frequently Asked Questions
        </h1>
        <p style={{ color: 'var(--gray-500)', fontSize: '1rem', maxWidth: '480px', margin: '0 auto' }}>
          Find answers to the most common questions about HomeServe
        </p>
      </section>

      <div className="container" style={{ paddingTop: '48px', paddingBottom: '60px', maxWidth: '780px' }}>

        {/* Category Tabs */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '8px 18px', borderRadius: 'var(--radius-full)',
                border: `1.5px solid ${activeCategory === cat ? 'var(--primary)' : 'var(--gray-200)'}`,
                background: activeCategory === cat ? 'var(--primary)' : '#fff',
                color: activeCategory === cat ? '#fff' : 'var(--gray-600)',
                fontWeight: '600', fontSize: '0.875rem', cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Questions */}
        <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-200)', padding: '8px 24px' }}>
          {activeData?.questions.map((item, i) => (
            <FAQItem key={i} question={item.q} answer={item.a} />
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px', padding: '24px', background: 'var(--gray-50)', borderRadius: 'var(--radius-xl)' }}>
          <p style={{ fontWeight: '600', color: 'var(--gray-800)', marginBottom: '8px' }}>Still have questions?</p>
          <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem', marginBottom: '16px' }}>Our support team is available 7 days a week</p>
          <a href="mailto:support@homeserve.in" style={{ color: 'var(--primary)', fontWeight: '700', textDecoration: 'none', fontSize: '0.95rem' }}>
            support@homeserve.in
          </a>
        </div>
      </div>
    </div>
  )
}

export default FAQPage