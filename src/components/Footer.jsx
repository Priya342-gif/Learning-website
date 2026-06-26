import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h3>🎯 SkillPath</h3>
          <p>Empowering learners to reach their full potential through structured, guided learning paths.</p>
        </div>

        <div className="footer-nav">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Get in Touch</h4>
          <p>📧 hello@skillpath.dev</p>
          <p>🐦 @SkillPathDev</p>
          <p>💼 linkedin.com/skillpath</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} SkillPath. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
