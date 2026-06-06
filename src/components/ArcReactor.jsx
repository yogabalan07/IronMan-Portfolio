import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial, Environment, Float, Torus } from '@react-three/drei'
import * as THREE from 'three'

const ArcReactorCore = () => {
  const meshRef = useRef()
  const glowRef = useRef()
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 0.5
      meshRef.current.rotation.x = Math.sin(time * 0.3) * 0.3
    }
    if (glowRef.current && glowRef.current.material) {
      glowRef.current.material.emissiveIntensity = 0.5 + Math.sin(time * 4) * 0.3
    }
  })

  return (
    <group>
      {/* Outer ring */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <torusGeometry args={[1.2, 0.08, 64, 200]} />
        <meshStandardMaterial color="#ffd700" metalness={0.9} roughness={0.1} emissive="#ff6600" emissiveIntensity={0.5} />
      </mesh>
      
      {/* Inner glow sphere */}
      <mesh ref={glowRef} position={[0, 0, 0]}>
        <sphereGeometry args={[0.8, 64, 64]} />
        <MeshDistortMaterial
          color="#ff4444"
          metalness={0.9}
          roughness={0.2}
          emissive="#ff0000"
          emissiveIntensity={0.8}
          distort={0.3}
          speed={2}
        />
      </mesh>
      
      {/* Particles around reactor */}
      {[...Array(12)].map((_, i) => (
        <Float key={i} speed={2} rotationIntensity={1} floatIntensity={1}>
          <mesh position={[Math.cos(i * Math.PI * 2 / 12) * 1.5, Math.sin(i * Math.PI * 2 / 12) * 1.5, 0]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial color="#ffd700" emissive="#ffaa00" emissiveIntensity={1} />
          </mesh>
        </Float>
      ))}
      
      <Environment preset="night" />
    </group>
  )
}

const ArcReactor = () => {
  return (
    <div style={{ width: '150px', height: '150px', cursor: 'pointer', position: 'relative', zIndex: 20 }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <ArcReactorCore />
      </Canvas>
    </div>
  )
}

export default ArcReactor
