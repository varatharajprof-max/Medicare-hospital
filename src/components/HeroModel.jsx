import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Stars, Torus } from '@react-three/drei'
import * as THREE from 'three'

// Faceted core with wireframe overlay — gives real 3D depth
function FacetedCore() {
  const meshRef = useRef()
  const wireRef = useRef()
  const glowRef = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const scale = 1 + Math.sin(t * 1.4) * 0.04
    if (meshRef.current) {
      meshRef.current.scale.setScalar(scale)
      meshRef.current.rotation.x = t * 0.18
      meshRef.current.rotation.y = t * 0.28
    }
    if (wireRef.current) {
      wireRef.current.rotation.x = -t * 0.12
      wireRef.current.rotation.y = t * 0.22
      wireRef.current.rotation.z = t * 0.08
    }
    if (glowRef.current) {
      glowRef.current.scale.setScalar(1.5 + Math.sin(t * 0.9) * 0.06)
    }
  })

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
      <group>
        {/* Outer soft glow sphere */}
        <mesh ref={glowRef}>
          <sphereGeometry args={[1.6, 16, 16]} />
          <meshBasicMaterial
            color="#38bdf8"
            transparent
            opacity={0.04}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Faceted icosahedron — main 3D core */}
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[1.15, 2]} />
          <meshStandardMaterial
            color="#0ea5e9"
            emissive="#0369a1"
            emissiveIntensity={0.6}
            roughness={0.15}
            metalness={0.85}
            envMapIntensity={1}
          />
        </mesh>

        {/* Wireframe overlay — slightly larger */}
        <mesh ref={wireRef}>
          <icosahedronGeometry args={[1.22, 2]} />
          <meshBasicMaterial
            color="#7dd3fc"
            transparent
            opacity={0.18}
            wireframe
          />
        </mesh>

        {/* Inner glowing core sphere */}
        <mesh scale={0.55}>
          <sphereGeometry args={[1.15, 32, 32]} />
          <meshStandardMaterial
            color="#60a5fa"
            emissive="#3b82f6"
            emissiveIntensity={1.2}
            roughness={0}
            metalness={1}
            transparent
            opacity={0.8}
          />
        </mesh>
      </group>
    </Float>
  )
}

// Three tilted rings at different angles & speeds
function OrbitRings() {
  const r1 = useRef()
  const r2 = useRef()
  const r3 = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (r1.current) { r1.current.rotation.x = t * 0.45; r1.current.rotation.y = -t * 0.28 }
    if (r2.current) { r2.current.rotation.z = t * 0.6; r2.current.rotation.x = Math.PI / 4 + t * 0.15 }
    if (r3.current) { r3.current.rotation.y = t * 0.35; r3.current.rotation.z = -t * 0.2 }
  })

  return (
    <>
      <mesh ref={r1} rotation={[0, 0, 0]}>
        <torusGeometry args={[2.0, 0.03, 16, 120]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={0.8} transparent opacity={0.5} />
      </mesh>
      <mesh ref={r2} rotation={[Math.PI / 3, Math.PI / 5, 0]}>
        <torusGeometry args={[2.5, 0.025, 16, 120]} />
        <meshStandardMaterial color="#818cf8" emissive="#6366f1" emissiveIntensity={0.6} transparent opacity={0.35} />
      </mesh>
      <mesh ref={r3} rotation={[Math.PI / 6, 0, Math.PI / 3]}>
        <torusGeometry args={[1.65, 0.02, 16, 100]} />
        <meshStandardMaterial color="#7dd3fc" emissive="#38bdf8" emissiveIntensity={0.5} transparent opacity={0.28} />
      </mesh>
    </>
  )
}

// Orbiting data-point satellites
function DataPoint({ position, delay }) {
  const meshRef = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime + delay
    if (meshRef.current) {
      meshRef.current.scale.setScalar(0.5 + Math.sin(t * 2.2) * 0.25)
      meshRef.current.position.y = position[1] + Math.sin(t * 1.4) * 0.35
    }
  })
  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.07, 12, 12]} />
      <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={1} transparent opacity={0.85} />
    </mesh>
  )
}

function DataPoints() {
  const points = useMemo(() =>
    [...Array(8)].map((_, i) => {
      const angle = (i / 8) * Math.PI * 2
      const radius = 2.85
      return {
        pos: [Math.cos(angle) * radius, Math.sin(angle * 0.5) * 0.5, Math.sin(angle) * radius],
        delay: i * 0.45,
      }
    }), []
  )
  return (
    <>
      {points.map((p, i) => (
        <DataPoint key={i} position={p.pos} delay={p.delay} />
      ))}
    </>
  )
}

// Particle field
function ParticleField() {
  const count = 220
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 13
      arr[i * 3 + 1] = (Math.random() - 0.5) * 13
      arr[i * 3 + 2] = (Math.random() - 0.5) * 13
    }
    return arr
  }, [])

  const pointsRef = useRef()
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.04
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#7dd3fc" size={0.035} transparent opacity={0.35} sizeAttenuation />
    </points>
  )
}

// Mouse-parallax camera rig
function CameraRig({ mouse }) {
  const { camera } = useThree()
  useFrame(() => {
    camera.position.x += ((mouse.x * 0.6) - camera.position.x) * 0.04
    camera.position.y += ((mouse.y * 0.4) - camera.position.y) * 0.04
    camera.lookAt(0, 0, 0)
  })
  return null
}

export default function HeroModel() {
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <div className="w-full h-full" style={{ minHeight: '500px' }}>
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 48 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        {/* Lighting — ambient fill + two point lights (warm & cool) + directional key */}
        <ambientLight intensity={0.5} color="#e0f2fe" />
        <directionalLight position={[4, 6, 4]} intensity={1.2} color="#bae6fd" castShadow />
        <pointLight color="#38bdf8" intensity={4} distance={9} position={[0, 0, 0]} />
        <pointLight color="#818cf8" position={[4, 3, 3]} intensity={2.5} distance={12} />
        <pointLight color="#f0abfc" position={[-4, -2, -4]} intensity={1.2} distance={10} />

        <Stars radius={100} depth={50} count={900} factor={2} saturation={0} fade speed={0.8} />

        <CameraRig mouse={mouse.current} />
        <FacetedCore />
        <OrbitRings />
        <DataPoints />
        <ParticleField />
      </Canvas>
    </div>
  )
}
