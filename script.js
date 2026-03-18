const form = document.getElementById("movie-form");
const titleInput = document.getElementById("title");
const yearInput = document.getElementById("year");
const clearBtn = document.getElementById("clear-btn");

// ფორმის submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const movie = {
    title: titleInput.value,
    year: yearInput.value,
  };

  addMovie(movie);
  renderMovies();

  form.reset();
});

// Clear All ღილაკი
clearBtn.addEventListener("click", function () {
  clearMovies();
  renderMovies();
});

// პირველი ჩატვირთვა
document.addEventListener("DOMContentLoaded", function () {
  renderMovies();
});

const movieList = document.getElementById("movie-list");

function renderMovies() {
  movieList.innerHTML = "";

  const movies = getMovies();

  movies.forEach((movie) => {
    const li = document.createElement("li");
    li.textContent = `${movie.title} (${movie.year})`;
    movieList.appendChild(li);
  });
}

const STORAGE_KEY = "myMovies";

function getMovies() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveMovies(movies) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
}

function addMovie(movie) {
  const movies = getMovies();
  movies.push(movie);
  saveMovies(movies);
}

function clearMovies() {
  localStorage.removeItem(STORAGE_KEY);
}
