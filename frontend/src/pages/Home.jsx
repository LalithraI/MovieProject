import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../services/api";
import "../css/Home.css";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        console.log("Popular movies fetched:", popularMovies); // Debug log
        setMovies(popularMovies);
      } catch (err) {
        console.error("Error fetching movies:", err); // Debug log
        setError("Failed to fetch popular movies. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    loadPopularMovies();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if(!searchQuery.trim()) {
      return;
    }
    if (loading) return;
    setLoading(true);
    setError(null);
    try {
      if (searchQuery.trim() === "") {
        // If search is empty, show popular movies again
        const popularMovies = await getPopularMovies();
        console.log("Popular movies from search:", popularMovies); // Debug log
        setMovies(popularMovies);
      } else {
        const results = await searchMovies(searchQuery);
        console.log("Search results:", results); // Debug log
        setMovies(results);
      }
    } catch (err) {
      console.error("Error in search:", err); // Debug log
      setError("Failed to search movies. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for a movie..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        <div className="movie-grid">
          {console.log("Movies in render:", movies)} {/* Debug log */}
          {movies.length === 0 ? (
            <p>No movies found.</p>
          ) : (
            movies.map((movie) => (
              <MovieCard movie={movie} key={movie.id} />
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default Home;
