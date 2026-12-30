import SectionHeading from "../components/SectionHeading";
import skillGroups from "../data/skills";

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <SectionHeading
          number="02"
          eyebrow="WHAT I WORK WITH"
          title="Tools of my trade."
          description="The technologies, concepts, and tools I use to bring digital products to life."
        />

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.number}>
              <div className="skill-card-header">
                <span>{group.number}</span>
                <span className="skill-card-dot" />
              </div>

              <h3>{group.title}</h3>
              <p>{group.description}</p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;