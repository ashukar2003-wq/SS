const AlertItem = ({ alert }) => {
    const typeClasses = {
        critical: 'bg-red-100 text-red-800 border-red-200 border-l-4 border-l-red-500',
        warning: 'bg-yellow-100 text-yellow-800 border-yellow-200 border-l-4 border-l-yellow-500',
        info: 'bg-blue-100 text-blue-800 border-blue-200 border-l-4 border-l-blue-500'
    };

    const priorityClasses = {
        high: 'animate-pulse',
        medium: '',
        low: 'opacity-75'
    };

    const ExclamationIcon = () => (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
    );

    return (
        <div className={`p-2 rounded-lg border ${typeClasses[alert.type]} ${priorityClasses[alert.priority]}`}>
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <p className="text-xs font-medium mb-1">{alert.message}</p>
                    <p className="text-xs opacity-75">{alert.time}</p>
                </div>
                {alert.priority === 'high' && (
                    <div className="flex-shrink-0 ml-2">
                        <ExclamationIcon />
                    </div>
                )}
            </div>
        </div>
    );
};

export default AlertItem;
