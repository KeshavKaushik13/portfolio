import SectionHead from "./SectionHead";

const groups: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["C++", "Python", "JavaScript", "TypeScript"] },
  {
    label: "Frontend",
    items: ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS", "Redux Toolkit"],
  },
  {
    label: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST API Design",
      "FastAPI",
      "JWT Auth",
      "Webhooks",
      "Zod",
      "Prisma ORM",
    ],
  },
  { label: "Databases", items: ["PostgreSQL", "MongoDB", "Mongoose"] },
  {
    label: "AI & Automation",
    items: ["LangChain", "RAG", "LLM APIs", "n8n", "AI Agents"],
  },
  {
    label: "Core CS",
    items: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
  {
    label: "Tools",
    items: ["Git", "GitHub", "Docker", "Linux", "Postman", "VS Code", "Render", "Vercel"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 md:py-32">
      <SectionHead num="04" title="Stack" />

      <div className="border border-border rounded-lg bg-panel overflow-hidden">
        {groups.map((g, i) => (
          <div
            key={g.label}
            className={`grid grid-cols-1 md:grid-cols-[200px_1fr] ${
              i !== groups.length - 1 ? "border-b border-border" : ""
            }`}
          >
            <div className="font-mono text-[13px] text-text-faint px-6 py-5 flex items-center border-b md:border-b-0 md:border-r border-border">
              {g.label}
            </div>
            <div className="px-6 py-[18px] flex flex-wrap gap-2.5 items-center">
              {g.items.map((item) => (
                <span
                  key={item}
                  className="text-[13.5px] text-text px-3 py-1.5 rounded-md bg-panel-raised border border-border"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
