import React, { useState } from "react";
import DynamicField from "./DynamicField.jsx";
import MainButton from "../ui/MainButton.jsx";

export default function DynamicForm({ fields, onSubmit }) {
  const [formData, setFormData] = useState({});

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      {fields.map((field, idx) => (
        <DynamicField
          key={idx}
          field={field}
          value={formData[field.name]}
          onChange={handleChange}
        />
      ))}

      <div className="col-span-full flex justify-end">
        <MainButton type="submit">Save</MainButton>
      </div>
    </form>
  );
}
