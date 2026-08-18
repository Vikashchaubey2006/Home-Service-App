import { useState } from 'react'

const getSizeStyles = (size) => {
  const sizes = {
    sm: { padding: '6px 14px', fontSize: '0.875rem', minHeight: '32px' },
    md: { padding: '10px 20px', fontSize: '1rem', minHeight: '42px' },
    lg: { padding: '14px 28px', fontSize: '1.125rem', minHeight: '50px' },
  }
  return sizes[size] || sizes.md
}

const getVariantStyles = (variant, hovered) => {
  const v = {
    primary: { background: hovered ? 'var(--primary-dark)' : 'var(--primary)', color: '#fff', border: 'none' },
    secondary: { background: hovered ? 'var(--secondary-dark)' : 'var(--secondary)', color: '#fff', border: 'none' },
    outline: { background: hovered ? 'var(--primary-light)' : 'transparent', color: 'var(--primary)', border: '1.5px solid var(--primary)' },
    ghost: { background: hovered ? 'var(--gray-100)' : 'transparent', color: 'var(--gray-700)', border: 'none' },
    danger: { background: hovered ? '#dc2626' : 'var(--error)', color: '#fff', border: 'none' },
    light: { background: hovered ? '#d0e9f5' : 'var(--primary-light)', color: 'var(--primary)', border: 'none' },
    white: { background: hovered ? 'var(--gray-50)' : '#fff', color: 'var(--primary)', border: 'none' },
  }
  return v[variant] || v.primary
}

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  icon = null,
  iconPosition = 'left',
  onClick,
  type = 'button',
  style = {},
  ...rest
}) => {
  const [hovered, setHovered] = useState(false)

  const btnStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontFamily: 'var(--font-primary)',
    fontWeight: '600',
    borderRadius: 'var(--radius-md)',
    transition: 'all 0.25s ease',
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    outline: 'none',
    whiteSpace: 'nowrap',
    width: fullWidth ? '100%' : 'auto',
    opacity: disabled ? 0.6 : 1,
    transform: hovered && !disabled && !loading ? 'translateY(-1px)' : 'none',
    boxShadow:
      hovered && !disabled && !loading && variant === 'primary'
        ? '0 4px 12px rgba(27,107,147,0.3)'
        : 'none',
    ...getSizeStyles(size),
    ...getVariantStyles(variant, hovered && !disabled && !loading),
    ...style,
  }

  const spinnerStyle = {
    width: '16px',
    height: '16px',
    border: '2px solid currentColor',
    borderTopColor: 'transparent',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
    flexShrink: 0,
  }

  return (
    <button
      type={type}
      style={btnStyle}
      onClick={!disabled && !loading ? onClick : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? (
        <span style={spinnerStyle} />
      ) : (
        icon && iconPosition === 'left' && icon
      )}
      {children}
      {!loading && icon && iconPosition === 'right' && icon}
    </button>
  )
}

export default Button