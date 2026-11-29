import './styles/styles.css';
import * as render from './ui/render.js';

document.querySelector('#hero-form').addEventListener('submit', (e) => {
  e.preventDefault();

  const input = document.querySelector('.search');

  render.movie(input.value);
});

render.popularMovies();