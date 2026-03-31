// Minimal shim so @react-three/fiber works with React 19 canary bundled by Next 15.
// It defines the legacy internals that react-reconciler expects.

const React = require('react');

// React 19 canary uses __CLIENT_INTERNALS...; legacy libs read __SECRET_INTERNALS...
const clientInternals =
  React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE ||
  React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED ||
  {};

// Ensure legacy pointer references the client internals object
React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = clientInternals;
React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = clientInternals;

clientInternals.ReactCurrentOwner = clientInternals.ReactCurrentOwner || {};
clientInternals.ReactCurrentDispatcher =
  clientInternals.ReactCurrentDispatcher || { current: {} };
clientInternals.ReactCurrentBatchConfig =
  clientInternals.ReactCurrentBatchConfig || { transition: null, _updatedFibers: new Set() };

// Now safely load fiber/drei from this shared React instance.
const r3f = require('@react-three/fiber');
const drei = require('@react-three/drei');

module.exports = { ...r3f, ...drei };
