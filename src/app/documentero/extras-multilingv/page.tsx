import Image from 'next/image';
import Link from 'next/link';
import { HeaderDocumentero } from '@/components/documentero/header';
import { ServiceHero } from '@/components/documentero/service-hero';
import { Card, Check, Eyebrow, FaqList, H2, InfoTable, Prose, QuickAnswer, RelatedServices, Section, SeoBlock } from '@/components/documentero/ui';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { documenteroServiceGraph } from '@/lib/seo/documentero-schema';
import { LEGAL_BASIS } from '@/lib/documentero/content';
import { DOCUMENTERO_INDEXABLE } from '@/config/documentero-nav';

const PATH = '/extras-multilingv/';
const TITLE = 'Extras Multilingv Certificat de Naștere: Ce Este, Unde E Acceptat';
const DESCRIPTION =
  'Extras multilingv de naștere și de căsătorie (Convenția CIEC nr. 16): acceptat fără traducere și apostilă în Italia, Spania, Germania, Franța și alte 19 state. Cine îl eliberează și cum îl ceri.';
const DATE_PUBLISHED = '2026-09-19';
const DATE_MODIFIED = '2026-12-07';

export const metadata = buildPageMetadata({
  brand: 'documentero',
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ogImage: '/images/documentero/certificat-pe-masa.webp',
  noindex: !DOCUMENTERO_INDEXABLE,
});

// States where Convention CIEC no. 16 is in force, besides Romania (ciec1.org status chart, 2026).
const COUNTRIES = ['Italia', 'Spania', 'Germania', 'Franța', 'Austria', 'Belgia', 'Olanda', 'Luxemburg', 'Portugalia', 'Polonia', 'Elveția', 'Turcia', 'Republica Moldova', 'Bulgaria', 'Croația', 'Slovenia', 'Lituania', 'Estonia', 'Serbia', 'Bosnia și Herțegovina', 'Muntenegru', 'Macedonia de Nord', 'Capul Verde'];

const FAQ = [
  { q: 'Cât durează?', a: 'Legal, până la 30 de zile de la depunere. Dacă actul e deja scanat, primăria îl eliberează în câteva zile.' },
  { q: 'Are termen de valabilitate?', a: 'Convenția nu îi stabilește un termen. Unele autorități cer însă un document eliberat în ultimele 3–6 luni; verifică la instituția care ți-l cere.' },
  { q: 'Extrasul multilingv înlocuiește certificatul de naștere?', a: 'În fața autorităților din statele care aplică Convenția CIEC nr. 16, da: are aceeași putere doveditoare ca certificatul. În România nu se folosește; aici ți se cere certificatul. De aceea mulți le cer pe amândouă, în aceeași depunere.' },
  { q: 'Pot cere extrasul pentru copilul meu?', a: 'Da, ca părinte. Pentru un alt adult, ai nevoie de o procură sau o împuternicire de la el.' },
  { q: 'Ce diferență e față de un certificat tradus?', a: 'Extrasul multilingv e acceptat fără traducere în toate statele care aplică Convenția CIEC nr. 16. Un certificat tradus e primit după regulile fiecărei instituții, iar traducerea autorizată o plătești separat.' },
  { q: 'E același lucru cu „certificatul de naștere internațional”?', a: 'Așa îi spun mulți. Temeiul lui e Convenția CIEC nr. 16 (Viena, 1976), la care România a aderat prin Legea nr. 65/2012. Nu-l confunda cu formularul standard multilingv din Regulamentul (UE) 2016/1191: acela e o anexă de traducere care însoțește certificatul și se folosește doar între statele UE.' },
  { q: 'Trebuie să merg la notar?', a: 'Nu, dacă depui cererea personal. Notarul intervine doar când trimiți pe altcineva cu procură; un avocat cu împuternicire avocațială poate depune cererea fără procură notarială.' },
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
export default function ExtrasMultilingvPage() {
  const graph = documenteroServiceGraph({
    path: PATH,
    name: 'Extras multilingv de naștere și de căsătorie',
    description: DESCRIPTION,
    datePublished: DATE_PUBLISHED,
    dateModified: DATE_MODIFIED,
    breadcrumb: [{ name: 'Acasă', path: '/' }, { name: 'Extras multilingv', path: PATH }],
    faq: FAQ,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <HeaderDocumentero active="/extras-multilingv/" />
      <main id="main-content">
        <ServiceHero
          crumb="Extras multilingv de naștere"
          eyebrow="Convenția CIEC nr. 16 · Legea nr. 65/2012"
          title="Extrasul multilingv de naștere: fără traducere și fără apostilă în 23 de state."
          intro="Un extras al actului tău de naștere, eliberat de starea civilă din România, cu rubricile în română și franceză și traducerea lor pe verso. Îl depui direct la primăria, notarul sau autoritatea din statul unde locuiești, dacă statul aplică Convenția CIEC nr. 16."
          secondary={{ label: 'Când nu e suficient', href: '#limite' }}
          facts={[['23 de state', 'îl acceptă fără traducere'], ['0 apostile', 'în statele convenției'], ['≤ 30 de zile', 'termen legal de eliberare']]}
          howTitle="Cum obții extrasul multilingv"
          howSteps={[
            'Depui cererea la orice S.P.C.L.E.P. sau primărie din țară; din străinătate, la consulatul României.',
            'Ai nevoie de actul de identitate valabil și de datele actului de naștere sau de căsătorie.',
            'Pentru altcineva: procură notarială sau avocat cu împuternicire avocațială; pentru minor, părintele.',
            'Primești extrasul în cel mult 30 de zile și îl folosești direct, fără traducere, în statele convenției.',
          ]}
          note="Pentru actul de căsătorie există extrasul multilingv de căsătorie, cu aceeași procedură (mai jos)."
        />

        <QuickAnswer updated={DATE_MODIFIED}>
          Extrasul multilingv al actului de naștere e documentul prevăzut de Convenția CIEC nr. 16 (Viena, 1976), la care România a aderat prin Legea nr. 65/2012. Îl eliberează orice serviciu de stare civilă din țară, pe baza actului de naștere din registru (din 2024), și are aceeași putere doveditoare ca certificatul. În cele 23 de state care aplică convenția e primit fără traducere, fără legalizare și fără apostilă; în fața autorităților române nu se folosește. Îl poate cere titularul, părintele pentru minor sau un avocat cu împuternicire avocațială ({LEGAL_BASIS.short}). Termen legal de eliberare: cel mult 30 de zile.
        </QuickAnswer>

        <Section className="mt-10">
          <div className="flex flex-wrap gap-2">
            {COUNTRIES.map((c) => (
              <span key={c} className="rounded-full border border-d-line bg-d-card px-3 py-2 text-[13px] font-semibold">{c}</span>
            ))}
          </div>
        </Section>

        <Section className="mt-24 grid items-center gap-8 lg:mt-32 lg:grid-cols-12">
          <div className="h-[300px] overflow-hidden rounded-3xl sm:h-[420px] lg:col-span-6">
            <Image src="/images/documentero/certificat-pe-masa.webp" alt="Act de stare civilă pe masă, lângă un plic" width={1370} height={1148} className="h-full w-full object-cover" sizes="(min-width: 1024px) 640px, 100vw" />
          </div>
          <div className="flex flex-col gap-4 lg:col-span-5 lg:col-start-8">
            <Eyebrow>Extras sau certificat?</Eyebrow>
            <H2 className="sm:text-[36px]">Extrasul are aceeași putere doveditoare ca certificatul.</H2>
            <p className="m-0 text-[16px] leading-[1.6] text-d-muted">Are aceleași date ca certificatul de naștere (nume, dată, loc, părinți), pe formularul din Convenția CIEC nr. 16. Statele care au aderat la convenție îl primesc fără traducere, fără legalizare și fără apostilă.</p>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px]">
              {['Eliberat de starea civilă din România, cu ștampilă', 'Acceptat în cele 23 de state ale convenției', 'Fără traducere, fără apostilă, fără notar', 'Nu se folosește în fața autorităților române'].map((t) => (
                <li key={t} className="flex items-center gap-2.5"><Check className="shrink-0 text-d-acc" /> {t}</li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="casatorie" className="mt-24 lg:mt-32">
          <Card className="grid items-center gap-6 p-7 lg:grid-cols-12 lg:p-10">
            <div className="flex flex-col gap-3 lg:col-span-8">
              <Eyebrow>Extras multilingv de căsătorie</Eyebrow>
              <H2 className="sm:text-[32px]">Aceeași procedură, pentru actul de căsătorie.</H2>
              <Prose paras={['Pentru rezidența partenerului, schimbarea numelui în actele străine sau pensia de urmaș, instituțiile din statele convenției acceptă extrasul multilingv de căsătorie în locul certificatului tradus. Îl cere oricare dintre soți, iar din 2024 cererea se depune la orice primărie din țară. Dacă ai divorțat, mențiunea apare și pe extras, cu condiția să fie înscrisă pe actul de căsătorie din România.']} />
              <p className="m-0 text-[14px] text-d-muted">
                Ai nevoie și de certificatul de căsătorie pe hârtie? Vezi <Link href="/certificat-de-casatorie/" className="font-semibold text-d-ink underline underline-offset-2 hover:text-d-acc">duplicatul certificatului de căsătorie</Link>.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4">
              <Link href="/certificat-de-casatorie/" className="inline-flex h-[52px] items-center justify-center rounded-xl border-[1.5px] border-d-line bg-d-card text-[16px] font-bold hover:border-d-acc">Despre certificatul de căsătorie</Link>
            </div>
          </Card>
        </Section>

        <Section id="limite" className="mt-24 grid gap-8 lg:mt-32 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <Eyebrow>Când NU e suficient</Eyebrow>
            <H2 className="sm:text-[36px]">Trei cazuri în care ai nevoie de altceva</H2>
          </div>
          <div className="grid gap-5 md:grid-cols-3 lg:col-span-8">
            {[
              ['În statele care n-au aderat', 'Regatul Unit, Irlanda, țările nordice, Cehia, Slovacia, Ungaria, Grecia, SUA, Canada: extrasul nu e recunoscut automat. Acolo folosești certificatul, cu traducere și, în afara UE, cu apostilă.', '/certificat-de-nastere/'],
              ['Autoritatea cere expres certificatul', 'Unele consulate și instanțe cer certificatul chiar și într-un stat al convenției. Întreabă instituția înainte.', '/ghiduri/apostila-acte-stare-civila/'],
              ['Pentru celibat', 'Extrasul nu atestă starea civilă actuală. Pentru căsătorie ai nevoie de adeverința privind statutul civil, certificatul de celibat.', '/certificat-de-celibat/'],
            ].map(([t, d, h]) => (
              <Link key={t} href={h} className="flex flex-col gap-2 rounded-2xl border border-d-line bg-d-card p-6 hover:border-d-acc">
                <span className="text-[17px] font-bold">{t}</span>
                <span className="text-[14px] leading-[1.55] text-d-muted">{d}</span>
                <span className="text-[15px] font-bold text-d-acc">Vezi →</span>
              </Link>
            ))}
          </div>
        </Section>

        <Section className="mt-24 flex flex-col gap-5 lg:mt-32">
          <div className="flex flex-col gap-3">
            <Eyebrow>Două documente, două temeiuri</Eyebrow>
            <H2 className="sm:text-[36px]">Extrasul CIEC sau formularul UE? Nu sunt același lucru.</H2>
            <p className="m-0 max-w-[760px] text-[15px] leading-[1.6] text-d-muted">Extrasul multilingv eliberat de starea civilă din România este cel după Convenția CIEC nr. 16. Formularul standard multilingv din Regulamentul (UE) 2016/1191 e altceva: o anexă care însoțește certificatul și ține loc de traducere, doar între statele UE.</p>
          </div>
          <InfoTable
            head={['', 'Extras multilingv CIEC', 'Formular standard multilingv UE']}
            rows={[
              ['Temei', 'Convenția CIEC nr. 16 (Viena, 1976); Legea nr. 65/2012; HG nr. 727/2013', 'Regulamentul (UE) 2016/1191'],
              ['Ce este', 'un extras de sine stătător, cu aceeași putere doveditoare ca certificatul', 'o anexă de traducere, fără valoare proprie; se prezintă doar împreună cu certificatul'],
              ['Unde e acceptat fără traducere', 'în cele 23 de state ale convenției, inclusiv Elveția, Turcia și Republica Moldova', 'în statele membre UE, atașat certificatului'],
              ['Apostilă', 'nu, în statele convenției', 'certificatul e scutit de apostilă între statele UE'],
              ['În România', 'nu se folosește', 'nu e cazul'],
            ]}
          />
          <p className="m-0 text-[14px] text-d-muted">Întreabă instituția care ți-l cere dacă extrasul e suficient sau îți trebuie și certificatul.</p>
        </Section>

        <SeoBlock
          title="Certificat de naștere multilingv: ce este extrasul și cine îl acceptă"
          intro={[
            'Extrasul multilingv al actului de naștere e documentul prevăzut de Convenția CIEC nr. 16, semnată la Viena în 1976, la care România a aderat prin Legea nr. 65/2012. Are datele din certificatul tău de naștere, cu rubricile în română și franceză și traducerea lor pe verso. De aceea o primărie din Italia, un „Standesamt” din Germania sau un „registro civil” din Spania îl acceptă ca atare: fără traducere autorizată, fără apostilă, fără legalizare. Mulți îl caută drept „certificat de naștere multilingv” sau „certificat de naștere internațional”; e același document.',
            `Îl eliberează orice serviciu de stare civilă din țară (din 2024), la cerere, titularului sau unui avocat cu împuternicire (${LEGAL_BASIS.short}). Se cere de obicei împreună cu duplicatul certificatului, pentru că unele instituții străine vor amândouă.`,
          ]}
          acte={['Act de identitate valabil (buletin sau pașaport)', 'Datele nașterii: data, localitatea, numele părinților', 'Pentru minor: actul de identitate al părintelui', 'Pentru un împuternicit: procura notarială sau împuternicirea avocațială']}
          rows={[
            ['Unde depui', 'la orice primărie sau S.P.C.L.E.P. din țară, de multe ori cu programare'],
            ['Traducere', 'nu e nevoie în statele convenției'],
            ['Apostilă', 'nu e nevoie în statele convenției'],
            ['Taxă', '0 lei taxă de stat; unele primării cer o taxă locală'],
            ['Termen', 'legal, până la 30 de zile'],
            ['Din străinătate', 'la consulatul de carieră, cu programare, sau printr-un împuternicit în țară'],
          ]}
          diasporaTitle="Pentru cine e gândit extrasul: cei care locuiesc în statele convenției"
          diaspora={[
            'Cel mai des îl cer românii stabiliți în Italia, Spania, Germania și Franța, pentru înscrierea copilului la școală, pentru căsătorie, pentru dosarul de rezidență sau pentru pensie. Fără extras, instituțiile de acolo cer de obicei certificatul cu traducere autorizată, adică un drum și o cheltuială în plus.',
            'Atenție la două lucruri. Extrasul nu spune nimic despre starea civilă actuală: pentru căsătorie ai nevoie și de certificatul de celibat. Și nu e recunoscut în statele care n-au aderat la convenție: Regatul Unit, Irlanda, țările nordice, Cehia, Slovacia, Ungaria, Grecia, SUA sau Canada. Acolo rămâne certificatul, cu traducere și, în afara UE, cu apostilă.',
          ]}
          guides={[
            { title: 'Apostila pe acte de stare civilă: când e nevoie și când nu', desc: 'Depinde de țară. Tabelul pe scurt.', href: '/ghiduri/apostila-acte-stare-civila/' },
            { title: 'Procură din străinătate: notar, consulat sau avocat', desc: 'Cum ceri extrasul fără să vii în țară.', href: '/ghiduri/procura-din-strainatate-notar-consulat-avocat/' },
            { title: 'Certificat de naștere pierdut: ce faci în 2026', desc: 'Pașii, actele, termenul real.', href: '/ghiduri/certificat-de-nastere-pierdut/' },
          ]}
        />

        <Section className="mt-24 grid gap-8 lg:mt-32 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <Eyebrow>Întrebări frecvente</Eyebrow>
            <H2 className="sm:text-[36px]">Despre extrasul multilingv</H2>
          </div>
          <div className="lg:col-span-8"><FaqList items={FAQ} /></div>
        </Section>

        <RelatedServices
          title="Citește și"
          items={[
            ['Certificat de naștere, duplicat', 'Pentru România sau pentru statele care nu aplică convenția.', '/certificat-de-nastere/'],
            ['Certificat de celibat', 'Pentru căsătoria în străinătate: extrasul nu atestă starea civilă actuală.', '/certificat-de-celibat/'],
            ['Certificat de căsătorie, duplicat', 'Pentru România sau pentru statele care nu aplică convenția.', '/certificat-de-casatorie/'],
          ]}
        />
      </main>
    </>
  );
}
