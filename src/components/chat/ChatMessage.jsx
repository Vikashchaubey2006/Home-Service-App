import { FiUser } from 'react-icons/fi'

const ChatMessage = ({ message }) => {
  const isUser = message.sender === 'user'

  const timeStr = new Date(message.time).toLocaleTimeString('en-IN', {
    hour: '2-digit', minute: '2-digit',
  })

  return (
    <div style={{
      display: 'flex', gap: '8px', alignItems: 'flex-end',
      flexDirection: isUser ? 'row-reverse' : 'row',
      marginBottom: '12px',
    }}>
      {!isUser && (
        <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <span style={{ fontSize: '0.7rem' }}>🏠</span>
        </div>
      )}

      <div style={{ maxWidth: '75%' }}>
        <div style={{
          background: isUser ? 'var(--primary)' : '#fff',
          color: isUser ? '#fff' : 'var(--gray-800)',
          borderRadius: isUser ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
          padding: '10px 14px',
          border: isUser ? 'none' : '1px solid var(--gray-200)',
          boxShadow: 'var(--shadow-sm)',
        }}>
          <p style={{ margin: 0, fontSize: '0.875rem', lineHeight: '1.5' }}>{message.text}</p>
        </div>
        <p style={{ margin: '3px 0 0', fontSize: '0.68rem', color: 'var(--gray-400)', textAlign: isUser ? 'right' : 'left' }}>
          {timeStr}
        </p>
      </div>

      {isUser && (
        <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--gray-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <FiUser size={14} color="var(--gray-600)" />
        </div>
      )}
    </div>
  )
}

export default ChatMessage