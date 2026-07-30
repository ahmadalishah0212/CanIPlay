
import "../styles/BrowseGames.css";
import GameCard from "./GameCard"

import { useState } from "react";
export default function BrowseGames({
    games,

    search,
    setSearch,

    genre,
    setGenre,

    platform,
    setPlatform,

    sort,
    setSort,
    setPage,
    loading,
    nextPage,
    loadGames
}) {


    const filteredGames = games.filter((game) => {


        return game.name.toLowerCase().includes(search.toLowerCase());
    });


    return (

        <section id="Browse" className="browse-games">

            <h2 className="browse-title">
                Browse & Discover
            </h2>
            <div className="search-container">

                <i className="bi bi-search"></i>
                <input
                    type="text"
                    placeholder="Search by title, genre or tag..."
                    className="search-bar"

                    value={search}

                    onChange={(e) => {

                        setSearch(e.target.value);

                        setPage(1);

                    }}
                />

            </div>
            <p className="filter-title">Genres</p>
            <div className="genres">

                <div
                    className={`chip ${genre === "action" ? "active-chip" : ""}`}
                    onClick={() => {
                        setGenre(genre === "action" ? "" : "action");
                        setPage(1);
                    }}
                >
                    Action
                </div>

                <div
                    className={`chip ${genre === "adventure" ? "active-chip" : ""}`}
                    onClick={() => {
                        setGenre(genre === "adventure" ? "" : "adventure");
                        setPage(1);
                    }}
                >
                    Adventure
                </div>

                <div
                    className={`chip ${genre === "role-playing-games-rpg" ? "active-chip" : ""}`}
                    onClick={() => {
                        setGenre(genre === "role-playing-games-rpg" ? "" : "role-playing-games-rpg");
                        setPage(1);
                    }}
                >
                    RPG
                </div>

                <div
                    className={`chip ${genre === "shooter" ? "active-chip" : ""}`}
                    onClick={() => {
                        setGenre(genre === "shooter" ? "" : "shooter");
                        setPage(1);
                    }}
                >
                    Shooter
                </div>

                <div
                    className={`chip ${genre === "strategy" ? "active-chip" : ""}`}
                    onClick={() => {
                        setGenre(genre === "strategy" ? "" : "strategy");
                        setPage(1);
                    }}
                >
                    Strategy
                </div>



            </div>
            <p className="filter-title">Platforms</p>

            <div className="platforms">

                <div
                    className={`chip ${platform === "4" ? "active-chip" : ""}`}
                    onClick={() => {
                        setPlatform(platform === "4" ? "" : "4");
                        setPage(1);
                    }}
                >
                    PC
                </div>

                <div
                    className={`chip ${platform === "187" ? "active-chip" : ""}`}
                    onClick={() => {
                        setPlatform(platform === "187" ? "" : "187");
                        setPage(1);
                    }}
                >
                    PS5
                </div>
                <div
                    className={`chip ${platform === "18" ? "active-chip" : ""}`}
                    onClick={() => {
                        setPlatform(platform === "18" ? "" : "18");
                        setPage(1);
                    }}
                >
                    PS4
                </div>
                <div
                    className={`chip ${platform === "16" ? "active-chip" : ""}`}
                    onClick={() => {
                        setPlatform(platform === "16" ? "" : "16");
                        setPage(1);
                    }}
                >
                    PS3
                </div>
                <div
                    className={`chip ${platform === "1" ? "active-chip" : ""}`}
                    onClick={() => {
                        setPlatform(platform === "1" ? "" : "1");
                        setPage(1);
                    }}
                >
                    Xbox One
                </div>
                <div
                    className={`chip ${platform === "186" ? "active-chip" : ""}`}
                    onClick={() => {
                        setPlatform(platform === "186" ? "" : "186");
                        setPage(1);
                    }}
                >
                    Xbox S
                </div>
                <div
                    className={`chip ${platform === "14" ? "active-chip" : ""}`}
                    onClick={() => {
                        setPlatform(platform === "14" ? "" : "14");
                        setPage(1);
                    }}
                >
                    Xbox 360
                </div>
                <div
                    className={`chip ${platform === "7" ? "active-chip" : ""}`}
                    onClick={() => {
                        setPlatform(platform === "7" ? "" : "7");
                        setPage(1);
                    }}
                >
                    Nintendo
                </div>

            </div>
            <div className="sort-container">

                <label>Sort By </label>

                <select
                    value={sort}
                    onChange={(e) => {
                        setSort(e.target.value);
                        setPage(1);
                    }}
                >
                    <option value="-added">Popularity</option>
                    <option value="-rating">Rating</option>
                    <option value="-released">Release Date</option>
                    <option value="name">Name</option>
                </select>

            </div>
            {loading && (
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p>Loading games...</p>
                </div>
            )}
            <div className="game-grid">

                {filteredGames.map((game) => (

                    <GameCard
                        key={game.id}
                        game={game}
                    />
                ))}

            </div>
            {nextPage && (

                <div className="load-more-container">

                    <button
                        className="load-more-btn"
                        disabled={loading}
                        onClick={() => setPage(prev => prev + 1)}
                    >

                        {loading ? "Loading..." : "Load More Games"}

                    </button>

                </div>

            )}
        </section>
    );
}