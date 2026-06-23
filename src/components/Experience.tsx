import SectionHead from "./SectionHead";

const bullets = [
  "Built and integrated 10+ REST APIs with Node.js, Express, and MongoDB to support secure, scalable fintech workflows.",
  "Developed and optimized React components to improve responsiveness and cut page load times.",
  "Implemented JWT-based authentication and authorization, and optimized MongoDB queries to reduce average API response time.",
  "Designed and delivered 5+ real-time dashboards for monitoring financial metrics and transactions.",
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 md:py-32">
      <SectionHead num="02" title="Experience" />

      <div className="border border-border rounded-lg bg-panel p-7 md:p-9">
        <div className="flex justify-between items-start flex-wrap gap-3 mb-1.5">
          <span className="font-mono text-[18px] font-semibold text-text">
            Freelance / Contract Developer
          </span>
          <span className="font-mono text-[12px] text-text-faint border border-border rounded-full px-3 py-1 whitespace-nowrap">
            May 2025 — Aug 2025
          </span>
        </div>
        <div className="text-teal text-sm mb-5">
          Koshpal — Personal Finance App, Jaipur (Remote)
        </div>
        <ul className="flex flex-col gap-3">
          {bullets.map((b) => (
            <li key={b} className="text-text-dim text-[15px] pl-5 relative">
              <span className="absolute left-0 text-amber text-[13px]">▸</span>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
