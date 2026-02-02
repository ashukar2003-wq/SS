import { useState } from "react";
import Datepicker from "react-tailwindcss-datepicker";

const CustomDatePicker = ({
  label,
  name,
  id,
  required = false,
  value,
  onChange,
}) => {
  const [selectedDate, setSelectedDate] = useState(value || {
    startDate: null,
    endDate: null,
  });

  const handleChange = (newValue) => {
    setSelectedDate(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  return (
    <div className="flex items-center gap-4 mb-4">
      <label
        htmlFor={id || name}
        className="whitespace-nowrap text-sm font-medium text-gray-700 min-w-[260px]"
      >
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <div className="flex-1">
        <Datepicker
          id={id || name}
          name={name}
          value={selectedDate}
          onChange={handleChange}
          showShortcuts={true}
          inputClassName="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-100 focus:border-purple-400 focus:outline-none transition-colors"
        />
      </div>
    </div>
  );
};

export default CustomDatePicker;
