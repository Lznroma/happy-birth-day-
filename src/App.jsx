import BalloonField from './components/BalloonField'
import Hero from './components/Hero'
import AnimalParade from './components/AnimalParade'
import WishCard from './components/WishCard'
import Celebrate from './components/Celebrate'

export default function App() {
  return (
    <div className="site site-visible">
      <BalloonField />
      <main>
        <Hero />
        <AnimalParade />
        <WishCard />
        <Celebrate />
      </main>
      <footer>
        Oydinaxonga bag'ishlab <span className="heart">♥</span> bilan yasaldi — 2 yosh muborak bo'lsin!
      </footer>
    </div>
  )
}
