const QuickActionButton = ({ icon, text, description, color, onClick }) => {
    const colorClasses = {
        blue: 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
        green: 'from-green-500 to-green-600 hover:from-green-600 hover:to-green-700',
        orange: 'from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700',
        purple: 'from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700',
        indigo: 'from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700'
    };

    return (
        <button
            onClick={onClick}
            className={`group relative overflow-hidden bg-gradient-to-r ${colorClasses[color]} text-white rounded-xl p-3 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:-translate-y-1 border border-white/20`}
        >
            <div className="relative z-10">
                <div className="flex items-center justify-center w-8 h-8 bg-white/20 rounded-lg mb-2 group-hover:bg-white/30 transition-all duration-300">
                    <div className="w-4 h-4 text-white">
                        {icon}
                    </div>
                </div>
                <h3 className="font-semibold text-xs mb-0.5">{text}</h3>
                <p className="text-xs opacity-90">{description}</p>
            </div>
            <div className="absolute inset-0 bg-white/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
        </button>
    );
};

export default QuickActionButton;
