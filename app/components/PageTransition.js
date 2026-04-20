'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

export default function PageTransition({ children }) {
  const ref = useRef(null)
  const pathname = usePathname()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(18px)'
    const t = setTimeout(() => {
      el.style.transition = 'opacity 0.55s cubic-bezier(0.22,1,0.36,1), transform 0.55s cubic-bezier(0.22,1,0.36,1)'
      el.style.opacity = '1'
      el.style.transform = 'translateY(0px)'
      el.addEventListener('transitionend', () => {
        el.style.transform = ''
        el.style.transition = ''
      }, { once: true })
    }, 30)
    return () => clearTimeout(t)
  }, [pathname])

  return <div ref={ref}>{children}</div>
}
