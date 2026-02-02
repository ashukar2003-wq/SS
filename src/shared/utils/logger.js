// Configuration
const config = {
    // Set to true to send logs to a remote service in production
    enableRemoteLogging: import.meta.env.PROD,
    // URL for remote logging service (replace with actual endpoint in production)
    remoteLogEndpoint: import.meta.env.VITE_LOG_ENDPOINT || 'https://api.kaligacikisha.com/logs',
    // Environment info
    environment: import.meta.env.MODE || 'development'
};

/**
 * Send logs to a remote service in production
 * @param {string} level - Log level (error, warn, info)
 * @param {string} message - Log message
 * @param {object} data - Additional data
 */
const sendRemoteLog = async (level, message, data = {}) => {
    if (!config.enableRemoteLogging) return;

    try {
        const logData = {
            level,
            message,
            timestamp: new Date().toISOString(),
            environment: config.environment,
            userAgent: navigator.userAgent,
            url: window.location.href,
            ...data
        };

        // Using navigator.sendBeacon for non-blocking logging
        if (navigator.sendBeacon) {
            navigator.sendBeacon(
                config.remoteLogEndpoint,
                JSON.stringify(logData)
            );
        } else {
            // Fallback to fetch
            fetch(config.remoteLogEndpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(logData),
                // Use keepalive to ensure the request completes even on page navigation
                keepalive: true
            }).catch(() => { });  // Intentionally ignore fetch errors in logger
        }
    } catch (e) {
        // Intentionally silent - we don't want logging failures to break the app
    }
};

// Error logging utility
const logError = (message, error, context = {}) => {
    const errorData = {
        error: error?.message || String(error || ''),
        stack: error?.stack || '',
        ...context
    };

    console.error(`[ERROR] ${message}`, errorData);
    sendRemoteLog('error', message, errorData);

    // Track errors with analytics if available
    if (window.gtag) {
        try {
            window.gtag('event', 'exception', {
                description: `${message}: ${error?.message || String(error || '')}`,
                fatal: context?.fatal || false
            });
        } catch (e) { }
    }
};

// Warning logging utility
const logWarning = (message, context = {}) => {
    console.warn(`[WARNING] ${message}`, context);
    sendRemoteLog('warning', message, context);
};

// Info logging utility
const logInfo = (message, context = {}) => {
    console.info(`[INFO] ${message}`, context);
    sendRemoteLog('info', message, context);
};

export { logError, logInfo, logWarning };

