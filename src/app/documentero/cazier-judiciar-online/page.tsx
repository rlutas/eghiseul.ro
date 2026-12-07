import Image from 'next/image';
import { HeaderDocumentero } from '@/components/documentero/header';
import { ServiceHero } from '@/components/documentero/service-hero';
import { Card, Eyebrow, FaqList, H2, QuickAnswer, Section } from '@/components/documentero/ui';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { documenteroServiceGraph } from '@/lib/seo/documentero-schema';

// Former paid-search landing (05.10.2026), now a short informational page.
// Always noindex and kept out of the documentero sitemap: organically, the
// cazier judiciar belongs to other sites of the group, and a third indexable
// copy would compete with them.

const PATH = '/cazier-judiciar-online/';
const TITLE = 'Cazier judiciar: unde îl ceri și cât e valabil';
const DESCRIPTION =
  'Cazierul judiciar pentru persoane fizice: îl eliberează Poliția Română, la ghișeu sau în format electronic pe hub.mai.gov.ro și ghiseul.ro. Cât e valabil și ce îți trebuie.';
const PUBLISHED = '2026-10-05';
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
  ['La ghișeu', 'Mergi cu buletinul la poliția din județ, în programul ghișeului. Gratuit.'],
  ['Singur, pe hub.mai.gov.ro sau ghiseul.ro', 'Gratuit pentru cetățenii români, în format electronic. Îți faci cont și îți confirmi identitatea. Varianta tipărită a cazierului electronic nu are valoare.'],
  ['Prin împuternicit', 'Altă persoană poate depune cererea în numele tău, pe baza unei împuterniciri.'],
] as const;

const FAQ = [
  { q: 'documentero.ro este Poliția sau un site al statului?', a: 'Nu. documentero.ro este un site informativ. Cazierul judiciar îl eliberează Poliția Română.' },
  { q: 'Pot să-l obțin gratuit?', a: 'Da. La ghișeul poliției sau, în format electronic, pe hub.mai.gov.ro ori ghiseul.ro, dacă ești cetățean român și îți faci cont.' },
  { q: 'Cât e valabil cazierul judiciar?', a: '6 luni de la eliberare. Unele instituții sau state străine cer unul mai nou; verifică înainte să-l ceri.' },
];

export default function CazierJudiciarPage() {
  const graph = documenteroServiceGraph({
    path: PATH,
    name: 'Cazier judiciar persoană fizică',
    description: DESCRIPTION,
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    breadcrumb: [{ name: 'Acasă', path: '/' }, { name: 'Cazier judiciar', path: PATH }],
    faq: FAQ,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <HeaderDocumentero active={PATH} />
      <main id="main-content">
        <ServiceHero
          crumb="Cazier judiciar"
          eyebrow="Persoane fizice · eliberat de Poliția Română"
          title="Cazierul judiciar: unde îl ceri și cât e valabil."
          intro="Cazierul judiciar îl eliberează Poliția Română. Îl poți cere la ghișeu, în format electronic pe hub.mai.gov.ro și ghiseul.ro sau printr-un împuternicit."
          secondary={{ label: 'Variantele', href: '#variante' }}
          facts={[['6 luni', 'valabilitate'], ['Gratuit', 'la ghișeu sau online'], ['Poliția Română', 'instituția care îl eliberează']]}
          media={<Image src="/images/documentero/avocat-ghiseu-stare-civila.webp" alt="O cerere depusă la ghișeu" width={1264} height={848} className="h-full w-full object-cover" sizes="(min-width: 1024px) 760px, 100vw" />}
          howTitle="Cum obții cazierul judiciar"
          howSteps={[
            'La ghișeul poliției din județ, cu buletinul, în programul ghișeului.',
            'În format electronic, pe hub.mai.gov.ro sau ghiseul.ro, cu cont și identitate confirmată.',
            'Prin împuternicit, care depune cererea în numele tău.',
          ]}
          note="Varianta tipărită a cazierului electronic nu are valoare."
        />

        <QuickAnswer updated={UPDATED}>
          Cazierul judiciar îl eliberează Poliția Română și e valabil 6 luni. Îl poți cere gratuit la ghișeu sau, în format electronic, pe hub.mai.gov.ro și ghiseul.ro.
        </QuickAnswer>

        <Section id="variante" className="mt-24 flex scroll-mt-24 flex-col gap-7 lg:mt-32">
          <div className="flex flex-col gap-3">
            <Eyebrow>Trei variante</Eyebrow>
            <H2 className="sm:text-[36px]">Unde ceri cazierul judiciar</H2>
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
            <H2 className="sm:text-[36px]">Despre cazierul judiciar</H2>
          </div>
          <div className="lg:col-span-8"><FaqList items={FAQ} /></div>
        </Section>
      </main>
    </>
  );
}
