import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth.js';
import {
    generateBreadcrumb,
    getAdminNavigation,
    getMainNavigation,
    getMenuStats,
    getQuickActions,
    searchMenuItems
} from '../utils/menuUtils.js';

/**
 * Navigation ViewModel Hook
 * Manages navigation state and business logic
 * Part of the MVVM architecture - ViewModel layer for navigation
 */
export const useNavigation = () => {
    const { user } = useAuth();
    const [expandedMenus, setExpandedMenus] = useState({});
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);

    // Get navigation data based on user permissions
    const navigationItems = getMainNavigation(user);
    const adminNavigationItems = getAdminNavigation(user);
    const quickActions = getQuickActions(user);
    const menuStats = getMenuStats(user);

    /**
     * Toggle submenu expansion
     */
    const toggleSubmenu = useCallback((menuId) => {
        setExpandedMenus(prev => ({
            ...prev,
            [menuId]: !prev[menuId]
        }));
    }, []);

    /**
     * Expand all menus
     */
    const expandAllMenus = useCallback(() => {
        const allMenuIds = [
            ...navigationItems.map(item => item.id),
            ...adminNavigationItems.map(item => item.id)
        ];

        const expandedState = {};
        allMenuIds.forEach(id => {
            expandedState[id] = true;
        });

        setExpandedMenus(expandedState);
    }, [navigationItems, adminNavigationItems]);

    /**
     * Collapse all menus
     */
    const collapseAllMenus = useCallback(() => {
        setExpandedMenus({});
    }, []);

    /**
     * Check if a menu is expanded
     */
    const isMenuExpanded = useCallback((menuId) => {
        return !!expandedMenus[menuId];
    }, [expandedMenus]);

    /**
     * Search menu items
     */
    const searchMenu = useCallback(async (query) => {
        setSearchQuery(query);

        if (!query.trim()) {
            setSearchResults([]);
            setIsSearching(false);
            return;
        }

        setIsSearching(true);

        // Simulate async search (in a real app, this might be an API call)
        setTimeout(() => {
            const results = searchMenuItems(query, user);
            setSearchResults(results);
            setIsSearching(false);
        }, 300);
    }, [user]);

    /**
     * Clear search
     */
    const clearSearch = useCallback(() => {
        setSearchQuery('');
        setSearchResults([]);
        setIsSearching(false);
    }, []);

    /**
     * Get breadcrumb for current path
     */
    const getBreadcrumb = useCallback((path) => {
        return generateBreadcrumb(path);
    }, []);

    /**
     * Check if user has admin access
     */
    const hasAdminAccess = user?.role === 'admin';

    /**
     * Check if user has specific permission
     */
    const hasPermission = useCallback((permission) => {
        if (!user?.role) return false;
        if (user.role === 'admin') return true;

        // Add more sophisticated permission checking logic here
        return user.permissions?.includes(permission) || false;
    }, [user]);

    /**
     * Get menu item count with badges
     */
    const getMenuItemsWithBadges = useCallback(() => {
        const allItems = [...navigationItems, ...adminNavigationItems];
        return allItems.filter(item => item.badge).length;
    }, [navigationItems, adminNavigationItems]);

    /**
     * Reset navigation state
     */
    const resetNavigation = useCallback(() => {
        setExpandedMenus({});
        clearSearch();
    }, [clearSearch]);

    // Auto-expand menus on initial load based on current path
    useEffect(() => {
        const currentPath = window.location.pathname;
        const breadcrumb = generateBreadcrumb(currentPath);

        if (breadcrumb.length > 1) {
            // Auto-expand parent menu if we're on a sub-page
            const parentItem = breadcrumb[0];
            const matchingNavItem = [...navigationItems, ...adminNavigationItems]
                .find(item => item.name === parentItem.name);

            if (matchingNavItem) {
                setExpandedMenus(prev => ({
                    ...prev,
                    [matchingNavItem.id]: true
                }));
            }
        }
    }, [navigationItems, adminNavigationItems]);

    return {
        // Navigation data
        navigationItems,
        adminNavigationItems,
        quickActions,
        menuStats,

        // Menu state
        expandedMenus,
        isMenuExpanded,
        toggleSubmenu,
        expandAllMenus,
        collapseAllMenus,

        // Search functionality
        searchQuery,
        searchResults,
        isSearching,
        searchMenu,
        clearSearch,

        // Utility functions
        getBreadcrumb,
        hasAdminAccess,
        hasPermission,
        getMenuItemsWithBadges,
        resetNavigation,

        // User info
        user
    };
};

export default useNavigation;
