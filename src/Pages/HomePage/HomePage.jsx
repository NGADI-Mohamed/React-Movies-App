import { useEffect, useState } from "react";
import MovieCard from "../../Components/MovieCard/MovieCard";
import './HomePage.css'
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useSearchParams } from "react-router-dom";

// API constants
const popularMoviesAPI = "https://api.themoviedb.org/3/movie/popular?api_key=2bbae91bab1b83dab8fcd546e11697b4";
const topRatedMoviesAPI = "https://api.themoviedb.org/3/movie/top_rated?api_key=2bbae91bab1b83dab8fcd546e11697b4";
const nowPlayingMoviesAPI = "https://api.themoviedb.org/3/movie/now_playing?api_key=2bbae91bab1b83dab8fcd546e11697b4";

export default function HomePage(){

    // movies state
    const [movies, setMovies] = useState([]);

    // loading state
    const [loading, setLoading] = useState(true);

    // useSearchParams (to get page number from the path)
    const [searchParams, setSearchParams] = useSearchParams();

    // page state (initialized with page parameter or 1 if not exist)
    const [page, setPage] = useState( Number(searchParams.get("page")) || 1 );

    // fetch data using useEffect (runs on first render and when page changes)
    useEffect(() => {
        async function fetchMovies(){
            try{
                const response = await fetch(popularMoviesAPI+"&page="+page);
                const data = await response.json();
                setMovies(data.results);
                setLoading(false);  // set loading to false after fetch data
            } catch(error) {
                console.error("Error fetching movies data:", error); 
            };
        }
        fetchMovies();
    }, [page]);

    // method to change page state and page (url) parameter 
    const changePage = (newPage) => {
        setPage(newPage);
        setSearchParams({ page: newPage });
    }

    return (
        <div className="home-page">
            {/* -------------- page header ------------- */}
            <div className="header">
                <h2>Popular Movies 📺</h2>
                <div className="page-nav">
                    <button onClick={() => page>1 && changePage(page - 1)}> <ArrowLeft/> </button>
                    <h3><span>Page</span> {page}</h3>
                    <button onClick={() => changePage(page + 1)}> <ArrowRight/> </button>
                </div>
            </div>

            {/* ------------- loading state -------------- */}
            {loading && (
                <p className="message">Loading movies...</p>
            )}

            {/* if movies list empty (after fetching data) */}
            {!loading && movies.length === 0 && (
                <p className="message">No movies found.</p>
            )}
            
            {/* --------------- display movies -------------- */}
            <div className="movies-grid">
                {movies.map( (movie) => ( <MovieCard key={movie.id} movie={movie} page={page} /> ) )}
            </div>
        </div>
    ) 
}

// Methode 2 to display movie details : 
// 1. use onMovieClick prop in MovieCard.jsx and use onClick={ () => onMovieClick(movie)} 
// 2. create : const [selectedMovie, setSelectedMovie] = useState(null)
// 3. add this property in MovieCard call : onMovieClick={setSelectedMovie}
// 4. in HomePage use if(selectedMovie){ return( ... ) }else { return( ... ) }
// 5. add a back button in movie details and use : onClick={ () => setSelectedMovie(null) }