import Image from 'next/image';
import Link from 'next/link';
import { HeaderDocumentero } from '@/components/documentero/header';
import { ServiceHero } from '@/components/documentero/service-hero';
import { Card, Eyebrow, FaqList, H2, InfoTable, Prose, QuickAnswer, RelatedServices, Section, SeoBlock } from '@/components/documentero/ui';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { documenteroServiceGraph } from '@/lib/seo/documentero-schema';
import { LEGAL_BASIS } from '@/lib/documentero/content';
import { DOCUMENTERO_INDEXABLE } from '@/config/documentero-nav';

const PATH = '/certificat-de-celibat/';
const TITLE = 'Certificat de Celibat (Anexa 18): Ce Este, Unde Se Cere, Valabilitate';
const DESCRIPTION =
  'Certificat de celibat (adeverința privind statutul civil, Anexa 18, fosta Anexa 9): cine îl eliberează, cum îl ceri din străinătate, cât e valabil, apostilă și traducere pentru căsătoria în altă țară.';
const DATE_PUBLISHED = '2026-09-19';
const DATE_MODIFIED = '2026-12-07';

export const metadata = buildPageMetadata({
  brand: 'documentero',
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ogImage: '/images/documentero/avocat-ghiseu-stare-civila.webp',
  noindex: !DOCUMENTERO_INDEXABLE,
});

const WHO = [
  ['Căsătorie în străinătate', 'Italia, Spania, Germania, Franța, Marea Britanie cer dovada că nu ești căsătorit în România. Unele cer și apostilă.'],
  ['Permis de ședere sau cetățenie', 'Dosarele de reîntregire a familiei și de naturalizare cer, în multe state, starea civilă actuală.'],
  ['Notar sau bancă', 'La cumpărarea unui imobil sau la un credit în străinătate, notarul verifică regimul matrimonial.'],
  ['După divorț sau văduvie', 'Documentul atestă starea civilă actuală: „divorțat” sau „văduv” apar ca mențiuni, nu te împiedică.'],
] as const;

const NAMES = [
  ['Adeverință privind statutul civil', 'Numele din lege, din H.G. 255/2024: Anexa 18 la Normele metodologice. Așa scrie pe hârtia pe care o primești.'],
  ['Anexa 9', 'Numele vechi, din metodologia de dinainte de 2024. Multe primării și multe ghiduri încă îl folosesc; e același document.'],
  ['Dovadă de celibat', 'Cum îi spun oamenii și cum apare pe unele site-uri de primărie. Tot el.'],
  ['Certificate of no impediment, nulla osta, certificado de soltería', 'Cum îl cer autoritățile străine. Îi dai adeverința, cu apostilă și traducere dacă statul le cere.'],
] as const;

const ROUTES = [
  ['Procură la notar, în străinătate', 'Notarul din țara unde stai face procura, apoi apostilă pe ea, apoi traducere în România. Cineva din familie merge cu ea la starea civilă. Trei drumuri, două taxe, și depinzi de un om din țară.'],
  ['Procură la consulat', 'Programarea la consulat durează săptămâni în orașele mari. Procura e gratuită sau ieftină, dar tot trebuie cineva în România care să depună și să ridice.'],
  ['Avocat cu împuternicire avocațială', 'Împuternicirea se încheie direct cu avocatul, fără notar. Avocatul depune cererea la starea civilă în numele tău (Legea 119/1996, art. 10; Legea 51/1995).'],
] as const;

const FAQ = [
  { q: 'Certificat de celibat, Anexa 9 sau adeverință privind statutul civil?', a: 'Același document. Numele legal actual este „adeverință privind statutul civil”, Anexa 18 la Normele metodologice aprobate prin H.G. 255/2024; înainte de 2024 era Anexa 9. Instituțiile străine îi spun „certificat de celibat”, „certificate of no impediment” sau „nulla osta”.' },
  { q: 'Îl pot cere de la consulat?', a: 'Întreabă consulatul înainte de programare. Normele de stare civilă dau explicit consulatelor de carieră eliberarea certificatelor și a extraselor multilingve, dar adeverința privind statutul civil o pun în sarcina serviciilor de stare civilă din țară. Sigur merge printr-un împuternicit care depune cererea la un serviciu de stare civilă din România.' },
  { q: 'Am fost căsătorit și am divorțat. Îl pot obține?', a: 'Da. Documentul arată starea civilă actuală, cu mențiunea divorțului. Pentru unele state ai nevoie și de certificatul de căsătorie cu mențiunea de divorț.' },
  { q: 'Cât e valabil certificatul de celibat?', a: 'Formularul din Anexa 18 nu are termen de valabilitate: arată starea civilă la data eliberării. Termenul îl pune instituția care îl primește, de obicei 3 sau 6 luni de la data eliberării (Germania, de exemplu, 6 luni). Cere-l când știi data depunerii, nu „ca să-l ai”. Detalii pe țări în ghidul despre valabilitatea certificatului de celibat.' },
  { q: 'Cum știu ce cere statul unde mă căsătoresc?', a: 'Întreabă instituția care oficiază căsătoria: ea îți spune dacă e nevoie de apostilă, de traducere sau de extras multilingv în locul certificatului de naștere. Tabelul de mai sus arată ce cer de obicei cele mai frecvente state.' },
  { q: 'Cât costă certificatul de celibat la primărie?', a: 'Nimic, sau o taxă locală de câțiva lei. Apostila și traducerea, dacă statul le cere, au costurile lor separate.' },
  { q: 'Pot cere certificatul de celibat pentru logodnicul meu?', a: 'Nu fără o procură sau o împuternicire de la el. Adeverința se eliberează titularului sau celui pe care titularul l-a împuternicit.' },
  { q: 'Cât durează?', a: 'Termenul legal e de cel mult 30 de zile de la depunere. Dacă actul de naștere e scanat, adeverința se eliberează repede; apostila și traducerea, dacă sunt cerute, adaugă câteva zile.' },
];

/*
 * Primăria competentă (verificat 02.11.2026): HG 255/2024, Normele metodologice de stare civilă, în vigoare
 * 31.03.2024 — art. 158 alin. (1): certificatele de stare civilă se eliberează „de către oricare S.P.C.L.E.P. sau,
 * după caz, primărie”; art. 171 alin. (1): la fel extrasele multilingve; art. 12 lit. o): ofițerii de stare civilă
 * din S.P.C.L.E.P. eliberează adeverința privind statutul civil (Anexa 18); art. 28 alin. (3): un act nedigitizat
 * se validează în 3 zile la cererea serviciului care are cererea. https://legislatie.just.ro/Public/DetaliiDocument/280598
 * Aplicat de SPCLEP: https://primariatgfrumos.ro/wp-content/uploads/2023/01/Extrasele-multilingve-1.pdf
 * Era „din 2023” — regula vine din HG 255/2024.
 */
/*
 * Consulatul (verificat 02.11.2026): H.G. 255/2024, Normele metodologice de stare civilă,
 * https://legislatie.just.ro/Public/DetaliiDocument/280598 — art. 158 alin. (1): certificatele de stare civilă
 * se eliberează și de „misiune diplomatică sau oficiu consular de carieră a/al României în străinătate”;
 * art. 171 alin. (1): la fel extrasele multilingve; art. 158 alin. (18): la cererea depusă la consulat,
 * certificatul se poate livra în străinătate prin curier. Consulatul nu „trimite cererea în țară”, iar
 * „30–60 de zile” nu avea sursă: scos. Termenul rămâne cel din art. 162 alin. (2) (pe loc / până la 30 de zile).
 * Adeverința privind statutul civil (celibat) e în atribuțiile ofițerilor din S.P.C.L.E.P./primării (art. 12
 * lit. o); pentru consulate normele nu o spun la fel de clar, deci nu afirmăm.
 */
export default function CelibatPage() {
  const graph = documenteroServiceGraph({
    path: PATH,
    name: 'Certificat de celibat (adeverință privind statutul civil, Anexa 18)',
    description: DESCRIPTION,
    datePublished: DATE_PUBLISHED,
    dateModified: DATE_MODIFIED,
    breadcrumb: [{ name: 'Acasă', path: '/' }, { name: 'Certificat de celibat', path: PATH }],
    faq: FAQ,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <HeaderDocumentero active="/certificat-de-celibat/" />
      <main id="main-content">
        <ServiceHero
          crumb="Certificat de celibat"
          eyebrow="Adeverință privind statutul civil · Anexa 18 (fosta Anexa 9)"
          title="Certificatul de celibat pentru căsătoria în străinătate: ce este și cum îl obții."
          intro="În lege, documentul se numește „adeverință privind statutul civil” (Anexa 18, până în 2024 Anexa 9) și confirmă că nu ești căsătorit în România. Îl cere primăria, notarul sau consulatul din țara unde te căsătorești. Îl eliberează serviciul de stare civilă din România."
          secondary={{ label: 'Cât e valabil', href: '#valabilitate' }}
          facts={[['fără termen', 'pe formularul românesc'], ['3–6 luni', 'cât de nou îl cer de obicei statele străine'], ['≤ 30 de zile', 'termen legal de eliberare']]}
          media={<Image src="/images/documentero/avocat-ghiseu-stare-civila.webp" alt="Cererea depusă la ghișeul de stare civilă" width={1264} height={848} className="h-full w-full object-cover" sizes="(min-width: 1024px) 760px, 100vw" />}
          howTitle="Cum obții certificatul de celibat"
          howSteps={[
            'Depui cererea la orice serviciu de stare civilă (S.P.C.L.E.P.) din țară, cu actul de identitate valabil.',
            'Din străinătate: prin procură notarială sau prin avocat cu împuternicire avocațială; întreabă și consulatul.',
            'Primești adeverința în cel mult 30 de zile.',
            'Dacă statul străin le cere: apostilă la Instituția Prefectului pe original, apoi traducere autorizată.',
          ]}
          note="Eliberarea nu are taxă de stat; unele primării cer o taxă locală de câțiva lei."
        />

        <QuickAnswer updated={DATE_MODIFIED}>
          Certificatul de celibat este, în legea română, adeverința privind statutul civil (Anexa 18 la H.G. 255/2024, fosta Anexa 9). O eliberează serviciul de stare civilă, iar din 2024 cererea se poate depune la oricare din țară, nu doar la cel care păstrează actul tău de naștere. Confirmă că în registrele din România nu figurezi căsătorit. Cererea o poate depune titularul sau un avocat cu împuternicire avocațială ({LEGAL_BASIS.short}); nu e nevoie să vii în țară. Formularul nu are termen de valabilitate; statul care îl primește îl vrea, de regulă, eliberat în ultimele 3 sau 6 luni. Termen legal: cel mult 30 de zile. Taxa de stat: 0 lei sau o taxă locală.
        </QuickAnswer>

        <Section className="mt-24 grid gap-8 lg:mt-32 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <Eyebrow>Cine îl cere</Eyebrow>
            <H2 className="sm:text-[36px]">Patru situații în care ai nevoie de el</H2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {WHO.map(([t, d]) => (
              <Card key={t} className="flex flex-col gap-2 rounded-2xl p-6">
                <span className="text-[18px] font-bold">{t}</span>
                <span className="text-[14px] leading-[1.55] text-d-muted">{d}</span>
              </Card>
            ))}
          </div>
        </Section>

        <Section className="mt-24 grid gap-8 lg:mt-32 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <Eyebrow>Un document, patru nume</Eyebrow>
            <H2 className="sm:text-[36px]">Anexa 18, Anexa 9, dovadă de celibat: e același act</H2>
            <p className="m-0 text-[15px] leading-[1.6] text-d-muted">Din 2024, metodologia de stare civilă e alta și numărul anexei s-a schimbat. Primăriile folosesc ambele nume. Pe pagina asta spunem „certificat de celibat” fiindcă așa îl cauți, dar pe hârtie scrie „adeverință privind statutul civil”.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {NAMES.map(([t, d]) => (
              <Card key={t} className="flex flex-col gap-2 rounded-2xl p-6">
                <span className="text-[18px] font-bold">{t}</span>
                <span className="text-[14px] leading-[1.55] text-d-muted">{d}</span>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="valabilitate" className="mt-24 grid gap-8 lg:mt-32 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <Eyebrow>Valabilitate</Eyebrow>
            <H2 className="sm:text-[36px]">Fără termen pe hârtie. Termenul îl pune țara care îl primește.</H2>
            <Prose
              paras={[
                'Formularul românesc (Anexa 18) nu are rubrică de valabilitate: atestă starea civilă la data eliberării. Instituțiile străine își aplică propria regulă, de obicei 3 sau 6 luni de la eliberare, socotite la data depunerii dosarului. Cere-l când ai deja data depunerii, nu „ca să-l ai”.',
                'Dacă statul cere apostilă, ea se aplică de Instituția Prefectului pe originalul adeverinței. Traducerea se face după apostilare, de un traducător autorizat.',
              ]}
            />
            <p className="m-0 text-[17px] leading-[1.7] text-d-body">
              Ce termen aplică fiecare țară, de unde vin „6 luni” și „90 de zile” și cu cât timp înainte de dosar să-l ceri:{' '}
              <Link href="/ghiduri/valabilitate-certificat-de-celibat/" className="font-semibold text-d-ink underline underline-offset-2 hover:text-d-acc">cât e valabil certificatul de celibat</Link>.
            </p>
          </div>
          <div className="flex flex-col gap-3.5 self-start rounded-[20px] bg-d-ink p-7 text-d-bg lg:col-span-4 lg:col-start-9">
            <span className="text-[13px] font-bold uppercase tracking-[0.08em] text-d-acc">Ce conține documentul</span>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-[1.5]">
              {['Numele, CNP-ul, data și locul nașterii', 'Starea civilă actuală, conform actului de naștere', 'Mențiunile de căsătorie sau divorț, dacă există', 'Semnătura și ștampila ofițerului de stare civilă'].map((t) => <li key={t}>{t}</li>)}
            </ul>
            <span className="text-[13px] text-d-dark-muted">Din 2024 se cere la orice serviciu de stare civilă din țară.</span>
          </div>
        </Section>

        <Section className="mt-24 flex flex-col gap-5 lg:mt-32">
          <div className="flex flex-col gap-3">
            <Eyebrow>Pe țări</Eyebrow>
            <H2 className="sm:text-[36px]">Ce cere fiecare stat de la un cetățean român care se căsătorește acolo</H2>
            <p className="m-0 max-w-[760px] text-[15px] leading-[1.6] text-d-muted">Din cerințele publicate de primăriile și oficiile respective. Cerințele se schimbă și diferă de la o comună la alta; confirmă cu instituția care te căsătorește.</p>
          </div>
          <InfoTable
            head={['Țara', 'Cum îi spun ei', 'Apostilă', 'Traducere', 'Cât de nou']}
            rows={[
              ['Italia', 'nulla osta / certificato di stato libero', 'da, de regulă', 'da, în italiană', '90 de zile'],
              ['Spania', 'certificado de soltería (fe de vida y estado)', 'da', 'da, în spaniolă', '90 de zile'],
              ['Germania', 'Ehefähigkeitszeugnis; România nu emite echivalentul exact, oficiul acceptă de regulă adeverința + certificatul de naștere', 'da', 'da, traducător autorizat în Germania sau în RO', '6 luni (variază pe land)'],
              ['Franța', 'certificat de célibat / de capacité à mariage', 'da', 'da, în franceză', '3–6 luni'],
              ['Regatul Unit', 'certificate of no impediment', 'da (după Brexit)', 'da, în engleză', '3–6 luni'],
              ['Olanda, Belgia', 'verklaring van ongehuwd zijn / certificat de célibat', 'da', 'da', '6 luni'],
              ['SUA, Canada', 'single status affidavit / certificate', 'da', 'da, în engleză', 'variază pe stat'],
            ]}
          />
        </Section>

        <Section className="mt-24 flex flex-col gap-7 lg:mt-32">
          <div className="flex flex-col gap-3">
            <Eyebrow>Din străinătate, fără drum</Eyebrow>
            <H2 className="sm:text-[36px]">Cum îl obții dacă nu ești în România: trei căi</H2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {ROUTES.map(([t, d]) => (
              <Card key={t} className="flex flex-col gap-2.5 rounded-2xl p-6">
                <span className="text-[18px] font-bold">{t}</span>
                <span className="text-[14px] leading-[1.55] text-d-muted">{d}</span>
              </Card>
            ))}
          </div>
        </Section>

        <SeoBlock
          title="Certificat de celibat: cum îl obții, și din străinătate"
          intro={[
            'Certificatul de celibat nu există sub acest nume în legea română. Ce primești este adeverința privind statutul civil, formularul Anexa 18 din Normele metodologice de stare civilă aprobate prin H.G. 255/2024 (fosta Anexa 9), eliberată de serviciul de stare civilă; din 2024 cererea se poate depune la oricare din țară. Confirmă că în registrele din România nu figurezi căsătorit. Ambasadele și primăriile din alte țări îi spun certificat de celibat, „certificate of no impediment” sau „nulla osta”, și îl cer înainte de a oficia o căsătorie cu un cetățean român.',
            'Legea 119/1996, articolul 10, permite ca cererea să fie depusă și de un avocat cu împuternicire avocațială, iar Legea 51/1995 dă împuternicirii avocațiale forța unei procuri. Așa se poate cere adeverința fără să vii în țară; cealaltă cale este procura notarială, făcută la notar sau la consulat, pentru o persoană din România.',
            'Motivul cel mai des de refuz în străinătate nu e documentul, ci datele: data nașterii sau numele scrise altfel în pașaportul străin decât în actul de naștere românesc. Adeverința reproduce actul de naștere. Dacă știi de o diferență, lămurește-o întâi; uneori soluția e un duplicat nou de naștere sau o rectificare, nu încă o adeverință.',
          ]}
          acte={['Act de identitate valabil (buletin sau pașaport)', 'Datele nașterii: data, localitatea, numele părinților', 'Țara și scopul: căsătorie, ședere, notar', 'Pentru un împuternicit: procura notarială sau împuternicirea avocațială']}
          rows={[
            ['Unde depui', 'la orice serviciu de stare civilă din țară, de multe ori cu programare'],
            ['Cine merge', 'titularul, personal, sau un împuternicit (procură notarială, avocat)'],
            ['Taxă', '0 lei taxă de stat; unele primării cer o taxă locală'],
            ['Termen', 'legal, până la 30 de zile'],
            ['Din străinătate', 'procură pentru cineva din țară, avocat cu împuternicire sau întrebi consulatul'],
            ['Apostilă, traducere', 'Instituția Prefectului pe original, apoi traducător autorizat'],
          ]}
          diasporaTitle="Te căsătorești în Italia, Spania, Germania sau Regatul Unit"
          diaspora={[
            'În Italia, comuna cere „nulla osta” sau certificatul de celibat cu apostilă și traducere. În Spania, „certificado de soltería” intră în dosarul de „expediente matrimonial”, tot apostilat. Germania cere „Ehefähigkeitszeugnis”: aici starea civilă din România nu emite echivalentul exact, iar oficiul german acceptă de regulă adeverința cu apostilă plus certificatul de naștere. Regatul Unit lucrează cu „certificate of no impediment” și, după Brexit, cere apostilă și traducere autorizată.',
            'Întreabă instituția care oficiază căsătoria dacă ai nevoie de apostilă, de traducere sau de extras multilingv în locul certificatului de naștere. Termenul de 90 de zile pe care îl aplică multe state curge de la data eliberării, deci cere adeverința când știi data depunerii dosarului.',
          ]}
          guides={[
            { title: 'Apostila pe acte de stare civilă: când e nevoie și când nu', desc: 'În UE nu; în afara UE, pe original.', href: '/ghiduri/apostila-acte-stare-civila/' },
            { title: 'Cât e valabil certificatul de celibat', desc: 'Ce cer Germania, Franța, Spania, Italia, Regatul Unit și când să-l ceri.', href: '/ghiduri/valabilitate-certificat-de-celibat/' },
            { title: 'Procură din străinătate: notar, consulat sau avocat', desc: 'Trei căi ca să ceară cineva în locul tău.', href: '/ghiduri/procura-din-strainatate-notar-consulat-avocat/' },
          ]}
        />

        <Section className="mt-24 flex flex-col gap-4 lg:mt-32">
          <Eyebrow>Termenul real</Eyebrow>
          <H2 className="sm:text-[36px]">Cât durează, de fapt?</H2>
          <div className="max-w-[820px]">
            <Prose
              paras={[
                'Adeverința se eliberează repede dacă actul tău de naștere e scanat: primăria verifică registrul și o semnează. Ce adaugă zile sunt apostila (Prefectura) și traducerea, fiecare cu drumul ei, în ordinea corectă: întâi apostila pe original, apoi traducerea.',
              ]}
            />
          </div>
        </Section>

        <Section className="mt-24 grid gap-8 lg:mt-32 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <Eyebrow>Întrebări frecvente</Eyebrow>
            <H2 className="sm:text-[36px]">Despre certificatul de celibat</H2>
          </div>
          <div className="lg:col-span-8"><FaqList items={FAQ} /></div>
        </Section>

        <RelatedServices
          title="Citește și"
          items={[
            ['Certificat de naștere, duplicat', 'Îl cer împreună cu celibatul aproape toate statele.', '/certificat-de-nastere/'],
            ['Extras multilingv de naștere', 'În statele Convenției CIEC nr. 16 ține loc de certificatul de naștere tradus.', '/extras-multilingv/'],
            ['Certificat de căsătorie cu mențiunea de divorț', 'Dacă ai fost căsătorit, unele state îl cer lângă certificatul de celibat.', '/certificat-de-casatorie/'],
          ]}
        />
      </main>
    </>
  );
}
