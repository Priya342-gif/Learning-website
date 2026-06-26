import { Link } from "react-router-dom";
import "./CTABanner.css";

function CTABanner() {
  return (
    <section className="cta-banner">
      <div className="cta-content">
        <h2>Ready to Start Your Learning Journey?</h2>
        <p>
          Join over 50,000 learners who are already building skills that matter.
          Pick a path, set your pace, and start today — for free.
        </p>
        <div className="cta-actions">
          <Link to="/contact" className="cta-btn primary">
            Get in Touch
          </Link>
          <Link to="/about" className="cta-btn outline">
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CTABanner;
