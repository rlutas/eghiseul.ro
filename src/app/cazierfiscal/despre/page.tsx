import Link from 'next/link';
import { HeaderCazierFiscal } from '@/components/cazierfiscal/header';
import { Card, Eyebrow, H2, Section } from '@/components/documentero/ui';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { cazierFiscalBreadcrumb, cazierFiscalOrganizationNode, cazierFiscalWebsiteNode } from '@/lib/seo/cazierfiscal-schema';
import { SUPPORT_HOURS_SHORT } from '@/config/contact';
import { CAZIERFISCAL_INDEXABLE, CAZIERFISCAL_ORDER_HREF } from '@/config/cazierfiscal-nav';

const PATH = '/despre/';

export const metadata = buildPageMetadata({
  brand: 'cazierfiscal',
  title: 'Despre noi: firma și cum lucrăm',
  description:
    'cazierfiscal.com obține certificatul de cazier fiscal pentru persoane fizice, fără cont SPV. Completezi cererea online și semnezi împuternicirea pe telefon.',
  path: PATH,
  noindex: !CAZIERFISCAL_INDEXABLE,
});

export default function DesprePage() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      cazierFiscalOrganizationNode(),
      cazierFiscalWebsiteNode(),
      cazierFiscalBreadcrumb([{ name: 'Acasă', path: '/' }, { name: 'Despre noi', path: PATH }], PATH),
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <HeaderCazierFiscal active={PATH} />
      <main id="main-content">
        <Section reveal={false} className="mt-12 flex flex-col gap-5 lg:mt-20">
          <Eyebrow>Despre noi</Eyebrow>
          <h1 className="m-0 max-w-[880px] text-[36px] font-bold leading-[1.04] tracking-[-0.035em] sm:text-[52px]">
            Un singur document, făcut bine: cazierul fiscal.
          </h1>
          <p className="m-0 max-w-[760px] text-[17px] leading-[1.6] text-d-muted sm:text-[18px]">
            cazierfiscal.com e un serviciu privat din Satu Mare. Din 2023 obținem
            documente de la instituțiile din România pentru oameni care nu au timp de ghișeu sau nu au cont SPV. Aici
            facem un singur lucru: cazierul fiscal pentru persoane fizice.
          </p>
        </Section>

        <Section className="mt-20 flex flex-col gap-4">
          <Eyebrow>Cum se depune cererea</Eyebrow>
          <H2 className="sm:text-[34px]">Cu împuternicire, nu un formular trimis în gol.</H2>
          <p className="m-0 max-w-[760px] text-[16px] leading-[1.65] text-d-body">
            Cererea de eliberare a certificatului de cazier fiscal se depune la ANAF pe baza împuternicirii pe care o
            semnezi pe telefon, în formularul de comandă.
          </p>
        </Section>

        <Section className="mt-20 grid gap-5 md:grid-cols-3">
          {[
            ['Ce nu suntem', 'Nu suntem ANAF și nu lucrăm pentru ANAF. Certificatul îl eliberează doar ANAF, iar tu îl poți cere și singur, gratuit.'],
            ['Ce facem', 'Te ajutăm cu cererea online și urmărim comanda până la capăt. Îți trimitem certificatul scanat pe email, iar originalul prin curier, dacă îl vrei.'],
            ['Cum ne găsești', `Prin formularul de contact; răspundem pe email. ${SUPPORT_HOURS_SHORT}.`],
          ].map(([t, d]) => (
            <Card key={t} className="flex flex-col gap-2.5 rounded-2xl p-6">
              <span className="text-[18px] font-bold">{t}</span>
              <span className="text-[15px] leading-[1.55] text-d-muted">{d}</span>
            </Card>
          ))}
        </Section>

        <Section className="mt-20 flex flex-col items-start gap-4">
          <H2 className="sm:text-[32px]">Ai nevoie de cazierul fiscal?</H2>
          <div className="flex flex-wrap gap-3">
            <Link href={CAZIERFISCAL_ORDER_HREF} className="inline-flex h-14 items-center rounded-xl bg-d-acc px-6 text-[17px] font-bold text-d-ink hover:opacity-90">Comandă cazierul fiscal</Link>
            <Link href="/contact/" className="inline-flex h-14 items-center rounded-xl border-[1.5px] border-d-line bg-d-card px-6 text-[17px] font-semibold text-d-ink">Întreabă-ne întâi</Link>
          </div>
        </Section>
      </main>
    </>
  );
}
