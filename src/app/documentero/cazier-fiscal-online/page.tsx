import Image from 'next/image';
import { HeaderDocumentero } from '@/components/documentero/header';
import { ServiceHero } from '@/components/documentero/service-hero';
import { Card, Eyebrow, FaqList, H2, QuickAnswer, Section } from '@/components/documentero/ui';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { documenteroServiceGraph } from '@/lib/seo/documentero-schema';

// Former paid-search landing (05.10.2026), now a short informational page.
// Always noindex and kept out of the documentero sitemap: organically, the
// cazier fiscal belongs to other sites of the group, and a third indexable
// copy would compete with them.

const PATH = '/cazier-fiscal-online/';
const TITLE = 'Cazier fiscal: cum îl obții de la ANAF';
const DESCRIPTION =
  'Cazierul fiscal pentru persoane fizice: îl eliberează ANAF, la ghișeu sau din SPV. Ce arată, cât e valabil și ce îți trebuie.';
const PUBLISHED = '2026-10-06';
const UPDATED = '2026-12-07';

export const metadata = buildPageMetadata({
  brand: 'documentero',
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ogImage: '/images/documentero/avocat-ghiseu-stare-civila.webp',
  noindex: true,
});

const CHOICES = [
  ['La ghișeul ANAF', 'Mergi la administrația financiară cu actul de identitate, în programul ghișeului. Gratuit.'],
  ['Singur, în SPV', 'Gratuit, dacă ai cont activ în Spațiul Privat Virtual al ANAF.'],
  ['Prin împuternicit', 'Altă persoană poate depune cererea în numele tău, pe baza unei împuterniciri.'],
] as const;

const FAQ = [
  { q: 'documentero.ro este ANAF sau un site al statului?', a: 'Nu. documentero.ro este un site informativ. Cazierul fiscal îl eliberează ANAF.' },
  { q: 'Pot să-l obțin gratuit?', a: 'Da, la ghișeul ANAF sau din SPV, dacă ai cont activ.' },
  { q: 'Cazierul fiscal arată datoriile la stat?', a: 'Nu. Arată faptele fiscale sancționate înscrise pe numele tău sau al firmei. Datoriile apar în certificatul de atestare fiscală, care e alt document.' },
  { q: 'Cât e valabil?', a: '30 de zile de la emitere și doar pentru scopul pentru care a fost cerut. Pentru două dosare diferite îți trebuie două certificate.' },
];

export default function CazierFiscalPage() {
  const graph = documenteroServiceGraph({
    path: PATH,
    name: 'Cazier fiscal',
    description: DESCRIPTION,
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    breadcrumb: [{ name: 'Acasă', path: '/' }, { name: 'Cazier fiscal', path: PATH }],
    faq: FAQ,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <HeaderDocumentero active={PATH} />
      <main id="main-content">
        <ServiceHero
          crumb="Cazier fiscal"
          eyebrow="Persoane fizice · eliberat de ANAF"
          title="Cazierul fiscal: unde îl ceri și ce arată."
          intro="Cazierul fiscal îl eliberează ANAF. Îl poți cere la ghișeul administrației financiare, din Spațiul Privat Virtual (SPV) sau printr-un împuternicit."
          secondary={{ label: 'Variantele', href: '#variante' }}
          facts={[['30 de zile', 'valabilitate de la emitere'], ['Gratuit', 'la ghișeu sau în SPV'], ['ANAF', 'singura instituție care îl eliberează']]}
          media={<Image src="/images/documentero/avocat-ghiseu-stare-civila.webp" alt="O cerere depusă la ghișeu" width={1264} height={848} className="h-full w-full object-cover" sizes="(min-width: 1024px) 760px, 100vw" />}
          howTitle="Cum obții cazierul fiscal"
          howSteps={[
            'La ghișeul ANAF, cu actul de identitate, în programul ghișeului.',
            'Din SPV, dacă ai cont activ în Spațiul Privat Virtual.',
            'Prin împuternicit, care depune cererea în numele tău.',
          ]}
          note="Certificatul e valabil 30 de zile și doar pentru scopul pentru care a fost cerut."
        />

        <QuickAnswer updated={UPDATED}>
          Cazierul fiscal îl eliberează ANAF. Arată faptele fiscale sancționate, nu datoriile, și e valabil 30 de zile, doar pentru scopul cerut. Îl poți obține gratuit la ghișeul ANAF sau din SPV.
        </QuickAnswer>

        <Section id="variante" className="mt-24 flex scroll-mt-24 flex-col gap-7 lg:mt-32">
          <div className="flex flex-col gap-3">
            <Eyebrow>Trei variante</Eyebrow>
            <H2 className="sm:text-[36px]">Unde ceri cazierul fiscal</H2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {CHOICES.map(([t, d]) => (
              <Card key={t} className="flex flex-col gap-2.5 rounded-2xl p-6">
                <span className="text-[18px] font-bold">{t}</span>
                <span className="text-[14px] leading-[1.55] text-d-muted">{d}</span>
              </Card>
            ))}
          </div>
        </Section>

        <Section className="mt-24 grid gap-8 lg:mt-32 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <Eyebrow>Întrebări frecvente</Eyebrow>
            <H2 className="sm:text-[36px]">Despre cazierul fiscal</H2>
          </div>
          <div className="lg:col-span-8"><FaqList items={FAQ} /></div>
        </Section>
      </main>
    </>
  );
}
