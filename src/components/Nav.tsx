const links = [
  { href: "#about", label: "About", idx: "01" },
  { href: "#experience", label: "Experience", idx: "02" },
  { href: "#projects", label: "Projects", idx: "03" },
  { href: "#skills", label: "Stack", idx: "04" },
  { href: "#contact", label: "Contact", idx: "05" },
];

export default function Nav() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-bg/85 backdrop-blur-md border-b border-border">
      <div className="max-w-[1080px] mx-auto px-8 h-16 flex items-center justify-between">
        <a href="#" className="font-mono font-semibold text-[15px] flex items-center gap-2">
          <span className="w-[7px] h-[7px] rounded-full bg-teal shadow-[0_0_8px_var(--teal)]" />
          keshav.dev
        </a>
        <div className="hidden md:flex gap-8 font-mono text-[13px] text-text-dim">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hover:text-amber transition-colors"
            >
              <span className="text-text-faint mr-1.5">{l.idx}</span>
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
