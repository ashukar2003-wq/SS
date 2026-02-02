export default function PhoneInput({
  value,
  onChange,
  placeholder = "+1 (555) 000-0000",
  name = "phone"
}) {
  return (
    <div className="relative">
      <input
        type="tel"
        name={name}
        value={value}
        onChange={onChange}
        className="w-full px-4 py-3 text-gray-800 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
        placeholder={placeholder}
      />
    </div>
  );
}