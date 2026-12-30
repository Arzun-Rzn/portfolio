import { ArrowUpRight, Mail } from "lucide-react";
import { SiGithub } from "react-icons/si";
import personal from "../data/personal";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <span className="footer-label">HAVE A PROJECT IN MIND?</span>
          <h2>Let's build something meaningful.</h2>
        </div>

        <a className="footer-contact" href={`mailto:${personal.email}`}>
          Get in touch <ArrowUpRight size={20} />
        </a>
      </div>

      <div className="footer-bottom">
        <a className="footer-logo" href="#home">
          NJ<span>.</span>
        </a>

        <p>Designed & developed by Nagarjuna Jogi.</p>

        <div className="footer-links">
          <a href={personal.github} target="_blank" rel="noreferrer">
            <SiGithub size={18} />
          </a>
          <a href={`mailto:${personal.email}`}>
            <Mail size={18} />
          </a>
        </div>

        <span className="copyright">
          © {new Date().getFullYear()} All rights reserved.
        </span>
      </div>
    </footer>
  );
}

export default Footer;