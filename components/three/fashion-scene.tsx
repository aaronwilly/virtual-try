"use client"

import { useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { useSpring, animated, config } from "@react-spring/three"
import { Text, Environment, Float, MeshDistortMaterial, Sphere, Box, Cylinder } from "@react-three/drei"
import * as THREE from "three"

// Floating Fashion Item Component
function FashionItem({ position, color, shape = "box", ...props }: any) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  const { scale, rotation } = useSpring({
    scale: hovered ? 1.2 : 1,
    rotation: hovered ? [0, Math.PI, 0] : [0, 0, 0],
    config: config.wobbly,
  })

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.1
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      meshRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.5) * 0.1
    }
  })

  const ShapeComponent = shape === "sphere" ? Sphere : shape === "cylinder" ? Cylinder : Box

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={0.5}>
      <animated.mesh
        ref={meshRef}
        position={position}
        scale={scale}
        rotation={rotation}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        {...props}
      >
        <ShapeComponent
          args={shape === "sphere" ? [0.5, 32, 32] : shape === "cylinder" ? [0.3, 0.3, 1, 32] : [1, 1, 1]}
        >
          <MeshDistortMaterial
            color={color}
            attach="material"
            distort={0.3}
            speed={2}
            roughness={0.1}
            metalness={0.8}
          />
        </ShapeComponent>
      </animated.mesh>
    </Float>
  )
}

// Shopping Bag 3D Model
function ShoppingBag({ position, ...props }: any) {
  const meshRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  const { scale, position: springPosition } = useSpring({
    scale: hovered ? 1.1 : 1,
    position: hovered ? [position[0], position[1] + 0.2, position[2]] : position,
    config: config.gentle,
  })

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })

  return (
    <animated.group
      ref={meshRef}
      position={springPosition}
      scale={scale}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      {...props}
    >
      {/* Bag Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.2, 1.5, 0.8]} />
        <meshStandardMaterial color="#8B5CF6" roughness={0.2} metalness={0.1} />
      </mesh>

      {/* Bag Handles */}
      <mesh position={[-0.4, 0.8, 0]}>
        <torusGeometry args={[0.15, 0.05, 8, 16]} />
        <meshStandardMaterial color="#6D28D9" />
      </mesh>
      <mesh position={[0.4, 0.8, 0]}>
        <torusGeometry args={[0.15, 0.05, 8, 16]} />
        <meshStandardMaterial color="#6D28D9" />
      </mesh>

      {/* Logo */}
      <Text
        position={[0, 0, 0.41]}
        fontSize={0.2}
        color="white"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Geist-Bold.ttf"
      >
        OUTFYT
      </Text>
    </animated.group>
  )
}

// Floating Particles
function Particles() {
  const particlesRef = useRef<THREE.Points>(null)

  const particleCount = 50
  const positions = new Float32Array(particleCount * 3)

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20
  }

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={particleCount} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#EC4899" transparent opacity={0.6} />
    </points>
  )
}

// Mouse Tracking Camera
function CameraController() {
  const { camera, mouse } = useThree()

  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.x * 2, 0.02)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, mouse.y * 2, 0.02)
    camera.lookAt(0, 0, 0)
  })

  return null
}

// Main Scene Component
export default function FashionScene() {
  return (
    <div className="w-full h-[500px] relative">
      <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
        <CameraController />

        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#EC4899" />
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#8B5CF6" />

        {/* Environment */}
        <Environment preset="city" />

        {/* Fashion Items */}
        <FashionItem position={[-3, 2, 0]} color="#EC4899" shape="sphere" />
        <FashionItem position={[3, -1, -2]} color="#8B5CF6" shape="box" />
        <FashionItem position={[-2, -2, 1]} color="#06B6D4" shape="cylinder" />
        <FashionItem position={[2, 2, -1]} color="#F59E0B" shape="sphere" />
        <FashionItem position={[0, -3, 0]} color="#EF4444" shape="box" />

        {/* Shopping Bag */}
        <ShoppingBag position={[0, 0, 0]} />

        {/* Particles */}
        <Particles />

        {/* Floating geometric shapes */}
        <Float speed={2} rotationIntensity={2} floatIntensity={1}>
          <mesh position={[-4, 0, -3]}>
            <octahedronGeometry args={[0.3]} />
            <meshStandardMaterial color="#06B6D4" wireframe />
          </mesh>
        </Float>

        <Float speed={1.5} rotationIntensity={1.5} floatIntensity={0.8}>
          <mesh position={[4, 1, -2]}>
            <icosahedronGeometry args={[0.4]} />
            <meshStandardMaterial color="#F59E0B" transparent opacity={0.8} />
          </mesh>
        </Float>
      </Canvas>
    </div>
  )
}
