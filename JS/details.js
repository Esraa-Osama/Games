export class GamesDetails {
  constructor() {}
  async getGameDetails(gameId) {
    try {
      const response = await fetch(
        `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${gameId}`,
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
      const gameDetailsData = await response.json();
      return { gameDetailsData: gameDetailsData, error: null };
    } catch (error) {
      return { gameDetailsData: {}, error: error };
    }
  }
}
