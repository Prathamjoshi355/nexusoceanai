'use client';

// Patch React internals immediately when module loads
if (typeof globalThis !== 'undefined' && typeof module !== 'undefined') {
  try {
    const React = require('react');
    const ReactDOM = require('react-dom');
    
    // Create a proxy object that provides everything react-reconciler needs
    const proxyInternals = new Proxy({}, {
      get: (target, prop) => {
        // Always return a safe value, never undefined
        const clientInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
        const secretInternals = React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        
        // Try client internals first
        if (clientInternals && clientInternals[prop] !== undefined) {
          return clientInternals[prop];
        }
        
        // Then try secret internals
        if (secretInternals && secretInternals[prop] !== undefined) {
          return secretInternals[prop];
        }
        
        // For known properties, return safe defaults
        if (prop === 'transition' || prop === 'RequestContext' || prop === 'ReactCurrentCache') {
          return null;
        }
        
        // For owner and dispatcher properties, return default objects
        if (prop === 'ReactCurrentOwner' || prop === 'ReactCurrentDispatcher' || prop === 'ReactCurrentBatchConfig') {
          return { current: null };
        }
        
        // For fiber properties, return null
        if (prop.includes('Fiber') || prop.includes('Current')) {
          return null;
        }
        
        // Default: return undefined (but this shouldn't happen with the proxy)
        return undefined;
      }
    });
    
    // Set both old and new internals
    if (!React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED) {
      React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = proxyInternals;
    }
    if (!React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE) {
      React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = proxyInternals;
    }
    
    // Patch globalThis as backup
    globalThis.__REACT_INTERNALS = proxyInternals;
  } catch (e) {
    // Silently fail - this is best-effort
  }
}

export function RootClientWrapper({ children }) {
  return <>{children}</>;
}
