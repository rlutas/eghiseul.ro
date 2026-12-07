import Link from 'next/link';
import { HeaderCazierFiscal } from '@/components/cazierfiscal/header';
import { Card, Eyebrow, H2, Section } from '@/components/documentero/ui';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { cazierFiscalBreadcrumb, cazierFiscalOrganizationNode, cazierFiscalWebsiteNode } from '@/lib/seo/cazierfiscal-schema';
import { CAZIERFISCAL_INDEXABLE } from '@/config/cazierfiscal-nav';

const PATH = '/despre/';

export const metadata = buildPageMetadata({
  brand: 'cazierfiscal',
  title: 'Despre cazierfiscal.com: ghid despre cazierul fiscal',
  description:
    'cazierfiscal.com este un ghid informativ despre certificatul de cazier fiscal: ce arată, cât e valabil și cum îl obții de la ANAF.',
  path: PATH,
  noindex: !CAZIERFISCAL_INDEXABLE,
});

export default function DesprePage() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      cazierFiscalOrganizationNode(),
      cazierFiscalWebsiteNode(),
      cazierFiscalBreadcrumb([{ name: 'Acasă', path: '/' }, { name: 'Despre', path: PATH }], PATH),
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <HeaderCazierFiscal active={PATH} />
      <main id="main-content">
        <Section reveal={false} className="mt-12 flex flex-col gap-5 lg:mt-20">
          <Eyebrow>Despre</Eyebrow>
          <h1 className="m-0 max-w-[880px] text-[36px] font-bold leading-[1.04] tracking-[-0.035em] sm:text-[52px]">
            Un singur subiect: cazierul fiscal.
          </h1>
          <p className="m-0 max-w-[760px] text-[17px] leading-[1.6] text-d-muted sm:text-[18px]">
            cazierfiscal.com este un ghid informativ despre certificatul de cazier fiscal pentru persoane fizice: ce
            arată, cât e valabil și cum îl ceri, din SPV, de la ghișeul ANAF sau printr-un împuternicit.
          </p>
        </Section>

        <Section className="mt-20 flex flex-col gap-4">
          <Eyebrow>Cum scriem ghidurile</Eyebrow>
          <H2 className="sm:text-[34px]">Fiecare regulă, cu sursa ei.</H2>
          <p className="m-0 max-w-[760px] text-[16px] leading-[1.65] text-d-body">
            Ghidurile pornesc de la OG nr. 39/2015 privind cazierul fiscal și de la ordinele ANAF de aplicare. Sub fiecare
            ghid găsești sursele, cu link către textul legii.
          </p>
        </Section>

        <Section className="mt-20 grid gap-5 md:grid-cols-2">
          {[
            ['Ce nu suntem', 'Nu suntem ANAF și nu avem legătură cu ANAF. Certificatul îl eliberează doar ANAF, iar tu îl poți cere singur, gratuit.'],
            ['Ce găsești aici', 'Variantele prin care obții cazierul fiscal, ce scrie în certificat, cât e valabil și cum îl folosești într-un dosar din țară sau din străinătate.'],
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
            <Link href="/#variante" className="inline-flex h-14 items-center rounded-xl bg-d-acc px-6 text-[17px] font-bold text-d-ink hover:opacity-90">Cum îl obții</Link>
            <Link href="/ghiduri/" className="inline-flex h-14 items-center rounded-xl border-[1.5px] border-d-line bg-d-card px-6 text-[17px] font-semibold text-d-ink">Ghiduri</Link>
          </div>
        </Section>
      </main>
    </>
  );
}
