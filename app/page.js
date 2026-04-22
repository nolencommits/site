'use client'

import { useEffect, useRef, useState } from 'react'
import FloatingOrbs from './components/FloatingOrbs'
import useTypewriter from './components/useTypewriter'
import useScrollReveal from './components/useScrollReveal'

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

export default function Home() {
  const btn1Ref = useRef(null)
  const btn2Ref = useRef(null)
  const cv1Ref = useRef(null)
  const cv2Ref = useRef(null)
  const navRef = useRef(null)
  const navCvRef = useRef(null)
  const { displayed: line1, done: line1Done } = useTypewriter('Future-Proofing', 60, 400)
  const [line2Start, setLine2Start] = useState(99999)
  useEffect(() => { if (line1Done) setLine2Start(120) }, [line1Done])
  const { displayed: line2 } = useTypewriter('Schools.', 80, line2Start)
  const cards = useScrollReveal(0.1)
  const email = useScrollReveal(0.1)
  const scrollSectionRef = useRef(null)
  const [scrollProg, setScrollProg] = useState(0)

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

  useEffect(() => {
    const handleScroll = () => {
      if (!scrollSectionRef.current) return
      const el = scrollSectionRef.current
      const rect = el.getBoundingClientRect()
      const totalScrollable = el.offsetHeight - window.innerHeight
      const progress = Math.max(0, Math.min(1, -rect.top / totalScrollable))
      setScrollProg(progress)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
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
          <div className="text-2xl font-black text-slate-900 font-manrope antialiased tracking-tight">
            Orbyss
          </div>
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

      <main className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-36 pb-12 z-10">
        <div className="max-w-4xl w-full text-center space-y-12">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-outline-variant/20 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary-container animate-pulse"></span>
              <span className="text-xs font-bold tracking-widest text-on-surface-variant uppercase">Coming Soon</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-on-surface leading-[1.1] min-h-[1.1em]">
              {line1}<br />
              <span className="text-primary">{line2}<span className={`inline-block w-[3px] h-[0.85em] bg-primary align-middle ml-1 ${line2 === 'Schools.' ? 'animate-pulse' : 'animate-pulse'}`} style={{marginBottom:'0.05em'}}></span></span>
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto leading-relaxed font-medium">
              We collaborate with schools to solve challenges in safety, communication, and campus flow.
            </p>
          </div>

<div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <div className="group" style={{perspective:'1000px',cursor:'pointer'}}>
              <div className="relative w-full transition-all duration-700 flip-card-inner" style={{transformStyle:'preserve-3d',height:'260px'}}>
                <div className="absolute inset-0 p-8 rounded-3xl bg-white/60 border border-white shadow-sm flex flex-col" style={{backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden'}}>
                  <div className="w-14 h-14 rounded-2xl bg-secondary-container/50 flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-primary text-3xl" style={{fontVariationSettings:"'FILL' 1"}}>security</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Safety</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">Streamlining secure campus entry and real-time monitoring protocols.</p>
                </div>
                <div className="absolute inset-0 p-8 rounded-3xl flex flex-col justify-center" style={{backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden',position:'relative',overflow:'hidden',transform:'rotateY(180deg)',background:'linear-gradient(135deg, rgba(255,255,255,0.72) 0%, rgba(220,235,255,0.45) 50%, rgba(255,255,255,0.60) 100%)',backdropFilter:'blur(32px) saturate(2.2) brightness(1.08)',WebkitBackdropFilter:'blur(32px) saturate(2.2) brightness(1.08)',border:'1.5px solid rgba(255,255,255,0.95)',boxShadow:'inset 0 1.5px 0 rgba(255,255,255,1),inset 0 -1px 0 rgba(180,200,255,0.15),inset 1px 0 0 rgba(255,255,255,0.8),inset -1px 0 0 rgba(255,255,255,0.5),0 20px 60px rgba(100,130,200,0.18),0 4px 16px rgba(0,0,0,0.06)'}}>
                  <h3 className="text-xl font-bold mb-3 text-slate-800">Safety</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">We implement visitor management systems, ID scanning, lockdown protocols, and real-time alert infrastructure so your staff always knows who is on campus and can act instantly in any situation.</p>
                </div>
              </div>
            </div>
            <div className="group" style={{perspective:'1000px',cursor:'pointer'}}>
              <div className="relative w-full transition-all duration-700 flip-card-inner" style={{transformStyle:'preserve-3d',height:'260px'}}>
                <div className="absolute inset-0 p-8 rounded-3xl bg-white/60 border border-white shadow-sm flex flex-col" style={{backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden'}}>
                  <div className="w-14 h-14 rounded-2xl bg-primary-fixed/50 flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-primary text-3xl" style={{fontVariationSettings:"'FILL' 1"}}>chat_bubble</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Communication</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">Bridge gaps between administrators, staff, and parent communities.</p>
                </div>
                <div className="absolute inset-0 p-8 rounded-3xl flex flex-col justify-center" style={{backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden',position:'relative',overflow:'hidden',transform:'rotateY(180deg)',background:'linear-gradient(135deg, rgba(255,255,255,0.72) 0%, rgba(220,235,255,0.45) 50%, rgba(255,255,255,0.60) 100%)',backdropFilter:'blur(32px) saturate(2.2) brightness(1.08)',WebkitBackdropFilter:'blur(32px) saturate(2.2) brightness(1.08)',border:'1.5px solid rgba(255,255,255,0.95)',boxShadow:'inset 0 1.5px 0 rgba(255,255,255,1),inset 0 -1px 0 rgba(180,200,255,0.15),inset 1px 0 0 rgba(255,255,255,0.8),inset -1px 0 0 rgba(255,255,255,0.5),0 20px 60px rgba(100,130,200,0.18),0 4px 16px rgba(0,0,0,0.06)'}}>
                  <h3 className="text-xl font-bold mb-3 text-slate-800">Communication</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">From mass notification systems to parent portals and staff messaging tools, we unify every communication channel so critical information reaches the right people at the right time — every time.</p>
                </div>
              </div>
            </div>
            <div className="group" style={{perspective:'1000px',cursor:'pointer'}}>
              <div className="relative w-full transition-all duration-700 flip-card-inner" style={{transformStyle:'preserve-3d',height:'260px'}}>
                <div className="absolute inset-0 p-8 rounded-3xl bg-white/60 border border-white shadow-sm flex flex-col" style={{backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden'}}>
                  <div className="w-14 h-14 rounded-2xl bg-secondary-fixed/50 flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-primary text-3xl" style={{fontVariationSettings:"'FILL' 1"}}>flowsheet</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Campus Flow</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">Optimizing physical and digital movement across educational spaces.</p>
                </div>
                <div className="absolute inset-0 p-8 rounded-3xl flex flex-col justify-center" style={{backfaceVisibility:'hidden',WebkitBackfaceVisibility:'hidden',position:'relative',overflow:'hidden',transform:'rotateY(180deg)',background:'linear-gradient(135deg, rgba(255,255,255,0.72) 0%, rgba(220,235,255,0.45) 50%, rgba(255,255,255,0.60) 100%)',backdropFilter:'blur(32px) saturate(2.2) brightness(1.08)',WebkitBackdropFilter:'blur(32px) saturate(2.2) brightness(1.08)',border:'1.5px solid rgba(255,255,255,0.95)',boxShadow:'inset 0 1.5px 0 rgba(255,255,255,1),inset 0 -1px 0 rgba(180,200,255,0.15),inset 1px 0 0 rgba(255,255,255,0.8),inset -1px 0 0 rgba(255,255,255,0.5),0 20px 60px rgba(100,130,200,0.18),0 4px 16px rgba(0,0,0,0.06)'}}>
                  <h3 className="text-xl font-bold mb-3 text-slate-800">Campus Flow</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">We map and redesign how students, staff, and visitors move through your campus — reducing congestion, improving supervision coverage, and integrating digital check-in systems that keep everything running smoothly.</p>
                </div>
              </div>
            </div>
          </div>

          <div ref={email.ref} className={`pt-8 transition-all duration-700 delay-200 ${email.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex flex-col md:flex-row items-center gap-2 p-2 rounded-full bg-white/80 border border-white shadow-lg max-w-lg mx-auto backdrop-blur-md transition-all duration-300 ease-out hover:scale-105 hover:shadow-2xl hover:shadow-primary/10">
              <input className="w-full bg-transparent border-none focus:ring-0 px-6 py-3 text-on-surface placeholder:text-on-surface-variant/50 font-medium" placeholder="Enter your email for updates" type="email" />
              <button className="w-full md:w-auto whitespace-nowrap bg-on-background text-white px-8 py-3 rounded-full font-bold hover:bg-primary transition-all duration-300">
                Stay Updated
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Scroll-driven admin panel reveal */}
      <div ref={scrollSectionRef} style={{ height: '320vh' }} className="relative z-10">
        <div className="sticky top-0 h-screen flex flex-col items-center" style={{ paddingTop: '88px', paddingBottom: '32px' }}>

          {/* White bg fade */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: '#f8faff', opacity: Math.min(1, scrollProg / 0.18) }} />

          {/* Glow bloom behind screen */}
          <div className="absolute inset-0 pointer-events-none z-0" style={{
            background: `radial-gradient(ellipse 70% 50% at 50% 62%, rgba(99,102,241,${Math.min(0.18, scrollProg * 0.22)}) 0%, rgba(59,130,246,${Math.min(0.10, scrollProg * 0.13)}) 45%, transparent 75%)`,
          }} />

          {/* Header — stacked above screen mock */}
          <div className="relative z-20 text-center px-6 w-full flex-shrink-0" style={{
            paddingTop: '56px',
            opacity: Math.min(1, scrollProg / 0.18),
            transform: `translateY(${Math.max(0, (1 - scrollProg / 0.18) * 20)}px)`,
          }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 border border-red-100 mb-3">
              <span className="material-symbols-outlined text-red-500 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>crisis_alert</span>
              <span className="text-xs font-bold text-red-600 uppercase tracking-widest">One of many systems</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">Our Emergency Management System</h2>
          </div>

          {/* Screen mock — below header */}
          <div className="relative z-10 w-full max-w-4xl px-6 flex-shrink-0" style={{
            marginTop: '24px',
            maxHeight: 'calc(100vh - 480px)',
            overflow: 'hidden',
            transform: `perspective(700px) rotateX(${Math.max(0, (1 - scrollProg / 0.82) * 76)}deg) scale(${0.28 + Math.min(scrollProg / 0.82, 1) * 0.58})`,
            opacity: Math.min(1, scrollProg / 0.06),
            transformOrigin: 'center 30%',
            willChange: 'transform',
            filter: `drop-shadow(0 ${30 + (1 - Math.min(scrollProg / 0.82, 1)) * 40}px ${60 + (1 - Math.min(scrollProg / 0.82, 1)) * 40}px rgba(99,102,241,${0.08 + (1 - Math.min(scrollProg / 0.82, 1)) * 0.18}))`,
          }}>
            <div className="rounded-3xl overflow-hidden" style={{
              background: 'rgba(255,255,255,0.95)',
              border: '1px solid rgba(226,232,240,0.9)',
              boxShadow: '0 40px 80px -20px rgba(0,0,0,0.18), 0 8px 24px -4px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,1)',
            }}>
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-50/80 border-b border-slate-100">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="px-3 py-1 rounded-md bg-white border border-slate-200 text-xs text-slate-400 font-medium">portal.orbyss.one</div>
                </div>
              </div>
              <div className="p-4 space-y-3 pointer-events-none select-none">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500 shadow-lg shadow-red-200">
                    <span className="material-symbols-outlined text-white text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>crisis_alert</span>
                    <span className="text-xs font-black text-white tracking-wide">Initiate Lockdown</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Lincoln High School</span>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-50 border border-sky-200">
                      <span className="material-symbols-outlined text-sky-500 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                      <span className="text-xs font-black text-sky-600">Admin Override</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Active Visitors', value: '12', icon: 'person' },
                    { label: 'Open Alerts', value: '0', icon: 'notifications' },
                    { label: 'Staff On Site', value: '68', icon: 'groups' },
                  ].map(c => (
                    <div key={c.label} className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="material-symbols-outlined text-slate-400 text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>{c.icon}</span>
                        <span className="w-2 h-2 rounded-full bg-green-400"></span>
                      </div>
                      <div className="text-xl font-black text-slate-800">{c.value}</div>
                      <div className="text-xs text-slate-500 font-medium mt-0.5">{c.label}</div>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Recent Activity</div>
                  {[
                    { time: '8:42 AM', text: 'Visitor John Smith checked in', dot: 'bg-green-400' },
                    { time: '8:31 AM', text: 'Staff alert sent — all departments', dot: 'bg-sky-400' },
                    { time: '8:15 AM', text: 'Door sensor B-12 went offline', dot: 'bg-yellow-400' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 py-1.5 border-b border-slate-100 last:border-0">
                      <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${item.dot}`}></span>
                      <div>
                        <div className="text-xs font-semibold text-slate-700">{item.text}</div>
                        <div className="text-xs text-slate-400">{item.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* CTA — below screen mock */}
          <div className="relative z-30 w-full flex-shrink-0 text-center px-6 pt-6" style={{
            opacity: Math.max(0, (scrollProg - 0.7) / 0.12),
            transform: `translateY(${Math.max(0, (1 - (scrollProg - 0.7) / 0.12)) * 16}px)`,
            pointerEvents: scrollProg > 0.75 ? 'auto' : 'none',
          }}>
            <p className="text-sm font-semibold text-slate-400 mb-4">This is just one of our systems — explore it with a guided walkthrough.</p>
            <a href="/tutorial" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-slate-900 text-white font-bold hover:bg-indigo-600 transition-all duration-300 hover:scale-105 shadow-lg shadow-slate-900/20">
              Try the Emergency Management Tutorial
              <span className="material-symbols-outlined text-base leading-none" style={{ verticalAlign: 'middle' }}>arrow_forward</span>
            </a>
          </div>

        </div>
      </div>

      <footer className="w-full py-12 bg-white/40 border-t border-slate-200/50 backdrop-blur-md font-manrope text-sm flex flex-col items-center px-12 relative z-10">
        <div className="font-bold text-slate-900 mb-6">Orbyss</div>
        <div className="flex gap-8 items-center justify-center mb-8">
          <a className="text-slate-500 hover:text-primary transition-colors font-medium" href="/privacy" onClick={e => { e.stopPropagation(); window.location.href='/privacy' }}>Privacy Policy</a>
          <a className="text-slate-500 hover:text-primary transition-colors font-medium" href="/terms" onClick={e => { e.stopPropagation(); window.location.href='/terms' }}>Terms of Service</a>
        </div>
        <div className="text-slate-400 font-medium">© 2024 Orbyss.</div>
      </footer>
    </>
  )
}
