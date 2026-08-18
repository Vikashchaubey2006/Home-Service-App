import { Link } from 'react-router-dom'
import { FiMail, FiPhone, FiMapPin, FiFacebook, FiInstagram, FiTwitter, FiYoutube } from 'react-icons/fi'
import { APP_NAME, APP_EMAIL, APP_PHONE, APP_ADDRESS, SERVICE_CATEGORIES } from '../../constants/appConstants'
import ROUTES from '../../constants/routes'

const quickLinks = [
  { label: 'Home', path: ROUTES.HOME },
  { label: 'Services', path: ROUTES.SERVICES },
  { label: 'Equipment Rental', path: ROUTES.EQUIPMENT_RENTAL },
  { label: 'About Us', path: ROUTES.ABOUT },
  { label: 'Contact', path: ROUTES.CONTACT },
  { label: 'FAQ', path: ROUTES.FAQ },
]

const socials = [
  { Icon: FiFacebook, href: '#', label: 'Facebook' },
  { Icon: FiInstagram, href: '#', label: 'Instagram' },
  { Icon: FiTwitter, href: '#', label: 'Twitter' },
  { Icon: FiYoutube, href: '#', label: 'YouTube' },
]

const contactItems = [
  { Icon: FiPhone, text: APP_PHONE, href: `tel:${APP_PHONE}` },
  { Icon: FiMail, text: APP_EMAIL, href: `mailto:${APP_EMAIL}` },
  { Icon: FiMapPin, text: APP_ADDRESS, href: '#' },
]

const Footer = () => {
  return (
    <footer style={{ background: 'var(--gray-900)', color: 'var(--gray-400)', paddingTop: '60px' }}>
      <div style={{
        maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 24px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
        gap: '40px',
      }}>
        {/* Brand */}
        <div>
          <div style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', fontSize: '1.35rem', color: '#fff', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ background: 'var(--primary)', color: '#fff', width: '30px', height: '30px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>H</span>
            {APP_NAME}
          </div>
          <p style={{ fontSize: '0.875rem', lineHeight: '1.8', marginBottom: '20px', color: 'var(--gray-400)' }}>
            Professional home services at your doorstep. Verified experts, transparent pricing, guaranteed quality.
          </p>
          <div style={{ display: 'flex', gap: '10px' }}>
            {socials.map(({ Icon, href, label }) => (
              <a key={label} href={href} aria-label={label} style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--gray-800)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gray-400)', textDecoration: 'none', transition: 'all 0.2s' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--primary)'; e.currentTarget.style.color = '#fff' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--gray-800)'; e.currentTarget.style.color = 'var(--gray-400)' }}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ color: '#fff', fontFamily: 'var(--font-heading)', fontWeight: '700', marginBottom: '20px', fontSize: '1rem' }}>Quick Links</h4>
          {quickLinks.map((link) => (
            <Link key={link.path} to={link.path}
              style={{ color: 'var(--gray-400)', textDecoration: 'none', fontSize: '0.875rem', display: 'block', marginBottom: '10px', transition: 'color 0.2s' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--gray-400)'}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Services */}
        <div>
          <h4 style={{ color: '#fff', fontFamily: 'var(--font-heading)', fontWeight: '700', marginBottom: '20px', fontSize: '1rem' }}>Our Services</h4>
          {SERVICE_CATEGORIES.map((cat) => (
            <Link key={cat.id} to={`${ROUTES.SERVICES}?category=${cat.id}`}
              style={{ color: 'var(--gray-400)', textDecoration: 'none', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px', transition: 'color 0.2s' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--gray-400)'}
            >
              <span>{cat.icon}</span> {cat.label}
            </Link>
          ))}
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ color: '#fff', fontFamily: 'var(--font-heading)', fontWeight: '700', marginBottom: '20px', fontSize: '1rem' }}>Contact Us</h4>
          {contactItems.map(({ Icon, text, href }) => (
            <a key={text} href={href} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '14px', textDecoration: 'none', color: 'var(--gray-400)', fontSize: '0.875rem', transition: 'color 0.2s' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--gray-400)'}
            >
              <Icon size={16} style={{ marginTop: '2px', flexShrink: 0, color: 'var(--primary)' }} />
              <span>{text}</span>
            </a>
          ))}

          <div style={{ marginTop: '20px' }}>
            <p style={{ color: '#fff', fontWeight: '600', fontSize: '0.875rem', marginBottom: '10px' }}>Download App</p>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['Google Play', 'App Store'].map((store) => (
                <a key={store} href="#" style={{ padding: '6px 12px', background: 'var(--gray-800)', borderRadius: 'var(--radius-md)', color: '#fff', fontSize: '0.78rem', fontWeight: '500', textDecoration: 'none', border: '1px solid var(--gray-700)', transition: 'background 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'var(--gray-800)'}
                >
                  {store}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ maxWidth: 'var(--container-max)', margin: '48px auto 0', borderTop: '1px solid var(--gray-800)', padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <p style={{ margin: 0, fontSize: '0.85rem' }}>
          © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
        </p>
        <div style={{ display: 'flex', gap: '20px' }}>
          {['Privacy Policy', 'Terms of Service'].map((item) => (
            <a key={item} href="#" style={{ color: 'var(--gray-500)', fontSize: '0.85rem', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--gray-500)'}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer