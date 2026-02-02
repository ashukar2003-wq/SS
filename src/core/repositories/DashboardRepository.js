import {
    dashboardApi
} from '../api/dashboardApi.js';
import { BaseRepository } from './BaseRepository.js';

/**
 * Dashboard Repository
 * Handles data access for dashboard-related operations
 * Part of the Data Access Layer - abstracts API calls for dashboard data
 */
export class DashboardRepository extends BaseRepository {
    constructor(apiService = dashboardApi) {
        super(apiService);
        this.cacheTimeout = 2 * 60 * 1000; // 2 minutes for dashboard data
    }

    /**
     * Get dashboard statistics
     * @param {boolean} useCache - Whether to use cached data
     * @returns {Promise<Object>} Statistics data
     */
    async getStatistics(useCache = true) {
        const cacheKey = 'dashboard-statistics';

        if (useCache) {
            const cached = this.getCachedData(cacheKey);
            if (cached) return cached;
        }

        return this.handleOperation(async () => {
            try {
                // Try to use the real API first
                const result = await this.apiService.endpoints.getDashboardStats.initiate().unwrap();
                this.setCachedData(cacheKey, result);
                return result;
            } catch (error) {
                console.warn('API call failed, falling back to mock data:', error);

                // Fallback to mock data if API fails
                const stats = {
                    patients: 248,
                    doctors: 12,
                    nurses: 28,
                    appointments: 37,
                    emergencies: 5,
                    occupancy: 82,
                    revenue: 125000,
                    bedUtilization: 78,
                    staffOnDuty: 45,
                    criticalPatients: 8
                };

                this.setCachedData(cacheKey, stats);
                return stats;
            }
        }, 'Get Statistics');
    }

    /**
     * Get recent activities
     * @param {Object} params - Query parameters
     * @returns {Promise<Array>} Recent activities
     */
    async getRecentActivities(params = {}) {
        const { limit = 10, type = null, priority = null } = params;
        const cacheKey = this.buildCacheKey('activities', { limit, type, priority });

        const cached = this.getCachedData(cacheKey);
        if (cached) return cached;

        return this.handleOperation(async () => {
            try {
                // Try to use the real API first
                const result = await this.apiService.endpoints.getRecentActivities.initiate({
                    limit,
                    type,
                    priority
                }).unwrap();
                this.setCachedData(cacheKey, result);
                return result;
            } catch (error) {
                console.warn('API call failed, falling back to mock data:', error);

                // Fallback to mock data if API fails
                let activities = [
                    {
                        id: 1,
                        action: 'Patient admitted',
                        user: 'Dr. Smith',
                        userId: 'dr-smith-001',
                        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
                        details: 'Emergency case - Room 204',
                        type: 'admission',
                        priority: 'high',
                        departmentId: 'emergency',
                        patientId: 'p-001'
                    },
                    {
                        id: 2,
                        action: 'Medication prescribed',
                        user: 'Dr. Johnson',
                        userId: 'dr-johnson-002',
                        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
                        details: 'Antibiotics for patient #1247',
                        type: 'medication',
                        priority: 'medium',
                        departmentId: 'general',
                        patientId: 'p-002'
                    },
                    {
                        id: 3,
                        action: 'Lab test requested',
                        user: 'Nurse Wilson',
                        userId: 'nurse-wilson-003',
                        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
                        details: 'Blood work for patient #1256',
                        type: 'laboratory',
                        priority: 'medium',
                        departmentId: 'laboratory',
                        patientId: 'p-003'
                    },
                    {
                        id: 4,
                        action: 'Patient discharged',
                        user: 'Dr. Davis',
                        userId: 'dr-davis-004',
                        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
                        details: 'Recovery complete - Room 301',
                        type: 'discharge',
                        priority: 'low',
                        departmentId: 'general',
                        patientId: 'p-004'
                    },
                    {
                        id: 5,
                        action: 'Emergency surgery completed',
                        user: 'Dr. Williams',
                        userId: 'dr-williams-005',
                        timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000), // 10 hours ago
                        details: 'Successful appendectomy - OR 2',
                        type: 'surgery',
                        priority: 'critical',
                        departmentId: 'surgery',
                        patientId: 'p-005'
                    },
                    {
                        id: 6,
                        action: 'New patient registration',
                        user: 'Reception Staff',
                        userId: 'reception-001',
                        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
                        details: 'Walk-in patient registration completed',
                        type: 'registration',
                        priority: 'low',
                        departmentId: 'reception',
                        patientId: 'p-006'
                    }
                ];

                // Apply filters
                if (type) {
                    activities = activities.filter(activity => activity.type === type);
                }

                if (priority) {
                    activities = activities.filter(activity => activity.priority === priority);
                }

                // Apply limit
                activities = activities.slice(0, limit);

                this.setCachedData(cacheKey, activities, 1 * 60 * 1000); // 1 minute cache
                return activities;
            }
        }, 'Get Recent Activities');
    }

    /**
     * Get upcoming appointments
     * @param {Object} params - Query parameters
     * @returns {Promise<Array>} Upcoming appointments
     */
    async getUpcomingAppointments(params = {}) {
        const {
            limit = 20,
            startDate = null,
            endDate = null,
            doctorId = null,
            status = null
        } = params;

        const cacheKey = this.buildCacheKey('appointments', {
            limit, startDate, endDate, doctorId, status
        });

        const cached = this.getCachedData(cacheKey);
        if (cached) return cached;

        return this.handleOperation(async () => {
            // Mock data - replace with actual API call
            let appointments = [
                {
                    id: 1,
                    patientId: 'p-001',
                    patientName: 'John Doe',
                    doctorId: 'dr-smith-001',
                    doctorName: 'Dr. Smith',
                    date: '2025-06-25',
                    time: '10:00 AM',
                    duration: 30,
                    type: 'Checkup',
                    status: 'confirmed',
                    priority: 'medium',
                    departmentId: 'general',
                    roomNumber: '205',
                    notes: 'Regular checkup appointment'
                },
                {
                    id: 2,
                    patientId: 'p-002',
                    patientName: 'Jane Smith',
                    doctorId: 'dr-johnson-002',
                    doctorName: 'Dr. Johnson',
                    date: '2025-06-25',
                    time: '11:30 AM',
                    duration: 45,
                    type: 'Follow-up',
                    status: 'pending',
                    priority: 'high',
                    departmentId: 'cardiology',
                    roomNumber: '301',
                    notes: 'Post-surgery follow-up'
                },
                {
                    id: 3,
                    patientId: 'p-003',
                    patientName: 'Robert Brown',
                    doctorId: 'dr-williams-005',
                    doctorName: 'Dr. Williams',
                    date: '2025-06-25',
                    time: '2:15 PM',
                    duration: 60,
                    type: 'Consultation',
                    status: 'confirmed',
                    priority: 'medium',
                    departmentId: 'surgery',
                    roomNumber: '102',
                    notes: 'Pre-operative consultation'
                },
                {
                    id: 4,
                    patientId: 'p-004',
                    patientName: 'Sarah Wilson',
                    doctorId: 'dr-davis-004',
                    doctorName: 'Dr. Davis',
                    date: '2025-06-26',
                    time: '9:00 AM',
                    duration: 15,
                    type: 'Vaccination',
                    status: 'confirmed',
                    priority: 'low',
                    departmentId: 'general',
                    roomNumber: '110',
                    notes: 'Annual flu vaccination'
                },
                {
                    id: 5,
                    patientId: 'p-005',
                    patientName: 'Michael Johnson',
                    doctorId: 'dr-smith-001',
                    doctorName: 'Dr. Smith',
                    date: '2025-06-26',
                    time: '3:30 PM',
                    duration: 30,
                    type: 'Emergency',
                    status: 'urgent',
                    priority: 'critical',
                    departmentId: 'emergency',
                    roomNumber: 'ER-01',
                    notes: 'Emergency consultation'
                }
            ];

            // Apply filters
            if (doctorId) {
                appointments = appointments.filter(apt => apt.doctorId === doctorId);
            }

            if (status) {
                appointments = appointments.filter(apt => apt.status === status);
            }

            if (startDate) {
                appointments = appointments.filter(apt => apt.date >= startDate);
            }

            if (endDate) {
                appointments = appointments.filter(apt => apt.date <= endDate);
            }

            // Apply limit
            appointments = appointments.slice(0, limit);

            this.setCachedData(cacheKey, appointments, 1 * 60 * 1000); // 1 minute cache
            return appointments;
        }, 'Get Upcoming Appointments');
    }

    /**
     * Get historical statistics for trends
     * @param {Object} params - Query parameters
     * @returns {Promise<Object>} Historical statistics
     */
    async getHistoricalStatistics(params = {}) {
        const { period = '7days', metrics = ['patients', 'appointments'] } = params;
        const cacheKey = this.buildCacheKey('historical-stats', { period, metrics });

        const cached = this.getCachedData(cacheKey);
        if (cached) return cached;

        return this.handleOperation(async () => {
            // Mock data - replace with actual API call
            const historicalData = {
                period,
                startDate: '2025-06-18',
                endDate: '2025-06-25',
                data: [
                    { date: '2025-06-18', patients: 230, appointments: 45, revenue: 15000 },
                    { date: '2025-06-19', patients: 235, appointments: 42, revenue: 16500 },
                    { date: '2025-06-20', patients: 242, appointments: 38, revenue: 14200 },
                    { date: '2025-06-21', patients: 245, appointments: 41, revenue: 17800 },
                    { date: '2025-06-22', patients: 240, appointments: 35, revenue: 13900 },
                    { date: '2025-06-23', patients: 248, appointments: 39, revenue: 18200 },
                    { date: '2025-06-24', patients: 246, appointments: 37, revenue: 16700 },
                    { date: '2025-06-25', patients: 248, appointments: 37, revenue: 17500 }
                ]
            };

            this.setCachedData(cacheKey, historicalData, 5 * 60 * 1000); // 5 minute cache
            return historicalData;
        }, 'Get Historical Statistics');
    }

    /**
     * Get department statistics
     * @returns {Promise<Array>} Department statistics
     */
    async getDepartmentStatistics() {
        const cacheKey = 'department-statistics';

        const cached = this.getCachedData(cacheKey);
        if (cached) return cached;

        return this.handleOperation(async () => {
            // Mock data - replace with actual API call
            const departments = [
                {
                    id: 'emergency',
                    name: 'Emergency',
                    patients: 45,
                    staff: 8,
                    occupancy: 95,
                    avgWaitTime: 15,
                    status: 'critical'
                },
                {
                    id: 'general',
                    name: 'General Medicine',
                    patients: 89,
                    staff: 12,
                    occupancy: 75,
                    avgWaitTime: 25,
                    status: 'normal'
                },
                {
                    id: 'surgery',
                    name: 'Surgery',
                    patients: 32,
                    staff: 15,
                    occupancy: 60,
                    avgWaitTime: 45,
                    status: 'normal'
                },
                {
                    id: 'cardiology',
                    name: 'Cardiology',
                    patients: 28,
                    staff: 6,
                    occupancy: 85,
                    avgWaitTime: 30,
                    status: 'warning'
                },
                {
                    id: 'pediatrics',
                    name: 'Pediatrics',
                    patients: 54,
                    staff: 9,
                    occupancy: 70,
                    avgWaitTime: 20,
                    status: 'normal'
                }
            ];

            this.setCachedData(cacheKey, departments, 3 * 60 * 1000); // 3 minute cache
            return departments;
        }, 'Get Department Statistics');
    }

    /**
     * Get real-time alerts
     * @returns {Promise<Array>} Current alerts
     */
    async getRealTimeAlerts() {
        const cacheKey = 'realtime-alerts';

        // Shorter cache for alerts - 30 seconds
        const cached = this.getCachedData(cacheKey);
        if (cached) return cached;

        return this.handleOperation(async () => {
            // Mock data - replace with actual API call
            const alerts = [
                {
                    id: 'alert-001',
                    type: 'capacity',
                    level: 'warning',
                    message: 'Emergency department at 95% capacity',
                    timestamp: new Date(Date.now() - 5 * 60 * 1000),
                    department: 'emergency',
                    acknowledged: false,
                    priority: 'high'
                },
                {
                    id: 'alert-002',
                    type: 'staffing',
                    level: 'info',
                    message: 'Night shift staffing below optimal levels',
                    timestamp: new Date(Date.now() - 15 * 60 * 1000),
                    department: 'general',
                    acknowledged: true,
                    priority: 'medium'
                },
                {
                    id: 'alert-003',
                    type: 'equipment',
                    level: 'critical',
                    message: 'MRI Machine #2 requires immediate maintenance',
                    timestamp: new Date(Date.now() - 30 * 60 * 1000),
                    department: 'radiology',
                    acknowledged: false,
                    priority: 'critical'
                }
            ];

            this.setCachedData(cacheKey, alerts, 30 * 1000); // 30 second cache
            return alerts;
        }, 'Get Real-time Alerts');
    }

    /**
     * Update activity status
     * @param {string} activityId - Activity ID
     * @param {Object} updateData - Update data
     * @returns {Promise<Object>} Updated activity
     */
    async updateActivity(activityId, updateData) {
        return this.handleOperation(async () => {
            this.validateRequiredFields(updateData, ['status']);

            const sanitizedData = this.sanitizeData(updateData);

            // In real implementation: await this.apiService.updateActivity(activityId, sanitizedData).unwrap();
            const updatedActivity = {
                id: activityId,
                ...sanitizedData,
                updatedAt: new Date().toISOString()
            };

            // Invalidate related cache entries
            this.invalidateCache(/^activities:/);

            return updatedActivity;
        }, 'Update Activity');
    }

    /**
     * Create new appointment
     * @param {Object} appointmentData - Appointment data
     * @returns {Promise<Object>} Created appointment
     */
    async createAppointment(appointmentData) {
        return this.handleOperation(async () => {
            this.validateRequiredFields(appointmentData, [
                'patientId', 'doctorId', 'date', 'time', 'type'
            ]);

            const sanitizedData = this.sanitizeData(appointmentData);

            // In real implementation: await this.apiService.createAppointment(sanitizedData).unwrap();
            const newAppointment = {
                id: `apt-${Date.now()}`,
                ...sanitizedData,
                status: 'pending',
                createdAt: new Date().toISOString()
            };

            // Invalidate appointments cache
            this.invalidateCache(/^appointments:/);

            return newAppointment;
        }, 'Create Appointment');
    }

    /**
     * Update appointment
     * @param {string} appointmentId - Appointment ID
     * @param {Object} updateData - Update data
     * @returns {Promise<Object>} Updated appointment
     */
    async updateAppointment(appointmentId, updateData) {
        return this.handleOperation(async () => {
            const sanitizedData = this.sanitizeData(updateData);

            // In real implementation: await this.apiService.updateAppointment(appointmentId, sanitizedData).unwrap();
            const updatedAppointment = {
                id: appointmentId,
                ...sanitizedData,
                updatedAt: new Date().toISOString()
            };

            // Invalidate appointments cache
            this.invalidateCache(/^appointments:/);

            return updatedAppointment;
        }, 'Update Appointment');
    }

    /**
     * Delete appointment
     * @param {string} appointmentId - Appointment ID
     * @returns {Promise<boolean>} Success status
     */
    async deleteAppointment(appointmentId) {
        return this.handleOperation(async () => {
            // In real implementation: await this.apiService.deleteAppointment(appointmentId).unwrap();

            // Invalidate appointments cache
            this.invalidateCache(/^appointments:/);

            return true;
        }, 'Delete Appointment');
    }

    /**
     * Refresh all dashboard data
     * @returns {Promise<Object>} Refreshed data summary
     */
    async refreshAllData() {
        return this.handleOperation(async () => {
            // Clear all caches
            this.clearCache();

            // Fetch fresh data
            const [stats, activities, appointments, departments, alerts] = await Promise.all([
                this.getStatistics(false),
                this.getRecentActivities({ limit: 10 }),
                this.getUpcomingAppointments({ limit: 20 }),
                this.getDepartmentStatistics(),
                this.getRealTimeAlerts()
            ]);

            return {
                stats,
                activities,
                appointments,
                departments,
                alerts,
                refreshedAt: new Date().toISOString()
            };
        }, 'Refresh All Dashboard Data');
    }
}
