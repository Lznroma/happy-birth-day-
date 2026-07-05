import confetti from 'canvas-confetti'
import useReveal from '../hooks/useReveal'

const COLORS = ['#FF9EC4', '#8FD4E8', '#FFD93D', '#A8E6B8', '#C9A8E8']
const CRITTERS = ['🐻', '🐰', '🐱', '🐘', '🦋', '🐥']

export default function AnimalParade() {
  const ref = useReveal()

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    confetti({
      particleCount: 30,
      spread: 60,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
      colors: COLORS,
    })
  }

  return (
    <section className="reveal" ref={ref}>
      <div className="eyebrow">Seni kim sevadi</div>
      <h2 className="section-title">Butun dunyo seni sevadi</h2>
      <p className="section-desc">
        Ayiqcha, quyoncha, mushukcha va fil bolasi — hammasi Oydinani tabriklashga keldi. Ustiga bosib ko'r!
      </p>
      <div className="parade">
        {CRITTERS.map((c, i) => (
          <div className="critter" key={i} onClick={handleClick}>
            {c}
          </div>
        ))}
      </div>
    </section>
  )
}
