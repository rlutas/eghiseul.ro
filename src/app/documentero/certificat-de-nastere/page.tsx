import Image from 'next/image';
import Link from 'next/link';
import { HeaderDocumentero } from '@/components/documentero/header';
import { ServiceHero } from '@/components/documentero/service-hero';
import { Card, Eyebrow, FaqList, H2, InfoTable, Prose, QuickAnswer, RelatedServices, Section, SeoBlock } from '@/components/documentero/ui';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { documenteroServiceGraph } from '@/lib/seo/documentero-schema';
import { LEGAL_BASIS } from '@/lib/documentero/content';
import { DOCUMENTERO_INDEXABLE } from '@/config/documentero-nav';

const PATH = '/certificat-de-nastere/';
const TITLE = 'Duplicat Certificat de Naștere: Acte, Termen, Unde Se Cere';
const DESCRIPTION =
  'Duplicat certificat de naștere: cine îl poate cere, ce acte trebuie, termenul legal, unde se depune cererea (orice primărie din 2024 sau consulatul) și ce faci dacă l-ai pierdut.';
const DATE_PUBLISHED = '2026-09-19';
const DATE_MODIFIED = '2026-12-07';

export const metadata = buildPageMetadata({
  brand: 'documentero',
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ogImage: '/images/documentero/clienta-usa-certificat.webp',
  noindex: !DOCUMENTERO_INDEXABLE,
});

/** [title, text, href?] — a card without href has no dedicated guide. */
const SITUATIONS: Array<[string, string, string?]> = [
  ['L-am pierdut sau mi-a fost furat', 'Fără declarație la poliție, fără anunț în Monitorul Oficial. Se cere direct duplicatul.', '/ghiduri/certificat-de-nastere-pierdut/'],
  ['E deteriorat sau plastifiat', 'Un certificat plastifiat nu mai e acceptat: nu se pot pune mențiuni pe el. Cel vechi se predă la eliberare.'],
  ['Am modelul vechi, tipizat', 'Rămâne valabil: H.G. 255/2024 o spune expres. Îl schimbi dacă e deteriorat sau dacă instituția vrea un exemplar eliberat recent.', '/ghiduri/certificat-de-nastere-vechi-tipizat/'],
  ['Locuiesc în străinătate', 'Ceri duplicatul la consulatul României sau printr-un împuternicit în țară. Pentru statele Convenției CIEC există și extrasul multilingv.', '/ghiduri/procura-din-strainatate-notar-consulat-avocat/'],
  ['Pentru copilul meu', 'Părintele cere duplicatul minorului. Copilul de peste 14 ani semnează și el cererea.'],
  ['Pentru un părinte decedat', 'Pentru succesiune se cere de obicei un extras pentru uz oficial, nu un duplicat. Întreabă notarul ce document îi trebuie.'],
];

const WHO_CAN_ASK = [
  ['Titularul', 'Tu, pentru propriul certificat, cu actul de identitate valabil. De la 14 ani ai buletin și poți semna singur, cu un părinte alături.'],
  ['Părintele sau tutorele', 'Pentru copilul minor. Depune cu actul lui de identitate; nu e nevoie de acordul celuilalt părinte.'],
  ['Avocatul cu împuternicire', `În temeiul ${LEGAL_BASIS.shortGen}. Împuternicirea avocațială se încheie direct cu avocatul, fără notar.`],
  ['O persoană cu procură notarială', 'Procura se face la notar sau, din străinătate, la consulat. Costă și durează câteva zile, dar oricine poate fi împuternicit.'],
] as const;

const MISMATCH = [
  ['Numele e scris altfel în pașaport', 'Diacritice lipsă sau „Ş” cu sedilă în loc de „Ș”: nu contează, duplicatul iese după actul de naștere. Pentru autoritățile străine, extrasul multilingv are numele exact ca în act.'],
  ['Data nașterii sau numele părinților sunt greșite în act', 'Duplicatul reproduce actul, cu greșeală cu tot. Corectarea se numește rectificare, se face de primăria care are actul, prin dispoziție a primarului, și e o procedură separată.'],
  ['Nu știu la ce primărie e actul', 'Spune la ghișeu localitatea nașterii așa cum o știi. Din 2024 cererea se depune la orice primărie, care eliberează duplicatul din registrul electronic; primăria corectă se identifică și pentru sate care s-au comasat între timp.'],
  ['Născut în străinătate, fără act românesc', 'Atunci nu ai nevoie de duplicat, ci de transcriere: certificatul străin se înscrie în registrele din România. E altă procedură, cu alte acte și alt termen.'],
] as const;

const FAQ = [
  { q: 'Cât durează să obțin duplicatul certificatului de naștere?', a: 'Termenul legal este de cel mult 30 de zile de la depunere. Dacă actul e deja scanat în registrul electronic, multe primării eliberează duplicatul pe loc sau în câteva zile. Actele vechi, nescanate, ajung aproape de termenul maxim, fiindcă primăria de origine le caută în registrul de hârtie.' },
  { q: 'Trebuie să merg la notar?', a: 'Nu, dacă depui cererea personal, cu actul de identitate. Notarul intervine doar când trimiți pe altcineva cu procură; alternativa este un avocat cu împuternicire avocațială, care nu are nevoie de notar.' },
  { q: 'Cine poate cere duplicatul certificatului de naștere?', a: 'Titularul, părintele pentru copilul minor, o persoană cu procură notarială sau un avocat cu împuternicire avocațială. Pentru un alt adult (soț, frate, prieten) nu poți cere tu fără o procură sau o împuternicire de la el.' },
  { q: 'Trebuie să știu exact primăria unde am fost înregistrat?', a: 'Ajută, dar nu e obligatoriu. Din 2024 cererea se depune la orice primărie din țară; dacă actul vechi nu e încă în registrul electronic, primăria care îl păstrează îl încarcă întâi.' },
  { q: 'Cât costă duplicatul la primărie?', a: 'Nimic sau o taxă locală de câțiva lei, stabilită de consiliul local.' },
  { q: 'Ce se întâmplă cu certificatul vechi, dacă îl găsesc?', a: 'La eliberarea duplicatului, cel vechi își pierde valabilitatea. Dacă îl mai ai, se predă primăriei. Dacă apare mai târziu, nu îl mai folosești.' },
  { q: 'Duplicatul iese pe modelul nou, cu CNP?', a: 'Da. Orice duplicat eliberat acum iese pe formularul actual, cu CNP și elemente de siguranță, indiferent de anul nașterii. Certificatele vechi, tipizate, rămân valabile, dar la pașaport sau în străinătate ți se cere tot mai des modelul nou.' },
  { q: 'De ce poate refuza primăria cererea?', a: 'Cele mai dese motive: act de identitate expirat, o persoană care nu are dreptul să ceară actul fără procură sau împuternicire, ori o cerere de transcriere confundată cu una de duplicat.' },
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
export default function NasterePage() {
  const graph = documenteroServiceGraph({
    path: PATH,
    name: 'Duplicat certificat de naștere',
    description: DESCRIPTION,
    datePublished: DATE_PUBLISHED,
    dateModified: DATE_MODIFIED,
    breadcrumb: [{ name: 'Acasă', path: '/' }, { name: 'Certificat de naștere', path: PATH }],
    faq: FAQ,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <HeaderDocumentero active="/certificat-de-nastere/" />
      <main id="main-content">
        <ServiceHero
          crumb="Certificat de naștere"
          eyebrow="Duplicat certificat de naștere"
          title="Duplicatul certificatului de naștere: unde îl ceri și ce acte îți trebuie."
          intro="Ai pierdut certificatul, e deteriorat sau ai nevoie de modelul nou? Duplicatul se eliberează de starea civilă, pe baza actului de naștere din registru. Din 2024 cererea se depune la orice primărie din țară, iar din străinătate la consulat."
          secondary={{ label: 'În ce situații', href: '#situatii' }}
          facts={[['≤ 30 de zile', 'termen legal de eliberare'], ['Orice primărie', 'din 2024, indiferent unde te-ai născut'], ['0 lei taxă de stat', 'cel mult o taxă locală']]}
          media={<Image src="/images/documentero/clienta-usa-certificat.webp" alt="Femeie în ușa apartamentului, cu certificatul de naștere în mână" width={1370} height={1148} className="h-full w-full object-cover" sizes="(min-width: 1024px) 760px, 100vw" priority />}
          howTitle="Cum obții duplicatul certificatului de naștere"
          howSteps={[
            'Mergi la orice S.P.C.L.E.P. sau primărie din țară; din străinătate, la consulatul României.',
            'Depui cererea cu actul de identitate valabil și datele nașterii (data, localitatea, numele părinților).',
            'Pentru altcineva: procură notarială sau avocat cu împuternicire avocațială; pentru minor, părintele.',
            'Ridici duplicatul în cel mult 30 de zile; cel vechi își pierde valabilitatea.',
          ]}
          note="Eliberarea nu are taxă de stat; unele primării cer o taxă locală de câțiva lei."
        />

        <QuickAnswer updated={DATE_MODIFIED}>
          Duplicatul certificatului de naștere se eliberează de oficiul de stare civilă, pe baza actului de naștere din registru, și din 2024 se poate cere la orice primărie din România. Cererea o depune titularul, părintele pentru minor, o persoană cu procură notarială sau un avocat cu împuternicire avocațială ({LEGAL_BASIS.short}). Termenul legal este de cel mult 30 de zile. Taxa de stat: 0 lei sau o taxă locală de câțiva lei.
        </QuickAnswer>

        <Section id="situatii" className="mt-24 grid gap-8 lg:mt-32 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <Eyebrow>Situații frecvente</Eyebrow>
            <H2>Oricare ar fi motivul, procedura e aceeași: un duplicat nou.</H2>
            <p className="m-0 text-[16px] leading-[1.55] text-d-muted">Din 2024, duplicatul se poate cere de la orice primărie. Cererea ajunge oricum acolo unde e actul.</p>
            <div className="h-[240px] overflow-hidden rounded-[20px]">
              <Image src="/images/documentero/certificat-pe-masa.webp" alt="Certificat de naștere pe masă, lângă un plic" width={1370} height={1148} className="h-full w-full object-cover" sizes="(min-width: 1024px) 520px, 100vw" />
            </div>
          </div>
          <div className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-7">
            {SITUATIONS.map(([t, d, h]) =>
              h ? (
                <Link key={t} href={h} className="flex flex-col gap-1.5 rounded-2xl border border-d-line bg-d-card p-5 hover:border-d-acc">
                  <span className="text-[17px] font-bold">{t}</span>
                  <span className="text-[14px] leading-[1.5] text-d-muted">{d}</span>
                </Link>
              ) : (
                <div key={t} className="flex flex-col gap-1.5 rounded-2xl border border-d-line bg-d-card p-5">
                  <span className="text-[17px] font-bold">{t}</span>
                  <span className="text-[14px] leading-[1.5] text-d-muted">{d}</span>
                </div>
              ),
            )}
          </div>
        </Section>

        <Section className="mt-24 grid gap-8 lg:mt-32 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <Eyebrow>Cine semnează cererea</Eyebrow>
            <H2 className="sm:text-[36px]">Cine poate cere duplicatul certificatului de naștere?</H2>
            <p className="m-0 text-[15px] leading-[1.6] text-d-muted">Certificatul se eliberează doar titularului sau cuiva care îl reprezintă legal. De aceea un prieten sau un frate nu poate cere în locul tău fără o procură sau o împuternicire.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {WHO_CAN_ASK.map(([t, d]) => (
              <Card key={t} className="flex flex-col gap-2 rounded-2xl p-6">
                <span className="text-[18px] font-bold">{t}</span>
                <span className="text-[14px] leading-[1.55] text-d-muted">{d}</span>
              </Card>
            ))}
          </div>
        </Section>

        <SeoBlock
          title="Duplicat certificat de naștere: cum funcționează"
          intro={[
            'Duplicatul certificatului de naștere se eliberează pe baza actului de naștere aflat în registrul de stare civilă al primăriei unde a fost înregistrată nașterea. Cererea o poate depune titularul, un părinte pentru minor, o persoană cu procură notarială sau un avocat cu împuternicire avocațială, în temeiul articolului 10 din Legea 119/1996 și al Legii 51/1995 privind profesia de avocat. Din 2024 cererea se depune la orice primărie din țară, iar sistemul informatic de stare civilă o trimite la cea care păstrează actul. Duplicatul iese pe formularul actual, cu CNP, indiferent de anul nașterii.',
            'La ghișeu ți se cer actul de identitate valabil și datele nașterii: data, localitatea, numele părinților. Nu există taxă de stat pentru eliberare; unele primării percep o taxă locală de câțiva lei. Dacă actul e deja în registrul electronic, multe primării eliberează pe loc sau în câteva zile.',
            'Un lucru de lămurit înainte de a depune cererea: duplicatul nu e același lucru cu transcrierea. Dacă te-ai născut în străinătate și nu ai avut niciodată certificat românesc, certificatul străin trebuie mai întâi înscris în registrele din România. Aia e transcriere, cu alte acte și alt termen. Duplicatul se cere doar pentru un act care există deja în registrele românești.',
          ]}
          acte={['Act de identitate valabil (buletin sau pașaport)', 'Datele nașterii: data, localitatea, numele părinților', 'Pentru minor: actul de identitate al părintelui', 'Pentru un împuternicit: procura notarială sau împuternicirea avocațială']}
          rows={[
            ['Unde depui', 'la orice primărie sau S.P.C.L.E.P. din țară, de multe ori cu programare'],
            ['Cine merge', 'titularul, părintele pentru minor sau un împuternicit (procură notarială, avocat)'],
            ['Taxă', '0 lei taxă de stat; unele primării cer o taxă locală de câțiva lei'],
            ['Termen', 'legal, până la 30 de zile; pe loc dacă actul e în registrul electronic'],
            ['Din străinătate', 'la consulatul de carieră, cu programare; poate trimite certificatul prin curier'],
            ['Pentru statele convenției', 'extrasul multilingv, cerut separat sau odată cu duplicatul'],
          ]}
          diasporaTitle="Duplicatul certificatului de naștere din străinătate"
          diaspora={[
            'Românii care locuiesc în Italia, Spania, Germania sau Regatul Unit au nevoie de certificat pentru rezidență, cetățenie, căsătorie sau pentru pașaportul copilului. Consulatele de carieră ale României eliberează duplicatul, din același registru electronic, iar la cerere îl pot trimite prin curier la adresa din străinătate. Ce costă timp acolo e programarea. Alternativa este un împuternicit în țară, cu procură notarială sau un avocat cu împuternicire avocațială.',
            'Pentru instituțiile din statele Convenției CIEC nr. 16 (Italia, Spania, Germania, Franța și altele), extrasul multilingv de naștere înlocuiește traducerea și apostila. Pentru Regatul Unit, Irlanda, SUA sau Canada rămâne duplicatul cu traducere și, în afara UE, apostilă, în ordinea corectă: întâi apostila pe original, apoi traducerea.',
          ]}
          guides={[
            { title: 'Certificat de naștere pierdut: ce faci în 2026', desc: 'Pașii, actele, termenul real.', href: '/ghiduri/certificat-de-nastere-pierdut/' },
            { title: 'Apostila pe acte de stare civilă: când e nevoie și când nu', desc: 'În UE nu; în afara UE, pe original.', href: '/ghiduri/apostila-acte-stare-civila/' },
            { title: 'Acte necesare pentru duplicatul certificatului de naștere', desc: 'Lista scurtă, pe cazuri, plus sectoarele din București.', href: '/ghiduri/acte-necesare-duplicat-certificat-de-nastere/' },
            { title: 'Cât durează duplicatul și se poate mai repede?', desc: 'Pe loc sau până la 30 de zile; urgența la primărie.', href: '/ghiduri/cat-dureaza-duplicat-certificat-de-nastere/' },
          ]}
        />

        <Section className="mt-24 flex flex-col gap-4 lg:mt-32">
          <Eyebrow>Termenul real</Eyebrow>
          <H2 className="sm:text-[36px]">Cât durează, de fapt?</H2>
          <div className="max-w-[820px]">
            <Prose
              paras={[
                'Legea spune „cel mult 30 de zile” de la depunere. Nu spune însă cât așteaptă omul, fiindcă depinde de un singur lucru: dacă actul tău de naștere e deja scanat în sistemul informatic sau stă într-un registru de hârtie, într-o arhivă de primărie.',
                'Un act scanat se poate tipări pe loc, la orice primărie. Un act din registrul de hârtie trebuie căutat și încărcat întâi de primăria care îl păstrează, iar acolo se duce cea mai mare parte din termen. Detaliile, pe etape, sunt în ghidul despre cât durează duplicatul.',
              ]}
            />
          </div>
        </Section>

        <Section className="mt-24 flex flex-col gap-7 lg:mt-32">
          <div className="flex flex-col gap-3">
            <Eyebrow>Înainte de a depune cererea</Eyebrow>
            <H2 className="sm:text-[36px]">Când datele nu se potrivesc</H2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {MISMATCH.map(([t, d]) => (
              <Card key={t} className="flex flex-col gap-2 rounded-2xl p-6">
                <span className="text-[18px] font-bold">{t}</span>
                <span className="text-[14px] leading-[1.55] text-d-muted">{d}</span>
              </Card>
            ))}
          </div>
        </Section>

        <Section className="mt-24 flex flex-col gap-5 lg:mt-32">
          <div className="flex flex-col gap-3">
            <Eyebrow>Pentru ce îl cer instituțiile</Eyebrow>
            <H2 className="sm:text-[36px]">Duplicat sau extras multilingv? Depinde cine ți-l cere.</H2>
          </div>
          <InfoTable
            head={['Ai nevoie de el pentru', 'Ce ți se cere de obicei', 'Ce ceri la starea civilă']}
            rows={[
              ['Buletin sau pașaport, în România', 'certificatul de naștere, de preferat modelul nou', 'duplicatul'],
              ['Pașaportul copilului', 'certificatul copilului, modelul cu CNP', 'duplicatul'],
              ['Rezidență, școală, căsătorie într-un stat al convenției', 'certificat acceptat fără traducere', 'extrasul multilingv, singur sau cu duplicatul'],
              ['Cetățenie sau viză în afara UE', 'certificat apostilat și tradus', 'duplicatul, apoi apostilă și traducere'],
              ['Succesiune după un părinte', 'dovada filiației', 'extras pentru uz oficial'],
              ['Rectificarea unei greșeli din act', 'nu duplicat', 'procedura de rectificare, la primăria care are actul'],
            ]}
          />
        </Section>

        <Section className="mt-24 lg:mt-32">
          <Card className="grid items-center gap-6 p-7 lg:grid-cols-12 lg:p-10">
            <div className="flex flex-col gap-3 lg:col-span-8">
              <Eyebrow>Pentru Uniunea Europeană</Eyebrow>
              <H2 className="sm:text-[32px]">Extrasul multilingv de naștere</H2>
              <Prose paras={['Extrasul multilingv (Convenția CIEC nr. 16) are datele certificatului și e acceptat în Italia, Spania, Germania sau Franța fără traducere și fără apostilă. Se cere la starea civilă, la fel ca duplicatul, și se poate cere odată cu el.']} />
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4">
              <Link href="/extras-multilingv/" className="inline-flex h-[52px] items-center justify-center rounded-xl border-[1.5px] border-d-line bg-d-card text-[16px] font-bold hover:border-d-acc">Despre extrasul multilingv</Link>
            </div>
          </Card>
        </Section>

        <Section className="mt-24 grid gap-8 lg:mt-32 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <Eyebrow>Întrebări frecvente</Eyebrow>
            <H2 className="sm:text-[36px]">Despre duplicatul certificatului de naștere</H2>
          </div>
          <div className="lg:col-span-8"><FaqList items={FAQ} /></div>
        </Section>

        <RelatedServices
          title="Citește și"
          items={[
            ['Extras multilingv de naștere', 'Aceleași date, acceptate fără traducere și apostilă în 23 de state.', '/extras-multilingv/'],
            ['Certificat de căsătorie, duplicat', 'Aceeași procedură, pentru actul de căsătorie. Cu mențiunea de divorț, dacă e cazul.', '/certificat-de-casatorie/'],
            ['Certificat de celibat', 'Pentru căsătoria în străinătate ți se cere împreună cu certificatul de naștere.', '/certificat-de-celibat/'],
          ]}
        />
      </main>
    </>
  );
}
