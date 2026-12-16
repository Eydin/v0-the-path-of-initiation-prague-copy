import { useEffect, useState } from "react"

// Stay still until the browser's motion preference is known. Visitors can also
// start or pause the media independently of their system setting.
export function useAutoplay() {
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setPlaying(!preference.matches)
    sync()
    preference.addEventListener("change", sync)
    return () => preference.removeEventListener("change", sync)
  }, [])

  return [playing, setPlaying] as const
}
