export default function Footer() {
  return (
    <footer className="border-t border-border py-7 text-center font-mono text-[12px] text-text-faint">
      <div className="max-w-[1080px] mx-auto px-8">
        © {new Date().getFullYear()} Keshav Kaushik
      </div>
    </footer>
  );
}
