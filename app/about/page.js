'use client'

import { useEffect, useRef } from 'react'
import FloatingOrbs from '../components/FloatingOrbs'

class LiquidGlass {
  constructor(canvas, el, opts = {}) {
    this.cv = canvas; this.el = el; this.ctx = canvas.getContext('2d')
    this.big = opts.big || false
    this.mx = 0; this.my = 0
    this.lx = canvas.width / 2; this.ly = canvas.height / 2
    this.vlx = 0; this.vly = 0
    this.inside = false; this.ripples = []; this.t = 0; this.running = true
    this.raf = requestAnimationFrame(this.loop.bind(this))
  }
  setMouse(x, y, inside) { this.mx = x; this.my = y; this.inside = inside }
  addRipple(x, y) {
    this.ripples.push({ x, y, r: 0, life: 1 })
    if (this.ripples.length > 5) this.ripples.shift()
  }
  loop() {
    if (!this.running) return
    this.t += 0.016
    const { cv, ctx } = this; const W = cv.width, H = cv.height, R = H / 2
    const tx = this.inside ? this.mx : W / 2, ty = this.inside ? this.my : H / 2
    this.vlx += (tx - this.lx) * (this.inside ? 0.14 : 0.08)
    this.vly += (ty - this.ly) * (this.inside ? 0.14 : 0.08)
    this.vlx *= 0.72; this.vly *= 0.72; this.lx += this.vlx; this.ly += this.vly
    ctx.clearRect(0, 0, W, H)
    const bx = this.lx, by = this.ly
    const dx = (bx - W / 2) / W * 2, dy = (by - H / 2) / H * 2
    const dist = Math.sqrt(dx * dx + dy * dy)
    this.ripples = this.ripples.filter(rp => rp.life > 0.02)
    this.ripples.forEach(rp => { rp.r += 2.8; rp.life *= 0.91 })
    const path = new Path2D(); path.roundRect(0, 0, W, H, R)
    ctx.save(); ctx.clip(path)
    ctx.fillStyle = `rgba(255,255,255,${this.inside ? 0.62 : 0.52})`; ctx.fill(path)
    const lg = ctx.createRadialGradient(bx, by, 0, bx, by, Math.max(W, H) * 0.9)
    lg.addColorStop(0, 'rgba(255,255,255,0.55)'); lg.addColorStop(0.3, 'rgba(210,230,255,0.22)'); lg.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = lg; ctx.fill(path)
    const sg = ctx.createLinearGradient(0, 0, 0, H * 0.42)
    sg.addColorStop(0, 'rgba(255,255,255,0.85)'); sg.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = sg; ctx.fill(path)
    const wobble = Math.sin(this.t * 1.1) * 0.012 + Math.cos(this.t * 0.7) * 0.008
    const specW = W * (0.55 + dist * 0.08), specH = H * (0.28 + dist * 0.04)
    const specX = W * (0.25 + dx * 0.15 + wobble), specY = H * (0.18 + dy * 0.08)
    const specPath = new Path2D()
    specPath.ellipse(specX + specW / 2, specY + specH / 2, specW / 2, specH / 2, wobble * 0.3, 0, Math.PI * 2)
    const specG = ctx.createRadialGradient(specX + specW * 0.35, specY + specH * 0.3, 0, specX + specW / 2, specY + specH / 2, Math.max(specW, specH) * 0.55)
    specG.addColorStop(0, 'rgba(255,255,255,0.92)'); specG.addColorStop(0.35, 'rgba(255,255,255,0.5)'); specG.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = specG; ctx.fill(specPath)
    this.ripples.forEach(rp => {
      const rg = ctx.createRadialGradient(rp.x, rp.y, rp.r * 0.3, rp.x, rp.y, rp.r)
      rg.addColorStop(0, 'rgba(255,255,255,0)'); rg.addColorStop(0.5, `rgba(255,255,255,${rp.life * 0.55})`); rg.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2); ctx.fill()
    })
    const ch = ctx.createRadialGradient(bx + dx * 4, by + dy * 2, 0, bx, by, W * 0.7)
    ch.addColorStop(0, `rgba(140,180,255,${dist * 0.12})`); ch.addColorStop(0.5, `rgba(180,140,255,${dist * 0.06})`); ch.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = ch; ctx.fill(path); ctx.restore()
    ctx.save(); ctx.clip(path)
    const bp = new Path2D(); bp.roundRect(0.75, 0.75, W - 1.5, H - 1.5, R - 0.75)
    const sg2 = ctx.createLinearGradient(0, 0, 0, H)
    sg2.addColorStop(0, 'rgba(255,255,255,0.9)'); sg2.addColorStop(1, 'rgba(200,220,255,0.2)')
    ctx.strokeStyle = sg2; ctx.lineWidth = 1.5; ctx.stroke(bp); ctx.restore()
    this.raf = requestAnimationFrame(this.loop.bind(this))
  }
  destroy() { this.running = false; cancelAnimationFrame(this.raf) }
}

function resizeCanvas(cv, el) {
  const r = el.getBoundingClientRect()
  cv.width = r.width; cv.height = r.height
}
function getLocalPos(el, ex, ey) {
  const r = el.getBoundingClientRect()
  return { x: ex - r.left, y: ey - r.top }
}
function isInside(el, ex, ey) {
  const r = el.getBoundingClientRect()
  return ex >= r.left && ex <= r.right && ey >= r.top && ey <= r.bottom
}

export default function About() {
  const btn1Ref = useRef(null)
  const btn2Ref = useRef(null)
  const cv1Ref = useRef(null)
  const cv2Ref = useRef(null)
  const navRef = useRef(null)
  const navCvRef = useRef(null)

  useEffect(() => {
    const buttons = [
      { pill: btn1Ref.current, cv: cv1Ref.current },
      { pill: btn2Ref.current, cv: cv2Ref.current },
    ]
    buttons.forEach(({ pill, cv }) => resizeCanvas(cv, pill))
    resizeCanvas(navCvRef.current, navRef.current)
    const onResize = () => {
      buttons.forEach(({ pill, cv }) => resizeCanvas(cv, pill))
      resizeCanvas(navCvRef.current, navRef.current)
    }
    window.addEventListener('resize', onResize)
    const glasses = buttons.map(({ pill, cv }) => new LiquidGlass(cv, pill))
    const navGlass = new LiquidGlass(navCvRef.current, navRef.current, { big: true })
    const onMouseMove = e => {
      const bg = document.getElementById('interactive-bg')
      bg.style.setProperty('--mouse-x', `${e.clientX}px`)
      bg.style.setProperty('--mouse-y', `${e.clientY}px`)
      buttons.forEach(({ pill }, i) => {
        glasses[i].setMouse(...Object.values(getLocalPos(pill, e.clientX, e.clientY)), isInside(pill, e.clientX, e.clientY))
      })
      navGlass.setMouse(...Object.values(getLocalPos(navRef.current, e.clientX, e.clientY)), isInside(navRef.current, e.clientX, e.clientY))
    }
    const onClick = e => {
      buttons.forEach(({ pill }, i) => {
        if (isInside(pill, e.clientX, e.clientY)) {
          const { x, y } = getLocalPos(pill, e.clientX, e.clientY)
          for (let j = 0; j < 3; j++) setTimeout(() => glasses[i].addRipple(x + (Math.random() - .5) * 16, y + (Math.random() - .5) * 10), j * 55)
        }
      })
      if (isInside(navRef.current, e.clientX, e.clientY)) {
        const { x, y } = getLocalPos(navRef.current, e.clientX, e.clientY)
        for (let j = 0; j < 4; j++) setTimeout(() => navGlass.addRipple(x + (Math.random() - .5) * 40, y + (Math.random() - .5) * 16), j * 70)
      }
    }
    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('click', onClick)
      window.removeEventListener('resize', onResize)
      glasses.forEach(g => g.destroy())
      navGlass.destroy()
    }
  }, [])

  return (
    <>
      <FloatingOrbs />
      <div className="fixed inset-0 pointer-events-none z-0" id="interactive-bg">
        <div className="absolute inset-0 grid-bg opacity-40"></div>
        <div className="absolute inset-0 mouse-glow"></div>
      </div>

      <nav className="fixed top-0 w-full z-50 bg-white/40 backdrop-blur-xl border-b border-white/20">
        <div className="flex justify-between items-center max-w-7xl mx-auto px-8 py-6">
          <a href="/" className="text-2xl font-black text-slate-900 font-manrope antialiased tracking-tight">
            Tailored Solutions
          </a>
          <div ref={navRef} className="flex items-center gap-4" style={{ position: 'relative', borderRadius: '100px', padding: '4px' }}>
            <canvas ref={navCvRef} style={{ position: 'absolute', inset: 0, borderRadius: '100px', pointerEvents: 'none', display: 'block' }} />
            <a href="/about" ref={btn1Ref} className="liquid-pill" style={{textDecoration:'none'}}>
              <canvas ref={cv1Ref} />
              <span>About Us</span>
            </a>
            <a href="/contact" ref={btn2Ref} className="liquid-pill" style={{textDecoration:'none'}}>
              <canvas ref={cv2Ref} />
              <span>Contact</span>
            </a>
          </div>
        </div>
      </nav>

      <main className="relative min-h-screen flex flex-col items-center px-6 pt-36 pb-20 z-10">
        <div className="max-w-4xl w-full space-y-20">

          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-white/40 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-xs font-bold tracking-widest text-on-surface-variant uppercase">Our Story</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Built for <span className="text-primary">Schools.</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
              We started Tailored Solutions because schools deserve technology that actually fits — not generic software forced into an educational setting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-10 rounded-3xl bg-white/60 border border-white shadow-sm backdrop-blur-md space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Our Mission</h2>
              <p className="text-slate-500 leading-relaxed">We partner with K-12 institutions to identify friction points — whether in safety, communication, or daily operations — and build solutions that fit seamlessly into how your school already works.</p>
            </div>
            <div className="p-10 rounded-3xl bg-white/60 border border-white shadow-sm backdrop-blur-md space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>diversity_3</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Our Team</h2>
              <p className="text-slate-500 leading-relaxed">Our team brings together backgrounds in education, software engineering, and security consulting. We have worked inside schools — we understand the challenges administrators and staff face every single day.</p>
            </div>
          </div>

          <div className="p-10 rounded-3xl bg-white/60 border border-white shadow-sm backdrop-blur-md space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Why Tailored Solutions?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: 'tune', title: 'Truly Custom', desc: 'No two schools are the same. Every engagement starts with listening, not a product pitch.' },
                { icon: 'speed', title: 'Fast to Deploy', desc: 'We move quickly. Most implementations are live within weeks, not months.' },
                { icon: 'handshake', title: 'Long-term Partners', desc: 'We stay involved after launch — iterating, improving, and growing with your school.' },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
                  </div>
                  <h3 className="font-bold text-slate-800">{title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center space-y-4">
            <p className="text-slate-500 font-medium">Ready to work together?</p>
            <a href="/contact">
              <button className="px-10 py-4 rounded-full bg-slate-900 text-white font-bold hover:bg-primary transition-all duration-300 text-base">
                Get in Touch
              </button>
            </a>
          </div>

        </div>
      </main>

      <footer className="w-full py-12 bg-white/40 border-t border-slate-200/50 backdrop-blur-md font-manrope text-sm flex flex-col items-center px-12 relative z-10">
        <div className="font-bold text-slate-900 mb-6">Tailored Solutions</div>
        <div className="flex gap-8 items-center justify-center mb-8">
          <a className="text-slate-500 hover:text-primary transition-colors font-medium" href="/privacy" onClick={e => { e.stopPropagation(); window.location.href='/privacy' }}>Privacy Policy</a>
          <a className="text-slate-500 hover:text-primary transition-colors font-medium" href="/terms" onClick={e => { e.stopPropagation(); window.location.href='/terms' }}>Terms of Service</a>
        </div>
        <div className="text-slate-400 font-medium">© 2024 Tailored Solutions.</div>
      </footer>
    </>
  )
}
