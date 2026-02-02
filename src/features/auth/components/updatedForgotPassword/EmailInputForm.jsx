import React, { useState } from "react";

export default function EmailInputForm({ goToNextStep }) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      console.log("Email entered:", email);
      goToNextStep(); 
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto mt-8">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-md border border-white/20">
        <label
          htmlFor="email-address-icon"
          className="block mb-2 text-xl font-medium text-white"
        >
          Your Email
        </label>
        <div className="relative mb-4">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
            <svg
              className="w-4 h-4 text-green-500"
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 20 16"
            >
              <path d="m10.036 8.278 9.258-7.79A1.979 1.979 0 0 0 18 0H2A1.987 1.987 0 0 0 .641.541l9.395 7.737Z" />
              <path d="M11.241 9.817c-.36.275-.801.425-1.255.427-.428 0-.845-.138-1.187-.395L0 2.6V14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2.5l-8.759 7.317Z" />
            </svg>
          </div>
          <input
            type="email"
            id="email-address-icon"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-white/20 text-white placeholder-white/70 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full pl-10 p-2.5"
            placeholder="abc@gmail.com"
          />
        </div>

        <button
          type="submit"
          className="w-full py-2 bg-gradient-to-r from-green-700 to-green-500 text-white rounded-md hover:from-green-600 hover:to-green-700 transition flex items-center justify-center"
        >
          Submit
        </button>
      </div>
    </form>
  );
}