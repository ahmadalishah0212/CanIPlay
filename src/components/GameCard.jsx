import "../styles/GameCard.css";
import { Link } from "react-router-dom"
export default function GameCard({ game }) {

    return (

        <div className="game-card">

            <div className="image-container">

                <img
                    src={game.background_image}
                    className="game-card-img-top"
                    alt={game.name}
                />

                <div className="game-card-hid">

                    <p><strong>Release:</strong> {game.released}</p>



                    <p>
                        <strong>Platforms:</strong>{" "}
                        {game.platforms
                            ? game.platforms.map(p => p.platform.name).join(", ")
                            : "Unknown"}
                    </p>
                    <p>
                        <strong>Age Rating:</strong>{" "}
                        {game.esrb_rating ? game.esrb_rating.name : "N/A"}
                    </p>
                    <Link
                        to={`/game/${game.id}`}
                        className="details-btn"
                    >

                        View Details →

                    </Link>

                </div>

            </div>

            <div className="game-card-vis">

                <h5>{game.name}</h5>

                <p><strong>Rating:</strong> {game.rating}</p>

                <p>

                    <strong>Genre:</strong>{" "}

                    {game.genres.map((g) => g.name).join(", ")}

                </p>

            </div>

        </div>

    );

}