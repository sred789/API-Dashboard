const movieOutput = document.getElementById("movies-output");

async function getMovies() {
  const apiKey = "91e17ede0970478e269c2eff0baffd12";
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}`
    );

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      throw new Error("No movies found in the API response.");
    }

    movieOutput.innerHTML = movieOutput.innerHTML = `
    <div class="movie-card">
      <h3>${data.results[0].title}</h3>
      <img src="https://image.tmdb.org/t/p/w200/${data.results[0].poster_path}" alt="${data.results[0].title}" />
    </div>

    <div class="movie-card">
      <h3>${data.results[1].title}</h3>
      <img src="https://image.tmdb.org/t/p/w200/${data.results[1].poster_path}" alt="${data.results[1].title}" />
    </div>

    <div class="movie-card">
      <h3>${data.results[2].title}</h3>
      <img src="https://image.tmdb.org/t/p/w200/${data.results[2].poster_path}" alt="${data.results[2].title}" />
    </div>
  `;
  } catch (error) {
    console.error("error fetching movies", error);
  }
}
