function SectionHeading({ number, eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <div className="section-eyebrow">
        <span>{number}</span>
        <span className="eyebrow-line" />
        <span>{eyebrow}</span>
      </div>

      <h2>{title}</h2>

      {description && <p>{description}</p>}
    </div>
  );
}

export default SectionHeading;