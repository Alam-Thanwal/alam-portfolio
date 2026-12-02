import { useState } from "react";
import {
  Mail,
  MessageCircle,
  MapPin,
  ArrowUpRight,
  Send,
  Check,
} from "lucide-react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = `Portfolio Contact - ${formData.name}`;

    const body = `
Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}
    `;

    window.location.href = `mailto:alamthanwal@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setSent(true);

    setTimeout(() => {
      setSent(false);
    }, 3000);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-card">
        <div className="contact-glow contact-glow-one"></div>
        <div className="contact-glow contact-glow-two"></div>

        <div className="contact-label">06 — GET IN TOUCH</div>

        <div className="contact-heading">
          <h2>
            Let's build something
            <span> meaningful.</span>
          </h2>

          <p>
            Have a project, opportunity or just want to say hello?
            Feel free to reach out.
          </p>
        </div>

        <div className="contact-content">
          {/* LEFT SIDE */}
          <div className="contact-info">
            <div className="contact-availability">
              <span></span>
              Available for opportunities
            </div>

            <h3>Let's talk.</h3>

            <p>
              I'm open to frontend, React and MERN opportunities,
              freelance projects and interesting collaborations.
            </p>

            <a
              href="mailto:alamthanwal@gmail.com"
              className="contact-email"
            >
              <Mail size={18} />
              <span>alamthanwal@gmail.com</span>
              <ArrowUpRight size={17} />
            </a>

            <div className="contact-meta">
              <div>
                <MapPin size={17} />
                <span>Mumbai, India</span>
              </div>

              <div>
                <MessageCircle size={17} />
                <span>Usually responds within 24 hours</span>
              </div>
            </div>

            <div className="contact-socials">
              <a
                href="https://github.com/Alam-Thanwal"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-social-icon">GH</span>
                GitHub
                <ArrowUpRight size={14} />
              </a>

              <a
                href="https://www.linkedin.com/in/alamgeerthanwal/"
                target="_blank"
                rel="noreferrer"
              >
               <span className="contact-social-icon">in</span>
                LinkedIn
                <ArrowUpRight size={14} />
              </a>

              <a
                href="https://wa.me/+918600780576"
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} />
                WhatsApp
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-input-group">
              <label htmlFor="name">Name</label>

              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-input-group">
              <label htmlFor="email">Email</label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-input-group">
              <label htmlFor="message">Message</label>

              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-submit">
              {sent ? (
                <>
                  <Check size={18} />
                  Message Ready
                </>
              ) : (
                <>
                  Send Message
                  <Send size={17} />
                </>
              )}
            </button>

            <span className="contact-form-note">
              Clicking send will open your email app.
            </span>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;