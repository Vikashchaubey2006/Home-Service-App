import { useState } from 'react'
import { FiSend } from 'react-icons/fi'

const ChatInput = ({ onSend }) => {
  const [text, setText] = useState('')

  const handleSend = () => {
    if (!text.trim()) return
    onSend(text)
    setText('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div style={{ display: 'flex', gap: '8px', padding: '12px', borderTop: '1px solid var(--gray-200)', background: '#fff' }}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type a message..."
        rows={1}
        style={{
          flex: 1, border: '1.5px solid var(--gray-200)', borderRadius: 'var(--radius-md)',
          padding: '8px 12px', fontSize: '0.875rem', fontFamily: 'var(--font-primary)',
          outline: 'none', resize: 'none', lineHeight: '1.5',
        }}
        onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
        onBlur={(e) => e.target.style.borderColor = 'var(--gray-200)'}
      />
      <button
        onClick={handleSend}
        disabled={!text.trim()}
        style={{
          width: '40px', height: '40px', borderRadius: '50%',
          background: text.trim() ? 'var(--primary)' : 'var(--gray-200)',
          border: 'none', cursor: text.trim() ? 'pointer' : 'not-allowed',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.2s', flexShrink: 0,
        }}
      >
        <FiSend size={16} color={text.trim() ? '#fff' : 'var(--gray-400)'} />
      </button>
    </div>
  )
}

export default ChatInput