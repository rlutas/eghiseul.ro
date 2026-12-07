import Link from 'next/link';
import { DOCUMENTERO_FOOTER } from '@/config/documentero-nav';
import { DocumenteroLogo } from './logo';

function Col({ title, items }: { title: string; items: ReadonlyArray<{ label: string; href: string }> }) {
  return (
    <div className="flex flex-col gap-2.5 text-[14px]">
      <span className="font-bold text-d-ink">{title}</span>
      {items.map((i) => (
        <Link key={i.href + i.label} href={i.href} className="text-d-muted hover:text-d-ink">
          {i.label}
        </Link>
      ))}
    </div>
  );
}

/**
 * documentero.ro footer. The site is informational (12.2026): it sells
 * nothing, so the footer carries no company data, no contact line, no ANPC
 * consumer block and no order links — only the document pages, the guides,
 * the privacy and cookie pages, and a one-line note on who issues the acts.
 */
export function FooterDocumentero() {
  return (
    <footer className="mt-24 border-t border-d-line bg-d-bg text-d-ink">
      <div className="mx-auto max-w-[1312px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="flex flex-col gap-4 md:col-span-5">
            <DocumenteroLogo size={20} />
            <p className="m-0 max-w-[360px] text-[14px] leading-relaxed text-d-muted">
              Ghid despre actele de stare civilă din România: certificatul de naștere, certificatul de căsătorie,
              certificatul de celibat și extrasele multilingve.
            </p>
          </div>
          <div className="md:col-span-3">
            <Col title="Acte" items={DOCUMENTERO_FOOTER.certificate} />
          </div>
          <div className="md:col-span-2">
            <Col title="Ghiduri" items={DOCUMENTERO_FOOTER.ghiduri} />
          </div>
          <div className="flex flex-col gap-2.5 text-[14px] md:col-span-2">
            <span className="font-bold">Site</span>
            {DOCUMENTERO_FOOTER.site.map((i) => (
              <Link key={i.href} href={i.href} className="text-d-muted hover:text-d-ink">
                {i.label}
              </Link>
            ))}
            <Link href="/politica-de-confidentialitate/" className="text-d-muted hover:text-d-ink">Confidențialitate</Link>
          </div>
        </div>

        <div className="mt-10 border-t border-d-line pt-6">
          <p className="m-0 text-[12px] leading-relaxed text-d-muted">
            © {new Date().getFullYear()} documentero.ro · Site informativ. Nu este site al unei instituții publice. Actele de
            stare civilă le eliberează serviciile publice comunitare locale de evidență a persoanelor (S.P.C.L.E.P.),
            primăriile și, în străinătate, misiunile diplomatice și oficiile consulare ale României.
          </p>
        </div>
      </div>
    </footer>
  );
}
