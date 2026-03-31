'use client'

import React, { Suspense, useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const COLORS = {
  navy: '#0A192F',
  teal: '#00A8A8',
  blue: '#1E6FD9',
  aqua: '#A8DADC',
}

// Ocean component
function Ocean() {
  const mesh = useRef()

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(200, 200, 128, 128)
    geo.rotateX(-Math.PI / 2)
    return geo
  }, [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    const pos = geometry.attributes.position

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const z = pos.getZ(i)

      const y =
        Math.sin(x * 0.35 + t * 0.6) * 0.18 +
        Math.cos(z * 0.25 + t * 0.7) * 0.14

      pos.setY(i, y)
    }

    pos.needsUpdate = true
  })

  return (
    <mesh ref={mesh} geometry={geometry} receiveShadow>
      <meshPhysicalMaterial
        color={COLORS.navy}
        metalness={0.15}
        roughness={0.35}
        clearcoat={0.6}
        clearcoatRoughness={0.5}
      />
    </mesh>
  )
}

// Boat component
function Boat() {
  const group = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()

    if (group.current) {
      group.current.position.y = 0.5 + Math.sin(t * 0.8) * 0.1
      group.current.rotation.z = Math.sin(t * 0.5) * 0.03
      group.current.rotation.x = Math.cos(t * 0.6) * 0.02
    }
  })

  return (
    <group ref={group} position={[0, 0.5, 0]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.35, 0.6, 2.2, 24]} />
        <meshStandardMaterial color={COLORS.blue} metalness={0.3} roughness={0.5} />
      </mesh>

      <mesh position={[0, 0.6, 0]}>
        <torusGeometry args={[0.35, 0.08, 16, 32]} />
        <meshStandardMaterial color={COLORS.teal} metalness={0.6} roughness={0.3} />
      </mesh>

      <mesh position={[0, 0.7, 0]} castShadow>
        <boxGeometry args={[0.8, 0.12, 1.5]} />
        <meshStandardMaterial color={COLORS.aqua} />
      </mesh>

      <mesh position={[0, 1.1, -0.3]} castShadow>
        <boxGeometry args={[0.6, 0.5, 0.8]} />
        <meshStandardMaterial color={COLORS.teal} />
      </mesh>

      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 1.8, 12]} />
        <meshStandardMaterial color={'#e8e8e8'} />
      </mesh>

      <mesh position={[0.35, 1.3, 0]}>
        <planeGeometry args={[0.7, 0.9]} />
        <meshStandardMaterial
          color={COLORS.teal}
          side={THREE.DoubleSide}
          transparent
          opacity={0.4}
        />
      </mesh>

      <pointLight position={[0, 1.6, 0]} intensity={2} color={COLORS.teal} />
    </group>
  )
}

// Scene content
function SceneContent() {
  return (
    <>
      <hemisphereLight intensity={0.6} />
      <directionalLight position={[10, 15, 10]} intensity={1.2} castShadow />
      <Ocean />
      <Boat />
      <fog attach="fog" args={[COLORS.navy, 50, 300]} />
    </>
  )
}

// Main 3D Canvas
export default function Hero3DScene() {
  return (
    <Canvas
      camera={{ position: [0, 4, 8], fov: 60, near: 0.1, far: 400 }}
      gl={{
        antialias: true,
        alpha: true,
        shadowMap: { enabled: true, type: THREE.PCFShadowMap },
      }}
      style={{ width: '100%', height: '100%' }}
    >
      <Suspense fallback={null}>
        <SceneContent />
      </Suspense>
    </Canvas>
  )
}
