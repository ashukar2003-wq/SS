



export default function MainButton({ children, onClick }) {
  return (
    <div className="col-span-full">
      <div className="mt-4">
        <button
          onClick={onClick}
          className="w-32 h-12 text-xl font-bold text-white flex items-center justify-center bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 rounded-lg hover:from-purple-600 hover:to-indigo-600 transition-all duration-300"
        >
          {children}
        </button>
      </div>
    </div>
  );
}
