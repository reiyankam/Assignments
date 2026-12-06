import { useState } from "react";
import {
  Film, Search, Heart, Star, CalendarDays,
  Clock, X, Play, Clapperboard
} from "lucide-react";
import { searchMovies, getMovieDetails } from "./api";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setMovies([]);

    try {
      const data = await searchMovies(query);

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setError(data.Error || "No movies found.");
      }
    } catch {
      setError("Unable to connect. Please try again.");
    }

    setLoading(false);
  };

  const openDetails = async (movie) => {
    setSelectedMovie({ loading: true });

    try {
      const data = await getMovieDetails(movie.imdbID);
      if (data.Response === "True") {
        setSelectedMovie(data);
      } else {
        setSelectedMovie(null);
        setError(data.Error || "Unable to load movie details.");
      }
    } catch {
      setSelectedMovie(null);
      setError("Unable to load movie details.");
    }
  };

  const toggleFavorite = (movie) => {
    setFavorites((previous) =>
      previous.some((item) => item.imdbID === movie.imdbID)
        ? previous.filter((item) => item.imdbID !== movie.imdbID)
        : [...previous, movie]
    );
  };

  const isFavorite = (movie) =>
    favorites.some((item) => item.imdbID === movie.imdbID);

  return (
    <div className="app">
      <header className="navbar">
        <a className="brand" href="#">
          <span className="brand-icon"><Clapperboard size={25} /></span>
          CineScope
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#movies">Explore</a>
          <a href="#favorites">My Favorites ({favorites.length})</a>
        </nav>

        <div className="nav-tag">MOVIE DISCOVERY</div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow"><Film size={15} /> YOUR CINEMA EXPERIENCE</span>

            <h1>Discover your next <span>favorite film.</span></h1>

            <p>
              Explore movies, discover hidden gems and find your next
              unforgettable cinematic experience.
            </p>

            <form className="search-box" onSubmit={handleSearch}>
              <Search size={21} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search movies by title..."
              />
              <button type="submit" disabled={loading}>
                {loading ? "Searching..." : "Search"}
              </button>
            </form>

            <div className="hero-note">
              <span>✦</span> Search thousands of movies with CineScope
            </div>
          </div>

          <div className="hero-art">
            <div className="art-circle"></div>
            <div className="art-card card-one">
              <Film size={32} />
              <span>DISCOVER</span>
            </div>
            <div className="art-card card-two">
              <Star size={30} fill="currentColor" />
              <span>YOUR NEXT WATCH</span>
            </div>
            <div className="art-center">
              <Clapperboard size={75} strokeWidth={1.2} />
            </div>
          </div>
        </section>

        <section className="movie-section" id="movies">
          <div className="section-heading">
            <div>
              <span className="section-label">MOVIE COLLECTION</span>
              <h2>Explore Movies</h2>
              <p>Search and discover films you love.</p>
            </div>
            <span className="result-count">{movies.length} RESULTS</span>
          </div>

          {error && <div className="error-message">{error}</div>}

          {loading && <div className="empty-state">Searching for movies...</div>}

          {!loading && movies.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon"><Film size={34} /></div>
              <h3>Ready for a movie adventure?</h3>
              <p>Enter a movie title above to discover movies.</p>
            </div>
          )}

          <div className="movie-grid">
            {movies.map((movie) => (
              <article className="movie-card" key={movie.imdbID}>
                <div className="poster-wrap" onClick={() => openDetails(movie)}>
                  {movie.Poster !== "N/A" ? (
                    <img src={movie.Poster} alt={movie.Title} />
                  ) : (
                    <div className="no-poster"><Film size={40} /></div>
                  )}
                  <span className="movie-year">{movie.Year}</span>
                  <div className="poster-overlay">
                    <Play size={24} fill="currentColor" />
                    <span>VIEW DETAILS</span>
                  </div>
                </div>

                <div className="movie-info">
                  <div>
                    <span className="movie-type">{movie.Type}</span>
                    <h3>{movie.Title}</h3>
                    <p><CalendarDays size={14} /> {movie.Year}</p>
                  </div>

                  <button
                    className={`favorite-btn ${isFavorite(movie) ? "active" : ""}`}
                    onClick={() => toggleFavorite(movie)}
                    aria-label="Toggle favorite"
                  >
                    <Heart size={19} fill={isFavorite(movie) ? "currentColor" : "none"} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="favorites-section" id="favorites">
          <div className="section-heading">
            <div>
              <span className="section-label">YOUR PERSONAL LIST</span>
              <h2><Heart size={24} /> My Favorites</h2>
              <p>Your saved movie collection.</p>
            </div>
          </div>

          {favorites.length === 0 ? (
            <p className="favorite-empty">Your favorites will appear here. Tap the heart on any movie to save it.</p>
          ) : (
            <div className="movie-grid">
              {favorites.map((movie) => (
                <article className="movie-card" key={movie.imdbID}>
                  <div className="poster-wrap" onClick={() => openDetails(movie)}>
                    {movie.Poster !== "N/A" ? (
                      <img src={movie.Poster} alt={movie.Title} />
                    ) : (
                      <div className="no-poster"><Film size={40} /></div>
                    )}
                    <span className="movie-year">{movie.Year}</span>
                  </div>
                  <div className="movie-info">
                    <div>
                      <span className="movie-type">{movie.Type}</span>
                      <h3>{movie.Title}</h3>
                      <p>{movie.Year}</p>
                    </div>
                    <button className="favorite-btn active" onClick={() => toggleFavorite(movie)}>
                      <Heart size={19} fill="currentColor" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>
        <a className="brand" href="#home"><Clapperboard size={22} /> CineScope</a>
        <p>Discover. Explore. Enjoy. © 2026 CineScope</p>
      </footer>

      {selectedMovie && (
        <div className="modal-backdrop" onClick={() => setSelectedMovie(null)}>
          <div className="movie-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setSelectedMovie(null)}>
              <X size={23} />
            </button>

            {selectedMovie.loading ? (
              <div className="modal-loading">Loading movie details...</div>
            ) : (
              <div className="modal-content">
                {selectedMovie.Poster !== "N/A" && (
                  <img src={selectedMovie.Poster} alt={selectedMovie.Title} />
                )}

                <div className="modal-details">
                  <span className="section-label">MOVIE DETAILS</span>
                  <h2>{selectedMovie.Title}</h2>
                  <div className="detail-meta">
                    <span><CalendarDays size={15} /> {selectedMovie.Year}</span>
                    <span><Clock size={15} /> {selectedMovie.Runtime}</span>
                    <span><Star size={15} fill="currentColor" /> {selectedMovie.imdbRating}</span>
                  </div>
                  <p>{selectedMovie.Plot}</p>
                  <p><strong>Genre:</strong> {selectedMovie.Genre}</p>
                  <p><strong>Director:</strong> {selectedMovie.Director}</p>
                  <p><strong>Actors:</strong> {selectedMovie.Actors}</p>
                  <button
                    className="modal-favorite"
                    onClick={() => toggleFavorite(selectedMovie)}
                  >
                    <Heart size={18} /> Add / Remove Favorite
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;