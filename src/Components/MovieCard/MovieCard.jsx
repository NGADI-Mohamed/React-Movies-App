import './MovieCard.css';
import { useNavigate } from "react-router-dom";

export default function MovieCard( {movie, page} ){

    const navigate = useNavigate();

    // movie image Url 
    const movieImage = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

    // onclick : navigate to details page and send the page number and movie id
    return (
        <div className='card' onClick={() => navigate(`/movie/${page}/${movie.id}`)} >
            <img className='movie-img' src={movieImage} alt="Movie Image" 
                                    onError={(e) => { e.target.src = "https://iqrealestate.ch/wp-content/uploads/2018/10/placeholder.jpg" }} />
            <div className="movie-info">
                <p className='movie-title'>{movie.title}</p>
                <p className='movie-rating'>⭐ {movie.vote_average.toFixed(1)} / 10</p>
            </div>
        </div>
    )
}