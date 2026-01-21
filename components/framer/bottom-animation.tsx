"use client"

import { motion, useScroll, useTransform, useInView } from "framer-motion"
import { useRef } from "react"
import { Sparkles, Zap, Heart, ShoppingBag, Camera, Shirt } from "lucide-react"

export default function BottomAnimation() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.3 })

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8])

  const icons = [
    { Icon: Sparkles, color: "text-purple-500", delay: 0 },
    { Icon: Zap, color: "text-yellow-500", delay: 0.1 },
    { Icon: Heart, color: "text-red-500", delay: 0.2 },
    { Icon: ShoppingBag, color: "text-blue-500", delay: 0.3 },
    { Icon: Camera, color: "text-green-500", delay: 0.4 },
    { Icon: Shirt, color: "text-pink-500", delay: 0.5 },
  ]

  return (
    <div
      ref={containerRef}
      className="relative h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_50%,transparent_75%)]" />
      </div>

      {/* Floating Icons */}
      {icons.map(({ Icon, color, delay }, index) => (
        <motion.div
          key={index}
          className={`absolute ${color}`}
          style={{
            left: `${15 + index * 12}%`,
            top: `${20 + (index % 2) * 30}%`,
          }}
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          animate={
            isInView
              ? {
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                  y: [0, -20, 0],
                }
              : {}
          }
          transition={{
            duration: 1,
            delay: delay,
            y: {
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            },
          }}
        >
          <Icon size={48} />
        </motion.div>
      ))}

      {/* Central Animation */}
      <div className="flex items-center justify-center h-full">
        <motion.div style={{ y, rotate, scale }} className="relative">
          {/* Main Circle */}
          <motion.div
            className="w-80 h-80 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 p-1"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 20,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          >
            <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
              <motion.div
                className="text-center text-white"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: 0.5 }}
              >
                <motion.div
                  className="text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                >
                  OUTFYT
                </motion.div>
                <motion.p
                  className="text-xl opacity-80"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 0.8 } : {}}
                  transition={{ duration: 1, delay: 1 }}
                >
                  The Future of Fashion
                </motion.p>
              </motion.div>
            </div>
          </motion.div>

          {/* Orbiting Elements */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
              style={{
                top: "50%",
                left: "50%",
                marginTop: "-8px",
                marginLeft: "-8px",
              }}
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 10 + i * 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
              transformTemplate={({ rotate }) => `rotate(${rotate}) translateX(200px) rotate(-${rotate})`}
            />
          ))}
        </motion.div>
      </div>

      {/* Bottom Wave Animation */}
      <motion.div
        className="absolute bottom-0 left-0 right-0"
        initial={{ y: 100 }}
        animate={isInView ? { y: 0 } : {}}
        transition={{ duration: 1.5, delay: 0.8 }}
      >
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-24 fill-current text-white">
          <motion.path
            d="M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z"
            animate={{
              d: [
                "M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z",
                "M0,60 C300,0 900,120 1200,60 L1200,120 L0,120 Z",
                "M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z",
              ],
            }}
            transition={{
              duration: 8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        </svg>
      </motion.div>

      {/* Particle Effects */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-white rounded-full opacity-30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Number.POSITIVE_INFINITY,
            delay: Math.random() * 2,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}
