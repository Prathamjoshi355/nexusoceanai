// components/Scene3D.js
// Isolated Canvas and 3D scene rendering
"use client";

import React, { Suspense } from "react";
import { Canvas, extend, useFrame, useThree } from "@react-three/fiber";
import {
  PerspectiveCamera,
  useGLTF,
  shaderMaterial,
  Instances,
  Instance,
} from "@react-three/drei";
import * as THREE from "three";
import {
  Ocean,
  Boat,
  Particles,
  Lights,
  CameraRig,
  Scene,
} from "./Scene3DComponents";

export default function Scene3D({ ctaHover, scrollY }) {
  return (
    <Canvas
      shadows
      dpr={[1, window.devicePixelRatio > 2 ? 1.5 : 2]}
      gl={{
        antialias: true,
        stencil: false,
        depth: true,
        powerPreference: "high-performance",
      }}
      className="absolute inset-0"
      onError={(error) => {
        console.error("Canvas error:", error);
      }}
    >
      <React.Suspense fallback={null}>
        <Scene ctaHover={ctaHover} scrollY={scrollY} />
      </React.Suspense>
    </Canvas>
  );
}
