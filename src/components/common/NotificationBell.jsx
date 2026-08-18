import { useState, useRef, useEffect } from 'react'
import { FiBell, FiCheck } from 'react-icons/fi'
import notificationsData from '../../data/notifications'

const NotificationBell = () => {
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState(notificationsData)
  const ref = useRef(null)

  const unreadCount = items.filter((n) => !n.isRead).length

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const markAllRead = () => setItems((prev) => prev.map((n) => ({ ...n, isRead: true })))
  const markRead = (id) => setItems((prev) => prev.map((n) => n.id === id ? { ...n, isRead: true } : n))

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: 'relative', background: 'var(--gray-100)', border: 'none',
          borderRadius: '50%', width: '38px', height: '38px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', color: 'var(--gray-700)',
        }}
      >
        <FiBell size={18} />
        {unreadCount > 0 && (
          <span style={{
            position: 'absolute', top: '4px', right: '4px',
            background: 'var(--error)', color: '#fff',
            fontSize: '0.6rem', fontWeight: '700',
            width: '16px', height: '16px', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '2px solid #fff',
          }}>
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 10px)', right: 0,
          background: '#fff', borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-xl)', border: '1px solid var(--gray-200)',
          width: '340px', zIndex: 500, overflow: 'hidden',
          animation: 'slideDown 0.2s ease',
        }}>
          {/* Header */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '16px 20px', borderBottom: '1px solid var(--gray-200)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h4 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontWeight: '700', fontSize: '1rem', color: 'var(--gray-900)' }}>
                Notifications
              </h4>
              {unreadCount > 0 && (
                <span style={{ background: 'var(--primary)', color: '#fff', fontSize: '0.7rem', fontWeight: '700', padding: '1px 7px', borderRadius: 'var(--radius-full)' }}>
                  {unreadCount} new
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllRead}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', fontSize: '0.8rem', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <FiCheck size={13} /> Mark all read
              </button>
            )}
          </div>

          {/* List */}
          <div style={{ maxHeight: '380px', overflowY: 'auto' }}>
            {items.map((notif) => (
              <div
                key={notif.id}
                onClick={() => markRead(notif.id)}
                style={{
                  display: 'flex', gap: '12px', padding: '14px 20px',
                  borderBottom: '1px solid var(--gray-100)',
                  background: notif.isRead ? '#fff' : 'var(--primary-light)',
                  cursor: 'pointer', transition: 'background 0.15s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'var(--gray-50)'}
                onMouseLeave={(e) => e.currentTarget.style.background = notif.isRead ? '#fff' : 'var(--primary-light)'}
              >
                <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>{notif.icon}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: '0 0 2px', fontSize: '0.875rem', fontWeight: notif.isRead ? '400' : '600', color: 'var(--gray-900)' }}>
                    {notif.title}
                  </p>
                  <p style={{ margin: '0 0 4px', fontSize: '0.8rem', color: 'var(--gray-600)', lineHeight: '1.4' }}>
                    {notif.message}
                  </p>
                  <span style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{notif.time}</span>
                </div>
                {!notif.isRead && (
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)', flexShrink: 0, marginTop: '6px' }} />
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default NotificationBell