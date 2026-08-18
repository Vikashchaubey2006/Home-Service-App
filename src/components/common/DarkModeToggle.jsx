import { FiSun, FiMoon } from 'react-icons/fi'
import useTheme from '../../hooks/useTheme'

const DarkModeToggle = () => {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      style={{
        width: '38px', height: '38px',
        borderRadius: '50%',
        background: isDark ? 'var(--gray-100)' : 'var(--gray-100)',
        border: 'none', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: isDark ? '#f59e0b' : 'var(--gray-700)',
        transition: 'all 0.3s ease',
      }}
    >
      {isDark ? <FiSun size={17} /> : <FiMoon size={17} />}
    </button>
  )
}

export default DarkModeToggle