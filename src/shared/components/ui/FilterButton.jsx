
import React from "react";

const FilterButton = ({
  label = "",
  onClick,
  type = "button",
  className = "",
  disabled = false,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`bg-gray-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg text-sm 
        disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {label}
    </button>
  );
};

export default FilterButton;
