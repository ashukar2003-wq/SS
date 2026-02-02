import { Button } from '../../../shared/components/ui/index.js';
import { useAuth } from '../../../shared/hooks/useAuth.js';
import { ActivityFeed } from '../components/ActivityFeed.jsx';
import { StatsCard } from '../components/StatsCard.jsx';
import { useDashboard } from '../viewmodels/useDashboard.js';

/**
 * Dashboard View Component
 * Business logic view that orchestrates dashboard functionality
 * This represents the View layer in MVVM pattern
 */
export const DashboardView = () => {
    const { user } = useAuth();
    const {
        loading,
        error,
        activities,
        appointments,
        statsWithTrends,
        refreshData,
        clearError
    } = useDashboard();

    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <div className="flex">
                    <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div className="ml-3">
                        <h3 className="text-sm font-medium text-red-800">
                            Error loading dashboard
                        </h3>
                        <p className="mt-1 text-sm text-red-700">
                            {error}
                        </p>
                        <div className="mt-4">
                            <div className="-mx-2 -my-1.5 flex">
                                <Button
                                    onClick={refreshData}
                                    variant="danger"
                                    size="sm"
                                    className="mr-2"
                                >
                                    Retry
                                </Button>
                                <Button
                                    onClick={clearError}
                                    variant="outline"
                                    size="sm"
                                >
                                    Dismiss
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="bg-white shadow-sm rounded-lg border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200 sm:flex sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Dashboard
                        </h1>
                        <p className="mt-1 text-sm text-gray-600">
                            Welcome back, {user?.displayName || user?.email || 'User'}
                        </p>
                    </div>
                    <div className="mt-3 sm:mt-0 sm:ml-4">
                        <Button
                            onClick={refreshData}
                            disabled={loading}
                            variant="primary"
                            size="md"
                        >
                            {loading ? 'Refreshing...' : 'Refresh Data'}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {statsWithTrends.map((stat, index) => (
                    <StatsCard
                        key={index}
                        title={stat.title}
                        value={stat.value}
                        icon={stat.icon}
                        trend={stat.trend}
                        trendValue={stat.trendValue}
                        className="transform transition-transform hover:scale-105"
                    />
                ))}
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Activities */}
                <ActivityFeed
                    title="Recent Activities"
                    activities={activities}
                    showSeeAll={true}
                    onSeeAll={() => console.log('Navigate to activities page')}
                />

                {/* Upcoming Appointments */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                    <div className="p-6 border-b border-gray-200">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-gray-900">
                                Upcoming Appointments
                            </h3>
                            <button className="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors">
                                View all
                            </button>
                        </div>
                    </div>

                    <div className="p-6">
                        {appointments.length === 0 ? (
                            <div className="text-center py-8">
                                <svg className="w-12 h-12 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <p className="text-gray-500">No upcoming appointments</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {appointments.slice(0, 4).map((appointment) => (
                                    <div key={appointment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-gray-900">
                                                {appointment.patientName}
                                            </p>
                                            <p className="text-xs text-gray-600">
                                                {appointment.doctorName} • {appointment.type}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-medium text-gray-900">
                                                {appointment.time}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                {appointment.date}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Quick Actions
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Button
                        variant="outline"
                        className="justify-start"
                        onClick={() => console.log('Navigate to add patient')}
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Add Patient
                    </Button>

                    <Button
                        variant="outline"
                        className="justify-start"
                        onClick={() => console.log('Navigate to schedule appointment')}
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        Schedule Appointment
                    </Button>

                    <Button
                        variant="outline"
                        className="justify-start"
                        onClick={() => console.log('Navigate to view reports')}
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 00-2 2z" />
                        </svg>
                        View Reports
                    </Button>

                    <Button
                        variant="outline"
                        className="justify-start"
                        onClick={() => console.log('Navigate to settings')}
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Settings
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default DashboardView;
