import React from "react";

const Dropdown = ({
  label,
  name,
  value = '',
  onChange,
  required = false,
  className = '',
  children,
}) => {
  return (
    <div className={`space-y-1 ${className}`}>
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="block w-full border border-gray-300 rounded-md shadow-sm px-3 py-2 bg-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
      >
        {children}
      </select>
    </div>
  );
};

export default Dropdown;
