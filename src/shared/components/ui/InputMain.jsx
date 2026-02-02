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



import React from 'react';


const InputMain = ({
  label,
  name,
  id,
  value,
  onChange,
  placeholder = '',
  required = false,
  type = 'text',
}) => {
  return (
    <div className="flex items-center gap-4 mb-4">
      <label
        htmlFor={id || name}
        className="whitespace-nowrap text-sm font-medium text-gray-700 min-w-[260px]"
      >
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <input
        type={type}
        name={name}
        id={id || name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-100 focus:border-purple-400 focus:outline-none transition-colors"
      />
    </div>
  );
};

export default InputMain;

