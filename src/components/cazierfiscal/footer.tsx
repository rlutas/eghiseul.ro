import Link from 'next/link';
import { CAZIERFISCAL_GUIDES } from '@/config/cazierfiscal-nav';
import { CazierFiscalLogo } from './logo';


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
 * cazierfiscal.com footer. Informational guide since 07.12.2026: no ordering,
 * so no company data, no ANPC badges and no contact channel; guide links,
 * privacy + cookies and a one-line note on who issues the certificate.
 * Also rendered on the shared order routes for this host (BrandFooter).
 */
export function FooterCazierFiscal() {
  return (
    <footer className="mt-24 border-t border-d-line bg-d-bg text-d-ink">
      <div className="mx-auto max-w-[1312px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="flex flex-col gap-4 md:col-span-5">
            <CazierFiscalLogo size={19} />
            <p className="m-0 max-w-[360px] text-[14px] leading-relaxed text-d-muted">
              Ghid informativ despre cazierul fiscal pentru persoane fizice: ce arată, cât e valabil și cum îl ceri.
            </p>
          </div>
          <div className="md:col-span-4">
            <Col
              title="Cazier fiscal"
              items={[
                { label: 'Toate ghidurile', href: '/ghiduri/' },
                ...CAZIERFISCAL_GUIDES.map((g) => ({ label: g.label, href: g.href })),
              ]}
            />
          </div>
          <div className="flex flex-col gap-2.5 text-[14px] md:col-span-3">
            <span className="font-bold">Despre site</span>
            <Link href="/despre/" className="text-d-muted hover:text-d-ink">Despre</Link>
            <Link href="/politica-de-confidentialitate/" className="text-d-muted hover:text-d-ink">Confidențialitate</Link>
          </div>
        </div>

        <div className="mt-10 border-t border-d-line pt-6">
          <span className="text-[12px] leading-relaxed text-d-muted">© {new Date().getFullYear()} cazierfiscal.com</span>
          <p className="m-0 mt-3 text-[12px] leading-relaxed text-d-muted">
            Ghid informativ despre cazierul fiscal. cazierfiscal.com nu este instituție de stat și nu are legătură cu
            ANAF. Certificatul de cazier fiscal îl eliberează ANAF, gratuit, la ghișeu sau din SPV.
          </p>
        </div>
      </div>
    </footer>
  );
}
