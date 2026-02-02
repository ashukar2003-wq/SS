// src/components/inputs/ModernEmailInput.jsx

export default function ModernEmailInput({ value, onChange, placeholder = "Modern Email", name = "email" }) {
    return (
        <div className="relative">
            <input
                type="email"
                name={name}
                value={value}
                onChange={onChange}
                className="w-full px-4 py-3 text-gray-800 bg-white/50 border border-gray-300 rounded-lg shadow-sm transition-all hover:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                placeholder={placeholder}
            />
        </div>
    );
}