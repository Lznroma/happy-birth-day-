import { useRef } from 'react'
import confetti from 'canvas-confetti'
import useReveal from '../hooks/useReveal'

const COLORS = ['#FF9EC4', '#8FD4E8', '#FFD93D', '#A8E6B8', '#C9A8E8']
const NOTES = [
  "Oydinajon, 2 yoshing muborak bo'lsin! 🎂",
  'Kulgi va baxt bilan to\'la yil bo\'lsin! 🌸',
  "Har kuning bayram bo'lsin, jonim qizim! 🎈",
]

export default function Celebrate() {
  const ref = useReveal()
  const noteIndex = useRef(0)
  const noteRef = useRef(null)

  const handleClick = () => {
    const duration = 2200
    const end = Date.now() + duration

    ;(function frame() {
      confetti({ particleCount: 6, angle: 60, spread: 65, origin: { x: 0 }, colors: COLORS })
      confetti({ particleCount: 6, angle: 120, spread: 65, origin: { x: 1 }, colors: COLORS })
      if (Date.now() < end) requestAnimationFrame(frame)
    })()

    confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 }, colors: COLORS })

    if (noteRef.current) {
      noteRef.current.textContent = NOTES[noteIndex.current % NOTES.length]
      noteIndex.current += 1
    }
  }

  return (
    <section className="reveal" ref={ref}>
      <div className="eyebrow">Oxirgi ajoyibot</div>
      <h2 className="section-title">Bayramni boshlaymizmi?</h2>
      <p className="section-desc">Tugmani bosing — sharlar va konfetilar osmonni to'ldirsin!</p>
      <button className="celebrate-btn" onClick={handleClick}>
        🎉 Bayramni boshla!
      </button>
      <div className="celebrate-note" ref={noteRef}></div>
    </section>
  )
}
