"use client"

import { useEffect, useState } from "react"

export function SmokeEffect() {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    const createParticle = () => {
      const particle = {
        id: Math.random(),
        left: Math.random() * 100,
        size: Math.random() * 30 + 10,
        duration: Math.random() * 3 + 2,
        delay: Math.random() * 2,
      }
      return particle
    }

    const generateParticles = () => {
      const newParticles = Array.from({ length: 8 }, createParticle)
      setParticles(newParticles)
    }

    generateParticles()
    const interval = setInterval(generateParticles, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="smoke-particle smoke-animation"
          style={{
            left: `${particle.left}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
            bottom: "10%",
          }}
        />
      ))}
    </div>
  )
}
