import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import experience from "../data/experience";

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <SectionHeading
          number="03"
          eyebrow="MY JOURNEY"
          title="Experience that shapes my work."
          description="A timeline of my professional work and independent development experience."
        />

        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-item" key={item.number}>
              <div className="experience-meta">
                <span>{item.number}</span>
                <span>{item.period}</span>
              </div>

              <div className="experience-content">
                <h3>{item.role}</h3>
                <p className="experience-company">{item.company}</p>
                <p className="experience-description">{item.description}</p>

                <ul>
                  {item.responsibilities.map((responsibility) => (
                    <li key={responsibility}>{responsibility}</li>
                  ))}
                </ul>
              </div>

              <ArrowUpRight className="experience-arrow" size={22} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;