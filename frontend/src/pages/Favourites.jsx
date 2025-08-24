import "../css/Favorites.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";

function Favourites() {
  const { favorites } = useMovieContext();

  if (favorites.length === 0) {
    return (
      <div className="favourites-container">
        <div className="favourites-empty">
          <div className="empty-state">
            <div className="empty-icon">❤️</div>
            <h2>No Favourite Movies Yet</h2>
            <p>Start adding movies to your favourites list by clicking the heart icon on any movie!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="favourites-container">
      <div className="favourites-header">
        <h1>My Favourite Movies</h1>
        <p className="favourites-count">{favorites.length} movie{favorites.length !== 1 ? 's' : ''} in your collection</p>
      </div>
      <div className="favourites-grid">
        {favorites.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
}

export default Favourites;
