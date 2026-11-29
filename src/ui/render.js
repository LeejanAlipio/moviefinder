import MovieService from '../service/movieService.js';
import TMDBProvider from '../providers/tmdbProvider.js';
import { clearContent, createMovieCard } from '../utils/helper.js';

const tmdbService = new MovieService(new TMDBProvider());

async function renderMovie(title) {
  clearContent();

  try {
    const movies = await tmdbService.getMovie(title);

    movies.forEach((movie) => {
      createMovieCard(movie);
    });
  } catch (error) {
    console.error(error);
  }
}

async function renderPopularMovies() {
  clearContent();

  try {
    const movies = await tmdbService.getPopularMovies();

    movies.forEach((movie) => {
      createMovieCard(movie);
    });
  } catch (error) {
    console.error(error);
  }
}

export { renderMovie as movie, renderPopularMovies as popularMovies };