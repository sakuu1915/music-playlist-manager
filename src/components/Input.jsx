
export default function Input({
  value,
  onChange,
  placeholder,
  type = 'text',
  className = '',
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full rounded-lg bg-[#292929] border border-[#404040] px-4 py-3 text-white outline-none focus:border-green-500 placeholder:text-gray-500 ${className}`}
    />
  )
}
