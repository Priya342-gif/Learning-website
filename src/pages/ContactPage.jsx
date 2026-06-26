import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./ContactPage.css";

const initialForm = { name: "", email: "", subject: "", message: "" };

function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Controlled input handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear individual field error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Validation
  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim()) newErrors.subject = "Subject is required.";
    if (!form.message.trim()) newErrors.message = "Message is required.";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    // Success
    setSubmitted(true);
    setForm(initialForm);
    setErrors({});
  };

  const handleReset = () => setSubmitted(false);

  return (
    <div className="contact-page">
      <Navbar />

      <main className="contact-main">
        <div className="contact-container">
          {/* Left info panel */}
          <aside className="contact-info">
            <h1>Get in Touch</h1>
            <p>
              Have a question, suggestion, or just want to say hello? Fill in
              the form and we'll get back to you within 24 hours.
            </p>

            <div className="info-items">
              <div className="info-item">
                <span>📧</span>
                <div>
                  <strong>Email</strong>
                  <p>hello@skillpath.dev</p>
                </div>
              </div>
              <div className="info-item">
                <span>🐦</span>
                <div>
                  <strong>Twitter</strong>
                  <p>@SkillPathDev</p>
                </div>
              </div>
              <div className="info-item">
                <span>💼</span>
                <div>
                  <strong>LinkedIn</strong>
                  <p>linkedin.com/company/skillpath</p>
                </div>
              </div>
            </div>
          </aside>

          {/* Form panel */}
          <div className="contact-form-wrapper">
            {submitted ? (
              <div className="success-message" role="alert">
                <span className="success-icon">✅</span>
                <h2>Message Sent!</h2>
                <p>
                  Thanks for reaching out. We'll get back to you within 24 hours.
                </p>
                <button className="btn-send" onClick={handleReset}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                <h2>Send a Message</h2>

                {/* Name */}
                <div className={`form-group ${errors.name ? "has-error" : ""}`}>
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-describedby={errors.name ? "name-error" : undefined}
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <span id="name-error" className="error-msg" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className={`form-group ${errors.email ? "has-error" : ""}`}>
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-describedby={errors.email ? "email-error" : undefined}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <span id="email-error" className="error-msg" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>

                {/* Subject */}
                <div className={`form-group ${errors.subject ? "has-error" : ""}`}>
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="What is this about?"
                    aria-describedby={errors.subject ? "subject-error" : undefined}
                    aria-invalid={!!errors.subject}
                  />
                  {errors.subject && (
                    <span id="subject-error" className="error-msg" role="alert">
                      {errors.subject}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div className={`form-group ${errors.message ? "has-error" : ""}`}>
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Write your message here..."
                    aria-describedby={errors.message ? "message-error" : undefined}
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && (
                    <span id="message-error" className="error-msg" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                <button type="submit" className="btn-send">
                  Send Message 🚀
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ContactPage;
