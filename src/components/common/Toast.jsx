import { useEffect, useState } from 'react'
import { FiCheckCircle, FiAlertCircle, FiAlertTriangle, FiInfo, FiX } from 'react-icons/fi'
import useToast from '../../hooks/useToast'

const CONFIG = {
  success: { Icon: FiCheckCircle, bg: 'var(--success-light)', color: 'var(--success)', border: '#10b98133' },
  error:   { Icon: FiAlertCircle, bg: 'var(--error-light)',   color: 'var(--error)',   border: '#ef444433' },
  warning: { Icon: FiAlertTriangle, bg: 'var(--warning-light)', color: 'var(--warning)', border: '#f59e0b33' },
  info:    { Icon: FiInfo,          bg: 'var(--info-light)',   color: 'var(--info)',    border: '#3b82f633' },
}

const ToastItem = ({ toast, onClose }) => {
  const [visible, setVisible] = useState(false)
  const config = CONFIG[toast.type] || CONFIG.info
  const { Icon } = config

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true))
  }, [])

  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: '12px',
      padding: '14px 16px',
      background: config.bg,
      border: `1px solid ${config.border}`,
      borderLeft: `4px solid ${config.color}`,
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      minWidth: '300px', maxWidth: '420px',
      transform: visible ? 'translateX(0)' : 'translateX(120%)',
      opacity: visible ? 1 : 0,
      transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
    }}>
      <Icon size={20} color={config.color} style={{ flexShrink: 0, marginTop: '1px' }} />
      <p style={{
        flex: 1, fontSize: '0.9rem', color: 'var(--gray-800)',
        fontWeight: '500', margin: 0, lineHeight: '1.5',
      }}>
        {toast.message}
      </p>
      <button
        onClick={() => onClose(toast.id)}
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'var(--gray-400)', padding: 0, flexShrink: 0,
          display: 'flex', alignItems: 'center',
        }}
      >
        <FiX size={16} />
      </button>
    </div>
  )
}

const Toast = () => {
  const { toasts, hideToast } = useToast()

  if (!toasts.length) return null

  return (
    <div style={{
      position: 'fixed', bottom: '24px', right: '24px',
      zIndex: 9999,
      display: 'flex', flexDirection: 'column', gap: '10px',
      pointerEvents: 'none',
    }}>
      {toasts.map((toast) => (
        <div key={toast.id} style={{ pointerEvents: 'auto' }}>
          <ToastItem toast={toast} onClose={hideToast} />
        </div>
      ))}
    </div>
  )
}

export default Toast