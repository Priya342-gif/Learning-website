import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./AboutPage.css";

const team = [
  { id: 1, name: "Sarah Johnson", role: "Co-Founder & CEO", avatar: "👩‍💼" },
  { id: 2, name: "David Chen", role: "Head of Curriculum", avatar: "👨‍🏫" },
  { id: 3, name: "Mia Patel", role: "Lead Engineer", avatar: "👩‍💻" },
];

const milestones = [
  { year: "2021", event: "SkillPath founded with a small team of educators and engineers." },
  { year: "2022", event: "Reached 10,000 learners and launched 50+ curated skill paths." },
  { year: "2023", event: "Introduced community forums and live mentorship sessions." },
  { year: "2024", event: "Surpassed 50,000 learners across 80+ countries worldwide." },
];

function AboutPage() {
  return (
    <div className="about-page">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="about-hero">
          <div className="about-hero-content">
            <span className="about-badge">🌍 Our Story</span>
            <h1>We Believe Learning Should Have <span className="highlight">No Limits</span></h1>
            <p>
              SkillPath was built by learners, for learners. Our mission is to make
              high-quality, structured education accessible to everyone — regardless
              of background, budget, or time zone.
            </p>
          </div>
        </section>

        {/* Purpose */}
        <section className="about-section">
          <div className="about-container">
            <div className="about-block">
              <h2>Our Purpose</h2>
              <p>
                The internet is full of information, but information alone doesn't
                create skills. SkillPath transforms scattered resources into clear,
                progressive learning journeys so you always know what to learn next
                and why it matters.
              </p>
              <p>
                We partner with industry experts to design paths that reflect
                real-world demands, ensuring every hour you invest translates into
                practical, employable skills.
              </p>
            </div>

            <div className="about-values">
              {[
                { icon: "🎯", label: "Clarity", desc: "Clear goals and structured steps" },
                { icon: "⚡", label: "Speed", desc: "Learn faster with curated content" },
                { icon: "❤️", label: "Community", desc: "Grow together with peers" },
                { icon: "🔓", label: "Access", desc: "Open to everyone, everywhere" },
              ].map((v) => (
                <div key={v.label} className="value-chip">
                  <span>{v.icon}</span>
                  <div>
                    <strong>{v.label}</strong>
                    <p>{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="about-section alt-bg">
          <div className="about-container">
            <h2 className="centered">Key Features</h2>
            <div className="features-list">
              {[
                { icon: "🗺️", title: "Guided Roadmaps", desc: "Step-by-step paths designed by experts." },
                { icon: "📊", title: "Progress Dashboard", desc: "Track every milestone and streak." },
                { icon: "🏅", title: "Certificates", desc: "Earn shareable credentials on completion." },
                { icon: "📱", title: "Mobile-Friendly", desc: "Learn seamlessly on any device." },
              ].map((f) => (
                <div key={f.title} className="feature-row">
                  <span className="feature-row-icon">{f.icon}</span>
                  <div>
                    <strong>{f.title}</strong>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Milestones */}
        <section className="about-section">
          <div className="about-container">
            <h2 className="centered">Our Journey</h2>
            <div className="timeline">
              {milestones.map((m) => (
                <div key={m.year} className="timeline-item">
                  <div className="timeline-year">{m.year}</div>
                  <div className="timeline-line"></div>
                  <div className="timeline-text">{m.event}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="about-section alt-bg">
          <div className="about-container">
            <h2 className="centered">Meet the Team</h2>
            <div className="team-grid">
              {team.map((member) => (
                <div key={member.id} className="team-card">
                  <span className="team-avatar">{member.avatar}</span>
                  <strong>{member.name}</strong>
                  <span>{member.role}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default AboutPage;
