import Navbar from "../components/Navbar";
import HeroBanner from "../components/HeroBanner";
import BrowseGames from "../components/BrowseGames";
import Footer from "../components/Footer";
import CompatibilityChecker from "../components/CompatibilityChecker"
import "../styles/Dashboard.css"
export default function Dashboard({
    games,
    search,
    setSearch,
    setPage,
    genre,
    setGenre,
    platform,
    setPlatform,
    sort,
    setSort,
    loading,
    nextPage,
    loadGames,


    compatibleOnly,

    setCompatibleOnly,

}) {
    return (
        <>
            <Navbar />

            <HeroBanner games={games} />

            <div className="section-space"></div>
            <CompatibilityChecker />
            <div className="compatibility-filter">

                <button className = "compfilbutton"

                    onClick={() =>
                        setCompatibleOnly(!compatibleOnly)
                    }

                >

                    {
                        compatibleOnly
                            ? "Show All Games"
                            : "Show Compatible Games"
                    }

                </button>

            </div>
            <BrowseGames
                games={games}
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

            <Footer />
        </>
    );
}