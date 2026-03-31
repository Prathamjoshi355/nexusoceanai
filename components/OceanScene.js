'use client'

import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function OceanScene() {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      60,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      400
    )
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    camera.position.set(0, 4, 8)
    camera.lookAt(0, 0.5, 0)

    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.setClearColor(0x0a192f, 1)
    containerRef.current.appendChild(renderer.domElement)

    // Lighting
    const hemiLight = new THREE.HemisphereLight(0x1e6fd9, 0x0a192f, 0.6)
    scene.add(hemiLight)

    const dirLight = new THREE.DirectionalLight(0x1e6fd9, 1.2)
    dirLight.position.set(10, 15, 10)
    scene.add(dirLight)

    const rimLight = new THREE.PointLight(0x00a8a8, 0.8)
    rimLight.position.set(-15, 10, -15)
    scene.add(rimLight)

    // Ocean
    const oceanGeo = new THREE.PlaneGeometry(200, 200, 128, 128)
    const oceanMat = new THREE.MeshPhysicalMaterial({
      color: 0x0a192f,
      metalness: 0.15,
      roughness: 0.35,
      clearcoat: 0.6,
      clearcoatRoughness: 0.5,
    })
    const ocean = new THREE.Mesh(oceanGeo, oceanMat)
    ocean.rotation.x = -Math.PI / 2
    scene.add(ocean)

    // Store original positions
    const oceanPositions = oceanGeo.attributes.position
    const oceanOriginal = oceanPositions.array.slice()

    // Boat
    const boat = new THREE.Group()
    boat.position.set(0, 0.5, 0)

    // Hull
    const hullGeo = new THREE.CylinderGeometry(0.35, 0.6, 2.2, 24)
    const hullMat = new THREE.MeshStandardMaterial({
      color: 0x1e6fd9,
      metalness: 0.3,
      roughness: 0.5,
    })
    const hull = new THREE.Mesh(hullGeo, hullMat)
    boat.add(hull)

    // Hull rim
    const rimGeo = new THREE.TorusGeometry(0.35, 0.08, 16, 32)
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0x00a8a8,
      metalness: 0.6,
      roughness: 0.3,
    })
    const rim = new THREE.Mesh(rimGeo, rimMat)
    rim.position.y = 0.6
    boat.add(rim)

    // Deck
    const deckGeo = new THREE.BoxGeometry(0.8, 0.12, 1.5)
    const deckMat = new THREE.MeshStandardMaterial({ color: 0xa8dadc })
    const deck = new THREE.Mesh(deckGeo, deckMat)
    deck.position.y = 0.7
    boat.add(deck)

    // Cabin
    const cabinGeo = new THREE.BoxGeometry(0.6, 0.5, 0.8)
    const cabinMat = new THREE.MeshStandardMaterial({ color: 0x00a8a8 })
    const cabin = new THREE.Mesh(cabinGeo, cabinMat)
    cabin.position.set(0, 1.1, -0.3)
    boat.add(cabin)

    // Mast
    const mastGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.8, 12)
    const mastMat = new THREE.MeshStandardMaterial({ color: 0xe8e8e8 })
    const mast = new THREE.Mesh(mastGeo, mastMat)
    mast.position.y = 1.5
    boat.add(mast)

    // Sail
    const sailGeo = new THREE.PlaneGeometry(0.7, 0.9)
    const sailMat = new THREE.MeshStandardMaterial({
      color: 0x00a8a8,
      transparent: true,
      opacity: 0.4,
      side: THREE.DoubleSide,
    })
    const sail = new THREE.Mesh(sailGeo, sailMat)
    sail.position.set(0.35, 1.3, 0)
    boat.add(sail)

    // Boat light
    const boatLight = new THREE.PointLight(0x00a8a8, 2)
    boatLight.position.set(0, 1.6, 0)
    boatLight.distance = 8
    boat.add(boatLight)

    scene.add(boat)

    // Fog
    scene.fog = new THREE.Fog(0x0a192f, 50, 300)

    // Animation loop
    let animationFrameId
    const startTime = Date.now()

    function animate() {
      animationFrameId = requestAnimationFrame(animate)
      const elapsed = (Date.now() - startTime) / 1000

      // Ocean waves
      for (let i = 0; i < oceanPositions.count; i++) {
        const x = oceanOriginal[i * 3]
        const z = oceanOriginal[i * 3 + 2]

        const y =
          Math.sin(x * 0.35 + elapsed * 0.6) * 0.18 +
          Math.cos(z * 0.25 + elapsed * 0.7) * 0.14

        oceanPositions.setY(i, y)
      }
      oceanPositions.needsUpdate = true

      // Boat animation
      boat.position.y = 0.5 + Math.sin(elapsed * 0.8) * 0.1
      boat.rotation.z = Math.sin(elapsed * 0.5) * 0.03
      boat.rotation.x = Math.cos(elapsed * 0.6) * 0.02

      // Cinematic camera drift
      camera.position.x = Math.sin(elapsed * 0.05) * 2
      camera.position.z = 8 + Math.cos(elapsed * 0.03) * 1
      camera.position.y = 4 + Math.sin(elapsed * 0.04) * 0.5
      camera.lookAt(0, 0.5, 0)

      renderer.render(scene, camera)
    }

    animate()

    // Handle resize
    const handleResize = () => {
      const width = containerRef.current.clientWidth
      const height = containerRef.current.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
      containerRef.current?.removeChild(renderer.domElement)
      renderer.dispose()
      oceanGeo.dispose()
      oceanMat.dispose()
    }
  }, [])

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
  )
}
