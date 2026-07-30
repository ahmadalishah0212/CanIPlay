import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getGame, getGameScreenshots } from "../services/rawg";

import gameRequirements from "../data/gameRequirements";
console.log(gameRequirements);
import checkCompatibility from "../util/checkCompatibility";

import "../styles/GameDetails.css";

export default function GameDetails() {

    const { id } = useParams();

    const [game, setGame] = useState(null);
    const [myPC, setMyPC] = useState(null);
    const [screenshots, setScreenshots] = useState([]);

    useEffect(() => {

        async function loadGame() {

            const data = await getGame(id);
            setGame(data);

            const shots = await getGameScreenshots(id);
            setScreenshots(shots);

        }

        loadGame();

        const savedPC = JSON.parse(localStorage.getItem("myPC"));

        if (savedPC) {
            setMyPC(savedPC);
        }

    }, [id]);

    if (!game)
        return <h2 className="loading">Loading...</h2>;

    const requirements = gameRequirements[game.id];
    console.log("Game ID:", id);
    console.log("Requirements:", requirements);

    const compatibility =
        checkCompatibility(myPC, requirements);

    return (

        <>

            <div
                className="details-hero"
                style={{
                    backgroundImage: `url(${game.background_image})`
                }}
            >

                <div className="details-overlay">

                    <h1><strong>{game.name}</strong></h1>

                    <p className="hero-rating">
                        ⭐ <b>{game.rating} / 5</b>
                    </p>

                    <p>
                        {game.ratings_count.toLocaleString()} Ratings
                    </p>

                </div>

            </div>

            <div className="details-container">

                <div className="details-info">

                    <div className="info-card">
                        <h3>Genres</h3>
                        <p><b>{game.genres.map(g => g.name).join(", ")}</b></p>
                    </div>

                    <div className="info-card">
                        <h3>Platforms</h3>
                        <p><b>{game.platforms.map(p => p.platform.name).join(", ")}</b></p>
                    </div>

                    <div className="info-card">
                        <h3>Released</h3>
                        <p><b>{game.released}</b></p>
                    </div>

                    <div className="info-card">
                        <h3>ESRB</h3>
                        <p>
                            <b>
                                {game.esrb_rating
                                    ? game.esrb_rating.name
                                    : "N/A"}
                            </b>
                        </p>
                    </div>

                    <div className="info-card">
                        <h3>Metacritic</h3>
                        <p><b>{game.metacritic ?? "N/A"}</b></p>
                    </div>

                    <div className="info-card">
                        <h3>Developers</h3>
                        <p>
                            <b>
                                {game.developers.length
                                    ? game.developers.map(d => d.name).join(", ")
                                    : "N/A"}
                            </b>
                        </p>
                    </div>

                    <div className="info-card">
                        <h3>Publishers</h3>
                        <p>
                            <b>
                                {game.publishers.length
                                    ? game.publishers.map(p => p.name).join(", ")
                                    : "N/A"}
                            </b>
                        </p>
                    </div>

                    <div className="info-card">
                        <h3>Website</h3>

                        {
                            game.website
                                ? (
                                    <a
                                        href={game.website}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Visit Website
                                    </a>
                                )
                                : <p>N/A</p>
                        }

                    </div>

                </div>

                <section className="description">

                    <h2><strong>Description</strong></h2>

                    <div
                        dangerouslySetInnerHTML={{
                            __html: game.description
                        }}
                    />

                </section>

                {requirements && compatibility && (

                    <section className="compatibility-result">

                        <h2>Compatibility Check</h2>

                        <div className="compatibility-card">

                            <div>
                                <h3>CPU</h3>
                                <p><strong>Your PC:</strong> {myPC.cpu}</p>
                                <p><strong>Required:</strong> {requirements.cpu}</p>
                                <span>{compatibility.cpuPass ? "✅ Pass!" : "❌ Fail!"}</span>
                            </div>

                            <div>
                                <h3>GPU</h3>
                                <p><strong>Your PC:</strong> {myPC.gpu}</p>
                                <p><strong>Required:</strong> {requirements.gpu}</p>
                                <span>{compatibility.gpuPass ? "✅ Pass!" : "❌ Fail!"}</span>
                            </div>

                            <div>
                                <h3>RAM</h3>
                                <p><strong>Your PC:</strong> {myPC.ram} GB</p>
                                <p><strong>Required:</strong> {requirements.ram} GB</p>
                                <span>{compatibility.ramPass ? "✅ Pass!" : "❌ Fail!"}</span>
                            </div>

                            <div className="overall-result">

                                <h2><b>

                                    {
                                        compatibility.overall
                                            ? "✅ Your PC meets the minimum requirement for this game!!"
                                            : "❌ Your PC does not meet the minimum requirements!"
                                    }

                                </b>  </h2>

                            </div>

                        </div>

                    </section>

                )}

                <h2>Minimum Requirements</h2>

                {
                    requirements
                        ? (
                            <div className="requirements">

                                <p><strong>CPU:</strong> {requirements.cpu}</p>

                                <p><strong>GPU:</strong> {requirements.gpu}</p>

                                <p><strong>RAM:</strong> {requirements.ram} GB</p>

                            </div>
                        )
                        : <p>Requirements unavailable.</p>
                }

                <section>

                    <h2><strong>Screenshots</strong></h2>

                    <div className="screenshots">

                        {screenshots.map((shot) => (

                            <img
                                key={shot.id}
                                src={shot.image}
                                alt="Screenshot"
                            />

                        ))}

                    </div>

                </section>

            </div>

        </>

    );

}