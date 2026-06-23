export default function Contact() {
  return (
    <section id="contact" className="py-32 md:py-36 text-center">
      <h2 className="font-mono font-semibold text-[clamp(26px,4.5vw,38px)] mb-4">
        Get in touch
      </h2>
      <p className="text-text-dim max-w-[480px] mx-auto mb-10 text-[16px]">
        Looking for SDE, full-stack, or AI engineer roles. Open to a quick
        conversation about what you&apos;re building.
      </p>
      <div className="flex justify-center gap-4 flex-wrap">
        <a
          href="mailto:keshav13112004@gmail.com"
          className="font-mono text-[13px] font-medium px-6 py-3 rounded-md bg-amber text-[#1a1305] hover:bg-[#f7bb5c] transition-colors"
        >
          ↗ Email me
        </a>
        <a
          href="https://github.com/KeshavKaushik13"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[13px] font-medium px-6 py-3 rounded-md border border-border text-text-dim hover:text-text hover:border-text-faint transition-colors"
        >
          ↗ GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/keshav-kaushik-00422026b/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[13px] font-medium px-6 py-3 rounded-md border border-border text-text-dim hover:text-text hover:border-text-faint transition-colors"
        >
          ↗ LinkedIn
        </a>
        <a
          href="https://leetcode.com/u/Keshav_Kaushik13/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[13px] font-medium px-6 py-3 rounded-md border border-border text-text-dim hover:text-text hover:border-text-faint transition-colors"
        >
          ↗ LeetCode
        </a>
      </div>
    </section>
  );
}
