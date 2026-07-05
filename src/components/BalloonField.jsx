import { useMemo } from 'react'

const COLORS = ['#FF9EC4', '#8FD4E8', '#FFD93D', '#A8E6B8', '#C9A8E8']
const BALLOON_COUNT = 14

export default function BalloonField() {
  const balloons = useMemo(() => {
    return Array.from({ length: BALLOON_COUNT }, (_, i) => {
      const size = 34 + Math.random() * 26
      const duration = 10 + Math.random() * 9
      return {
        id: i,
        color: COLORS[i % COLORS.length],
        left: Math.random() * 96,
        size,
        duration,
        delay: -Math.random() * duration,
      }
    })
  }, [])

  return (
    <div className="balloon-field">
      {balloons.map((b) => (
        <div
          key={b.id}
          className="balloon"
          style={{
            background: b.color,
            color: b.color,
            left: `${b.left}vw`,
            width: `${b.size}px`,
            height: `${b.size * 1.25}px`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
