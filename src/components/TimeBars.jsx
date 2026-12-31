import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../hooks/useLanguage.js'

/**
 * Compares how long a routine took before and after a project, on one scale.
 * `time.ratio` is after ÷ before. When it is null the remainder is too small to
 * draw (seconds against hours), so the bar becomes a thin mark.
 */
export default function TimeBars({ time }) {
  const { t, localize } = useLanguage()
  const ref = useRef(null)
  const [isSeen, setIsSeen] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsSeen(true)
          observer.disconnect()
        }
      },
      { threshold: 0.6 }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  if (time.saved) {
    return (
      <p className="time-saved">
        <strong>{localize(time.saved)}</strong> {localize(time.scope)}
      </p>
    )
  }

  return (
    <div ref={ref} className={isSeen ? 'time-bars is-seen' : 'time-bars'}>
      <p className="time-bars__before">
        <span className="visually-hidden">{t('projects.before')} </span>
        {localize(time.before)}
      </p>
      <p className="time-bars__after">
        <span
          className="time-bars__rest"
          style={{ '--rest': time.ratio ? `${time.ratio * 100}%` : '4px' }}
          aria-hidden="true"
        />
        <span className="visually-hidden">{t('projects.after')} </span>
        <strong>{localize(time.after)}</strong>
      </p>
    </div>
  )
}
