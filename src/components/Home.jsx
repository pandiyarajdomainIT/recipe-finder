import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="home-hero">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-dot" /> A little inspiration for your table</p>
        <h1>Good food.<br />Good mood<span className="brand-period">.</span></h1>
        <p className="hero-description">
          Find your next favourite dish, explore flavours from around the world,
          and make something memorable tonight.
        </p>
        <Link to="/recipes" className="button">
          Explore recipes <span aria-hidden="true">→</span>
        </Link>
        <div className="hero-note">
          <span aria-hidden="true">✳</span> Fresh ideas, one recipe at a time
        </div>
      </div>
      <div className="hero-visual">
        <img
          className="hero-photo"
          src="https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg"
          alt="A delicious chicken dish ready to enjoy"
        />
        <div className="hero-sticker">
          <span>MADE WITH</span>
          <strong>love &<br />good food</strong>
          <span aria-hidden="true">✳</span>
        </div>
        <div className="hero-caption">
          <span>THE JOY OF COOKING</span>
          <span>01 — 365</span>
        </div>
      </div>
    </section>
  )
}

export default Home
