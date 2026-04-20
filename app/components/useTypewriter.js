'use client'

import { useState, useEffect } from 'react'

export default function useTypewriter(text, speed = 55, startDelay = 300) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (startDelay === 99999) return
    setDisplayed('')
    setDone(false)
    let i = 0
    const delay = setTimeout(() => {
      const interval = setInterval(() => {
        i++
        setDisplayed(text.slice(0, i))
        if (i >= text.length) { clearInterval(interval); setDone(true) }
      }, speed)
      return () => clearInterval(interval)
    }, startDelay)
    return () => clearTimeout(delay)
  }, [text, startDelay])

  return { displayed, done }
}
