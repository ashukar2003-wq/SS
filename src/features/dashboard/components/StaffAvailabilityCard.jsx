const StaffAvailabilityCard = ({ department, staff }) => {
    const statusColors = {
        'high-demand': 'border-red-300 bg-red-50',
        'critical': 'border-red-400 bg-red-100',
        'active': 'border-blue-300 bg-blue-50',
        'normal': 'border-green-300 bg-green-50',
        'low-activity': 'border-gray-300 bg-gray-50'
    };

    const statusIndicators = {
        'high-demand': { color: 'text-red-600', icon: '🔴' },
        'critical': { color: 'text-red-700', icon: '🚨' },
        'active': { color: 'text-blue-600', icon: '🔵' },
        'normal': { color: 'text-green-600', icon: '🟢' },
        'low-activity': { color: 'text-gray-600', icon: '⚪' }
    };

    const DoctorIcon = ({ className }) => (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
    );

    const NurseIcon = ({ className }) => (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2v2m0-2h2m-2 0h-2" />
        </svg>
    );

    return (
        <div className={`rounded-lg p-3 border transition-all duration-200 hover:shadow-md ${statusColors[staff.status]}`}>
            <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900 capitalize text-sm">{department}</h4>
                <div className="flex items-center">
                    <span className="mr-1 text-xs">{statusIndicators[staff.status].icon}</span>
                    <span className={`text-xs font-medium capitalize ${statusIndicators[staff.status].color}`}>
                        {staff.status.replace('-', ' ')}
                    </span>
                </div>
            </div>
            <div className="space-y-2">
                <div className="flex items-center justify-between p-1.5 bg-white rounded-lg">
                    <span className="text-xs text-gray-600 flex items-center">
                        <DoctorIcon className="w-3 h-3 mr-1 text-blue-600" />
                        Doctors
                    </span>
                    <span className="text-xs font-bold text-gray-900 bg-blue-100 px-1.5 py-0.5 rounded-full">
                        {staff.doctors}
                    </span>
                </div>
                <div className="flex items-center justify-between p-1.5 bg-white rounded-lg">
                    <span className="text-xs text-gray-600 flex items-center">
                        <NurseIcon className="w-3 h-3 mr-1 text-green-600" />
                        Nurses
                    </span>
                    <span className="text-xs font-bold text-gray-900 bg-green-100 px-1.5 py-0.5 rounded-full">
                        {staff.nurses}
                    </span>
                </div>
                <div className="pt-1.5 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">Total Staff</span>
                        <span className="text-xs font-bold text-gray-900">
                            {staff.doctors + staff.nurses}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StaffAvailabilityCard;
