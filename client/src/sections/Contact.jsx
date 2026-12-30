import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { SiGithub } from "react-icons/si";
import SectionHeading from "../components/SectionHeading";
import personal from "../data/personal";

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <SectionHeading
          number="07"
          eyebrow="GET IN TOUCH"
          title="Have something in mind?"
          description="I'm open to discussing opportunities, collaborations, and interesting projects."
        />

        <div className="contact-grid">
          <div className="contact-main">
            <span className="contact-small-label">LET'S WORK TOGETHER</span>

            <h3>
              Have an idea?
              <br />
              <span>Let's make it happen.</span>
            </h3>

            <a
              className="contact-email"
              href={`mailto:${personal.email}`}
            >
              {personal.email}
              <ArrowUpRight size={20} />
            </a>
          </div>

          <div className="contact-details">
            <div className="contact-detail">
              <Mail size={19} />
              <div>
                <span>Email</span>
                <a href={`mailto:${personal.email}`}>{personal.email}</a>
              </div>
            </div>

            <div className="contact-detail">
              <Phone size={19} />
              <div>
                <span>Phone</span>
                <a href={`tel:${personal.phone.replace(/\s/g, "")}`}>
                  {personal.phone}
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <MapPin size={19} />
              <div>
                <span>Location</span>
                <p>{personal.location}</p>
              </div>
            </div>

            <div className="contact-detail">
              <SiGithub size={18} />
              <div>
                <span>GitHub</span>
                <a href={personal.github} target="_blank" rel="noreferrer">
                  github.com/Arzun-Rzn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;