import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./NotFoundPage.css";

function NotFoundPage() {
  return (
    <div className="not-found-page">
      <Navbar />

      <main className="not-found-main">
        <div className="not-found-content">
          <div className="not-found-graphic" aria-hidden="true">
            <span className="big-404">404</span>
            <span className="lost-icon">🧭</span>
          </div>
          <h1>You Seem Lost!</h1>
          <p>
            The page you're looking for doesn't exist, may have been moved, or
            the URL might be incorrect.
          </p>
          <div className="not-found-actions">
            <Link to="/" className="btn-home">
              ← Back to Home
            </Link>
            <Link to="/contact" className="btn-contact">
              Contact Support
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default NotFoundPage;
