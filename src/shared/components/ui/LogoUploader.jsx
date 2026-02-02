// shared/components/ui/LogoUploader.jsx

import React, { useState } from "react";

const LogoUploader = ({ label = "COMPANY LOGO", onChange, initialPreview = null }) => {
  const [logoPreview, setLogoPreview] = useState(initialPreview);

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const previewURL = URL.createObjectURL(file);
      setLogoPreview(previewURL);
      if (onChange) onChange(file); // callback to parent
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-xl px-4 py-4 border border-gray-200 relative overflow-hidden mb-6">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
        {/* Label */}
        <label className="w-full md:w-1/3 font-medium text-gray-700">
          {label}
        </label>

        {/* File input & preview */}
        <div className="w-full md:w-2/3 space-y-2">
          <input
            type="file"
            accept="image/*"
            onChange={handleLogoChange}
            className="block w-full text-sm text-gray-600
              file:mr-4 file:py-2 file:px-4
              file:rounded-md file:border-0
              file:text-sm file:font-semibold
              file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
          {logoPreview && (
            <img
              src={logoPreview}
              alt="Company Logo Preview"
              className="w-40 h-40 object-contain border rounded-md shadow"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default LogoUploader;
