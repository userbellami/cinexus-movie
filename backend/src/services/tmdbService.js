require('dotenv').config();
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_KEY = process.env.TMDB_API_KEY;

async function tmdbFetch(endpoint, params = {}) {
  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  url.searchParams.append('api_key', TMDB_KEY);
  Object.entries(params).forEach(([k, v]) => {
    if (v) url.searchParams.append(k, v);
  });
  const res = await fetch(url);
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(`TMDB Error: ${error.status_message || 'Unknown error'}`);
  }
  return res.json();
}

const formatMovie = (m) => ({
  id: m.id,
  title: m.title,
  overview: m.overview,
  poster: m.poster_path ? `https://image.tmdb.org/t/p/w500${m.poster_path}` : null,
  backdrop: m.backdrop_path ? `https://image.tmdb.org/t/p/original${m.backdrop_path}` : null,
  rating: m.vote_average,
  releaseDate: m.release_date,
  genreIds: m.genre_ids
});

exports.getPopularMovies = async (page = 1) => {
  const data = await tmdbFetch('/movie/popular', { page });
  return { results: data.results.map(formatMovie), totalPages: data.total_pages };
};

exports.searchMovies = async (query, page = 1) => {
  const data = await tmdbFetch('/search/movie', { query, page });
  return { results: data.results.map(formatMovie), totalPages: data.total_pages };
};

exports.getMovieDetails = async (movieId) => {
  const data = await tmdbFetch(`/movie/${movieId}`, { append_to_response: 'watch/providers,credits' });
  return {
    ...formatMovie(data),
    runtime: data.runtime,
    genres: data.genres.map(g => g.name),
    cast: data.credits.cast.slice(0, 5).map(c => c.name),
    providers: data['watch/providers']?.results?.US?.flatrate?.map(p => p.provider_name) || []
  };
};
