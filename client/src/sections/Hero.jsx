
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Code2,
  Layers3,
  Sparkles,
} from "lucide-react";
import { SiGithub } from "react-icons/si";

import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-container">

        {/* LEFT CONTENT */}

        <div className="hero-content">

          <div className="hero-availability">
            <span className="availability-dot"></span>
            AVAILABLE FOR OPPORTUNITIES
          </div>

          <p className="hero-intro">
            HELLO, I'M NAGARJUNA JOGI
          </p>

          <h1 className="hero-title">
            Building
            <br />

            <span className="hero-title-outline">
              digital
            </span>

            <br />

            experiences<span className="hero-period">.</span>
          </h1>

          <div className="hero-description">
            <span className="hero-description-line"></span>

            <p>
              I'm a <strong>Frontend Developer & UI Engineer</strong>
              &nbsp; with 2+ years of experience creating responsive,
              interactive and user-focused web applications.
            </p>
          </div>

          <div className="hero-actions">

            <a href="#projects" className="btn btn-primary">
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a
              href="mailto:nagarjunajogi08@gmail.com"
              className="btn btn-outline"
            >
              Get In Touch
              <Mail size={17} />
            </a>

          </div>

          {/* SOCIAL LINKS */}

          <div className="hero-socials">

            <span className="hero-social-label">
              FIND ME ON
            </span>

            <a
              href="https://github.com/Arzun-Rzn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <SiGithub size={18} />
            </a>

            <a
              href="mailto:nagarjunajogi08@gmail.com"
              aria-label="Email"
            >
              <Mail size={19} />
            </a>

          </div>

        </div>

        {/* RIGHT VISUAL */}

        <div className="hero-visual">

          <div className="hero-visual-grid"></div>

          <div className="hero-orbit orbit-one"></div>
          <div className="hero-orbit orbit-two"></div>

          <div className="hero-core">

            <div className="hero-core-inner">
              <span className="core-small-text">
                DESIGN
              </span>

              <Code2 size={54} strokeWidth={1.2} />

              <span className="core-main-text">
                CREATE.
              </span>

              <span className="core-small-text">
                DEVELOP · REPEAT
              </span>
            </div>

          </div>

          <div className="hero-floating-card hero-card-top">
            <Code2 size={17} />
            <span>Clean Code</span>
          </div>

          <div className="hero-floating-card hero-card-bottom">
            <Layers3 size={17} />
            <span>Creative UI</span>
          </div>

          <div className="hero-visual-index">
            <Sparkles size={15} />
            <span>01 / INTRODUCTION</span>
          </div>

          <div className="hero-visual-corner">
            NJ<span>.</span>
          </div>

        </div>

      </div>

      {/* BOTTOM INFORMATION */}

      <div className="hero-bottom">

        <a href="#about" className="hero-scroll">
          <span className="hero-scroll-icon">
            <ArrowDown size={16} />
          </span>

          SCROLL TO EXPLORE
        </a>

        <div className="hero-highlights">

          <div className="hero-highlight">
            <span className="highlight-number">02+</span>
            <span className="highlight-text">
              YEARS EXPERIENCE
            </span>
          </div>

          <div className="hero-highlight">
            <span className="highlight-number">05</span>
            <span className="highlight-text">
              FEATURED PROJECTS
            </span>
          </div>

          <div className="hero-highlight">
            <span className="highlight-number">MERN</span>
            <span className="highlight-text">
              STACK KNOWLEDGE
            </span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
