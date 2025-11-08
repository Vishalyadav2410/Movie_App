import { useParams, Link } from 'react-router-dom';
import './Result.css';

export default function Result() {
  const { status } = useParams(); // success | failure

  return (
    <div className="result-container">
      {status === 'success' ? (
        <>
          <h2 className="success">Payment Successful! 🎉</h2>
          <p>Your seats have been booked successfully.</p>
        </>
      ) : (
        <>
          <h2 className="failure">Payment Failed ❌</h2>
          <p>Something went wrong. Please try again.</p>
        </>
      )}
      <Link to="/" className="home-link">
        Back to Home
      </Link>
    </div>
  );
}
