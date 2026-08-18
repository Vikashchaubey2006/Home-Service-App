import { useState, useRef, useEffect } from 'react'
import { FiGlobe, FiChevronDown, FiCheck } from 'react-icons/fi'
import useLanguage from '../../hooks/useLanguage'
import { LANGUAGES } from '../../constants/appConstants'

const LanguageSwitcher = () => {
  const [open, setOpen] = useState(false)
  const { language, setLanguage } = useLanguage()
  const ref = useRef(null)

  const currentLang = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0]

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          background: 'var(--gray-100)', border: 'none',
          borderRadius: 'var(--radius-full)',
          padding: '7px 12px', cursor: 'pointer',
          color: 'var(--gray-700)', fontSize: '0.875rem', fontWeight: '500',
          transition: 'background 0.2s',
        }}
      >
        <FiGlobe size={15} />
        <span>{currentLang.nativeLabel}</span>
        <FiChevronDown
          size={13}
          style={{ transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'none' }}
        />
      </button>

      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 8px)', right: 0,
          background: '#fff', borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-xl)', border: '1px solid var(--gray-200)',
          minWidth: '180px', zIndex: 500, overflow: 'hidden',
          animation: 'slideDown 0.2s ease',
        }}>
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => { setLanguage(lang.code); setOpen(false) }}
              style={{
                width: '100%', display: 'flex', alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 16px', border: 'none',
                background: language === lang.code ? 'var(--primary-light)' : 'transparent',
                cursor: 'pointer', textAlign: 'left',
                transition: 'background 0.15s',
              }}
              onMouseEnter={(e) => { if (language !== lang.code) e.currentTarget.style.background = 'var(--gray-50)' }}
              onMouseLeave={(e) => { if (language !== lang.code) e.currentTarget.style.background = 'transparent' }}
            >
              <div>
                <span style={{ fontSize: '0.9rem', fontWeight: '500', color: language === lang.code ? 'var(--primary)' : 'var(--gray-800)', display: 'block' }}>
                  {lang.nativeLabel}
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{lang.label}</span>
              </div>
              {language === lang.code && <FiCheck size={15} color="var(--primary)" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default LanguageSwitcher