
export default function Button({
  children,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
}) {
  const base =
    'px-4 py-2 rounded-lg font-medium text-sm transition-colors disabled:opacity-50'

  const variants = {
    primary: 'bg-green-500 text-black hover:bg-green-400',
    secondary: 'bg-[#292929] text-white hover:bg-[#383838]',
    danger: 'bg-red-600 text-white hover:bg-red-500',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  )
}
