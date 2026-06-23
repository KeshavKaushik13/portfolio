type Project = {
  title: string;
  sub: string;
  diag: { k: string; v: string }[];
  bullets: string[];
  stack: string[];
  github: string;
  demo: string;
};

const projects: Project[] = [
  {
    title: "BoardPass",
    sub: "Flight management PWA — full stack",
    diag: [
      { k: "concurrency_model", v: "row-level lock via SELECT FOR UPDATE" },
      { k: "security", v: "Row Level Security across 5 tables" },
      { k: "data_handling", v: "passport data excluded from client persistence" },
      { k: "lighthouse", v: "100 / 94 / 100 / 100" },
    ],
    bullets: [
      "Built a production-like seat reservation flow where PostgreSQL row-locking inside Supabase RPCs prevents double-booking under concurrent requests.",
      "Enforced a BEFORE UPDATE trigger at the database level so cancellation rules can't be bypassed by the client.",
      "Wired up Supabase Realtime for live seat-map updates across 180-seat aircraft layouts, with Zustand + partialize for selective localStorage persistence.",
    ],
    stack: ["Next.js 14", "Supabase", "PostgreSQL", "Zustand", "TypeScript", "Zod", "Tailwind CSS"],
    github: "https://github.com/KeshavKaushik13/flight-management-app",
    demo: "https://flight-management-app-boardpass.vercel.app/",
  },
  {
    title: "Prescripto",
    sub: "Multi-tenant healthcare platform — full stack",
    diag: [
      { k: "roles", v: "Patient · Doctor · Admin, isolated dashboards" },
      { k: "endpoints", v: "27 REST routes across 3 role-based routers" },
      { k: "payments", v: "Razorpay + Stripe, dual gateway" },
      { k: "deploy", v: "split architecture, 3 services" },
    ],
    bullets: [
      "Architected a 3-role platform with role-specific route guards and JWT session management, blocking unauthorized access to other roles' dashboards and APIs.",
      "Designed and shipped 27 RESTful endpoints across Admin, Doctor, and Patient routers, with Cloudinary handling image uploads.",
      "Deployed a split architecture — Express backend on Render, two separate React frontends on Vercel — with environment-based configuration per service.",
    ],
    stack: ["React.js", "Node.js", "Express", "MongoDB", "Mongoose", "JWT", "Cloudinary"],
    github: "https://github.com/KeshavKaushik13/prescripto-full-stack",
    demo: "https://prescripto-full-stack-nu.vercel.app/",
  },
  {
    title: "DocuMind",
    sub: "Multi-document RAG research assistant",
    diag: [
      { k: "retrieval", v: "pgvector + hybrid search" },
      { k: "llm", v: "Groq inference, Cohere reranking" },
      { k: "orchestration", v: "LangChain pipeline" },
      { k: "api", v: "FastAPI backend" },
    ],
    bullets: [
      "Built a multi-document RAG pipeline that lets users query across several documents at once, rather than one file at a time.",
      "Used PostgreSQL with pgvector for embedding storage and retrieval, paired with Cohere reranking to surface the most relevant chunks before generation.",
      "Built specifically as a portfolio differentiator for AI engineer roles.",
    ],
    stack: ["FastAPI", "LangChain", "PostgreSQL", "pgvector", "Groq", "Cohere"],
    github: "https://github.com/KeshavKaushik13",
    demo: "#",
  },
];

function ProjectCard({ p }: { p: Project }) {
  return (
    <div className="border border-border rounded-xl bg-panel overflow-hidden mb-6">
      <div className="flex justify-between items-start gap-4 flex-wrap px-7 md:px-8 pt-7">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[20px] md:text-[21px] font-semibold text-text">
            {p.title}
          </span>
          <span className="text-text-faint text-[13px]">{p.sub}</span>
        </div>
        <span className="font-mono text-[11px] text-teal bg-teal-dim border border-[#3a6a5e] rounded-full px-3 py-1.5 flex items-center gap-1.5 whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-teal" />
          Live
        </span>
      </div>

      <div className="mx-7 md:mx-8 mt-5 bg-bg border border-border rounded-md px-[18px] py-4 font-mono text-[12.5px] text-text-dim leading-[1.85]">
        {p.diag.map((d) => (
          <div key={d.k}>
            <span className="text-text-faint">{d.k}</span>
            <span className="text-text-faint"> → </span>
            {d.v}
          </div>
        ))}
      </div>

      <ul className="px-7 md:px-8 pt-5 pb-1 flex flex-col gap-3">
        {p.bullets.map((b) => (
          <li key={b} className="text-text-dim text-[14.5px] pl-5 relative">
            <span className="absolute left-0 text-amber text-[12px]">▸</span>
            {b}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2 px-7 md:px-8 pt-2 pb-7">
        {p.stack.map((s) => (
          <span
            key={s}
            className="font-mono text-[11.5px] text-text-dim border border-border rounded px-2.5 py-1 bg-panel-raised"
          >
            {s}
          </span>
        ))}
      </div>

      <div className="flex gap-px border-t border-border bg-border">
        <a
          href={p.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-panel text-center py-3.5 font-mono text-[12.5px] text-text-dim hover:bg-panel-raised hover:text-amber transition-colors"
        >
          ↗ View code
        </a>
        <a
          href={p.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-panel text-center py-3.5 font-mono text-[12.5px] text-text-dim hover:bg-panel-raised hover:text-amber transition-colors"
        >
          ↗ Live demo
        </a>
      </div>
    </div>
  );
}

import SectionHead from "./SectionHead";

export default function Projects() {
  return (
    <section id="projects" className="py-28 md:py-32">
      <SectionHead num="03" title="Projects" />
      <p className="text-text-dim max-w-[620px] mb-12 text-[16px]">
        Three projects, three different problems: preventing race conditions,
        isolating roles at scale, and making a document archive answer
        questions across files.
      </p>

      {projects.map((p) => (
        <ProjectCard key={p.title} p={p} />
      ))}
    </section>
  );
}
