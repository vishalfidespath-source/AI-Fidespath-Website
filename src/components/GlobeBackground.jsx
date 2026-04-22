import { useEffect, useRef } from 'react'
import './GlobeBackground.css'

export default function GlobeBackground() {
  const canvasRef = useRef(null)
  const frameRef = useRef(null)
  const rotationRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const R = 340          // globe radius
    const LAT_LINES = 12   // latitude rings
    const LON_LINES = 16   // longitude lines
    const DOTS = 180       // surface dots

    // Pre-generate random dot positions on sphere surface
    const dots = Array.from({ length: DOTS }, () => {
      const u = Math.random()
      const v = Math.random()
      const theta = 2 * Math.PI * u          // longitude
      const phi = Math.acos(2 * v - 1)       // latitude
      return { theta, phi }
    })

    function project(x, y, z, cx, cy) {
      // Simple orthographic projection with slight perspective
      const fov = 900
      const scale = fov / (fov + z)
      return {
        x: cx + x * scale,
        y: cy + y * scale,
        z,
        scale,
      }
    }

    function drawGlobe(rot) {
      const cx = canvas.width * 0.78   // position right side like Maze
      const cy = canvas.height * 0.48

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // ── Latitude rings ──
      for (let i = 1; i < LAT_LINES; i++) {
        const phi = (Math.PI * i) / LAT_LINES
        const r = R * Math.sin(phi)
        const yOff = R * Math.cos(phi)
        const segments = 80

        ctx.beginPath()
        let first = true
        for (let j = 0; j <= segments; j++) {
          const theta = (2 * Math.PI * j) / segments + rot
          const x = r * Math.cos(theta)
          const z = r * Math.sin(theta)
          const p = project(x, yOff, z, cx, cy)
          // fade back-facing segments
          const alpha = p.z > 0 ? 0.18 : 0.06
          if (first) {
            ctx.strokeStyle = `rgba(56, 104, 175, ${alpha})`
            ctx.moveTo(p.x, p.y)
            first = false
          } else {
            ctx.strokeStyle = `rgba(56, 104, 175, ${alpha})`
            ctx.lineTo(p.x, p.y)
          }
        }
        ctx.lineWidth = 0.8
        ctx.stroke()
      }

      // ── Longitude lines ──
      for (let i = 0; i < LON_LINES; i++) {
        const theta = (Math.PI * i) / LON_LINES + rot
        const segments = 80

        ctx.beginPath()
        let first = true
        for (let j = 0; j <= segments; j++) {
          const phi = (Math.PI * j) / segments
          const x = R * Math.sin(phi) * Math.cos(theta)
          const y = R * Math.cos(phi)
          const z = R * Math.sin(phi) * Math.sin(theta)
          const p = project(x, y, z, cx, cy)
          const alpha = p.z > 0 ? 0.18 : 0.06
          ctx.strokeStyle = `rgba(56, 104, 175, ${alpha})`
          if (first) { ctx.moveTo(p.x, p.y); first = false }
          else ctx.lineTo(p.x, p.y)
        }
        ctx.lineWidth = 0.8
        ctx.stroke()
      }

      // ── Surface dots ──
      for (const dot of dots) {
        const theta = dot.theta + rot
        const phi = dot.phi
        const x = R * Math.sin(phi) * Math.cos(theta)
        const y = R * Math.cos(phi)
        const z = R * Math.sin(phi) * Math.sin(theta)
        const p = project(x, y, z, cx, cy)

        if (p.z < -R * 0.1) continue  // skip deep back-face

        const alpha = p.z > 0 ? 0.55 : 0.12
        const size = p.z > 0 ? 1.8 * p.scale : 1.0 * p.scale

        ctx.beginPath()
        ctx.arc(p.x, p.y, Math.max(0.5, size), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(56, 104, 175, ${alpha})`
        ctx.fill()
      }

      // ── Outer glow ring ──
      const grad = ctx.createRadialGradient(cx, cy, R * 0.85, cx, cy, R * 1.15)
      grad.addColorStop(0, 'rgba(56, 104, 175, 0)')
      grad.addColorStop(0.5, 'rgba(56, 104, 175, 0.04)')
      grad.addColorStop(1, 'rgba(56, 104, 175, 0)')
      ctx.beginPath()
      ctx.arc(cx, cy, R * 1.1, 0, Math.PI * 2)
      ctx.fillStyle = grad
      ctx.fill()
    }

    const animate = () => {
      rotationRef.current += 0.0018   // slow rotation like Maze
      drawGlobe(rotationRef.current)
      frameRef.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="globe-bg"
      aria-hidden="true"
    />
  )
}
