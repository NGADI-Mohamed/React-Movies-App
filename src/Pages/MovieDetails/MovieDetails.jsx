import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import './MovieDetails.css'
import { ArrowLeft } from 'lucide-react';


// API constants
const baseUrl = "https://api.themoviedb.org/3/movie/";
const API_KEY = "?api_key=2bbae91bab1b83dab8fcd546e11697b4";

export default function MovieDetails(){

    // navigation hook
    const navigate = useNavigate();
    // get id and page number from routing path
    const { page, id } = useParams();
    // movie state
    const [movie, setMovie] = useState(null);
    // loading state
    const [loading, setLoading] = useState(true);

    // fetching movie details when the id changes
    useEffect( () => {
        async function fetchMovieDetails(){
            try {
                const response = await fetch(baseUrl + id + API_KEY);
                const data = await response.json();
                setMovie(data);
                setLoading(false);
            } catch(error) {
                console.error("Error fetching movies details:", error); 
            }
        }
        fetchMovieDetails();
    }, [id] )
    
    if(loading) return <p className="message">Loading...</p>;

    if(!movie) return <p className="message">Movie not found.</p>

    return(
        <>
        {/* return to home page and send page number */}
        <div className="details-header">
            <button onClick={() => navigate(`/?page=${page}`)}> <ArrowLeft size={25}/> </button>
            <h2>Movie Details 📺</h2>
        </div>
        <div className="movie-details">
            <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt="Movie Image" />
            <div className="details-info">
                <h1>{movie.title}</h1>
                <p>⭐ {movie.vote_average.toFixed(1)} / 10</p>
                <h3>Overview</h3>
                <p>{movie.overview}</p>
                <p><span>Genres : </span> {movie.genres.map((g) => g.name).join(" | ")}</p>
                <p><span>Release date :</span> {movie.release_date}</p>
                <p><span>Runtime :</span> {movie.runtime} min</p>
                <p><span>Language :</span> {movie.original_language}</p>
            </div>
        </div>
        </>
    )
}