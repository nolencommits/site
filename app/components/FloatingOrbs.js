'use client'

import { useEffect, useRef } from 'react'

export default function FloatingOrbs() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let W, H, mouse = { x: -999, y: -999 }, raf

    const orbs = [
      { x: 0.15, y: 0.25, r: 120, vx: 0.12, vy: 0.08, hue: 210 },
      { x: 0.75, y: 0.15, r: 90,  vx: -0.09, vy: 0.11, hue: 260 },
      { x: 0.55, y: 0.7,  r: 140, vx: 0.07,  vy: -0.1, hue: 190 },
      { x: 0.85, y: 0.6,  r: 80,  vx: -0.13, vy: -0.07, hue: 230 },
      { x: 0.3,  y: 0.8,  r: 100, vx: 0.1,   vy: 0.06, hue: 280 },
    ].map(o => ({ ...o, px: 0, py: 0, lx: 0, ly: 0, vlx: 0, vly: 0 }))

    function resize() {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
      orbs.forEach(o => {
        if (!o.px) { o.px = o.x * W; o.py = o.y * H; o.lx = o.px; o.ly = o.py }
      })
    }

    function drawOrb(o) {
      const x = o.lx, y = o.ly, r = o.r

      // outer glow
      const glow = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 1.6)
      glow.addColorStop(0, `hsla(${o.hue},80%,75%,0.12)`)
      glow.addColorStop(1, `hsla(${o.hue},80%,75%,0)`)
      ctx.beginPath(); ctx.arc(x, y, r * 1.6, 0, Math.PI * 2)
      ctx.fillStyle = glow; ctx.fill()

      // glass body
      const body = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, r * 0.05, x, y, r)
      body.addColorStop(0, `hsla(${o.hue},60%,95%,0.55)`)
      body.addColorStop(0.4, `hsla(${o.hue},50%,85%,0.25)`)
      body.addColorStop(0.8, `hsla(${o.hue},60%,80%,0.12)`)
      body.addColorStop(1, `hsla(${o.hue},60%,75%,0.06)`)
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fillStyle = body; ctx.fill()

      // top specular
      const spec = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, 0, x - r * 0.1, y - r * 0.2, r * 0.55)
      spec.addColorStop(0, 'rgba(255,255,255,0.9)')
      spec.addColorStop(0.4, 'rgba(255,255,255,0.35)')
      spec.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fillStyle = spec; ctx.fill()

      // rim light
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.strokeStyle = `hsla(${o.hue},60%,90%,0.5)`
      ctx.lineWidth = 1.5; ctx.stroke()

      // bottom reflection
      const refl = ctx.createRadialGradient(x + r * 0.2, y + r * 0.55, 0, x + r * 0.1, y + r * 0.4, r * 0.4)
      refl.addColorStop(0, `hsla(${o.hue},70%,90%,0.3)`)
      refl.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fillStyle = refl; ctx.fill()
    }

    function loop() {
      ctx.clearRect(0, 0, W, H)

      orbs.forEach(o => {
        // drift
        o.px += o.vx
        o.py += o.vy

        // bounce
        if (o.px < o.r) { o.px = o.r; o.vx *= -1 }
        if (o.px > W - o.r) { o.px = W - o.r; o.vx *= -1 }
        if (o.py < o.r) { o.py = o.r; o.vy *= -1 }
        if (o.py > H - o.r) { o.py = H - o.r; o.vy *= -1 }

        // mouse repulsion
        const mdx = o.px - mouse.x
        const mdy = o.py - mouse.y
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy)
        const repulse = 180
        if (mdist < repulse) {
          const force = (repulse - mdist) / repulse
          o.px += (mdx / mdist) * force * 3.5
          o.py += (mdy / mdist) * force * 3.5
        }

        // spring to display pos
        o.vlx += (o.px - o.lx) * 0.06
        o.vly += (o.py - o.ly) * 0.06
        o.vlx *= 0.78; o.vly *= 0.78
        o.lx += o.vlx; o.ly += o.vly

        drawOrb(o)
      })

      raf = requestAnimationFrame(loop)
    }

    const onMouse = e => { mouse.x = e.clientX; mouse.y = e.clientY }
    const onTouch = e => { mouse.x = e.touches[0].clientX; mouse.y = e.touches[0].clientY }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouse)
    window.addEventListener('touchmove', onTouch, { passive: true })
    loop()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('touchmove', onTouch)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ width: '100%', height: '100%' }}
    />
  )
}
