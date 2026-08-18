export const THEME_KEY = 'homeserve_theme'

export const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved) return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export const applyTheme = (theme) => {
  const root = document.documentElement
  if (theme === 'dark') {
    root.setAttribute('data-theme', 'dark')
    root.style.setProperty('--white', '#1a1a2e')
    root.style.setProperty('--gray-50', '#16213e')
    root.style.setProperty('--gray-100', '#0f3460')
    root.style.setProperty('--gray-200', '#1a1a4e')
    root.style.setProperty('--gray-800', '#e2e8f0')
    root.style.setProperty('--gray-900', '#f8fafc')
    root.style.setProperty('--gray-600', '#cbd5e1')
    root.style.setProperty('--gray-700', '#e2e8f0')
    root.style.setProperty('--gray-500', '#94a3b8')
    root.style.setProperty('--gray-400', '#64748b')
    root.style.setProperty('--gray-300', '#334155')
    root.style.setProperty('--shadow-card', '0 2px 12px rgba(0,0,0,0.3)')
    root.style.setProperty('--shadow-hover', '0 8px 24px rgba(0,0,0,0.4)')
  } else {
    root.setAttribute('data-theme', 'light')
    root.style.setProperty('--white', '#ffffff')
    root.style.setProperty('--gray-50', '#f9fafb')
    root.style.setProperty('--gray-100', '#f3f4f6')
    root.style.setProperty('--gray-200', '#e5e7eb')
    root.style.setProperty('--gray-800', '#1f2937')
    root.style.setProperty('--gray-900', '#111827')
    root.style.setProperty('--gray-600', '#4b5563')
    root.style.setProperty('--gray-700', '#374151')
    root.style.setProperty('--gray-500', '#6b7280')
    root.style.setProperty('--gray-400', '#9ca3af')
    root.style.setProperty('--gray-300', '#d1d5db')
    root.style.setProperty('--shadow-card', '0 2px 12px rgba(0,0,0,0.08)')
    root.style.setProperty('--shadow-hover', '0 8px 24px rgba(0,0,0,0.12)')
  }
}

export const toggleTheme = (current) => {
  return current === 'light' ? 'dark' : 'light'
}