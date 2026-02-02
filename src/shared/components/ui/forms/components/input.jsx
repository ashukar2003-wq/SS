/**
 * Input component with label, error handling, and various input types
 * 
 * @param {object} props - Component props
 * @param {string} props.label - Input label
 * @param {string} props.id - Input ID
 * @param {string} props.name - Input name
 * @param {string} props.type - Input type (text, email, password, etc.)
 * @param {string} props.placeholder - Input placeholder
 * @param {string} props.value - Input value
 * @param {function} props.onChange - Change handler
 * @param {string} props.error - Error message
 * @param {string} props.helperText - Helper text
 * @param {string} props.className - Additional CSS classes
 * @param {boolean} props.required - Whether input is required
 * @param {boolean} props.disabled - Whether input is disabled
 * @param {string} props.size - Input size (sm, md, lg)
 */



export default function Input({
  label,
  name,
  type = 'text',
  placeholder = '',
  required = false,
  defaultValue = '',
  onChange,
}) {
  return (
    <div className="flex items-center gap-4 mb-4">
      {label && (
        <label
          htmlFor={name}
          className="text-sm font-medium text-gray-700 w-[200px] whitespace-nowrap truncate"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        defaultValue={defaultValue}
        onChange={onChange}
        required={required}
        className="w-[250px] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
      />
    </div>
  );
}


