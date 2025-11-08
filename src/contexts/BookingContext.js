import { createContext, useState } from 'react';

export const BookingContext = createContext();

export default function BookingProvider({ children }) {
  const [selectedMovie, setSelectedMovie] = useState(null); // {id, title, price}
  const [selectedSeats, setSelectedSeats] = useState([]); // array of seat numbers

  const clearBooking = () => {
    setSelectedMovie(null);
    setSelectedSeats([]);
  };

  return (
    <BookingContext.Provider
      value={{ selectedMovie, setSelectedMovie, selectedSeats, setSelectedSeats, clearBooking }}
    >
      {children}
    </BookingContext.Provider>
  );
}
