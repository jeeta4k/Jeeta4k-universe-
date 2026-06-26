export default function SearchBar({ placeholder, value, onChange, ...props }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      {...props}
      className={`w-full px-4 py-3 rounded-md bg-[#0a0015] border border-[#b11226]/40 text-gray-200 focus:outline-none focus:border-[#b11226] focus:ring-2 focus:ring-[#b11226]/50 transition-all ${props.className || ''}`}
    />
  );
}
