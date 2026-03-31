// components/Canvas3DWrapper.js
// Separate component for Canvas rendering to allow deferred loading
"use client";

import dynamic from "next/dynamic";
import React, { Suspense } from "react";

// Dynamically import r3f Canvas with proper error boundary
const Scene3D = dynamic(
  () => import("./Scene3D"),
  {
    ssr: false,
    loading: () => <div className="absolute inset-0 bg-[#0A192F]" />,
  }
);

export function Canvas3DWrapper({ ctaHover, scrollY, isMobile, fallback }) {
  // Don't render on mobile
  if (isMobile) {
    return fallback;
  }

  return (
    <Suspense fallback={fallback}>
      <Scene3D ctaHover={ctaHover} scrollY={scrollY} />
    </Suspense>
  );
}
