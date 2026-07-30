import "../styles/HeroBanner.css"
import { useState, useEffect } from "react";
import gameQuotes from "../data/Quotes";
export default function HeroBanner({ games }) {
  const [current, setCurrent] = useState(0);
  const featuredGame = games[current];
  const [fade, setFade] = useState(true);

  useEffect(() => {

    if (!games.length) return;

    const timer = setInterval(() => {

      setFade(false);

      setTimeout(() => {

        setCurrent((prev) => (prev + 1) % games.length);

        setFade(true);

      }, 400);

    }, 6000);

    return () => clearInterval(timer);

  }, [games]);
  if (!featuredGame) {
    return null;
  }
  return (

    <section id="Home" className={`hero ${fade ? "" : "fade"}`} style={{
      backgroundImage: `url(${featuredGame.background_image})`
    }}>
      <button className="left-button" onClick={() =>
        setCurrent((current - 1 + games.length) % games.length)
      }>
        ◀
      </button>

      <div className="hero-overlay">
        <div className="hero-right">
          <h1>{featuredGame.name}</h1>
          <p className="hero-quote"> "
            {gameQuotes[featuredGame.name] || "Your next adventure awaits."}"
          </p>
          <p>
            Release Date: {featuredGame.released}
          </p>

          <p>
            <strong>Platforms:</strong>{" "}
            {featuredGame.platforms
              .map((p) => p.platform.name)
              .join(", ")}
          </p>
          <p><strong>Rating:</strong> {featuredGame.rating}</p>
        </div>
        <div className="hero-left">
          <h1>Find Games Your PC Can Run </h1>
          <p> <b>  Browse AAA, AA and Indie games. Compare your PC with
            official system requirements before you download</b></p>

          <button className="compbutton">Check Compatibility</button>
        </div>



        <button className="right-button" onClick={() =>
          setCurrent((current + 1) % games.length)
        }>

          ▶


        </button>
      </div>



    </section>
  );
}
