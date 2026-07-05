import useReveal from '../hooks/useReveal'

export default function WishCard() {
  const ref = useReveal()

  return (
    <section className="reveal" ref={ref}>
      <div className="eyebrow">Yurakdan tilaklar</div>
      <div className="wish-card">
        <div className="quote-mark">"</div>
        <p>
          Aziz Oydinaxon! Sening kulgingdek yorqin, ko'zlaringdek shirin bir hayot tilaymiz senga. Har kuning bayramdek quvonchli, har qadaming baxtli bo'lsin. Sog'lom, quvnoq va hamisha sevib o'rgan bo'lib ulg'ay...!
        </p>
        <div className="signoff">— Seni juda-juda yaxshi ko'rgan tog'ang. 💛</div>
      </div>
    </section>
  )
}
