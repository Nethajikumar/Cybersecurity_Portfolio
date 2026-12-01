export default function SkillCard({ name, summary, tag }) {
  return (
    <div className="rounded-xl border border-[#263449] bg-[#151F30] p-5 transition-colors hover:border-[#22D3EE]/50">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-base font-semibold text-[#F8FAFC]">{name}</h3>
        {tag && (
          <span className="shrink-0 rounded-md border border-[#263449] bg-[#0B1120] px-2 py-0.5 font-mono text-[11px] text-[#22D3EE]">
            {tag}
          </span>
        )}
      </div>
      {summary && (
        <p className="mt-2.5 text-sm text-[#94A3B8] leading-relaxed">{summary}</p>
      )}
    </div>
  );
}
