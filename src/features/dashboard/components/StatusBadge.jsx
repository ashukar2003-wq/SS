const StatusBadge = ({ status }) => {
    const statusClasses = {
        confirmed: 'bg-green-100 text-green-800 border border-green-200',
        'in-progress': 'bg-blue-100 text-blue-800 border border-blue-200',
        waiting: 'bg-yellow-100 text-yellow-800 border border-yellow-200',
        cancelled: 'bg-red-100 text-red-800 border border-red-200',
        completed: 'bg-gray-100 text-gray-800 border border-gray-200',
        critical: 'bg-red-100 text-red-800 border border-red-300 animate-pulse'
    };

    const statusIcons = {
        confirmed: '✓',
        'in-progress': '●',
        waiting: '⏱',
        cancelled: '✕',
        completed: '✓',
        critical: '⚠'
    };

    return (
        <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${statusClasses[status]}`}>
            <span className="mr-1 text-xs">{statusIcons[status]}</span>
            {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
        </span>
    );
};

export default StatusBadge;
