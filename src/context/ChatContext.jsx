import { createContext, useState, useCallback, useRef } from 'react'

const ChatContext = createContext(null)

const generateId = () => `msg-${Date.now()}-${Math.random().toString(36).slice(2)}`

const INITIAL_MESSAGES = [
  {
    id: generateId(),
    sender: 'support',
    text: 'Hello! Welcome to HomeServe support. How can I help you today?',
    time: new Date().toISOString(),
    isRead: true,
  },
]

export const ChatProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [isTyping, setIsTyping] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const typingTimerRef = useRef(null)

  const AUTO_REPLIES = [
    'Thank you for reaching out! Our team will get back to you shortly.',
    'I understand your concern. Let me check that for you.',
    'Sure! I can help you with that.',
    'Please allow me a moment to look into this.',
    'Is there anything else I can help you with?',
    'Your booking details have been noted. We will resolve this shortly.',
  ]

  const openChat = useCallback(() => {
    setIsOpen(true)
    setUnreadCount(0)
  }, [])

  const closeChat = useCallback(() => setIsOpen(false), [])

  const sendMessage = useCallback((text) => {
    if (!text.trim()) return

    const userMessage = {
      id: generateId(),
      sender: 'user',
      text: text.trim(),
      time: new Date().toISOString(),
      isRead: true,
    }

    setMessages((prev) => [...prev, userMessage])
    setIsTyping(true)

    if (typingTimerRef.current) clearTimeout(typingTimerRef.current)

    typingTimerRef.current = setTimeout(() => {
      const reply = AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)]
      const supportMessage = {
        id: generateId(),
        sender: 'support',
        text: reply,
        time: new Date().toISOString(),
        isRead: false,
      }
      setMessages((prev) => [...prev, supportMessage])
      setIsTyping(false)
      if (!isOpen) setUnreadCount((prev) => prev + 1)
    }, 1500)
  }, [isOpen])

  const clearMessages = useCallback(() => {
    setMessages(INITIAL_MESSAGES)
    setUnreadCount(0)
  }, [])

  const value = {
    isOpen,
    messages,
    isTyping,
    unreadCount,
    openChat,
    closeChat,
    sendMessage,
    clearMessages,
  }

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  )
}

export default ChatContext