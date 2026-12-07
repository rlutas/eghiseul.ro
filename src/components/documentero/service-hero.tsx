import Link from 'next/link';
import type { ReactNode } from 'react';
import { Btn, Eyebrow } from './ui';

/**
 * The top of a documentero document page: breadcrumb, headline, an anchor
 * button, three facts, an image, and a "Cum obții …" card built only from
 * what the page itself says (who issues the act, where the request goes).
 * documentero.ro is informational (12.2026): no prices, no order links.
 */
export function ServiceHero({
  crumb,
  eyebrow,
  title,
  intro,
  secondary,
  facts,
  media,
  howTitle,
  howSteps,
  note,
  anchorId,
}: {
  crumb: string;
  eyebrow: string;
  title: string;
  intro: string;
  secondary?: { label: string; href: string };
  facts: Array<[string, string]>;
  media?: ReactNode;
  /** Card heading, e.g. "Cum obții duplicatul certificatului de naștere". */
  howTitle: string;
  howSteps: string[];
  note?: string;
  anchorId?: string;
}) {
  return (
    <section id={anchorId} className="mx-auto mt-9 flex w-full max-w-[1312px] flex-col gap-9 px-4 sm:px-6 lg:px-8">
      <nav aria-label="breadcrumb" className="flex gap-2 text-[13px] text-d-muted">
        <Link href="/" className="text-d-muted hover:text-d-ink">Acasă</Link>
        <span>/</span>
        <span className="text-d-ink">{crumb}</span>
      </nav>
      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-7">
          <div className="d-rise"><Eyebrow>{eyebrow}</Eyebrow></div>
          <h1 style={{ animationDelay: '80ms' }} className="d-rise m-0 text-[36px] font-bold leading-[1.02] tracking-[-0.035em] sm:text-[48px] lg:text-[56px]">{title}</h1>
          <p style={{ animationDelay: '160ms' }} className="d-rise m-0 max-w-[640px] text-[17px] leading-[1.55] text-d-muted sm:text-[19px]">{intro}</p>
          {secondary && (
            <div style={{ animationDelay: '240ms' }} className="d-rise flex flex-wrap items-center gap-3.5">
              <Btn href={secondary.href} primary={false}>{secondary.label}</Btn>
            </div>
          )}
          <div className="grid gap-4 pt-2 sm:grid-cols-3">
            {facts.map(([a, b]) => (
              <div key={a} className="flex flex-col gap-1">
                <span className="text-[26px] font-bold tracking-[-0.03em] sm:text-[28px]">{a}</span>
                <span className="text-[13px] text-d-muted">{b}</span>
              </div>
            ))}
          </div>
          {media && <div className="mt-2 h-[240px] overflow-hidden rounded-[20px] sm:h-[300px]">{media}</div>}
        </div>
        <aside style={{ animationDelay: '200ms' }} className="d-rise flex flex-col gap-4 rounded-3xl border border-d-line bg-d-card p-7 shadow-[0_20px_50px_rgba(15,42,34,0.08)] lg:sticky lg:top-24 lg:col-span-4 lg:col-start-9">
          <span className="text-[20px] font-bold leading-[1.2] tracking-[-0.02em]">{howTitle}</span>
          <div className="h-px bg-d-line" />
          <ol className="m-0 flex list-none flex-col gap-3 p-0 text-[15px] leading-[1.5]">
            {howSteps.map((t, i) => (
              <li key={t} className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-d-soft text-[13px] font-bold">{i + 1}</span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
          {note && <p className="m-0 text-[13px] leading-[1.5] text-d-muted">{note}</p>}
        </aside>
      </div>
    </section>
  );
}
