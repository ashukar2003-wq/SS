import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function GlobalCalendar({ selected, onChange, className = "" }) {
  return (
    <DatePicker
      selected={selected}
      onChange={onChange}
      dateFormat="dd-MM-yyyy"
      className={`border px-2 py-1 rounded text-sm ${className}`}
      placeholderText="Select Date"
    />
  );
}
