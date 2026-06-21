import { lazy, Suspense, useEffect, useRef, useState } from 'react'

const Grainient = lazy(() => import('./Grainient'))

export default function LazyGrainient(props) {
  const wrapperRef = useRef(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper) return undefined

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    const lowMemory = navigator.deviceMemory && navigator.deviceMemory <= 4

    if (prefersReducedMotion || coarsePointer || lowMemory) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setShouldLoad(true)
        observer.disconnect()
      },
      { rootMargin: '360px 0px' },
    )

    observer.observe(wrapper)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={wrapperRef} className="after-hero-grainient-shell">
      {shouldLoad && (
        <Suspense fallback={null}>
          <Grainient {...props} />
        </Suspense>
      )}
    </div>
  )
}
