import { useEffect, useRef } from 'react'
import { FiX, FiMinus, FiMessageSquare } from 'react-icons/fi'
import ChatMessage from './ChatMessage'
import ChatInput from './ChatInput'
import useChat from '../../hooks/useChat'

const TypingIndicator = () => (
  <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end', marginBottom: '12px' }}>
    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <span style={{ fontSize: '0.7rem' }}>🏠</span>
    </div>
    <div style={{ background: '#fff', border: '1px solid var(--gray-200)', borderRadius: '16px 16px 16px 4px', padding: '10px 14px', display: 'flex', gap: '4px', alignItems: 'center' }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--gray-400)', animation: `pulse 1.2s ease infinite ${i * 0.2}s` }} />
      ))}
    </div>
  </div>
)

const ChatWindow = () => {
  const { isOpen, messages, isTyping, openChat, closeChat, sendMessage, unreadCount } = useChat()
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isTyping])

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={openChat}
          style={{
            position: 'fixed', bottom: '24px', right: '24px',
            width: '56px', height: '56px', borderRadius: '50%',
            background: 'var(--primary)', border: 'none',
            cursor: 'pointer', zIndex: 900,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(27,107,147,0.4)',
            transition: 'transform 0.2s ease',
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <FiMessageSquare size={22} color="#fff" />
          {unreadCount > 0 && (
            <span style={{ position: 'absolute', top: '2px', right: '2px', width: '18px', height: '18px', borderRadius: '50%', background: 'var(--error)', color: '#fff', fontSize: '0.65rem', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff' }}>
              {unreadCount}
            </span>
          )}
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div style={{
          position: 'fixed', bottom: '24px', right: '24px',
          width: '340px', height: '480px',
          background: '#fff', borderRadius: 'var(--radius-2xl)',
          boxShadow: '0 8px 40px rgba(0,0,0,0.15)',
          border: '1px solid var(--gray-200)',
          zIndex: 900, display: 'flex', flexDirection: 'column',
          overflow: 'hidden', animation: 'scaleIn 0.2s ease',
        }}>
          {/* Header */}
          <div style={{ background: 'var(--primary)', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0 }}>
              🏠
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontWeight: '700', color: '#fff', fontSize: '0.9rem' }}>HomeServe Support</p>
              <p style={{ margin: 0, fontSize: '0.72rem', color: 'rgba(255,255,255,0.8)' }}>● Online • Replies instantly</p>
            </div>
            <button onClick={closeChat} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fff', display: 'flex', alignItems: 'center', padding: '4px' }}>
              <FiX size={18} />
            </button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px', background: 'var(--gray-50)' }}>
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            {isTyping && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <ChatInput onSend={sendMessage} />
        </div>
      )}
    </>
  )
}

export default ChatWindow