export function clearContent() {
  const movieContainer = document.querySelector('.movies-container');
  movieContainer.innerHTML = '';
}

export function addContent(content) {
  const movieContainer = document.querySelector('.movies-container');
  movieContainer.appendChild(content);
}

export function getPublishedYear(date) {
  return new Date(date).getUTCFullYear();
}