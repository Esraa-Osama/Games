export class Games {
  constructor() {}
  async getGames(category, rowId) {
    try {
      const response = await fetch(
        `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`,
        {
          method: "GET",
          headers: {
            "x-rapidapi-key":
              "7338faa6c7mshee7be2f7f33a1d9p16bbbejsnd42d08401db7",
            "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
          },
        }
      );
      if (!response.ok) {
        throw new Error(`Something Went Wrong ${response.statusText}`);
      }
      const gameData = await response.json();
      return { gameData: gameData, error: null };
    } catch (error) {
      return { gameData: [], error: error };
    }
  }
}
