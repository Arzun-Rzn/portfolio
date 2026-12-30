import { Code2, Layout, Smartphone, Wrench } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

const services = [
  {
    number: "01",
    icon: Layout,
    title: "Frontend Development",
    description:
      "Responsive and interactive web interfaces built with React and modern JavaScript.",
  },
  {
    number: "02",
    icon: Code2,
    title: "Website Development",
    description:
      "Clean, structured websites designed around your content, goals, and users.",
  },
  {
    number: "03",
    icon: Smartphone,
    title: "Responsive UI",
    description:
      "Consistent experiences across desktop, tablet, and mobile devices.",
  },
  {
    number: "04",
    icon: Wrench,
    title: "Frontend Integration",
    description:
      "Connecting interfaces with APIs, application data, and backend services.",
  },
];

function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionHeading
          number="05"
          eyebrow="WHAT I CAN DO"
          title="Turning ideas into interfaces."
          description="Development capabilities I can bring to a project."
        />

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.number}>
                <div className="service-top">
                  <span>{service.number}</span>
                  <Icon size={25} />
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;