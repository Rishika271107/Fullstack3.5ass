import { Link } from 'react-router-dom';
import './pages.css';

export default function NotFound() {
  return (
    <div className="page-container">
      <div className="not-found">
        <h1 className="error-code">404</h1>
        <h2>Page Not Found</h2>
        <p>Sorry, the page you're looking for doesn't exist. It might have been moved or deleted.</p>
        <Link to="/" className="btn btn-primary">
          Return to Home
        </Link>
      </div>
    </div>
  );
}
