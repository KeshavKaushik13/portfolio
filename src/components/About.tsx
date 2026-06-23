import SectionHead from "./SectionHead";

const stats = [
  { v: "300+", l: "LeetCode solved" },
  { v: "27+", l: "REST endpoints shipped" },
  { v: "Top 3%", l: "JEE Mains 2022" },
  { v: "100·94·100·100", l: "BoardPass Lighthouse" },
];

export default function About() {
  return (
    <section id="about" className="py-28 md:py-32">
      <SectionHead num="01" title="About" />

      <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-12 md:gap-16">
        <div className="flex flex-col gap-[18px] text-text-dim text-[16px] leading-relaxed">
          <p>
            I&apos;m a final-year{" "}
            <strong className="text-text font-semibold">
              B.Tech CSE student at LNMIIT, Jaipur
            </strong>{" "}
            (2026 batch), building production-style full-stack systems with a
            focus on backend correctness: REST API design, JWT authentication,
            role-based access control, and database-level guarantees that hold
            up under concurrent use.
          </p>
          <p>
            My project <strong className="text-text font-semibold">BoardPass</strong>{" "}
            uses PostgreSQL&apos;s{" "}
            <span className="text-teal font-medium">SELECT FOR UPDATE</span>{" "}
            row-locking inside Supabase RPCs to prevent double-booking under
            concurrent requests, and{" "}
            <strong className="text-text font-semibold">Prescripto</strong> is a
            three-role healthcare platform with 27 REST endpoints and dual
            payment gateway integration.
          </p>
          <p>
            Outside of resume projects, I&apos;ve been going deep on{" "}
            <strong className="text-text font-semibold">AI engineering</strong> —
            RAG pipelines, LangChain/LangGraph, and agent workflows — alongside
            automation work in n8n. I&apos;m currently looking for SDE,
            full-stack, or AI engineer roles.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-px bg-border border border-border rounded-lg overflow-hidden self-start">
          {stats.map((s) => (
            <div key={s.l} className="bg-panel p-5 min-w-0">
              <div className="font-mono text-[20px] md:text-[22px] font-semibold text-amber leading-tight whitespace-nowrap overflow-hidden">
                {s.v}
              </div>
              <div className="text-[12px] text-text-faint mt-1.5 uppercase tracking-wide">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}