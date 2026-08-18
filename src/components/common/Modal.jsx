import { useEffect } from 'react'
import { FiX } from 'react-icons/fi'

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  showClose = true,
  footer,
}) => {
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!isOpen) return null

  const maxWidths = { sm: '400px', md: '560px', lg: '720px', xl: '900px' }

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.5)',
        zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '16px',
        backdropFilter: 'blur(4px)',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#fff',
          borderRadius: 'var(--radius-2xl)',
          width: '100%',
          maxWidth: maxWidths[size] || maxWidths.md,
          maxHeight: '90vh',
          overflow: 'hidden',
          display: 'flex', flexDirection: 'column',
          animation: 'scaleIn 0.2s ease',
          boxShadow: 'var(--shadow-xl)',
        }}
      >
        {(title || showClose) && (
          <div style={{
            display: 'flex', alignItems: 'center',
            justifyContent: 'space-between',
            padding: '20px 24px',
            borderBottom: '1px solid var(--gray-200)',
            flexShrink: 0,
          }}>
            {title && (
              <h3 style={{
                fontFamily: 'var(--font-heading)', fontWeight: '700',
                color: 'var(--gray-900)', margin: 0, fontSize: '1.125rem',
              }}>
                {title}
              </h3>
            )}
            {showClose && (
              <button
                onClick={onClose}
                style={{
                  background: 'var(--gray-100)', border: 'none',
                  borderRadius: '50%', width: '34px', height: '34px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: 'var(--gray-600)', marginLeft: 'auto',
                  flexShrink: 0,
                }}
              >
                <FiX size={18} />
              </button>
            )}
          </div>
        )}

        <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>
          {children}
        </div>

        {footer && (
          <div style={{
            padding: '16px 24px',
            borderTop: '1px solid var(--gray-200)',
            display: 'flex', gap: '12px', justifyContent: 'flex-end',
            flexShrink: 0,
          }}>
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

export default Modal