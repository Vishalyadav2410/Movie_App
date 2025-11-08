import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookingContext } from '../contexts/BookingContext';
import './SeatSelection.css';

const ROWS = 5;
const COLS = 8;

// Seats are labelled A1, A2, ...
function generateSeats() {
  const seats = [];
  for (let r = 0; r < ROWS; r++) {
    const rowLetter = String.fromCharCode(65 + r);
    for (let c = 1; c <= COLS; c++) {
      seats.push(`${rowLetter}${c}`);
    }
  }
  return seats;
}

export default function SeatSelection() {
  const { selectedMovie, selectedSeats, setSelectedSeats } = useContext(BookingContext);
  const navigate = useNavigate();
  const [seats] = useState(generateSeats());

  useEffect(() => {
    if (!selectedMovie) {
      navigate('/');
    }
  }, [selectedMovie, navigate]);

  const toggleSeat = (seat) => {
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seat));
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const proceedToPay = () => {
    if (selectedSeats.length === 0) return;
    navigate('/payment');
  };

  if (!selectedMovie) return null;

  return (
    <div className="seat-container">
      <h2>{selectedMovie.title}</h2>
      <p>Select your seats:</p>
      <div className="seats-grid">
        {seats.map((seat) => (
          <button
            key={seat}
            className={`seat-btn ${selectedSeats.includes(seat) ? 'selected' : ''}`}
            onClick={() => toggleSeat(seat)}
          >
            {seat}
          </button>
        ))}
      </div>
      <button
        className="proceed-btn"
        disabled={selectedSeats.length === 0}
        onClick={proceedToPay}
      >
        Proceed to Pay
      </button>
    </div>
  );
}
