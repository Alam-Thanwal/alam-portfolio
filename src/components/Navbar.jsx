
import { useState } from "react";
import { Menu, X } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo">
          <span>A</span>
          <strong>Alam.</strong>
        </div>

        <div className="navbar-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="navbar-socials">
          <a
            href="https://github.com/Alam-Thanwal"
            target="_blank"
            rel="noreferrer"
            className="social-text"
          >
            GitHub
          </a>

         <a
            href="https://www.linkedin.com/in/alamgeerthanwal/"
            target="_blank"
            rel="noreferrer"
            className="social-text"
          >
            LinkedIn
          </a>

          <a href="/admin/login" className="admin-button">
            🔐 Only Alam
          </a>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}>
        <div className="mobile-liquid mobile-liquid-one"></div>
        <div className="mobile-liquid mobile-liquid-two"></div>

        <div className="mobile-menu-content">
          <a href="#home" onClick={closeMenu}>
            Home
          </a>

          <a href="#about" onClick={closeMenu}>
            About
          </a>

          <a href="#skills" onClick={closeMenu}>
            Skills
          </a>

          <a href="#projects" onClick={closeMenu}>
            Projects
          </a>

          <a href="#experience" onClick={closeMenu}>
            Experience
          </a>

          <a href="#education" onClick={closeMenu}>
            Education
          </a>

          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>

          <a href="/admin/login" className="mobile-admin-button">
            🔐 Only Alam
          </a>

          <div className="mobile-socials">
            <a
              href="https://github.com/Alam-Thanwal"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a 
            href="https://www.linkedin.com/in/alamgeerthanwal/" 
            target="_blank"
            rel="noreferrer"
            >
            LinkedIn
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
