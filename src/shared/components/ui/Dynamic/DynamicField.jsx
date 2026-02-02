import React from "react";
import InputMain from "../ui/InputMain.jsx";
import Dropdown from "../ui/Dropdown.jsx";
import TextareaInput from "../ui/TextareaInput.jsx";
import CustomDatePicker from "../ui/CustomDatePicker.jsx";

export default function DynamicField({ field, value, onChange }) {
  const { type, label, name, placeholder, required, options } = field;

  switch (type) {
    case "text":
    case "number":
    case "file":
      return (
        <InputMain
          label={label}
          name={name}
          placeholder={placeholder}
          type={type}
          value={value || ""}
          required={required}
          onChange={(e) => onChange(name, e.target.value)}
        />
      );

    case "textarea":
      return (
        <TextareaInput
          label={label}
          name={name}
          placeholder={placeholder}
          value={value || ""}
          required={required}
          onChange={(e) => onChange(name, e.target.value)}
        />
      );

    case "date":
      return (
        <CustomDatePicker
          label={label}
          selected={value || null}
          onChange={(date) => onChange(name, date)}
          required={required}
        />
      );

    case "dropdown":
      return (
        <Dropdown
          label={label}
          name={name}
          options={options || []}
          value={value || ""}
          required={required}
          onChange={(e) => onChange(name, e.target.value)}
        />
      );

    default:
      return null;
  }
}
