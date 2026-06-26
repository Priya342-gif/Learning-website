import { Link } from "react-router-dom";
import "./HeroSection.css";

function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-badge">🚀 New Paths Available</span>
        <h1 className="hero-title">
          Master Any Skill with a <span className="highlight">Guided Path</span>
        </h1>
        <p className="hero-subtitle">
          SkillPath breaks down complex topics into structured, bite-sized learning
          journeys. Track your progress, stay motivated, and reach your goals faster
          than ever before.
        </p>
        <div className="hero-actions">
          <Link to="/about" className="btn btn-primary">
            Get Started
          </Link>
          <Link to="/contact" className="btn btn-outline">
            Contact Us
          </Link>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <strong>50K+</strong>
            <span>Learners</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <strong>200+</strong>
            <span>Skill Paths</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <strong>4.9★</strong>
            <span>Rating</span>
          </div>
        </div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-card floating">
          <span>🏆</span>
          <div>
            <strong>Top Learner</strong>
            <p>JavaScript Path – 100%</p>
          </div>
        </div>
        <div className="hero-circle">
          <span className="circle-icon">📚</span>
        </div>
        <div className="hero-card floating delay">
          <span>🔥</span>
          <div>
            <strong>7-Day Streak</strong>
            <p>Keep it going!</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
