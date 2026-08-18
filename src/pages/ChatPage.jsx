import { useEffect } from 'react'
import { FiMessageSquare } from 'react-icons/fi'
import ChatWindow from '../components/chat/ChatWindow'
import useChat from '../hooks/useChat'

const ChatPage = () => {
  const { openChat } = useChat()

  useEffect(() => {
    openChat()
  }, [])

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px', textAlign: 'center' }}>
      <FiMessageSquare size={48} color="var(--primary)" style={{ marginBottom: '16px' }} />
      <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', color: 'var(--gray-900)', fontSize: '1.8rem', marginBottom: '12px' }}>
        Live Support Chat
      </h1>
      <p style={{ color: 'var(--gray-500)', fontSize: '1rem', maxWidth: '400px', margin: '0 auto' }}>
        Our support team is available 7 days a week. The chat window has opened for you automatically.
      </p>
      <ChatWindow />
    </div>
  )
}

export default ChatPage