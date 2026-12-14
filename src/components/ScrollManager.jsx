import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Resets scroll between pages and honours in-page hash links, retrying briefly
 * for routes whose content mounts after the first paint.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!('scrollRestoration' in window.history)) return undefined
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => {
      window.history.scrollRestoration = previous
    }
  }, [])

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return undefined
    }

    const id = decodeURIComponent(hash.slice(1))
    let attempts = 0
    let frame = 0

    const findTarget = () => {
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ block: 'start' })
        return
      }
      if (attempts < 30) {
        attempts += 1
        frame = window.requestAnimationFrame(findTarget)
      }
    }

    frame = window.requestAnimationFrame(findTarget)
    return () => window.cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}
