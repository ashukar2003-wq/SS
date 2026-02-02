import { useCallback } from 'react';
import { dashboardApi } from '../../../core/api/dashboardApi.js';
import { DomainEvents } from '../../../core/domain/DomainEvents.js';
import { DashboardRepository } from '../../../core/repositories/DashboardRepository.js';
import { DashboardService } from '../../../core/services/DashboardService.js';
import { useBaseViewModel } from '../../../shared/viewmodels/useBaseViewModel.js';

// Create repository and service instances with real API
const dashboardRepository = new DashboardRepository(dashboardApi);
const dashboardService = new DashboardService(dashboardRepository);

/**
 * Enhanced Dashboard ViewModel using the base ViewModel pattern
 * Manages dashboard data and operations following MVVM pattern
 * 
 * This ViewModel encapsulates all business logic for the dashboard,
 * providing a clean interface for dashboard views to consume
 */
export const useDashboard = () => {
    // Enhanced fetch function that returns structured data
    const fetchDashboardData = useCallback(async () => {
        const [stats, activities, appointments] = await Promise.all([
            dashboardService.getStatistics(),
            dashboardService.getRecentActivities({ limit: 10 }),
            dashboardService.getUpcomingAppointments({ limit: 5 })
        ]);

        // Calculate trends (mock implementation)
        const statsWithTrends = {
            ...stats,
            trends: {
                patients: { change: 5.2, direction: 'up' },
                doctors: { change: 0, direction: 'stable' },
                nurses: { change: -2.1, direction: 'down' },
                appointments: { change: 12.3, direction: 'up' },
                emergencies: { change: -15.7, direction: 'down' },
                occupancy: { change: 3.8, direction: 'up' }
            }
        };

        return {
            stats: statsWithTrends,
            activities,
            appointments,
            lastRefreshed: new Date().toISOString()
        };
    }, []);

    // Data transformation function
    const transformData = useCallback((data) => {
        if (!data) return null;

        return {
            ...data,
            // Add computed properties
            criticalAlerts: data.activities?.filter(activity =>
                activity.priority === 'critical' || activity.priority === 'high'
            ).length || 0,
            todayAppointments: data.appointments?.filter(apt => {
                const today = new Date().toDateString();
                return new Date(apt.date).toDateString() === today;
            }).length || 0
        };
    }, []);

    // Data validation function
    const validateData = useCallback((data) => {
        const errors = [];

        if (!data.stats) {
            errors.push('Statistics data is missing');
        }

        if (!Array.isArray(data.activities)) {
            errors.push('Activities data must be an array');
        }

        if (!Array.isArray(data.appointments)) {
            errors.push('Appointments data must be an array');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }, []);

    // Custom error handler
    const handleError = useCallback((error) => {
        console.error('Dashboard error:', error);

        // You could send error to monitoring service here
        // analytics.trackError('dashboard_error', error);
    }, []);

    // Custom success handler
    const handleSuccess = useCallback((data) => {
        console.log('Dashboard data loaded successfully:', {
            statsCount: Object.keys(data.stats || {}).length,
            activitiesCount: data.activities?.length || 0,
            appointmentsCount: data.appointments?.length || 0
        });
    }, []);

    // Domain events to subscribe to
    const domainEvents = [
        {
            event: DomainEvents.PATIENT_ADMITTED,
            handler: (event) => {
                console.log('Patient admitted, refreshing dashboard:', event.payload);
                refresh();
            }
        },
        {
            event: DomainEvents.APPOINTMENT_CREATED,
            handler: (event) => {
                console.log('Appointment created, refreshing dashboard:', event.payload);
                refresh();
            }
        },
        {
            event: DomainEvents.DASHBOARD_DATA_REFRESHED,
            handler: (event) => {
                console.log('Dashboard refresh triggered:', event.payload);
            }
        }
    ];

    // Use the base ViewModel with dashboard-specific configuration
    const viewModel = useBaseViewModel({
        fetchData: fetchDashboardData,
        autoFetch: true,
        refreshInterval: 5 * 60 * 1000, // Auto-refresh every 5 minutes
        subscribeToEvents: domainEvents,
        transformData,
        validateData,
        onError: handleError,
        onSuccess: handleSuccess,
        initialData: {
            stats: {
                patients: 0,
                doctors: 0,
                nurses: 0,
                appointments: 0,
                emergencies: 0,
                occupancy: 0,
                trends: {}
            },
            activities: [],
            appointments: [],
            criticalAlerts: 0,
            todayAppointments: 0
        }
    });

    // Extract specific data from the ViewModel
    const {
        data,
        loading,
        error,
        refresh,
        clearError,
        isStale,
        getAge,
        lastUpdated
    } = viewModel;

    // Dashboard-specific computed properties
    const stats = data?.stats || {};
    const statsWithTrends = stats;
    const activities = data?.activities || [];
    const appointments = data?.appointments || [];
    const criticalAlerts = data?.criticalAlerts || 0;
    const todayAppointments = data?.todayAppointments || 0;

    // Dashboard-specific actions
    const refreshData = useCallback(async () => {
        try {
            await refresh();
            // Publish domain event
            const { eventBus, DomainEvents } = await import('../../../core/domain/DomainEvents.js');
            await eventBus.publish(DomainEvents.DASHBOARD_DATA_REFRESHED, {
                timestamp: new Date().toISOString(),
                source: 'user_action'
            });
        } catch (error) {
            console.error('Dashboard refresh failed:', error);
        }
    }, [refresh]);

    const getStatsSummary = useCallback(() => {
        return {
            totalPatients: stats.patients || 0,
            totalStaff: (stats.doctors || 0) + (stats.nurses || 0),
            activeAppointments: stats.appointments || 0,
            occupancyRate: stats.occupancy || 0,
            emergencyCount: stats.emergencies || 0
        };
    }, [stats]);

    const getActivitySummary = useCallback(() => {
        const recent = activities.slice(0, 5);
        const critical = activities.filter(a => a.priority === 'critical' || a.priority === 'high');

        return {
            recent,
            critical,
            totalCount: activities.length,
            criticalCount: critical.length
        };
    }, [activities]);

    return {
        // State
        loading,
        error,
        lastUpdated,

        // Data
        stats: statsWithTrends,
        activities,
        appointments,
        criticalAlerts,
        todayAppointments,

        // Computed properties
        statsSummary: getStatsSummary(),
        activitySummary: getActivitySummary(),

        // Status checks
        isLoading: loading,
        hasError: !!error,
        hasData: !!data,
        isDataStale: isStale(),
        dataAge: getAge(),

        // Actions
        refresh: refreshData,
        clearError,

        // Legacy compatibility (for existing components)
        refreshData: refreshData,
        statsWithTrends
    };
};
