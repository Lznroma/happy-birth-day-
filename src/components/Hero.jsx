export default function Hero() {
  return (
    <section className="hero">
      <div className="eyebrow">Bugun bayram kuni</div>
      <div className="big-two">
        <svg viewBox="0 0 200 200">
          <defs>
            <linearGradient id="twoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFD93D" />
              <stop offset="100%" stopColor="#FF9EC4" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="100" r="94" fill="url(#twoGrad)" />
          <text
            x="100"
            y="140"
            textAnchor="middle"
            fontFamily="Fredoka, sans-serif"
            fontWeight="700"
            fontSize="150"
            fill="#FFF8EF"
          >
            2
          </text>
        </svg>
      </div>
      <h1>
        Tug'ilgan kuning
        <br />
        muborak, <span className="name">Oydina</span>!
      </h1>
      <p className="sub">Bugun sen 2 yoshga to'lding! 🎈</p>
      <div className="scroll-hint">↓ pastga aylantiring ↓</div>
    </section>
  )
}
