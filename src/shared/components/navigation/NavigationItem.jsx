import { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';

/**
 * Modern NavigationItem component with enhanced visual design and smooth interactions
 * Features: Glass morphism effects, micro-interactions, enhanced hover states, and modern animations
 * 
 * This is a shared navigation component that can be used across different layouts.
 * Part of the MVVM architecture - this represents the reusable UI component layer.
 */
export const NavigationItem = ({
    item,
    isCollapsed,
    isMobile,
    isExpanded,
    onToggle,
    level = 0,
    className = "",
    isAdmin = false
}) => {
    const [isHovered, setIsHovered] = useState(false);
    const [showTooltip, setShowTooltip] = useState(false);
    const itemRef = useRef(null);
    const hasSubItems = item.subItems && item.subItems.length > 0;
    const isMainItem = level === 0;

    // Enhanced hover detection with delay
    useEffect(() => {
        let timeoutId;
        if (isHovered && isCollapsed && !isMobile) {
            timeoutId = setTimeout(() => setShowTooltip(true), 500);
        } else {
            setShowTooltip(false);
        }
        return () => {
            if (timeoutId) clearTimeout(timeoutId);
        };
    }, [isHovered, isCollapsed, isMobile]);

    const handleClick = (e) => {
        if (hasSubItems && isMainItem && (!isCollapsed || isMobile)) {
            e.preventDefault();
            onToggle?.(item.id || item.name);
        }
    };

    const handleMouseEnter = () => {
        setIsHovered(true);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        setShowTooltip(false);
    };

    // Dynamic classes based on context
    const getItemClasses = (isActive) => {
        const baseClasses = `
            group relative flex items-center px-3 py-3 text-sm font-medium 
            rounded-xl transition-all duration-300 ease-out transform-gpu
            ${isMainItem ? 'my-1' : 'my-0.5 ml-6'}
            ${className}
        `;

        if (isMainItem) {
            const activeGradient = isAdmin
                ? 'bg-gradient-to-r from-amber-500 via-amber-600 to-orange-600 shadow-amber-500/30'
                : 'bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 shadow-blue-500/30';

            const activeClasses = `${activeGradient} text-white shadow-xl scale-105 border border-white/20`;
            const inactiveClasses = `text-slate-300 bg-slate-800/30 hover:bg-slate-700/50 hover:text-white hover:scale-102 hover:shadow-lg hover:border-slate-600/50 border border-transparent backdrop-blur-sm`;

            return `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`;
        } else {
            const activeClasses = 'bg-gray-800 text-white shadow-lg scale-102 border border-gray-600/30';
            const inactiveClasses = 'text-gray-400 bg-gray-900/20 hover:bg-gray-800/60 hover:text-gray-200 hover:scale-102 hover:shadow-md border border-transparent';

            return `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`;
        }
    };

    const iconContainerClasses = `
        flex items-center justify-center p-2 rounded-lg mr-3 transition-all duration-300
        ${isMainItem
            ? isAdmin
                ? 'bg-orange-500/20 group-hover:bg-orange-500/30'
                : 'bg-blue-500/20 group-hover:bg-blue-500/30'
            : 'bg-gray-700/50 group-hover:bg-gray-600/50'
        }
    `;

    const renderTooltip = () => {
        if (!isCollapsed || !isMainItem) return null;

        return (
            <div className={`
                absolute left-full ml-2 px-3 py-2 bg-gray-800 text-white text-sm rounded-lg 
                shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                transition-all duration-300 z-50 whitespace-nowrap border border-gray-600
                backdrop-blur-sm
                ${isHovered ? 'opacity-100 visible' : ''}
            `}>
                <div className="flex items-center">
                    <span className="font-medium">{item.name}</span>
                    {item.badge && (
                        <span className="ml-2 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full animate-pulse">
                            {item.badge.value}
                        </span>
                    )}
                </div>
                {item.description && (
                    <p className="text-xs opacity-75 mt-1">{item.description}</p>
                )}
                <div className="absolute top-2 -left-1 w-2 h-2 bg-gray-800 border-l border-t border-gray-600 transform rotate-45"></div>
            </div>
        );
    };

    const renderBadge = () => {
        if (!item.badge || isCollapsed) return null;

        const badgeColors = {
            info: 'bg-blue-500',
            warning: 'bg-yellow-500',
            error: 'bg-red-500',
            success: 'bg-green-500'
        };

        return (
            <span className={`
                px-2 py-0.5 text-xs font-medium text-white rounded-full animate-pulse
                ${badgeColors[item.badge.type] || 'bg-gray-500'}
            `}>
                {item.badge.value}
            </span>
        );
    };

    const renderExpandIcon = () => {
        if (!hasSubItems || isCollapsed) return null;

        return (
            <div className={`
                transition-transform duration-300 ease-out
                ${isExpanded ? 'rotate-180' : 'rotate-0'}
            `}>
                <svg
                    className="w-4 h-4 text-gray-400 group-hover:text-gray-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </div>
        );
    };

    const renderMainItem = () => {
        const ItemComponent = hasSubItems ? 'button' : NavLink;
        const itemProps = hasSubItems
            ? { onClick: handleClick, type: 'button' }
            : { to: item.path };

        const baseItemClasses = `relative block w-full text-left outline-none focus:outline-none`;

        // Handle different className formats for button vs NavLink
        const itemClassNames = hasSubItems
            ? `${baseItemClasses} ${getItemClasses(false)}`
            : undefined;

        return (
            <ItemComponent
                ref={itemRef}
                {...itemProps}
                {...(hasSubItems ? { className: itemClassNames } : {
                    className: ({ isActive }) => `${baseItemClasses} ${getItemClasses(isActive)}`
                })}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                <div className="flex items-center relative z-10">
                    <div className={iconContainerClasses}>
                        <svg
                            className="w-5 h-5 transition-all duration-300 group-hover:scale-110"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d={item.icon}
                            />
                        </svg>
                    </div>

                    {!isCollapsed && (
                        <div className="flex-1 min-w-0">
                            <span className="font-medium truncate tracking-wide">{item.name}</span>
                            {item.description && !isCollapsed && (
                                <p className="text-xs opacity-75 truncate mt-0.5">{item.description}</p>
                            )}
                        </div>
                    )}
                </div>

                {!isCollapsed && (
                    <div className="flex items-center space-x-2 relative z-10">
                        {renderBadge()}
                        {renderExpandIcon()}
                    </div>
                )}

                {renderTooltip()}
            </ItemComponent>
        );
    };

    const renderSubItem = () => {
        const baseItemClasses = `relative block w-full text-left outline-none focus:outline-none`;

        return (
            <NavLink
                to={item.path}
                className={({ isActive }) => `${baseItemClasses} ${getItemClasses(isActive)}`}
            >
                <div className="flex items-center relative z-10">
                    <div className="w-2 h-2 rounded-full bg-gray-500 mr-3 group-hover:bg-gray-300 transition-colors duration-300"></div>
                    <span className="font-medium truncate tracking-wide">{item.name}</span>
                </div>

                {item.description && (
                    <div className="absolute left-full ml-2 px-3 py-2 bg-gray-800 text-white text-xs rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 whitespace-nowrap border border-gray-600 backdrop-blur-sm">
                        {item.description}
                        <div className="absolute top-2 -left-1 w-2 h-2 bg-gray-800 border-l border-t border-gray-600 transform rotate-45"></div>
                    </div>
                )}
            </NavLink>
        );
    };

    const renderSubItems = () => {
        if (!hasSubItems || !isExpanded || isCollapsed) return null;

        return (
            <div className="space-y-1 mt-2 animate-fadeIn">
                <div className="ml-6 border-l-2 border-gray-600 pl-4 space-y-1">
                    {item.subItems.map((subItem, index) => (
                        <NavigationItem
                            key={subItem.id || index}
                            item={subItem}
                            isCollapsed={false}
                            level={level + 1}
                            className="text-xs"
                            isAdmin={isAdmin}
                        />
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="relative">
            {isMainItem ? renderMainItem() : renderSubItem()}
            {renderSubItems()}
        </div>
    );
};

export default NavigationItem;
