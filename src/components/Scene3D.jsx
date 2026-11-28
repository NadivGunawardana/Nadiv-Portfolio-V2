import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

function HolographicCore() {
  const groupRef = useRef(null)
  const ring1Ref = useRef(null)
  const ring2Ref = useRef(null)

  // Runs at 60fps: smoothly tilts the 3D core toward your mouse & spins the rings
  useFrame((state, delta) => {
    const { pointer } = state

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.6,
        0.05
      )
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.4,
        0.05
      )
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.35
      ring1Ref.current.rotation.x += delta * 0.15
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.25
      ring2Ref.current.rotation.y += delta * 0.2
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
      <group ref={groupRef}>
        {/* Inner Liquid-Energy Core */}
        <mesh>
          <icosahedronGeometry args={[1.35, 4]} />
          <MeshDistortMaterial
            color="#0284C7"
            emissive="#0369A1"
            emissiveIntensity={0.6}
            roughness={0.15}
            metalness={0.85}
            distort={0.32}
            speed={2.2}
          />
        </mesh>

        {/* Outer Tech Wireframe Cage */}
        <mesh scale={1.58}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial
            color="#38BDF8"
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>

        {/* Orbiting Ring 1 */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[2.3, 0.015, 16, 100]} />
          <meshBasicMaterial color="#00E5FF" transparent opacity={0.55} />
        </mesh>

        {/* Orbiting Ring 2 */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 6, 0]}>
          <torusGeometry args={[2.75, 0.01, 16, 100]} />
          <meshBasicMaterial color="#38BDF8" transparent opacity={0.3} />
        </mesh>
      </group>
    </Float>
  )
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.2], fov: 45 }}
      dpr={[1, 1.5]} // Caps GPU load so it stays locked at 60fps
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      {/* Studio Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={2} color="#E0F2FE" />
      <pointLight position={[-4, -3, 2]} intensity={3} color="#00E5FF" />

      {/* Centerpiece 3D Object */}
      <HolographicCore />

      {/* Floating Magical Dust */}
      <Sparkles
        count={70}
        scale={10}
        size={2.2}
        speed={0.35}
        opacity={0.65}
        color="#38BDF8"
      />
    </Canvas>
  )
}