import Link from 'next/link';
import { HeaderDocumentero } from '@/components/documentero/header';
import { Card, Eyebrow, H2, Section } from '@/components/documentero/ui';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { documenteroBreadcrumb, documenteroOrganizationNode, documenteroWebsiteNode } from '@/lib/seo/documentero-schema';
import { LEGAL_BASIS } from '@/lib/documentero/content';
import { DOCUMENTERO_INDEXABLE } from '@/config/documentero-nav';

const PATH = '/despre/';

export const metadata = buildPageMetadata({
  brand: 'documentero',
  title: 'Despre documentero.ro: ghid despre actele de stare civilă',
  description:
    'documentero.ro este un site informativ despre actele de stare civilă din România: duplicate, certificat de celibat, extrase multilingve. Ce găsești pe site și de unde vin informațiile.',
  path: PATH,
  noindex: !DOCUMENTERO_INDEXABLE,
});

export default function DesprePage() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      documenteroOrganizationNode(),
      documenteroWebsiteNode(),
      documenteroBreadcrumb([{ name: 'Acasă', path: '/' }, { name: 'Despre', path: PATH }], PATH),
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <HeaderDocumentero active="/despre/" />
      <main id="main-content">
        <Section className="mt-12 grid items-center gap-10 lg:mt-20 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-6">
            <Eyebrow>Despre site</Eyebrow>
            <h1 className="m-0 text-[36px] font-bold leading-[1.02] tracking-[-0.035em] sm:text-[56px]">Un ghid despre actele de stare civilă, scris pe înțeles.</h1>
            <p className="m-0 text-[17px] leading-[1.6] text-d-muted sm:text-[18px]">
              documentero.ro explică cum se obțin actele de stare civilă din România: cine le eliberează, cine le poate cere,
              ce acte îți trebuie, cât durează și ce ți se cere când le folosești în altă țară. Nu este site al unei instituții
              publice și nu eliberează acte.
            </p>
          </div>
          <div className="lg:col-span-6">
            <Card className="flex flex-col gap-4 rounded-3xl p-7 sm:p-8">
              <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-d-muted">Ce găsești pe site</span>
              <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[16px]">
                {[
                  ['Duplicatul certificatului de naștere', '/certificat-de-nastere/'],
                  ['Duplicatul certificatului de căsătorie, inclusiv cu mențiunea de divorț', '/certificat-de-casatorie/'],
                  ['Certificatul de celibat (adeverința privind statutul civil, Anexa 18)', '/certificat-de-celibat/'],
                  ['Extrasul multilingv de naștere sau de căsătorie, pentru străinătate', '/extras-multilingv/'],
                  ['Ghiduri pe situații: act pierdut, apostilă, procură din străinătate', '/ghiduri/'],
                ].map(([t, h]) => (
                  <li key={h} className="border-t border-d-line pt-3 first:border-t-0 first:pt-0">
                    <Link href={h} className="font-semibold hover:text-d-acc">{t}</Link>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </Section>

        <Section className="mt-24 flex flex-col gap-7 lg:mt-32">
          <H2 className="sm:text-[36px]">De unde vin informațiile</H2>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              ['Legea și normele', `Regulile despre cine poate cere un act și unde se depune cererea vin din ${LEGAL_BASIS.long}.`],
              ['Instituțiile', 'Actele de stare civilă le eliberează serviciile publice comunitare locale de evidență a persoanelor (S.P.C.L.E.P.), primăriile și, în străinătate, consulatele României.'],
              ['Data actualizării', 'Fiecare pagină arată când a fost verificată ultima oară. Regulile se schimbă; instituția care eliberează actul are ultimul cuvânt.'],
            ].map(([t, d]) => (
              <Card key={t} className="flex flex-col gap-2.5 rounded-2xl p-6">
                <span className="text-[19px] font-bold">{t}</span>
                <span className="text-[15px] leading-[1.55] text-d-muted">{d}</span>
              </Card>
            ))}
          </div>
        </Section>
      </main>
    </>
  );
}
