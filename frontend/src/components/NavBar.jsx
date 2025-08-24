import { Link } from "react-router-dom";
import { useMovieContext } from "../contexts/MovieContext";
import '../css/Navbar.css';

function NavBar(){
    const { favorites } = useMovieContext();
    
    return <nav className="navbar">
        <div className="navbar-brand">
            <Link to={"/"} className="nav-link">🎬 Movie App</Link>
        </div>
        <div className="navbar-links">
            <Link to={"/"} className="nav-link">Home</Link>
            <Link to={"/favourites"} className="nav-link">
                Favourites 
                {favorites.length > 0 && (
                    <span className="favorites-badge">{favorites.length}</span>
                )}
            </Link>
        </div>
    </nav>
}

export default NavBar;