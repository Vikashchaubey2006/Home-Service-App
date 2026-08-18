import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
  FiMenu, FiX, FiUser, FiLogOut, FiSettings,
  FiGrid, FiHome, FiInfo, FiPhone, FiTool,
  FiChevronDown, FiHeart, FiShield,
} from 'react-icons/fi'
import useAuth from '../../hooks/useAuth'
import useLanguage from '../../hooks/useLanguage'
import useWishlist from '../../hooks/useWishlist'
import ROUTES from '../../constants/routes'
import NotificationBell from './NotificationBell'
import LanguageSwitcher from './LanguageSwitcher'
import DarkModeToggle from './DarkModeToggle'
import { APP_NAME } from '../../constants/appConstants'
import { getInitials } from '../../utils/helpers'

const navLinks = [
  { label: 'Home', path: ROUTES.HOME, Icon: FiHome },
  { label: 'Services', path: ROUTES.SERVICES, Icon: FiGrid },
  { label: 'Equipment', path: ROUTES.EQUIPMENT_RENTAL, Icon: FiTool },
  { label: 'About', path: ROUTES.ABOUT, Icon: FiInfo },
  { label: 'Contact', path: ROUTES.CONTACT, Icon: FiPhone },
]

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const userMenuRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()
  const { user, isAuthenticated, isProvider, logout } = useAuth()
  const { t } = useLanguage()
  const { wishlistCount } = useWishlist()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setUserMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const handleOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target))
        setUserMenuOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  const handleLogout = () => {
    logout()
    navigate(ROUTES.HOME)
  }

  const isActive = (path) => location.pathname === path

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        height: 'var(--navbar-height)', background: '#fff',
        boxShadow: scrolled ? 'var(--shadow-md)' : '0 1px 0 var(--gray-200)',
        zIndex: 900, transition: 'box-shadow 0.2s ease',
      }}>
        <div style={{
          maxWidth: 'var(--container-max)', margin: '0 auto',
          padding: '0 24px', height: '100%',
          display: 'flex', alignItems: 'center', gap: '8px',
        }}>
          {/* Logo */}
          <Link to={ROUTES.HOME} style={{
            fontFamily: 'var(--font-heading)', fontWeight: '800',
            fontSize: '1.35rem', color: 'var(--primary)',
            textDecoration: 'none', flexShrink: 0,
            display: 'flex', alignItems: 'center', gap: '8px',
          }}>
            <span style={{
              background: 'var(--primary)', color: '#fff',
              width: '32px', height: '32px', borderRadius: '8px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1rem', fontWeight: '800',
            }}>H</span>
            {APP_NAME}
          </Link>

          {/* Desktop Nav */}
          <div className="hs-desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '2px', flex: 1, marginLeft: '16px' }}>
            {navLinks.map(({ label, path }) => (
              <Link key={path} to={path} style={{
                padding: '7px 14px', borderRadius: 'var(--radius-md)',
                fontSize: '0.9rem', fontWeight: isActive(path) ? '600' : '500',
                color: isActive(path) ? 'var(--primary)' : 'var(--gray-600)',
                background: isActive(path) ? 'var(--primary-light)' : 'transparent',
                textDecoration: 'none', transition: 'all 0.2s',
                whiteSpace: 'nowrap',
              }}>
                {label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: 'auto' }}>
            <div className="hs-desktop-nav">
              <DarkModeToggle />
            </div>
            <div className="hs-desktop-nav">
              <LanguageSwitcher />
            </div>

            {/* Wishlist Icon */}
            <Link to={ROUTES.WISHLIST} style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '38px', height: '38px', borderRadius: '50%', background: 'var(--gray-100)', color: 'var(--gray-700)', textDecoration: 'none' }}>
              <FiHeart size={17} />
              {wishlistCount > 0 && (
                <span style={{ position: 'absolute', top: '2px', right: '2px', width: '16px', height: '16px', borderRadius: '50%', background: 'var(--error)', color: '#fff', fontSize: '0.6rem', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff' }}>
                  {wishlistCount > 9 ? '9+' : wishlistCount}
                </span>
              )}
            </Link>

            {isAuthenticated && <NotificationBell />}

            {isAuthenticated ? (
              <div ref={userMenuRef} style={{ position: 'relative' }}>
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    background: 'var(--gray-100)', border: 'none',
                    borderRadius: 'var(--radius-full)',
                    padding: '5px 12px 5px 5px', cursor: 'pointer',
                  }}
                >
                  <div style={{
                    width: '30px', height: '30px', borderRadius: '50%',
                    background: 'var(--primary)', color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.78rem', fontWeight: '700', flexShrink: 0, overflow: 'hidden',
                  }}>
                    {user?.avatar
                      ? <img src={user.avatar} alt={user.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      : getInitials(user?.name)
                    }
                  </div>
                  <span style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--gray-800)', maxWidth: '90px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {user?.name?.split(' ')[0]}
                  </span>
                  <FiChevronDown size={13} color="var(--gray-500)" style={{ transition: 'transform 0.2s', transform: userMenuOpen ? 'rotate(180deg)' : 'none' }} />
                </button>

                {userMenuOpen && (
                  <div style={{
                    position: 'absolute', top: 'calc(100% + 8px)', right: 0,
                    background: '#fff', borderRadius: 'var(--radius-xl)',
                    boxShadow: 'var(--shadow-xl)', border: '1px solid var(--gray-200)',
                    minWidth: '210px', zIndex: 500, overflow: 'hidden',
                    animation: 'scaleIn 0.15s ease',
                  }}>
                    <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--gray-100)' }}>
                      <p style={{ margin: 0, fontWeight: '700', color: 'var(--gray-900)', fontSize: '0.95rem' }}>{user?.name}</p>
                      <p style={{ margin: '2px 0 0', fontSize: '0.78rem', color: 'var(--gray-400)' }}>{user?.email}</p>
                    </div>

                    {[
                      { Icon: FiUser, label: 'Dashboard', path: isProvider ? ROUTES.PROVIDER_DASHBOARD : ROUTES.USER_DASHBOARD },
                      { Icon: FiHeart, label: 'Wishlist', path: ROUTES.WISHLIST },
                      { Icon: FiSettings, label: 'Settings', path: ROUTES.USER_DASHBOARD },
                      ...(isProvider ? [] : [{ Icon: FiShield, label: 'Subscription', path: ROUTES.SUBSCRIPTION }]),
                    ].map((item) => (
                      <button
                        key={item.label}
                        onClick={() => { navigate(item.path); setUserMenuOpen(false) }}
                        style={{
                          width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
                          padding: '11px 16px', border: 'none', background: 'transparent',
                          cursor: 'pointer', color: 'var(--gray-700)', fontSize: '0.875rem',
                          transition: 'background 0.15s', textAlign: 'left',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'var(--gray-50)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                      >
                        <item.Icon size={16} /> {item.label}
                      </button>
                    ))}

                    <div style={{ borderTop: '1px solid var(--gray-100)' }}>
                      <button
                        onClick={handleLogout}
                        style={{
                          width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
                          padding: '11px 16px', border: 'none', background: 'transparent',
                          cursor: 'pointer', color: 'var(--error)', fontSize: '0.875rem',
                          transition: 'background 0.15s', textAlign: 'left',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'var(--error-light)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                      >
                        <FiLogOut size={16} /> Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="hs-desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Link to={ROUTES.LOGIN} style={{
                  padding: '8px 18px', borderRadius: 'var(--radius-md)',
                  border: '1.5px solid var(--primary)', color: 'var(--primary)',
                  fontWeight: '600', fontSize: '0.875rem', textDecoration: 'none',
                }}>
                  Login
                </Link>
                <Link to={ROUTES.REGISTER} style={{
                  padding: '8px 18px', borderRadius: 'var(--radius-md)',
                  background: 'var(--primary)', color: '#fff',
                  fontWeight: '600', fontSize: '0.875rem', textDecoration: 'none',
                }}>
                  Register
                </Link>
              </div>
            )}

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="hs-hamburger"
              style={{
                background: 'var(--gray-100)', border: 'none',
                borderRadius: 'var(--radius-md)',
                width: '38px', height: '38px',
                display: 'none', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: 'var(--gray-700)',
              }}
            >
              {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{
          position: 'fixed', top: 'var(--navbar-height)', left: 0, right: 0,
          background: '#fff', zIndex: 800,
          boxShadow: 'var(--shadow-xl)', padding: '12px 16px 20px',
          animation: 'slideDown 0.2s ease',
          borderTop: '1px solid var(--gray-100)',
        }}>
          {navLinks.map(({ label, path, Icon }) => (
            <Link key={path} to={path} style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: '12px 16px', borderRadius: 'var(--radius-md)',
              background: isActive(path) ? 'var(--primary-light)' : 'transparent',
              color: isActive(path) ? 'var(--primary)' : 'var(--gray-700)',
              textDecoration: 'none', fontWeight: '500', fontSize: '1rem', marginBottom: '4px',
            }}>
              <Icon size={18} /> {label}
            </Link>
          ))}
          {!isAuthenticated && (
            <div style={{ display: 'flex', gap: '10px', marginTop: '12px', padding: '0 16px' }}>
              <Link to={ROUTES.LOGIN} style={{ flex: 1, padding: '10px', textAlign: 'center', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--primary)', color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>
                Login
              </Link>
              <Link to={ROUTES.REGISTER} style={{ flex: 1, padding: '10px', textAlign: 'center', borderRadius: 'var(--radius-md)', background: 'var(--primary)', color: '#fff', fontWeight: '600', textDecoration: 'none' }}>
                Register
              </Link>
            </div>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hs-desktop-nav { display: none !important; }
          .hs-hamburger { display: flex !important; }
        }
      `}</style>
    </>
  )
}

export default Navbar