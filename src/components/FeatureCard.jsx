import "./FeatureCard.css";

/**
 * FeatureCard – displays a single feature with an icon, title, and description.
 * Props:
 *   icon     {string}  – emoji or icon character
 *   title    {string}  – feature name
 *   description {string} – short description
 */
function FeatureCard({ icon, title, description }) {
  return (
    <article className="feature-card">
      <div className="feature-icon" aria-hidden="true">{icon}</div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-desc">{description}</p>
    </article>
  );
}

export default FeatureCard;
