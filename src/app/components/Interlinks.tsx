import { isExternalHref, resolveInterlink } from '../content/interlinks';

export default function Interlinks({
  labels,
  tone = 'light',
}: {
  labels: string[];
  tone?: 'light' | 'dark';
}) {
  const isDark = tone === 'dark';
  const chip = isDark
    ? 'border-white/15 bg-[#1f2124] text-[#dddddd]'
    : 'border-[#0c0d0e]/12 bg-white text-[#1f2124]';
  const linkedChip = isDark
    ? 'hover:border-[#e4ad42] hover:text-[#e4ad42]'
    : 'hover:border-[#e4ad42] hover:bg-[#e4ad42]';

  return (
    <nav aria-label="Related pages" className="mt-6">
      <ul className="flex flex-wrap gap-2">
        {labels.map((label) => {
          const href = resolveInterlink(label);
          const base = `inline-flex border px-3 py-1.5 text-xs font-bold ${chip}`;

          return (
            <li key={label}>
              {href ? (
                <a
                  href={href}
                  {...(isExternalHref(href)
                    ? { target: '_blank', rel: 'noreferrer' }
                    : {})}
                  className={`${base} transition ${linkedChip}`}
                >
                  {label}
                </a>
              ) : (
                <span className={base}>{label}</span>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
