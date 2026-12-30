import { GraduationCap } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="container">
        <SectionHeading
          number="06"
          eyebrow="EDUCATION"
          title="My academic background."
        />

        <div className="education-card">
          <div className="education-icon">
            <GraduationCap size={30} />
          </div>

          <div className="education-details">
            <span className="education-period">GRADUATED · 2020</span>
            <h3>Bachelor of Technology</h3>
            <p className="education-degree">
              Electrical and Electronics Engineering
            </p>
            <p className="education-institute">
              Jawaharlal Nehru Technological University, Kakinada (JNTUK)
            </p>
          </div>

          <span className="education-year">2020</span>
        </div>
      </div>
    </section>
  );
}

export default Education;