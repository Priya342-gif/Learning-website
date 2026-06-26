import HeroSection from "../components/HeroSection";
import FeatureCard from "../components/FeatureCard";
import TestimonialSection from "../components/TestimonialSection";
import CTABanner from "../components/CTABanner";
import Footer from "../components/Footer";
import "./LandingPage.css";

const features = [
  {
    id: 1,
    icon: "🗺️",
    title: "Structured Learning Paths",
    description:
      "Follow expertly designed roadmaps that take you from beginner to proficient step by step.",
  },
  {
    id: 2,
    icon: "📊",
    title: "Progress Tracking",
    description:
      "Visualise your progress with dashboards, streaks, and milestone badges that keep you motivated.",
  },
  {
    id: 3,
    icon: "🤝",
    title: "Community Support",
    description:
      "Learn alongside thousands of peers. Ask questions, share insights, and grow together.",
  },
  {
    id: 4,
    icon: "🎓",
    title: "Expert-Curated Content",
    description:
      "Every resource is hand-picked and reviewed by industry professionals to ensure top quality.",
  },
  {
    id: 5,
    icon: "📱",
    title: "Learn Anywhere",
    description:
      "Fully responsive experience across desktop, tablet, and mobile so you can learn on the go.",
  },
  {
    id: 6,
    icon: "🏅",
    title: "Earn Certificates",
    description:
      "Complete a path and earn a shareable certificate to showcase your new skills to employers.",
  },
];

function LandingPage() {
  return (
    <div className="landing">
      <HeroSection />

      <section className="features-section">
        <div className="features-wrapper">
          <div className="section-header">
            <h2>Why Choose SkillPath?</h2>
            <p>Everything you need to learn effectively, all in one place.</p>
          </div>
          <div className="features-grid">
            {features.map((f) => (
              <FeatureCard
                key={f.id}
                icon={f.icon}
                title={f.title}
                description={f.description}
              />
            ))}
          </div>
        </div>
      </section>

      <TestimonialSection />
      <CTABanner />
      <Footer />
    </div>
  );
}

export default LandingPage;
