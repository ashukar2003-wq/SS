import menuData from '../../data/sidebarMenuData.json';

/**
 * Shared utility functions for managing navigation menu data
 * Part of the MVVM architecture - utility layer for data processing
 */

/**
 * Check if user has permission to access a menu item
 * @param {Object} menuItem - The menu item to check
 * @param {Object} user - Current user object
 * @returns {boolean} - Whether user has access
 */
export const hasPermission = (menuItem, user) => {
    if (!menuItem.requiredRole && !menuItem.permissions) return true;
    if (!user?.role) return false;

    // Check legacy requiredRole field
    if (menuItem.requiredRole) {
        return menuItem.requiredRole.includes(user.role);
    }

    // Check new permissions field
    if (menuItem.permissions) {
        return menuItem.permissions.includes(user.role);
    }

    return true;
};

/**
 * Filter menu items based on user permissions
 * @param {Array} menuItems - Array of menu items
 * @param {Object} user - Current user object
 * @returns {Array} - Filtered menu items
 */
export const filterMenuByPermissions = (menuItems, user) => {
    return menuItems
        .filter(item => hasPermission(item, user))
        .map(item => ({
            ...item,
            subItems: item.subItems
                ? item.subItems.filter(subItem => hasPermission(subItem, user))
                : undefined
        }))
        .filter(item => !item.subItems || item.subItems.length > 0);
};

/**
 * Get main navigation items for the current user
 * @param {Object} user - Current user object
 * @returns {Array} - Filtered main navigation items
 */
export const getMainNavigation = (user) => {
    return filterMenuByPermissions(menuData.mainNavigation || [], user);
};

/**
 * Get admin navigation items for the current user
 * @param {Object} user - Current user object
 * @returns {Array} - Filtered admin navigation items
 */
export const getAdminNavigation = (user) => {
    return filterMenuByPermissions(menuData.adminNavigation || [], user);
};

/**
 * Get quick actions for the current user
 * @param {Object} user - Current user object
 * @returns {Array} - Quick action items
 */
export const getQuickActions = (user) => {
    return menuData.quickActions || [];
};

/**
 * Find a menu item by its ID
 * @param {string} id - Menu item ID
 * @returns {Object|null} - Found menu item or null
 */
export const findMenuItemById = (id) => {
    const allItems = [
        ...(menuData.mainNavigation || []),
        ...(menuData.adminNavigation || [])
    ];

    for (const item of allItems) {
        if (item.id === id) return item;

        if (item.subItems) {
            const subItem = item.subItems.find(sub => sub.id === id);
            if (subItem) {
                return { ...subItem, parent: item };
            }
        }
    }

    return null;
};

/**
 * Find a menu item by its path
 * @param {string} path - Menu item path
 * @returns {Object|null} - Found menu item or null
 */
export const findMenuItemByPath = (path) => {
    const allItems = [
        ...(menuData.mainNavigation || []),
        ...(menuData.adminNavigation || [])
    ];

    for (const item of allItems) {
        if (item.path === path) return item;

        if (item.subItems) {
            const subItem = item.subItems.find(sub => sub.path === path);
            if (subItem) {
                return { ...subItem, parent: item };
            }
        }
    }

    return null;
};

/**
 * Generate breadcrumb trail for a given path
 * @param {string} path - Current path
 * @returns {Array} - Breadcrumb items
 */
export const generateBreadcrumb = (path) => {
    const menuItem = findMenuItemByPath(path);
    if (!menuItem) return [];

    const breadcrumb = [];

    if (menuItem.parent) {
        breadcrumb.push({
            name: menuItem.parent.name,
            path: menuItem.parent.path
        });
    }

    breadcrumb.push({
        name: menuItem.name,
        path: menuItem.path
    });

    return breadcrumb;
};

/**
 * Get menu statistics
 * @param {Object} user - Current user object
 * @returns {Object} - Menu statistics
 */
export const getMenuStats = (user) => {
    const mainNav = getMainNavigation(user);
    const adminNav = getAdminNavigation(user);

    return {
        totalMainItems: mainNav.length,
        totalAdminItems: adminNav.length,
        totalSubItems: [
            ...mainNav.filter(item => item.subItems),
            ...adminNav.filter(item => item.subItems)
        ].reduce((total, item) => total + (item.subItems?.length || 0), 0),
        categories: [...new Set([
            ...mainNav.map(item => item.category),
            ...adminNav.map(item => item.category)
        ].filter(Boolean))]
    };
};

/**
 * Get menu items by category
 * @param {string} category - Category name
 * @param {Object} user - Current user object
 * @returns {Array} - Menu items in the category
 */
export const getMenuItemsByCategory = (category, user) => {
    const allItems = [
        ...getMainNavigation(user),
        ...getAdminNavigation(user)
    ];

    return allItems.filter(item => item.category === category);
};

/**
 * Search menu items by name or path
 * @param {string} query - Search query
 * @param {Object} user - Current user object
 * @returns {Array} - Matching menu items
 */
export const searchMenuItems = (query, user) => {
    const allItems = [
        ...getMainNavigation(user),
        ...getAdminNavigation(user)
    ];

    const lowerQuery = query.toLowerCase();
    const results = [];

    allItems.forEach(item => {
        // Check main item
        if (item.name.toLowerCase().includes(lowerQuery) ||
            item.path.toLowerCase().includes(lowerQuery)) {
            results.push(item);
        }

        // Check sub items
        if (item.subItems) {
            item.subItems.forEach(subItem => {
                if (subItem.name.toLowerCase().includes(lowerQuery) ||
                    subItem.path.toLowerCase().includes(lowerQuery)) {
                    results.push({ ...subItem, parent: item });
                }
            });
        }
    });

    return results;
};
