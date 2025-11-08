import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import movies from '../data/movies';
import { BookingContext } from '../contexts/BookingContext';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();
  const { setSelectedMovie, clearBooking } = useContext(BookingContext);

  const handleSelectMovie = (movie) => {
    clearBooking();
    setSelectedMovie(movie);
    navigate(`/seats/${movie.id}`);
  };

  return (
    <div className="home-container">
      <h1 className="title">Now Showing</h1>
      <div className="movie-grid">
        {movies.map((movie) => (
          <div key={movie.id} className="movie-card" onClick={() => handleSelectMovie(movie)}>
            <img src={movie.poster} alt={movie.title} />
            <div className="info">
              <h3>{movie.title}</h3>
              <p>₹{movie.price} per seat</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
