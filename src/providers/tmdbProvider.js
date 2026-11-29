export default class TMDBProvider {
  async getMovie(title) {
    const url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(title)}`;
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization:
          'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzMjE5NWFkYjQxOWFlOGUyMjg0N2MxM2YxMzg3Y2I4MCIsIm5iZiI6MTc5MzU4ODk2OC4yMzgwMDAyLCJzdWIiOiI2YWU3ZmVlODMxYjI2ODEzNDMwODJiYjYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Z7f8maGA3d6k8QcmY50VDh3rNSzV0R_TETTmRzfNgYw',
      },
    };

    const response = await fetch(url, options);

    if (!response.ok) {
      throw new Error(`Movie fetch failed. Status ${response.status}`);
    }

    return this.#processMovieData(await response.json());
  }

  async getPopularMovies() {
    const url =
      'https://api.themoviedb.org/3/movie/popular?language=en-US&page=1';
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization:
          'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzMjE5NWFkYjQxOWFlOGUyMjg0N2MxM2YxMzg3Y2I4MCIsIm5iZiI6MTc5MzU4ODk2OC4yMzgwMDAyLCJzdWIiOiI2YWU3ZmVlODMxYjI2ODEzNDMwODJiYjYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Z7f8maGA3d6k8QcmY50VDh3rNSzV0R_TETTmRzfNgYw',
      },
    };

    const response = await fetch(url, options);

    if (!response.ok) {
      throw new Error(`Movie fetch failed. Status ${response.status}`);
    }

    return this.#processMovieData(await response.json());
  }

  #processMovieData(data) {
    const { results } = data;

    return results.map(({poster_path, id, original_language, title, overview, release_date, vote_average}) => ({
      poster_path: `https://image.tmdb.org/t/p/original/${poster_path}`, id, original_language, title, overview, release_date, vote_average
    }));
  }
}
