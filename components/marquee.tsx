const items = [
  "Network Security",
  "Digital Forensics",
  "Software Engineering",
  "Creative Development",
  "Security Operations",
];

export default function Marquee() {
  const group = (
    <div className="marquee__group" aria-hidden="true">
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="marquee__item">{item}</span>
          <span className="marquee__dot" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee">
      <div className="marquee__track">
        {group}
        {group}
      </div>
    </div>
  );
}
