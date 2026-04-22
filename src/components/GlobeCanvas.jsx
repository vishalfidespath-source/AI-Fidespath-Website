import { useEffect, useRef } from 'react'

// scrollProgress: 0 = hero, 0→1 = explosion phase, 1 = fully exploded
export default function GlobeCanvas({ scrollProgress = 0 }) {
  const canvasRef = useRef(null)
  const frameRef  = useRef(null)
  const stateRef  = useRef({ rot: 0, progress: 0 })

  useEffect(() => {
    stateRef.current.progress = scrollProgress
  }, [scrollProgress])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    // ── Fibonacci sphere particles ──
    const N      = 3600
    const golden = Math.PI * (1 + Math.sqrt(5))
    const pts    = []

    for (let i = 0; i < N; i++) {
      const phi   = Math.acos(1 - (2 * (i + 0.5)) / N)
      const theta = golden * i

      const r = Math.random()
      let col
      if      (r < 0.48) col = [99,  179, 237]   // cyan-blue
      else if (r < 0.78) col = [159, 122, 234]   // purple
      else if (r < 0.92) col = [86,  207, 225]   // bright cyan
      else               col = [167, 139, 250]   // lavender

      // Each particle gets a unique explosion direction (outward from sphere surface)
      const ex = Math.sin(phi) * Math.cos(theta)
      const ey = Math.cos(phi)
      const ez = Math.sin(phi) * Math.sin(theta)

      // Random explosion speed multiplier per particle (creates organic spread)
      const speed = 0.6 + Math.random() * 1.8

      pts.push({
        phi, theta, col,
        sz:    0.5 + Math.random() * 1.8,
        br:    0.3  + Math.random() * 0.7,
        // explosion vector (normalised surface normal)
        ex, ey, ez,
        speed,
        // random delay so particles don't all explode at once
        delay: Math.random() * 0.35,
      })
    }

    // ── Resize ──
    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width  = canvas.offsetWidth  * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    // ── Draw frame ──
    function draw(rot) {
      const W  = canvas.offsetWidth
      const H  = canvas.offsetHeight
      ctx.clearRect(0, 0, W, H)

      const cx    = W / 2
      const cy    = H / 2
      const baseR = Math.min(W, H) * 0.43

      const prog = stateRef.current.progress   // 0→1

      // Project & sort
      const proj = pts.map(p => {
        // Per-particle explosion progress (staggered by delay)
        const pProg = Math.max(0, Math.min(1, (prog - p.delay) / (1 - p.delay + 0.001)))
        // Ease out cubic for smooth explosion
        const ease  = 1 - Math.pow(1 - pProg, 3)

        // Explosion distance: particles fly outward up to 2× radius
        const explodeDist = baseR * 2.2 * ease * p.speed

        const sinPhi = Math.sin(p.phi)
        const bx = baseR * sinPhi * Math.cos(p.theta + rot)
        const by = baseR * Math.cos(p.phi)
        const bz = baseR * sinPhi * Math.sin(p.theta + rot)

        // Final position = sphere position + explosion offset
        const x = bx + p.ex * explodeDist
        const y = by + p.ey * explodeDist
        const z = bz + p.ez * explodeDist

        return { ...p, px: cx + x, py: cy + y, z, pProg, ease }
      })

      proj.sort((a, b) => a.z - b.z)

      for (const p of proj) {
        const depth = (p.z + baseR * 3) / (baseR * 6)
        const alpha = p.br * (0.08 + depth * 0.92) * (1 - p.ease * 0.7)
        const size  = p.sz * (0.3 + depth * 0.8)

        if (alpha < 0.01) continue

        ctx.beginPath()
        ctx.arc(p.px, p.py, Math.max(0.3, size), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.col[0]},${p.col[1]},${p.col[2]},${alpha.toFixed(2)})`
        ctx.fill()
      }

      // Inner glow — fades as globe explodes
      const glowAlpha = Math.max(0, 0.08 * (1 - prog * 1.5))
      if (glowAlpha > 0) {
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, baseR * 0.5)
        g.addColorStop(0,   `rgba(99,179,237,${glowAlpha})`)
        g.addColorStop(0.6, `rgba(159,122,234,${glowAlpha * 0.5})`)
        g.addColorStop(1,   'rgba(0,0,0,0)')
        ctx.beginPath()
        ctx.arc(cx, cy, baseR * 0.5, 0, Math.PI * 2)
        ctx.fillStyle = g
        ctx.fill()
      }
    }

    const tick = () => {
      stateRef.current.rot += 0.0013
      draw(stateRef.current.rot)
      frameRef.current = requestAnimationFrame(tick)
    }
    tick()

    return () => { cancelAnimationFrame(frameRef.current); ro.disconnect() }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block' }}
      aria-hidden="true"
    />
  )
}
