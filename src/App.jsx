import gameRequirements from "./data/gameRequirements";
import checkCompatibility from "./util/checkCompatibility";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BrowseGames from "./components/BrowseGames";
import GameDetails from "./pages/GameDetails";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import HeroBanner from "./components/HeroBanner";
import { useEffect, useState } from "react";
import { getGames } from "./services/rawg";
export default function App() {

    const [games, setGames] = useState([]);
    const [page, setPage] = useState(1);
    const [myPC, setMyPC] = useState(null);

    const [compatibleOnly, setCompatibleOnly] = useState(false);
    const [search, setSearch] = useState("");
    const [genre, setGenre] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [platform, setPlatform] = useState("");
    const [sort, setSort] = useState("-added");
    const [nextPage, setNextPage] = useState(null);
    const [loading, setLoading] = useState(false);
    const displayedGames = compatibleOnly && myPC
        ? games.filter(game => {

            const requirements = gameRequirements[game.id];

            if (!requirements)
                return false;

            const result =
                checkCompatibility(myPC, requirements);

            return result.overall;

        })
        : games;
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, 400);

        return () => clearTimeout(timer);
    }, [search]);
    useEffect(() => {

        const savedPC = JSON.parse(localStorage.getItem("myPC"));

        if (savedPC)
            setMyPC(savedPC);

    }, []);
    useEffect(() => {

        async function fetchGames() {

            setLoading(true);

            const data = await getGames({
                page,
                search: debouncedSearch,
                genre,
                platform,
                sort
            });

            if (page === 1) {
                setGames(data.games);
            } else {
                setGames(prev => [...prev, ...data.games]);
            }

            setNextPage(data.next);

            setLoading(false);
        }

        fetchGames();

    }, [page, debouncedSearch, genre, platform, sort]);

    async function loadGames(url,) {

        setLoading(true);

        const data = await getGames(url);


        setGames(prev => {
            const existingIds = new Set(prev.map(game => game.id));

            const newGames = data.games.filter(
                game => !existingIds.has(game.id)
            );

            return [...prev, ...newGames];
        });

        setNextPage(data.next);

        setLoading(false);
    }

    console.table(
        games.map(game => ({
            id: game.id,
            name: game.name
        }))

    );
    return (
        <Routes>

            <Route
                path="/"
                element={
                    <Dashboard
                        games={displayedGames}

                        compatibleOnly={compatibleOnly}

                        setCompatibleOnly={setCompatibleOnly}
                        search={search}
                        setSearch={setSearch}
                        setPage={setPage}
                        genre={genre}
                        setGenre={setGenre}
                        platform={platform}
                        setPlatform={setPlatform}
                        sort={sort}
                        setSort={setSort}
                        loading={loading}
                        nextPage={nextPage}
                        loadGames={loadGames}
                    />
                }
            />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route path="/game/:id" element={<GameDetails />} />

        </Routes>
    );
}

