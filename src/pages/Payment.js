import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookingContext } from '../contexts/BookingContext';
import './Payment.css';
import { toast } from 'react-toastify';

export default function Payment() {
  const { selectedMovie, selectedSeats, clearBooking } = useContext(BookingContext);
  const navigate = useNavigate();
  const [status, setStatus] = useState('idle'); // idle | processing

  useEffect(() => {
    if (!selectedMovie || selectedSeats.length === 0) {
      navigate('/');
    }
  }, [selectedMovie, selectedSeats, navigate]);

  const amount = selectedMovie ? selectedMovie.price * selectedSeats.length : 0;

  const handlePay = () => {
    setStatus('processing');
    // Simulate payment API delay
    setTimeout(() => {
      const isSuccess = Math.random() > 0.3; // 70% success rate
      const resultStatus = isSuccess ? 'success' : 'failure';
      if (isSuccess) {
        toast.success('Booking successful! Enjoy your movie 🍿');
      } else {
        toast.error('Payment failed. Please try again.');
      }
      clearBooking();
      navigate(`/result/${resultStatus}`);
    }, 2000);
  };

  if (!selectedMovie) return null;

  return (
    <div className="payment-container">
      <h2>Payment Summary</h2>
      <div className="summary-card">
        <p>
          <strong>Movie:</strong> {selectedMovie.title}
        </p>
        <p>
          <strong>Total Seats:</strong> {selectedSeats.length}
        </p>
        <p>
          <strong>Amount:</strong> ₹{amount}
        </p>
      </div>
      <button className="pay-btn" onClick={handlePay} disabled={status === 'processing'}>
        {status === 'processing' ? 'Processing...' : 'Pay Now'}
      </button>
    </div>
  );
}
