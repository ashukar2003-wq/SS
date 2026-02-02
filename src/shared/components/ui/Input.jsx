// /**
//  * Input component with label, error handling, and various input types
//  * 
//  * @param {object} props - Component props
//  * @param {string} props.label - Input label
//  * @param {string} props.id - Input ID
//  * @param {string} props.name - Input name
//  * @param {string} props.type - Input type (text, email, password, etc.)
//  * @param {string} props.placeholder - Input placeholder
//  * @param {string} props.value - Input value
//  * @param {function} props.onChange - Change handler
//  * @param {string} props.error - Error message
//  * @param {string} props.helperText - Helper text
//  * @param {string} props.className - Additional CSS classes
//  * @param {boolean} props.required - Whether input is required
//  * @param {boolean} props.disabled - Whether input is disabled
//  * @param {string} props.size - Input size (sm, md, lg)
//  */



// import React from 'react';


// const Input = ({
//   label,
//   name,
//   id,
//   value,
//   onChange,
//   placeholder = '',
//   required = false,
//   type = 'text',
// }) => {
//   return (
//     <div className="flex items-center gap-4 mb-4">
//       <label
//         htmlFor={id || name}
//         className="whitespace-nowrap text-sm font-medium text-gray-700 min-w-[260px]"
//       >
//         {label}
//         {required && <span className="text-red-500 ml-0.5">*</span>}
//       </label>
//       <input
//         type={type}
//         name={name}
//         id={id || name}
//         value={value}
//         onChange={onChange}
//         placeholder={placeholder}
//         className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-100 focus:border-purple-400 focus:outline-none transition-colors"
//       />
//     </div>
//   );
// };

// export default Input;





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
function loginInput({
    label,
    id,
    name,
    type = 'text',
    placeholder,
    value,
    onChange,
    error = '',
    helperText = '',
    className = '',
    required = false,
    disabled = false,
    size = 'md',
    ...props
}) {
    // Size classes
    const sizeClasses = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-3 py-2 text-sm',
        lg: 'px-4 py-3 text-base'
    };

    // Base input classes
    const baseClasses = 'block w-full border rounded-lg shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-0';

    // State classes
    const stateClasses = error
        ? 'border-red-300 text-red-900 placeholder-red-300 focus:ring-red-500 focus:border-red-500'
        : 'border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500';

    // Disabled classes
    const disabledClasses = disabled ? 'bg-gray-50 text-gray-500 cursor-not-allowed' : 'bg-white';

    // Combine all classes
    const inputClasses = [
        baseClasses,
        sizeClasses[size],
        stateClasses,
        disabledClasses,
        className
    ].filter(Boolean).join(' ');

    // Label classes
    const labelClasses = error
        ? 'block text-sm font-medium text-red-700 mb-1'
        : 'block text-sm font-medium text-gray-700 mb-1';

    return (
        <div className="w-full">
            {label && (
                <label
                    htmlFor={id}
                    className={labelClasses}
                >
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}

            <input
                id={id}
                name={name}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className={inputClasses}
                required={required}
                disabled={disabled}
                {...props}
            />

            {error && (
                <p className="mt-1 text-sm text-red-600">
                    {error}
                </p>
            )}

            {helperText && !error && (
                <p className="mt-1 text-sm text-gray-500">
                    {helperText}
                </p>
            )}
        </div>
    );
}

export default loginInput;
