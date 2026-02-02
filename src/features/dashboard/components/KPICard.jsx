const KPICard = ({ title, value, icon, color, priority = 'normal' }) => {
    const colorClasses = {
        blue: 'from-blue-500 to-blue-600 text-white',
        green: 'from-green-500 to-green-600 text-white',
        purple: 'from-purple-500 to-purple-600 text-white',
        yellow: 'from-yellow-400 to-yellow-500 text-white',
        red: 'from-red-500 to-red-600 text-white',
        orange: 'from-orange-500 to-orange-600 text-white',
        emerald: 'from-emerald-500 to-emerald-600 text-white',
        indigo: 'from-indigo-500 to-indigo-600 text-white'
    };

    const backgroundClasses = {
        blue: 'bg-blue-50/50',
        green: 'bg-green-50/50',
        purple: 'bg-purple-50/50',
        yellow: 'bg-yellow-50/50',
        red: 'bg-red-50/50',
        orange: 'bg-orange-50/50',
        emerald: 'bg-emerald-50/50',
        indigo: 'bg-indigo-50/50'
    };

    const priorityClasses = {
        critical: 'ring-2 ring-red-300 shadow-xl animate-pulse',
        warning: 'ring-1 ring-orange-300 shadow-lg',
        normal: 'shadow-md hover:shadow-lg'
    };

    return (
        <div className={`${backgroundClasses[color]} backdrop-blur-sm rounded-xl p-3 border border-white/30 transition-all duration-300 hover:scale-105 hover:-translate-y-1 ${priorityClasses[priority]} group`}>
            <div className="flex items-center justify-between">
                <div className="flex-1">
                    <p className="text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wider">{title}</p>
                    <p className="text-xl lg:text-2xl font-bold text-gray-900 mb-1">{value}</p>
                    {priority === 'critical' && (
                        <div className="flex items-center text-red-600 text-xs font-medium">
                            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            Attention
                        </div>
                    )}
                    {priority === 'warning' && (
                        <div className="flex items-center text-orange-600 text-xs font-medium">
                            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                            </svg>
                            Monitor
                        </div>
                    )}
                </div>
                <div className={`p-2 lg:p-3 rounded-lg bg-gradient-to-br ${colorClasses[color]} shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110`}>
                    <div className="w-5 h-5 lg:w-6 lg:h-6 flex items-center justify-center">
                        {icon}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default KPICard;
