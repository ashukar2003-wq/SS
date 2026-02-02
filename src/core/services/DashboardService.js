import { BaseService } from './BaseService.js';

/**
 * Dashboard Service
 * Encapsulates business logic for dashboard operations
 * Part of the Domain Layer - handles data aggregation and business rules
 */
export class DashboardService extends BaseService {
    constructor(dashboardRepository) {
        super(dashboardRepository);
        this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
        this.cache = new Map();
    }

    /**
     * Get dashboard overview data with business logic
     * @returns {Promise<Object>} Dashboard overview data
     */
    async getDashboardOverview() {
        return this.handleOperation(async () => {
            // Business logic: check cache first
            const cachedData = this.getCachedData('dashboard-overview');
            if (cachedData) {
                return cachedData;
            }

            // Fetch data from repository
            const [stats, activities, appointments] = await Promise.all([
                this.repository.getStatistics(),
                this.repository.getRecentActivities(),
                this.repository.getUpcomingAppointments()
            ]);

            // Business logic: calculate trends and insights
            const enhancedStats = this.calculateStatsTrends(stats);
            const prioritizedActivities = this.prioritizeActivities(activities);
            const organizedAppointments = this.organizeAppointmentsByTime(appointments);

            const dashboardData = {
                stats: enhancedStats,
                activities: prioritizedActivities,
                appointments: organizedAppointments,
                insights: this.generateInsights(stats, activities, appointments),
                lastUpdated: Date.now()
            };

            // Business logic: cache the data
            this.setCachedData('dashboard-overview', dashboardData);

            return dashboardData;
        }, 'Get Dashboard Overview');
    }

    /**
     * Get detailed statistics with business analysis
     * @returns {Promise<Object>} Detailed statistics
     */
    async getDetailedStatistics() {
        return this.handleOperation(async () => {
            const stats = await this.repository.getStatistics();
            
            // Business logic: calculate additional metrics
            const occupancyRate = this.calculateOccupancyRate(stats);
            const efficiency = this.calculateEfficiencyMetrics(stats);
            const alerts = this.generateAlerts(stats);

            return {
                ...stats,
                occupancyRate,
                efficiency,
                alerts,
                recommendations: this.generateRecommendations(stats)
            };
        }, 'Get Detailed Statistics');
    }

    /**
     * Get filtered activities based on criteria
     * @param {Object} filters - Filter criteria
     * @returns {Promise<Object>} Filtered activities
     */
    async getFilteredActivities(filters = {}) {
        return this.handleOperation(async () => {
            const activities = await this.repository.getRecentActivities();
            
            // Business logic: apply filters
            let filteredActivities = activities;

            if (filters.type) {
                filteredActivities = filteredActivities.filter(
                    activity => activity.type === filters.type
                );
            }

            if (filters.timeRange) {
                filteredActivities = this.filterByTimeRange(
                    filteredActivities, 
                    filters.timeRange
                );
            }

            if (filters.priority) {
                filteredActivities = filteredActivities.filter(
                    activity => activity.priority === filters.priority
                );
            }

            // Business logic: sort by relevance
            const sortedActivities = this.sortActivitiesByRelevance(filteredActivities);

            return {
                activities: sortedActivities,
                totalCount: activities.length,
                filteredCount: sortedActivities.length,
                filters: filters
            };
        }, 'Get Filtered Activities');
    }

    /**
     * Get upcoming appointments with smart organization
     * @param {Object} options - Query options
     * @returns {Promise<Object>} Organized appointments
     */
    async getUpcomingAppointments(options = {}) {
        return this.handleOperation(async () => {
            const appointments = await this.repository.getUpcomingAppointments();
            
            // Business logic: organize appointments
            const organizedAppointments = {
                today: this.getAppointmentsForToday(appointments),
                tomorrow: this.getAppointmentsForTomorrow(appointments),
                thisWeek: this.getAppointmentsForWeek(appointments),
                urgent: this.getUrgentAppointments(appointments),
                conflicts: this.detectAppointmentConflicts(appointments)
            };

            // Business logic: calculate metrics
            const metrics = {
                totalAppointments: appointments.length,
                todayCount: organizedAppointments.today.length,
                urgentCount: organizedAppointments.urgent.length,
                conflictCount: organizedAppointments.conflicts.length,
                utilizationRate: this.calculateUtilizationRate(appointments)
            };

            return {
                ...organizedAppointments,
                metrics,
                recommendations: this.generateAppointmentRecommendations(organizedAppointments)
            };
        }, 'Get Upcoming Appointments');
    }

    /**
     * Refresh dashboard data with intelligent caching
     * @param {boolean} forceRefresh - Force refresh ignoring cache
     * @returns {Promise<Object>} Refreshed dashboard data
     */
    async refreshDashboardData(forceRefresh = false) {
        return this.handleOperation(async () => {
            if (forceRefresh) {
                this.clearCache();
            }

            // Refresh all dashboard components
            const [overview, stats, activities, appointments] = await Promise.all([
                this.getDashboardOverview(),
                this.getDetailedStatistics(),
                this.getFilteredActivities(),
                this.getUpcomingAppointments()
            ]);

            return {
                overview: overview.data,
                stats: stats.data,
                activities: activities.data,
                appointments: appointments.data,
                refreshedAt: Date.now()
            };
        }, 'Refresh Dashboard Data');
    }

    // Business Logic Helper Methods

    /**
     * Calculate statistics trends
     * @param {Object} stats - Current statistics
     * @returns {Object} Enhanced statistics with trends
     */
    calculateStatsTrends(stats) {
        // Business logic: calculate trends based on historical data
        // For now, using mock trend calculations
        return {
            patients: {
                current: stats.patients || 0,
                trend: 'up',
                percentage: '+12%',
                change: +30
            },
            doctors: {
                current: stats.doctors || 0,
                trend: 'neutral',
                percentage: '0%',
                change: 0
            },
            nurses: {
                current: stats.nurses || 0,
                trend: 'up',
                percentage: '+8%',
                change: +2
            },
            appointments: {
                current: stats.appointments || 0,
                trend: 'down',
                percentage: '-3%',
                change: -1
            },
            occupancy: {
                current: stats.occupancy || 0,
                trend: 'up',
                percentage: '+5%',
                change: +4
            }
        };
    }

    /**
     * Prioritize activities based on importance
     * @param {Array} activities - Activities list
     * @returns {Array} Prioritized activities
     */
    prioritizeActivities(activities) {
        const priorityOrder = {
            'emergency': 1,
            'critical': 2,
            'high': 3,
            'medium': 4,
            'low': 5
        };

        return activities.sort((a, b) => {
            const priorityA = priorityOrder[a.priority] || 5;
            const priorityB = priorityOrder[b.priority] || 5;
            
            if (priorityA === priorityB) {
                // Sort by time if same priority
                return new Date(b.timestamp) - new Date(a.timestamp);
            }
            
            return priorityA - priorityB;
        });
    }

    /**
     * Organize appointments by time
     * @param {Array} appointments - Appointments list
     * @returns {Array} Time-organized appointments
     */
    organizeAppointmentsByTime(appointments) {
        return appointments.sort((a, b) => {
            const timeA = new Date(`${a.date} ${a.time}`);
            const timeB = new Date(`${b.date} ${b.time}`);
            return timeA - timeB;
        });
    }

    /**
     * Generate insights from data
     * @param {Object} stats - Statistics
     * @param {Array} activities - Activities
     * @param {Array} appointments - Appointments
     * @returns {Array} Generated insights
     */
    generateInsights(stats, activities, appointments) {
        const insights = [];

        // Occupancy insight
        if (stats.occupancy > 90) {
            insights.push({
                type: 'warning',
                title: 'High Occupancy Alert',
                message: 'Hospital capacity is at 90%+. Consider overflow planning.',
                priority: 'high'
            });
        }

        // Appointment insights
        const todayAppointments = appointments.filter(apt => 
            apt.date === new Date().toISOString().split('T')[0]
        );
        
        if (todayAppointments.length > 30) {
            insights.push({
                type: 'info',
                title: 'Busy Day Ahead',
                message: `${todayAppointments.length} appointments scheduled for today.`,
                priority: 'medium'
            });
        }

        // Activity insights
        const emergencyActivities = activities.filter(act => 
            act.type === 'emergency' || act.priority === 'emergency'
        );
        
        if (emergencyActivities.length > 3) {
            insights.push({
                type: 'alert',
                title: 'Multiple Emergencies',
                message: `${emergencyActivities.length} emergency cases in recent activities.`,
                priority: 'critical'
            });
        }

        return insights;
    }

    /**
     * Calculate occupancy rate
     * @param {Object} stats - Statistics
     * @returns {Object} Occupancy rate data
     */
    calculateOccupancyRate(stats) {
        const totalBeds = 200; // This would come from configuration
        const occupiedBeds = Math.floor(totalBeds * (stats.occupancy / 100));
        
        return {
            total: totalBeds,
            occupied: occupiedBeds,
            available: totalBeds - occupiedBeds,
            percentage: stats.occupancy,
            status: stats.occupancy > 90 ? 'critical' : stats.occupancy > 75 ? 'warning' : 'normal'
        };
    }

    /**
     * Calculate efficiency metrics
     * @param {Object} stats - Statistics
     * @returns {Object} Efficiency metrics
     */
    calculateEfficiencyMetrics(stats) {
        return {
            staffToPatientRatio: (stats.doctors + stats.nurses) / stats.patients,
            doctorUtilization: stats.appointments / stats.doctors,
            bedUtilization: stats.occupancy / 100,
            overallEfficiency: this.calculateOverallEfficiency(stats)
        };
    }

    /**
     * Calculate overall efficiency score
     * @param {Object} stats - Statistics
     * @returns {number} Efficiency score (0-100)
     */
    calculateOverallEfficiency(stats) {
        const staffRatio = (stats.doctors + stats.nurses) / stats.patients;
        const bedUtilization = stats.occupancy / 100;
        const appointmentRatio = stats.appointments / stats.doctors;
        
        // Weighted average calculation
        return Math.round(
            (staffRatio * 0.3 + bedUtilization * 0.4 + appointmentRatio * 0.3) * 100
        );
    }

    /**
     * Generate system alerts
     * @param {Object} stats - Statistics
     * @returns {Array} System alerts
     */
    generateAlerts(stats) {
        const alerts = [];

        if (stats.occupancy > 95) {
            alerts.push({
                level: 'critical',
                message: 'Hospital at maximum capacity',
                action: 'Implement overflow protocols'
            });
        }

        if (stats.emergencies > 10) {
            alerts.push({
                level: 'warning',
                message: 'High emergency case volume',
                action: 'Consider additional emergency staff'
            });
        }

        return alerts;
    }

    /**
     * Generate recommendations
     * @param {Object} stats - Statistics
     * @returns {Array} Recommendations
     */
    generateRecommendations(stats) {
        const recommendations = [];

        const staffToPatientRatio = (stats.doctors + stats.nurses) / stats.patients;
        
        if (staffToPatientRatio < 0.1) {
            recommendations.push({
                type: 'staffing',
                priority: 'high',
                message: 'Consider increasing nursing staff to improve patient care ratio'
            });
        }

        if (stats.occupancy > 85) {
            recommendations.push({
                type: 'capacity',
                priority: 'medium',
                message: 'Review discharge planning to optimize bed availability'
            });
        }

        return recommendations;
    }

    // Cache Management Methods

    /**
     * Get cached data if still valid
     * @param {string} key - Cache key
     * @returns {any} Cached data or null
     */
    getCachedData(key) {
        const cached = this.cache.get(key);
        if (!cached) return null;

        if (Date.now() - cached.timestamp > this.cacheTimeout) {
            this.cache.delete(key);
            return null;
        }

        return cached.data;
    }

    /**
     * Set data in cache
     * @param {string} key - Cache key
     * @param {any} data - Data to cache
     */
    setCachedData(key, data) {
        this.cache.set(key, {
            data,
            timestamp: Date.now()
        });
    }

    /**
     * Clear all cached data
     */
    clearCache() {
        this.cache.clear();
    }

    // Time-based helper methods

    /**
     * Get appointments for today
     * @param {Array} appointments - All appointments
     * @returns {Array} Today's appointments
     */
    getAppointmentsForToday(appointments) {
        const today = new Date().toISOString().split('T')[0];
        return appointments.filter(apt => apt.date === today);
    }

    /**
     * Get appointments for tomorrow
     * @param {Array} appointments - All appointments
     * @returns {Array} Tomorrow's appointments
     */
    getAppointmentsForTomorrow(appointments) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const tomorrowStr = tomorrow.toISOString().split('T')[0];
        return appointments.filter(apt => apt.date === tomorrowStr);
    }

    /**
     * Get appointments for this week
     * @param {Array} appointments - All appointments
     * @returns {Array} This week's appointments
     */
    getAppointmentsForWeek(appointments) {
        const now = new Date();
        const weekFromNow = new Date();
        weekFromNow.setDate(now.getDate() + 7);
        
        return appointments.filter(apt => {
            const aptDate = new Date(apt.date);
            return aptDate >= now && aptDate <= weekFromNow;
        });
    }

    /**
     * Get urgent appointments
     * @param {Array} appointments - All appointments
     * @returns {Array} Urgent appointments
     */
    getUrgentAppointments(appointments) {
        return appointments.filter(apt => 
            apt.priority === 'urgent' || 
            apt.type === 'emergency' ||
            apt.status === 'critical'
        );
    }

    /**
     * Detect appointment conflicts
     * @param {Array} appointments - All appointments
     * @returns {Array} Conflicting appointments
     */
    detectAppointmentConflicts(appointments) {
        const conflicts = [];
        const timeSlots = new Map();

        appointments.forEach(apt => {
            const key = `${apt.doctorId}_${apt.date}_${apt.time}`;
            if (timeSlots.has(key)) {
                conflicts.push([timeSlots.get(key), apt]);
            } else {
                timeSlots.set(key, apt);
            }
        });

        return conflicts;
    }

    /**
     * Calculate utilization rate
     * @param {Array} appointments - All appointments
     * @returns {number} Utilization rate percentage
     */
    calculateUtilizationRate(appointments) {
        // This would be calculated based on available time slots vs booked slots
        // For now, return a mock calculation
        const totalSlots = 100; // This would come from doctor schedules
        const bookedSlots = appointments.length;
        return Math.round((bookedSlots / totalSlots) * 100);
    }

    /**
     * Generate appointment recommendations
     * @param {Object} organizedAppointments - Organized appointment data
     * @returns {Array} Recommendations
     */
    generateAppointmentRecommendations(organizedAppointments) {
        const recommendations = [];

        if (organizedAppointments.conflicts.length > 0) {
            recommendations.push({
                type: 'scheduling',
                priority: 'high',
                message: `${organizedAppointments.conflicts.length} appointment conflicts detected. Review scheduling.`
            });
        }

        if (organizedAppointments.today.length > 20) {
            recommendations.push({
                type: 'capacity',
                priority: 'medium',
                message: 'High appointment volume today. Consider additional staff allocation.'
            });
        }

        return recommendations;
    }

    /**
     * Filter activities by time range
     * @param {Array} activities - Activities to filter
     * @param {string} timeRange - Time range (e.g., 'today', 'week', 'month')
     * @returns {Array} Filtered activities
     */
    filterByTimeRange(activities, timeRange) {
        const now = new Date();
        let cutoffDate;

        switch (timeRange) {
            case 'today':
                cutoffDate = new Date(now.setHours(0, 0, 0, 0));
                break;
            case 'week':
                cutoffDate = new Date(now.setDate(now.getDate() - 7));
                break;
            case 'month':
                cutoffDate = new Date(now.setMonth(now.getMonth() - 1));
                break;
            default:
                return activities;
        }

        return activities.filter(activity => 
            new Date(activity.timestamp) >= cutoffDate
        );
    }

    /**
     * Sort activities by relevance
     * @param {Array} activities - Activities to sort
     * @returns {Array} Sorted activities
     */
    sortActivitiesByRelevance(activities) {
        return activities.sort((a, b) => {
            // Sort by priority first, then by recency
            const priorityOrder = { 'emergency': 0, 'high': 1, 'medium': 2, 'low': 3 };
            const priorityA = priorityOrder[a.priority] ?? 3;
            const priorityB = priorityOrder[b.priority] ?? 3;

            if (priorityA !== priorityB) {
                return priorityA - priorityB;
            }

            return new Date(b.timestamp) - new Date(a.timestamp);
        });
    }
}
