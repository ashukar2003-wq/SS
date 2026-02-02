function Dropdown({
  label,
  id,
  name,
  value,
  onChange,
  error = '',
  helperText = '',
  className = '',
  required = false,
  disabled = false,
  options = [],
  ...props
}) {
  const labelClasses = error
    ? 'whitespace-nowrap text-sm font-medium text-red-700 min-w-[260px]'
    : 'whitespace-nowrap text-sm font-medium text-gray-700 min-w-[260px]';

  const selectBaseClass =
    'flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-100 focus:border-purple-400 focus:outline-none transition-colors';

  return (
    <div className="flex flex-col mb-4">
      <div className="flex items-center gap-4">
        {label && (
          <label htmlFor={id} className={labelClasses}>
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        <select
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          className={`${selectBaseClass} ${className}`}
          required={required}
          disabled={disabled}
          {...props}
        >
          {/* <option value="" >
            -- Select an option --
          </option> */}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Error or Helper Text */}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {!error && helperText && (
        <p className="mt-1 text-sm text-gray-500">{helperText}</p>
      )}
    </div>
  );
}

export default Dropdown;
