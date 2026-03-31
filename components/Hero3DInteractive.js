'use client'

import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { motion } from 'framer-motion'

const COLORS = {
  navy: 0x0a192f,
  teal: 0x00a8a8,
  blue: 0x1e6fd9,
  aqua: 0xa8dadc,
}

export default function Hero3DInteractive() {
  const containerRef = useRef(null)
  const sceneRef = useRef(null)
  const cameraRef = useRef(null)
  const rendererRef = useRef(null)
  const boatRef = useRef(null)
  const oceanRef = useRef(null)

  const mousePos = useRef({ x: 0, y: 0 })
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isHoveringCTA, setIsHoveringCTA] = useState(false)

  useEffect(() => {
    if (!containerRef.current) return

    // ========== SCENE SETUP ==========
    const scene = new THREE.Scene()
    sceneRef.current = scene

    // Camera
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      300
    )
    camera.position.set(0, 3.5, 7)
    camera.lookAt(0, 0.5, 0)
    cameraRef.current = camera

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowMap
    renderer.setClearColor(0x0a192f, 1)
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // ========== LIGHTING ==========
    const hemiLight = new THREE.HemisphereLight(0x1e6fd9, 0x0a192f, 0.45)
    scene.add(hemiLight)

    const dirLight = new THREE.DirectionalLight(0x1e6fd9, 1.1)
    dirLight.position.set(12, 18, 8)
    dirLight.castShadow = true
    dirLight.shadow.camera.left = -60
    dirLight.shadow.camera.right = 60
    dirLight.shadow.camera.top = 60
    dirLight.shadow.camera.bottom = -60
    dirLight.shadow.mapSize.width = 1024
    dirLight.shadow.mapSize.height = 1024
    scene.add(dirLight)

    const rimLight = new THREE.PointLight(0x00a8a8, 0.7)
    rimLight.position.set(-18, 10, -12)
    scene.add(rimLight)

    const fillLight = new THREE.PointLight(0xa8dadc, 0.3)
    fillLight.position.set(15, 5, 18)
    scene.add(fillLight)

    // ========== OCEAN ==========
    const oceanGeo = new THREE.PlaneGeometry(280, 280, 256, 256)
    const oceanMat = new THREE.MeshPhysicalMaterial({
      color: 0x0a192f,
      metalness: 0.12,
      roughness: 0.38,
      clearcoat: 0.75,
      clearcoatRoughness: 0.35,
      flatShading: false,
    })
    const ocean = new THREE.Mesh(oceanGeo, oceanMat)
    ocean.rotation.x = -Math.PI / 2
    ocean.receiveShadow = true
    ocean.position.y = -0.5
    scene.add(ocean)
    oceanRef.current = ocean

    // Store original positions for wave animation
    const positions = oceanGeo.attributes.position
    const originalPositions = new Float32Array(positions.array)

    // ========== BOAT ==========
    const boat = new THREE.Group()
    boatRef.current = boat
    boat.position.set(0, 0.6, 0)

    // Hull
    const hullGeo = new THREE.CylinderGeometry(0.3, 0.48, 2.1, 32)
    const hullMat = new THREE.MeshStandardMaterial({
      color: 0x1e6fd9,
      metalness: 0.25,
      roughness: 0.65,
    })
    const hull = new THREE.Mesh(hullGeo, hullMat)
    hull.castShadow = true
    hull.receiveShadow = true
    boat.add(hull)

    // Hull rim accent
    const rimGeo = new THREE.TorusGeometry(0.32, 0.055, 16, 120)
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0x00a8a8,
      metalness: 0.55,
      roughness: 0.25,
      emissive: 0x00a8a8,
      emissiveIntensity: 0.25,
    })
    const rim = new THREE.Mesh(rimGeo, rimMat)
    rim.position.y = 0.52
    rim.receiveShadow = true
    boat.add(rim)

    // Deck
    const deckGeo = new THREE.BoxGeometry(0.75, 0.09, 1.5)
    const deckMat = new THREE.MeshStandardMaterial({
      color: 0xa8dadc,
      metalness: 0.1,
      roughness: 0.6,
    })
    const deck = new THREE.Mesh(deckGeo, deckMat)
    deck.position.y = 0.65
    deck.castShadow = true
    deck.receiveShadow = true
    boat.add(deck)

    // Cabin
    const cabinGeo = new THREE.BoxGeometry(0.48, 0.58, 0.68)
    const cabinMat = new THREE.MeshStandardMaterial({
      color: 0x00897b,
      metalness: 0.08,
      roughness: 0.75,
    })
    const cabin = new THREE.Mesh(cabinGeo, cabinMat)
    cabin.position.set(0, 1.1, -0.18)
    cabin.castShadow = true
    cabin.receiveShadow = true
    boat.add(cabin)

    // Mast
    const mastGeo = new THREE.CylinderGeometry(0.03, 0.03, 1.5, 16)
    const mastMat = new THREE.MeshStandardMaterial({
      color: 0xf0f0f0,
      metalness: 0.45,
      roughness: 0.3,
    })
    const mast = new THREE.Mesh(mastGeo, mastMat)
    mast.position.y = 1.75
    mast.castShadow = true
    boat.add(mast)

    // Sail
    const sailGeo = new THREE.PlaneGeometry(0.55, 0.95)
    const sailMat = new THREE.MeshStandardMaterial({
      color: 0x00a8a8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.8,
      emissive: 0x00a8a8,
      emissiveIntensity: 0.18,
    })
    const sail = new THREE.Mesh(sailGeo, sailMat)
    sail.position.set(0.22, 1.45, 0.08)
    boat.add(sail)

    // Boat accent light
    const boatLight = new THREE.PointLight(0x00a8a8, 1.8)
    boatLight.position.set(0, 1.4, 0.3)
    boatLight.distance = 5.5
    boat.add(boatLight)

    scene.add(boat)

    // ========== FOG ==========
    scene.fog = new THREE.Fog(0x0a192f, 40, 220)

    // ========== ANIMATION LOOP ==========
    let animationFrameId
    const startTime = Date.now()
    let targetCameraX = 0
    let targetCameraZ = 7

    function animate() {
      animationFrameId = requestAnimationFrame(animate)
      const elapsed = (Date.now() - startTime) / 1000

      // ===== OCEAN WAVES =====
      const pos = oceanGeo.attributes.position
      const posArray = pos.array

      for (let i = 0; i < pos.count; i++) {
        const x = originalPositions[i * 3]
        const z = originalPositions[i * 3 + 2]

        const wave1 = Math.sin(x * 0.32 + elapsed * 0.5) * 0.22
        const wave2 = Math.cos(z * 0.22 + elapsed * 0.65) * 0.18
        const wave3 = Math.sin((x + z) * 0.08 + elapsed * 0.3) * 0.1
        const wave4 = Math.cos((x - z) * 0.15 + elapsed * 0.4) * 0.08

        posArray[i * 3 + 1] = wave1 + wave2 + wave3 + wave4
      }
      pos.needsUpdate = true

      // ===== BOAT ANIMATION =====
      if (boat) {
        // Floating: Y movement
        boat.position.y = 0.6 + Math.sin(elapsed * 0.55) * 0.18
        boat.position.x = Math.sin(elapsed * 0.35) * 0.35

        // Rocking: X & Z rotation
        boat.rotation.z = Math.sin(elapsed * 0.42) * 0.05 + (mousePos.current.x - 0.5) * 0.08
        boat.rotation.x = Math.cos(elapsed * 0.48) * 0.035

        // Y rotation toward cursor
        boat.rotation.y += ((mousePos.current.x - 0.5) * 1.2 - boat.rotation.y) * 0.06
      }

      // ===== CAMERA ANIMATION WITH SCROLL =====
      // Zoom on scroll
      const scrollZoom = 1 - scrollProgress * 0.35
      targetCameraZ = 7 / Math.max(scrollZoom, 0.7)

      // Subtle parallax based on mouse
      targetCameraX = (mousePos.current.x - 0.5) * 1.5

      // Smooth camera movement
      camera.position.x += (targetCameraX - camera.position.x) * 0.08
      camera.position.z += (targetCameraZ - camera.position.z) * 0.08
      camera.position.y = 3.5 - scrollProgress * 1.2

      camera.lookAt(0, 0.5, 0)

      // ===== RENDER =====
      renderer.render(scene, camera)
    }

    animate()

    // ========== EVENT LISTENERS ==========
    const handleMouseMove = (e) => {
      mousePos.current.x = e.clientX / window.innerWidth
      mousePos.current.y = e.clientY / window.innerHeight
    }

    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(Math.min(scrollTop / docHeight, 1))
    }

    const handleResize = () => {
      const width = window.innerWidth
      const height = window.innerHeight

      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize)

    // ========== CLEANUP ==========
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
      containerRef.current?.removeChild(renderer.domElement)
      renderer.dispose()

      oceanGeo.dispose()
      oceanMat.dispose()
      hullGeo.dispose()
      hullMat.dispose()
      rimGeo.dispose()
      rimMat.dispose()
      deckGeo.dispose()
      deckMat.dispose()
      cabinGeo.dispose()
      cabinMat.dispose()
      mastGeo.dispose()
      mastMat.dispose()
      sailGeo.dispose()
      sailMat.dispose()
    }
  }, [scrollProgress])

  return (
    <section className="relative w-full h-screen bg-gradient-to-b from-[#0A192F] to-[#1E6FD9] overflow-hidden">
      {/* 3D Canvas Container */}
      <div
        ref={containerRef}
        className="absolute inset-0 w-full h-full"
        style={{ touchAction: 'none' }}
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/5 to-black/50 pointer-events-none" />

      {/* Overlay UI Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight"
          >
            Revolutionize Maritime with{' '}
            <span className="bg-gradient-to-r from-[#00A8A8] to-[#1E6FD9] bg-clip-text text-transparent">
              AI-Augmented Workforce
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-lg sm:text-xl text-[#A8DADC] max-w-2xl mx-auto opacity-90 font-light"
          >
            Optimize your business with domain-specific AI advisors
          </motion.p>

          {/* Efficiency Highlight */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className={`inline-block backdrop-blur-md border border-[#00A8A8]/30 rounded-xl px-6 py-4 transition-all duration-300 ${
              isHoveringCTA
                ? 'bg-[#00A8A8]/20 border-[#00A8A8]/60'
                : 'bg-white/5'
            }`}
          >
            <span className="text-[#00A8A8] font-semibold text-lg">
              ✨ Unlock up to 80% Business Efficiency
            </span>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="pointer-events-auto"
          >
            <button
              onMouseEnter={() => setIsHoveringCTA(true)}
              onMouseLeave={() => setIsHoveringCTA(false)}
              className="px-10 py-4 bg-gradient-to-r from-[#00A8A8] to-[#1E6FD9] text-white font-bold text-lg rounded-xl
                         hover:shadow-2xl hover:shadow-[#00A8A8]/60 transition-all duration-300 transform
                         hover:scale-110 active:scale-95 relative overflow-hidden group"
            >
              <span className="relative z-10">Get Demo</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#00A8A8]/30 to-[#1E6FD9]/30 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: scrollProgress > 0.1 ? 0 : 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 pointer-events-none"
      >
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <p className="text-[#A8DADC] text-sm font-medium">Explore More</p>
          <svg
            className="w-6 h-6 text-[#00A8A8]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </motion.div>
    </section>
  )
}
