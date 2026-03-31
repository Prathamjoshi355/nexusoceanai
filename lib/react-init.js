// lib/react-init.js
// CRITICAL: Run this FIRST before any r3f/drei imports
// This patches React internals for compatibility with react-reconciler

if (typeof globalThis !== 'undefined' && typeof module !== 'undefined') {
  try {
    // Import React - forces it to load first
    const React = require('react');
    
    // Access or create the secret internals
    let secretInternals = React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    const clientInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    
    // Create merged object from both sources
    const merged = {};
    if (clientInternals) {
      for (const key in clientInternals) {
        merged[key] = clientInternals[key];
      }
    }
    if (secretInternals) {
      for (const key in secretInternals) {
        if (!(key in merged)) {
          merged[key] = secretInternals[key];
        }
      }
    }
    
    // Ensure all required properties exist for react-reconciler
    const requiredProps = {
      'ReactCurrentOwner': null,
      'ReactCurrentDispatcher': null,
      'ReactCurrentBatchConfig': null,
      'ReactCurrentOwnerFiber': null,
      'ReactCurrentFiber': null,
      'ReactCurrentCache': null,
      'ReactCurrentRowContext': null,
      'ReactDebugCurrentActiveComponentFiber': null,
      'ReactDebugCurrentFiber': null,
      'ReactDebugCurrentFiberOwner': null,
      'ReactSharedInternals': merged,
      'transition': null,
      'RequestContext': null,
      'useRefCallback': null,
    };
    
    for (const prop in requiredProps) {
      if (!(prop in merged)) {
        merged[prop] = requiredProps[prop];
      }
    }
    
    // Assign back to React
    if (!React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED) {
      React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = merged;
    } else {
      // Update existing
      for (const key in merged) {
        React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED[key] = merged[key];
      }
    }
    
  } catch (e) {
    // Silently fail - initialization is best-effort
  }
}

module.exports = {};
