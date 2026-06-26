import "./TestimonialSection.css";

const testimonials = [
  {
    id: 1,
    name: "Ananya Sharma",
    role: "Frontend Developer",
    avatar: "👩‍💻",
    text: "SkillPath completely transformed how I learn. The structured paths kept me focused and I landed my first dev job within 6 months!",
    rating: 5,
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Data Science Student",
    avatar: "👨‍🔬",
    text: "The progress tracking and bite-sized lessons make it easy to stay consistent. I've completed 3 full paths already and each one was excellent.",
    rating: 5,
  },
  {
    id: 3,
    name: "Priya Nair",
    role: "UX Designer",
    avatar: "🎨",
    text: "I love how SkillPath curates content from top sources and organises it so you never feel lost. Absolutely worth every minute.",
    rating: 5,
  },
];

function StarRating({ count }) {
  return (
    <div className="stars" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i}>★</span>
      ))}
    </div>
  );
}

function TestimonialSection() {
  return (
    <section className="testimonials">
      <div className="section-header">
        <h2>What Our Learners Say</h2>
        <p>Thousands of people have already levelled up their skills with SkillPath.</p>
      </div>
      <div className="testimonials-grid">
        {testimonials.map((t) => (
          <blockquote key={t.id} className="testimonial-card">
            <StarRating count={t.rating} />
            <p className="testimonial-text">"{t.text}"</p>
            <footer className="testimonial-author">
              <span className="author-avatar" aria-hidden="true">{t.avatar}</span>
              <div>
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </div>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

export default TestimonialSection;
