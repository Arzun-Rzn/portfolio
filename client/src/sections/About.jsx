import { ArrowUpRight, Code2, Layers3, Lightbulb } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import personal from "../data/personal";

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <SectionHeading
          number="01"
          eyebrow="A LITTLE ABOUT ME"
          title="Developer by craft. Curious by nature."
          description="A little about my background, approach, and the way I think about building for the web."
        />

        <div className="about-grid">
          <div className="about-main">
            <span className="about-mark">NJ.</span>

            <h3>
              I enjoy building things that are
              <span> useful, thoughtful, and well-crafted.</span>
            </h3>

            <p>{personal.summary}</p>

            <p>
              My work combines frontend development, practical problem-solving,
              and an interest in creating digital experiences that feel simple
              and intuitive to use.
            </p>

            <a
              className="text-link"
              href={`mailto:${personal.email}`}
            >
              Let's connect <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="about-cards">
            <article className="about-info-card">
              <Code2 size={24} />
              <h4>Development</h4>
              <p>Building interfaces with React and modern web technologies.</p>
            </article>

            <article className="about-info-card">
              <Layers3 size={24} />
              <h4>Architecture</h4>
              <p>Creating reusable components and maintainable applications.</p>
            </article>

            <article className="about-info-card">
              <Lightbulb size={24} />
              <h4>Problem Solving</h4>
              <p>Learning, exploring, and finding practical solutions.</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;