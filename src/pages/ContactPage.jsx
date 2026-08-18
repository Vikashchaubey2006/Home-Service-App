import { useState } from 'react'
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend } from 'react-icons/fi'
import Button from '../components/common/Button'
import useToast from '../hooks/useToast'
import { APP_EMAIL, APP_PHONE, APP_ADDRESS } from '../constants/appConstants'
import { validateEmail } from '../utils/helpers'

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)
  const toast = useToast()

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!validateEmail(form.email)) newErrors.email = 'Enter a valid email'
    if (!form.subject.trim()) newErrors.subject = 'Subject is required'
    if (!form.message.trim() || form.message.length < 20) newErrors.message = 'Message must be at least 20 characters'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setSending(true)
    await new Promise((res) => setTimeout(res, 1000))
    setSending(false)
    toast.success('Message sent! We will reply within 24 hours.')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  const contactItems = [
    { Icon: FiPhone, title: 'Call Us', value: APP_PHONE, sub: 'Mon–Sun, 7AM–10PM', href: `tel:${APP_PHONE}` },
    { Icon: FiMail, title: 'Email Us', value: APP_EMAIL, sub: 'We reply within 24 hours', href: `mailto:${APP_EMAIL}` },
    { Icon: FiMapPin, title: 'Our Office', value: APP_ADDRESS, sub: 'Uttar Pradesh, India', href: '#' },
    { Icon: FiClock, title: 'Working Hours', value: 'Mon–Sun', sub: '7:00 AM – 10:00 PM IST', href: null },
  ]

  return (
    <div>
      {/* Hero */}
      <section style={{ background: 'var(--primary-light)', padding: '60px 24px', textAlign: 'center' }}>
        <span className="section-badge">Get In Touch</span>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', marginBottom: '12px' }}>
          Contact Us
        </h1>
        <p style={{ color: 'var(--gray-500)', fontSize: '1rem', maxWidth: '480px', margin: '0 auto' }}>
          Have a question or feedback? We'd love to hear from you.
        </p>
      </section>

      <div className="container" style={{ paddingTop: '52px', paddingBottom: '60px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '40px', alignItems: 'flex-start' }} className="hs-contact-layout">

          {/* Contact Info */}
          <div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--gray-900)', marginBottom: '24px', fontSize: '1.2rem' }}>
              Contact Information
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
              {contactItems.map(({ Icon, title, value, sub, href }) => (
                <div key={title} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={18} color="var(--primary)" />
                  </div>
                  <div>
                    <p style={{ margin: '0 0 2px', fontWeight: '700', color: 'var(--gray-900)', fontSize: '0.875rem' }}>{title}</p>
                    {href ? (
                      <a href={href} style={{ color: 'var(--primary)', fontWeight: '600', fontSize: '0.875rem', textDecoration: 'none', display: 'block' }}>{value}</a>
                    ) : (
                      <p style={{ margin: 0, color: 'var(--gray-700)', fontWeight: '600', fontSize: '0.875rem' }}>{value}</p>
                    )}
                    <p style={{ margin: 0, color: 'var(--gray-400)', fontSize: '0.78rem' }}>{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div style={{ background: '#fff', borderRadius: 'var(--radius-2xl)', border: '1px solid var(--gray-200)', padding: '28px', boxShadow: 'var(--shadow-card)' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', color: 'var(--gray-900)', marginBottom: '24px', fontSize: '1.2rem' }}>
              Send a Message
            </h2>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group">
                  <label className="form-label">Your Name</label>
                  <input className={`form-input ${errors.name ? 'error' : ''}`} name="name" value={form.name} onChange={handleChange} placeholder="Full name" />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input className={`form-input ${errors.email ? 'error' : ''}`} type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Subject</label>
                <input className={`form-input ${errors.subject ? 'error' : ''}`} name="subject" value={form.subject} onChange={handleChange} placeholder="How can we help?" />
                {errors.subject && <span className="form-error">{errors.subject}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea className={`form-textarea ${errors.message ? 'error' : ''}`} name="message" value={form.message} onChange={handleChange} placeholder="Describe your issue or feedback in detail..." style={{ minHeight: '130px' }} />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>
              <Button type="submit" size="lg" fullWidth loading={sending} icon={<FiSend size={15} />}>
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hs-contact-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

export default ContactPage