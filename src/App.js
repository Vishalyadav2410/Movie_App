import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SeatSelection from './pages/SeatSelection';
import Payment from './pages/Payment';
import Result from './pages/Result';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-center" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/seats/:movieId" element={<SeatSelection />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/result/:status" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
