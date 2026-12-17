import { type ReactNode } from 'react';
import { linkableCityNames, resolveInterlink } from '../content/interlinks';

const cityPattern = new RegExp(
  `\\b(${linkableCityNames.map((name) => name.replaceAll(' ', '\\s')).join('|')})\\b`,
  'g'
);

/**
 * Renders a paragraph and turns the first mention of each city that has a
 * page on the main site into a contextual link (PDF developer note).
 */
export default function LinkedText({
  text,
  className,
  tone = 'light',
}: {
  text: string;
  className?: string;
  tone?: 'light' | 'dark';
}) {
  const seen = new Set<string>();
  const parts: ReactNode[] = [];
  let last = 0;
  const linkClass =
    tone === 'dark'
      ? 'font-semibold text-[#e4ad42] underline decoration-[#e4ad42]/50 underline-offset-4 transition hover:decoration-[#e4ad42]'
      : 'font-semibold text-[#8a5f17] underline decoration-[#e4ad42] underline-offset-4 transition hover:text-[#0c0d0e]';

  for (const match of text.matchAll(cityPattern)) {
    const name = match[0];
    const index = match.index;
    // "Bradenton Beach" and "West Bradenton" are different places.
    const after = text.slice(index + name.length, index + name.length + 6);
    const before = text.slice(Math.max(0, index - 5), index);
    const href = resolveInterlink(name);
    if (
      !href ||
      seen.has(name) ||
      after.startsWith(' Beach') ||
      after.startsWith(' Sprin') ||
      before.endsWith('West ') ||
      before.endsWith('outh ')
    ) {
      continue;
    }
    seen.add(name);
    parts.push(
      text.slice(last, index),
      <a
        key={`${name}-${index}`}
        href={href}
        target="_blank"
        rel="noreferrer"
        className={linkClass}
      >
        {name}
      </a>
    );
    last = index + name.length;
  }
  parts.push(text.slice(last));

  return <p className={className}>{parts}</p>;
}
