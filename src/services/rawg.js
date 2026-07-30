const API_KEY = import.meta.env.VITE_RAWG_API_KEY;

const BASE_URL = "https://api.rawg.io/api/games";

export async function getGames({
    page = 1,
    search = "",
    genre = "",
    platform = "",
    sort = "-added"
} = {}) {

    const params = new URLSearchParams({
        key: API_KEY,
        page,
        page_size: 20,
        ordering: sort,
    });

    if (search) {
        params.append("search", search);
    }

    if (genre) {
        params.append("genres", genre);
    }

    if (platform) {
        params.append("platforms", platform);
    }

    const response = await fetch(`${BASE_URL}?${params}`);

    const data = await response.json();

    return {
        games: data.results,
        next: data.next
    };
}
export async function getGame(id) {

    const response = await fetch(
        `https://api.rawg.io/api/games/${id}?key=${API_KEY}`
    );

    const data = await response.json();

    return data;

}
export async function getGameScreenshots(id) {

    const response = await fetch(
        `https://api.rawg.io/api/games/${id}/screenshots?key=${API_KEY}`
    );

    const data = await response.json();

    return data.results;
}