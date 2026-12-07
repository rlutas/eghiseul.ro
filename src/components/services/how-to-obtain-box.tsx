import { Landmark } from 'lucide-react';
import type { ReactNode } from 'react';

export interface ObtainMethod {
  title: string;
  description: ReactNode;
}

/**
 * „Cum obții <documentul>" — the box that sits where the price card used to be
 * on the informational pages of documents we do not sell
 * (`src/lib/services/discontinued.ts`). Layout only: every page passes its own
 * methods, taken from what that page already says about the institution, so
 * sibling pages do not share copy (content rule 1).
 */
export function HowToObtainBox({
  documentName,
  issuer,
  methods,
}: {
  /** Document name in the accusative, lower case, e.g. „cazierul fiscal". */
  documentName: string;
  /** Who issues it, e.g. „ANAF". */
  issuer: string;
  methods: ObtainMethod[];
}) {
  return (
    <aside
      aria-label={`Cum obții ${documentName}`}
      className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-neutral-100"
    >
      <div className="bg-gradient-to-br from-secondary-900 via-secondary-800 to-[#0C1A2F] p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary-500">
            <Landmark className="h-5 w-5 text-secondary-900" aria-hidden="true" />
          </span>
          <div>
            <p className="text-lg font-bold text-white leading-tight">Cum obții {documentName}</p>
            <p className="text-sm text-white/65">Eliberează: {issuer}</p>
          </div>
        </div>
      </div>
      <ol className="p-5 space-y-4">
        {methods.map((m, i) => (
          <li key={m.title} className="flex items-start gap-3">
            <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700">
              {i + 1}
            </span>
            <div>
              <p className="font-semibold text-secondary-900 text-sm">{m.title}</p>
              <p className="text-sm text-neutral-600 leading-relaxed">{m.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </aside>
  );
}
