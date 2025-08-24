import "../css/MovieCard.css";
import { useMovieContext } from "../contexts/MovieContext";

function MovieCard({movie}){
    const { toggleFavorite, isFavorite } = useMovieContext();
    const isMovieFavorite = isFavorite(movie.id);

    function onFavoriteClick(e) {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(movie);
    }

    return (
        <div className="movie-card">
            <div className="movie-poster">
               <img src = {`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
               <div className="movie-overlay">
                    <button 
                        className={`favorite-btn ${isMovieFavorite ? 'active' : ''}`} 
                        onClick={onFavoriteClick}
                        title={isMovieFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    >
                        {isMovieFavorite ? '❤️' : '🤍'}
                    </button>
                </div>
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date}</p>
            </div>
        </div>
    );

}

export default MovieCard;