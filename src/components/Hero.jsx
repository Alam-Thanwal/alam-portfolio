import { ArrowDown, ArrowUpRight } from "lucide-react";
import "./Hero.css";

function Hero() {
  return (
    <main className="hero" id="home">
      <div className="hero-content">
        <p className="hero-label">MERN STACK DEVELOPER</p>

        <h1>
          Building Digital
          <br />
          <span>Experiences</span> That Matter.
        </h1>

        <p className="hero-description">
          Hi, I'm Alam Thanwal. I build modern, responsive and
          user-focused web applications using React, JavaScript and
          the MERN stack.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            View My Work
            <ArrowUpRight size={18} />
          </a>

          <a href="#about" className="secondary-button">
            About Me
          </a>
        </div>
      </div>

      <div className="hero-scroll">
        <ArrowDown size={16} />
        <span>Scroll to explore</span>
      </div>
    </main>
  );
}

export default Hero;