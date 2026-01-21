"use client"

import { useRef, useState, Suspense } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { useSpring, animated, config } from "@react-spring/three"
import { Text, Environment, Float } from "@react-three/drei"
import * as THREE from "three"

// Error Boundary Component
function ErrorFallback() {
  return (
    <div className="w-full h-[600px] flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 rounded-2xl">
      <div className="text-center">
        <div className="text-6xl mb-4">👗</div>
        <h3 className="text-xl font-semibold mb-2">3D Fashion Experience</h3>
        <p className="text-gray-600">Interactive showcase temporarily unavailable</p>
      </div>
    </div>
  )
}

// T-Shirt 3D Model with error handling
function TShirt({ position, ...props }: any) {
  const meshRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  const { scale, rotation } = useSpring({
    scale: hovered ? 1.2 : 1,
    rotation: hovered ? [0, Math.PI, 0] : [0, 0, 0],
    config: config.wobbly,
  })

  useFrame((state) => {
    if (meshRef.current) {
      try {
        meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.1
        meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
      } catch (error) {
        console.warn("Animation error:", error)
      }
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.3}>
      <animated.group
        ref={meshRef}
        position={position}
        scale={scale}
        rotation={rotation}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        {...props}
      >
        {/* T-Shirt Body */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.2, 1.5, 0.1]} />
          <meshStandardMaterial color="#FF6B6B" roughness={0.3} />
        </mesh>
        {/* Sleeves */}
        <mesh position={[-0.8, 0.3, 0]}>
          <boxGeometry args={[0.4, 0.8, 0.1]} />
          <meshStandardMaterial color="#FF6B6B" roughness={0.3} />
        </mesh>
        <mesh position={[0.8, 0.3, 0]}>
          <boxGeometry args={[0.4, 0.8, 0.1]} />
          <meshStandardMaterial color="#FF6B6B" roughness={0.3} />
        </mesh>
        {/* Collar */}
        <mesh position={[0, 0.7, 0.05]}>
          <boxGeometry args={[0.6, 0.2, 0.05]} />
          <meshStandardMaterial color="#FF5252" />
        </mesh>
        <Suspense fallback={null}>
          <Text
            position={[0, 0, 0.06]}
            fontSize={0.15}
            color="white"
            anchorX="center"
            anchorY="middle"
            font="/fonts/Geist-Bold.ttf"
          >
            T-SHIRT
          </Text>
        </Suspense>
      </animated.group>
    </Float>
  )
}

// Simplified Beautiful Girl Model
function BeautifulGirl({ position, ...props }: any) {
  const meshRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  const { scale } = useSpring({
    scale: hovered ? 1.05 : 1,
    config: config.gentle,
  })

  useFrame((state) => {
    if (meshRef.current) {
      try {
        meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
        meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.05
      } catch (error) {
        console.warn("Animation error:", error)
      }
    }
  })

  return (
    <animated.group
      ref={meshRef}
      position={position}
      scale={scale}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      {...props}
    >
      {/* Head */}
      <mesh position={[0, 1.8, 0]}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial color="#FDBCB4" roughness={0.3} />
      </mesh>

      {/* Hair */}
      <mesh position={[0, 2, -0.1]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#8B4513" roughness={0.8} />
      </mesh>

      {/* Body */}
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.3, 0.25, 1.2, 8]} />
        <meshStandardMaterial color="#E8E8E8" roughness={0.2} />
      </mesh>

      {/* Arms */}
      <mesh position={[-0.4, 1.2, 0]} rotation={[0, 0, 0.3]}>
        <cylinderGeometry args={[0.08, 0.08, 0.8, 8]} />
        <meshStandardMaterial color="#FDBCB4" roughness={0.3} />
      </mesh>
      <mesh position={[0.4, 1.2, 0]} rotation={[0, 0, -0.3]}>
        <cylinderGeometry args={[0.08, 0.08, 0.8, 8]} />
        <meshStandardMaterial color="#FDBCB4" roughness={0.3} />
      </mesh>

      {/* Legs */}
      <mesh position={[-0.15, -0.3, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 1, 8]} />
        <meshStandardMaterial color="#FDBCB4" roughness={0.3} />
      </mesh>
      <mesh position={[0.15, -0.3, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 1, 8]} />
        <meshStandardMaterial color="#FDBCB4" roughness={0.3} />
      </mesh>

      {/* Dress */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.4, 0.3, 1, 8]} />
        <meshStandardMaterial color="#FF69B4" roughness={0.1} />
      </mesh>

      {/* Face Features */}
      <mesh position={[-0.08, 1.85, 0.2]}>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshStandardMaterial color="#000" />
      </mesh>
      <mesh position={[0.08, 1.85, 0.2]}>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshStandardMaterial color="#000" />
      </mesh>

      {/* Floating Text */}
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.1}>
        <Suspense fallback={null}>
          <Text
            position={[0, 2.5, 0]}
            fontSize={0.2}
            color="#FF69B4"
            anchorX="center"
            anchorY="middle"
            font="/fonts/Geist-Bold.ttf"
          >
            FASHION MODEL
          </Text>
        </Suspense>
      </Float>
    </animated.group>
  )
}

// Mouse Tracking Camera with error handling
function CameraController() {
  const { camera, mouse } = useThree()

  useFrame(() => {
    try {
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.x * 1, 0.02)
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, mouse.y * 1, 0.02)
      camera.lookAt(0, 0, 0)
    } catch (error) {
      console.warn("Camera controller error:", error)
    }
  })

  return null
}

// Main Fashion Showcase Component with error boundary
export default function FashionShowcase() {
  return (
    <div className="w-full h-[600px] relative bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 rounded-2xl overflow-hidden">
      <Suspense fallback={<ErrorFallback />}>
        <Canvas
          camera={{ position: [0, 0, 10], fov: 75 }}
          onError={(error) => {
            console.error("Canvas error:", error)
          }}
        >
          <CameraController />

          {/* Lighting Setup */}
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 10, 5]} intensity={1.2} />
          <pointLight position={[-10, -10, -10]} intensity={0.8} color="#FF69B4" />
          <pointLight position={[10, 10, 10]} intensity={0.8} color="#8B5CF6" />

          {/* Environment */}
          <Suspense fallback={null}>
            <Environment preset="studio" />
          </Suspense>

          {/* Central Beautiful Girl */}
          <BeautifulGirl position={[0, 0, 0]} />

          {/* Fashion Items Floating Around */}
          <TShirt position={[-4, 2, -1]} />
          <TShirt position={[4, 1, -2]} />
          <TShirt position={[-3, -2, 1]} />

          {/* Floating Fashion Icons */}
          <Float speed={1.5} rotationIntensity={1} floatIntensity={0.5}>
            <mesh position={[-5, 0, -3]}>
              <torusGeometry args={[0.3, 0.1, 8, 16]} />
              <meshStandardMaterial color="#FFD93D" metalness={0.8} roughness={0.2} />
            </mesh>
          </Float>

          <Float speed={2} rotationIntensity={1.5} floatIntensity={0.8}>
            <mesh position={[5, 2, -2]}>
              <octahedronGeometry args={[0.4]} />
              <meshStandardMaterial color="#FF69B4" transparent opacity={0.8} />
            </mesh>
          </Float>
        </Canvas>
      </Suspense>

      {/* Overlay Text */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center">
        <p className="text-gray-600 text-sm bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full">
          Hover over items to interact • Drag to explore
        </p>
      </div>
    </div>
  )
}
