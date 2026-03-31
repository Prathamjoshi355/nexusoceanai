// This file will be injected into the HTML head to patch React internals globally
// before any modules are evaluated

if (typeof globalThis !== 'undefined') {
  // Store a reference to patch React when it loads
  globalThis.__REACT_PATCH_INTERNALS = function(React) {
    try {
      let secretInternals = React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      const clientInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
      
      if (!secretInternals) {
        secretInternals = {};
        React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = secretInternals;
      }
      
      // Merge in client internals
      if (clientInternals) {
        for (const key in clientInternals) {
          if (!(key in secretInternals)) {
            secretInternals[key] = clientInternals[key];
          }
        }
      }
      
      // Ensure critical properties
      const defaults = {
        'ReactCurrentOwner': null,
        'ReactCurrentDispatcher': null,
        'ReactCurrentBatchConfig': null,
        'ReactCurrentOwnerFiber': null,
        'ReactCurrentFiber': null,
        'ReactCurrentCache': null,
        'ReactDebugCurrentActiveComponentFiber': null,
        'ReactDebugCurrentFiber': null,
        'ReactDebugCurrentFiberOwner': null,
        'ReactSharedInternals': secretInternals,
        'transition': null,
        'RequestContext': null,
      };
      
      for (const key in defaults) {
        if (!(key in secretInternals)) {
          secretInternals[key] = defaults[key];
        }
      }
    } catch (e) {
      console.warn('[React Patch] Error patching internals:', e.message);
    }
  };
}
