export function clearContent() {
  const movieContainer = document.querySelector('.movies-container');
  movieContainer.innerHTML = '';
}

function addContent(content) {
  const movieContainer = document.querySelector('.movies-container');
  movieContainer.appendChild(content);
}

export function createMovieCard(movie) {
  const movieCard = document.createElement('div');
  movieCard.classList.add('movie-card');
  movieCard.dataset.movieId = movie.id;

  const movieRating = document.createElement('span');
  movieRating.classList.add('movie-rating');
  movieRating.textContent = `⭐ ${movie.vote_average.toFixed(1)}`;

  const movieImg = document.createElement('img');
  movieImg.classList.add('movie-img');
  movieImg.src = movie.poster_path;
  movieImg.alt = movie.title;

  const movieDescriptions = document.createElement('div');
  movieDescriptions.classList.add('movie-descriptions');

  const movieTitle = document.createElement('h3');
  movieTitle.classList.add('movie-title');
  movieTitle.textContent = movie.title;

  const moviePublishedYear = document.createElement('span');
  moviePublishedYear.classList.add('movie-year');
  moviePublishedYear.textContent = getPublishedYear(movie.release_date);

  movieDescriptions.append(movieTitle, moviePublishedYear);

  movieCard.append(movieRating, movieImg, movieDescriptions);

  addContent(movieCard);
}

export function getPublishedYear(date) {
  return new Date(date).getUTCFullYear();
}
