const TextareaInput = ({
  label,
  id,
  name,
  value,
  onChange,
  placeholder = '',
  required = false,
  rows = 3,
  className = '',
}) => {
  return (
    <div className="flex items-start gap-4 mb-4">
      <label
        htmlFor={id || name}
        className="whitespace-nowrap text-sm font-medium text-gray-700 min-w-[260px] pt-2"
      >
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <textarea
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={rows}
        className={`flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-100 focus:border-purple-400 focus:outline-none transition-colors ${className}`}
      />
    </div>
  );
};

export default TextareaInput;
