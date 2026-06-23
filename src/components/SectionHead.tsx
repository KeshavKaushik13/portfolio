export default function SectionHead({
  num,
  title,
}: {
  num: string;
  title: string;
}) {
  return (
    <div className="flex items-baseline gap-4 mb-14">
      <span className="font-mono text-[13px] text-amber">{num}</span>
      <h2 className="font-mono text-[28px] font-semibold text-text">{title}</h2>
      <span className="flex-1 h-px bg-border" />
    </div>
  );
}
