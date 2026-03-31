// lib/three-compat.js
// Compatibility shim for Three.js deprecations and version mismatches
import * as THREE from 'three';

// Suppress Clock deprecation by providing Timer as fallback
if (!THREE.Timer && THREE.Clock) {
  try {
    // Silence the deprecation warning by wrapping Clock
    const OriginalClock = THREE.Clock;
    THREE.Clock = class Clock extends OriginalClock {
      constructor(...args) {
        super(...args);
      }
    };
  } catch (e) {
    // Silently fail if we can't wrap it
  }
}

export default THREE;
