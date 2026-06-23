export default function Hero() {
  return (
    <header className="min-h-screen flex flex-col justify-center pt-16 relative">
      <div className="max-w-[1080px] mx-auto px-8 w-full">
        <p className="font-mono text-sm text-teal mb-6 tracking-wide">
          Available for SDE / Full Stack / AI Engineer roles
        </p>

        <h1 className="font-mono font-semibold text-[clamp(34px,5.5vw,56px)] leading-[1.12] tracking-tight text-text">
          Keshav Kaushik
        </h1>

        <p className="font-mono text-[clamp(16px,2vw,20px)] text-amber mt-3">
          Full Stack Developer (MERN)
        </p>

        <p className="text-text-dim text-[16px] md:text-[17px] leading-relaxed max-w-[640px] mt-7">
          I build and deploy multi-role web applications using REST API design,
          JWT authentication, role-based access control, and MongoDB schema
          modeling. My work spans healthcare and collaboration platforms with
          isolated dashboards, payment integration, image uploads, request
          validation, and secure auth flows using bcrypt and Zod — backed by a
          strong DSA foundation and core CS grounding in OS, DBMS, and OOP.
        </p>

        <div className="flex gap-4 mt-10 flex-wrap">
          <a
            href="#projects"
            className="font-mono text-[13px] font-medium px-6 py-3 rounded-md bg-amber text-[#1a1305] hover:bg-[#f7bb5c] transition-colors"
          >
            View projects
          </a>
          <a
            href="#contact"
            className="font-mono text-[13px] font-medium px-6 py-3 rounded-md border border-border text-text-dim hover:text-text hover:border-text-faint transition-colors"
          >
            Get in touch
          </a>
        </div>
      </div>
    </header>
  );
}
