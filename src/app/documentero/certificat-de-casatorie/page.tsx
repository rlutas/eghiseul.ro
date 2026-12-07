import Image from 'next/image';
import { HeaderDocumentero } from '@/components/documentero/header';
import { ServiceHero } from '@/components/documentero/service-hero';
import { Card, Eyebrow, FaqList, H2, InfoTable, Prose, QuickAnswer, RelatedServices, Section, SeoBlock } from '@/components/documentero/ui';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { documenteroServiceGraph } from '@/lib/seo/documentero-schema';
import { LEGAL_BASIS } from '@/lib/documentero/content';
import { DOCUMENTERO_INDEXABLE } from '@/config/documentero-nav';

const PATH = '/certificat-de-casatorie/';
const TITLE = 'Duplicat Certificat de Căsătorie, cu Mențiune de Divorț: Ghid';
const DESCRIPTION =
  'Duplicat certificat de căsătorie: pierdut, deteriorat, cu mențiunea de divorț sau pentru străinătate. Cine îl poate cere, unde se depune cererea, ce apare pe el după divorț, termenul legal.';
const DATE_PUBLISHED = '2026-09-19';
const DATE_MODIFIED = '2026-12-07';

export const metadata = buildPageMetadata({
  brand: 'documentero',
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ogImage: '/images/documentero/cuplu-certificat-casatorie.webp',
  noindex: !DOCUMENTERO_INDEXABLE,
});

const CASES = [
  ['L-ai pierdut sau s-a deteriorat', 'Se eliberează un duplicat; din 2024 îl cere orice primărie din țară, nu doar cea unde v-ați căsătorit. Cel vechi, dacă îl mai ai, se predă.'],
  ['Ai divorțat și îți trebuie cu mențiunea de divorț', 'Duplicatul nou poartă mențiunea, dacă divorțul a fost înregistrat în România. Sentința singură nu ține loc de certificat.'],
  ['Ai nevoie de el în străinătate', 'În statele Convenției CIEC nr. 16 (Italia, Spania, Germania, Franța și altele), extrasul multilingv de căsătorie merge fără traducere. În rest: duplicat cu traducere și, în afara UE, apostilă.'],
  ['Schimbi numele după căsătorie sau divorț', 'Banca, angajatorul sau evidența persoanelor cer certificatul actual, nu o copie veche.'],
] as const;

const NOT_A_SUBSTITUTE = [
  ['Sentința de divorț', 'Dovedește desfacerea căsătoriei, nu căsătoria. Autoritățile străine cer de regulă certificatul de căsătorie cu mențiunea de divorț înscrisă pe el.'],
  ['Certificatul de divorț de la notar sau de la primărie', 'Îl primești la divorțul prin acord. Nici el nu înlocuiește certificatul de căsătorie; mențiunea se înscrie pe actul de căsătorie și apare pe duplicat.'],
  ['O copie veche, xerox', 'Nu are mențiunile ulterioare (divorț, deces) și nu are elementele de siguranță. Băncile și consulatele o refuză.'],
  ['Extrasul multilingv', 'Are aceleași date, pe formularul Convenției CIEC nr. 16. Bun pentru instituțiile din statele convenției, dar nu poartă mențiuni la fel de detaliat și nu e acceptat automat în celelalte state.'],
] as const;

const FAQ = [
  { q: 'Poate cere duplicatul doar unul dintre soți?', a: 'Da. Oricare dintre soți poate cere duplicatul, personal sau printr-un împuternicit. Nu e nevoie de acordul celuilalt, nici după divorț.' },
  { q: 'Am divorțat. Îmi mai trebuie certificatul de căsătorie?', a: 'Pentru schimbarea numelui, pentru pensie sau pentru o nouă căsătorie în străinătate, da: duplicatul cu mențiunea de divorț dovedește și căsătoria, și desfacerea ei, pe un singur document.' },
  { q: 'Divorțul a fost pronunțat în străinătate. Apare pe duplicat?', a: 'Doar după ce hotărârea străină e recunoscută în România și mențiunea e înscrisă pe actul de căsătorie. Până atunci duplicatul iese fără mențiune.' },
  { q: 'Cât durează?', a: 'Termenul legal e de cel mult 30 de zile de la depunere. Dacă actul e deja în registrul electronic, duplicatul se poate elibera pe loc sau în câteva zile; actele de căsătorie vechi, nescanate, se apropie de termenul maxim.' },
  { q: 'Ce se întâmplă cu certificatul vechi, dacă îl găsesc?', a: 'La eliberarea duplicatului, cel vechi își pierde valabilitatea. Dacă îl mai ai, se predă primăriei; dacă apare mai târziu, nu îl mai folosești.' },
  { q: 'Cât costă la primărie?', a: 'Nimic sau o taxă locală mică, stabilită de consiliul local.' },
  { q: 'Pot cere și certificatul de naștere în același timp?', a: 'Da, dar sunt două acte, deci două cereri separate la starea civilă.' },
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
export default function CasatoriePage() {
  const graph = documenteroServiceGraph({
    path: PATH,
    name: 'Duplicat certificat de căsătorie',
    description: DESCRIPTION,
    datePublished: DATE_PUBLISHED,
    dateModified: DATE_MODIFIED,
    breadcrumb: [{ name: 'Acasă', path: '/' }, { name: 'Certificat de căsătorie', path: PATH }],
    faq: FAQ,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <HeaderDocumentero active="/certificat-de-casatorie/" />
      <main id="main-content">
        <ServiceHero
          crumb="Certificat de căsătorie"
          eyebrow="Duplicat certificat de căsătorie"
          title="Duplicatul certificatului de căsătorie: unde îl ceri și ce apare pe el."
          intro="Pierdut, deteriorat, cu mențiunea de divorț sau pentru străinătate: duplicatul se eliberează de starea civilă, pe baza actului de căsătorie din registru. Din 2024 nu mai e nevoie de drum la primăria unde v-ați căsătorit."
          secondary={{ label: 'Cu mențiunea de divorț', href: '#divort' }}
          facts={[['≤ 30 de zile', 'termen legal de eliberare'], ['Oriunde în RO', 'se cere de la orice primărie din 2024'], ['Oricare dintre soți', 'poate depune cererea']]}
          media={<Image src="/images/documentero/cuplu-certificat-casatorie.webp" alt="Cuplu la birou, verificând certificatul de căsătorie lângă laptop și pașaport" width={1370} height={1148} className="h-full w-full object-cover" sizes="(min-width: 1024px) 760px, 100vw" />}
          howTitle="Cum obții duplicatul certificatului de căsătorie"
          howSteps={[
            'Mergi la orice S.P.C.L.E.P. sau primărie din țară; din străinătate, la consulatul României.',
            'Depui cererea cu actul de identitate și datele căsătoriei (data, localitatea, numele soților înainte de căsătorie).',
            'Poate cere oricare dintre soți, personal sau printr-un împuternicit (procură notarială, avocat).',
            'Ridici duplicatul în cel mult 30 de zile, cu mențiunile înscrise pe act.',
          ]}
          note="Eliberarea nu are taxă de stat; unele primării cer o taxă locală."
        />

        <QuickAnswer updated={DATE_MODIFIED}>
          Duplicatul certificatului de căsătorie se eliberează de oficiul de stare civilă pe baza actului de căsătorie din registru și poartă mențiunile ulterioare: divorțul înregistrat în România sau decesul unuia dintre soți. Din 2024 cererea se depune la orice primărie din țară. Poate cere oricare dintre soți, personal sau printr-un avocat cu împuternicire avocațială ({LEGAL_BASIS.short}). Termen legal: cel mult 30 de zile. Taxa de stat: 0 lei sau o taxă locală.
        </QuickAnswer>

        <Section id="divort" className="mt-24 grid gap-8 lg:mt-32 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <Eyebrow>Când ai nevoie de duplicat</Eyebrow>
            <H2 className="sm:text-[36px]">Certificat de căsătorie pierdut, cu divorț sau pentru străinătate: aceeași cerere</H2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {CASES.map(([t, d]) => (
              <Card key={t} className="flex flex-col gap-2 rounded-2xl p-6">
                <span className="text-[18px] font-bold">{t}</span>
                <span className="text-[14px] leading-[1.55] text-d-muted">{d}</span>
              </Card>
            ))}
          </div>
        </Section>

        <Section className="mt-24 grid gap-8 lg:mt-32 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <Eyebrow>Divorțul și mențiunea</Eyebrow>
            <H2 className="sm:text-[36px]">Ce apare pe duplicat după divorț și ce nu</H2>
            <Prose
              paras={[
                'Certificatul de căsătorie nu se anulează la divorț. Actul de căsătorie rămâne în registru, iar pe el se înscrie o mențiune: „căsătoria a fost desfăcută prin…”, cu numărul hotărârii sau al certificatului de divorț. Orice duplicat eliberat după înscriere poartă mențiunea. De asta un duplicat proaspăt e, pentru multe instituții, dovada cea mai simplă că ai fost căsătorit și că nu mai ești.',
                'Divorțul pronunțat în România ajunge în registru de la sine: instanța, notarul sau primăria care l-a constatat trimit comunicarea la starea civilă. Divorțul pronunțat în străinătate nu ajunge singur. Hotărârea străină trebuie recunoscută în România (pentru statele UE, de regulă prin înscrierea directă a mențiunii, în temeiul Regulamentului 2019/1111; pentru restul, printr-o procedură la tribunal), iar abia după înscriere duplicatul iese cu mențiune. Dacă ești în situația asta, verifică întâi înscrierea mențiunii; altfel primești un duplicat corect, dar fără mențiunea de care aveai nevoie.',
                'Același lucru pentru decesul unuia dintre soți: mențiunea se înscrie pe actul de căsătorie și apare pe duplicat. Pentru pensia de urmaș sau pentru succesiune, casa de pensii și notarul cer de obicei exact acest duplicat, nu certificatul de deces singur.',
              ]}
            />
          </div>
          <div className="flex flex-col gap-3.5 self-start rounded-[20px] bg-d-ink p-7 text-d-bg lg:col-span-4 lg:col-start-9">
            <span className="text-[13px] font-bold uppercase tracking-[0.08em] text-d-acc">Ce conține duplicatul</span>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-[1.5]">
              {['Numele soților înainte și după căsătorie', 'Data și localitatea căsătoriei, numărul actului', 'Numele purtat de fiecare soț după căsătorie', 'Mențiunile înscrise: divorț, deces, schimbare de nume', 'Semnătura și ștampila ofițerului de stare civilă'].map((t) => <li key={t}>{t}</li>)}
            </ul>
            <span className="text-[13px] text-d-dark-muted">Formularul actual, cu elemente de siguranță, indiferent de anul căsătoriei.</span>
          </div>
        </Section>

        <Section className="mt-24 flex flex-col gap-7 lg:mt-32">
          <div className="flex flex-col gap-3">
            <Eyebrow>Ca să nu ceri ce nu-ți trebuie</Eyebrow>
            <H2 className="sm:text-[36px]">Ce nu înlocuiește duplicatul certificatului de căsătorie</H2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {NOT_A_SUBSTITUTE.map(([t, d]) => (
              <Card key={t} className="flex flex-col gap-2 rounded-2xl p-6">
                <span className="text-[18px] font-bold">{t}</span>
                <span className="text-[14px] leading-[1.55] text-d-muted">{d}</span>
              </Card>
            ))}
          </div>
        </Section>

        <SeoBlock
          title="Duplicat certificat de căsătorie: cum funcționează"
          intro={[
            'Duplicatul certificatului de căsătorie se eliberează pe baza actului de căsătorie din registrul primăriei unde s-a oficiat căsătoria. Din 2024 cererea se poate depune la orice primărie din țară, care eliberează duplicatul din registrul electronic de stare civilă; un act vechi, încă nedigitizat, îl încarcă întâi primăria care îl păstrează. Poate cere oricare dintre soți, personal sau prin avocat cu împuternicire avocațială, conform articolului 10 din Legea 119/1996 și Legii 51/1995. Pe duplicat apar mențiunile ulterioare: divorțul, dacă a fost înregistrat în România, sau decesul unuia dintre soți.',
            'La ghișeu ți se cer actul de identitate și datele căsătoriei: data, localitatea, numele soțului sau soției înainte de căsătorie. Eliberarea nu are taxă de stat; unele primării cer o taxă locală. Dacă ai divorțat în străinătate și divorțul nu e recunoscut încă în România, duplicatul va ieși fără mențiune.',
          ]}
          acte={['Act de identitate valabil al soțului care semnează', 'Data și localitatea căsătoriei', 'Numele soțului/soției înainte de căsătorie', 'Dacă e cazul: informații despre divorț (instanța, anul)']}
          rows={[
            ['Unde depui', 'la orice primărie sau S.P.C.L.E.P. din țară, de multe ori cu programare'],
            ['Cine cere', 'oricare dintre soți, personal sau printr-un împuternicit'],
            ['Taxă', '0 lei taxă de stat; unele primării cer o taxă locală'],
            ['Termen', 'legal, până la 30 de zile'],
            ['Mențiune de divorț', 'apare dacă divorțul e înregistrat în România'],
            ['Pentru statele convenției', 'extrasul multilingv, cerut separat'],
          ]}
          diasporaTitle="Căsătorie încheiată în România, viață în străinătate"
          diaspora={[
            'Cel mai frecvent caz: cuplu căsătorit în România, stabilit în Italia, Spania sau Germania, care are nevoie de certificatul de căsătorie pentru rezidența partenerului, pentru schimbarea numelui în actele străine sau pentru pensia de urmaș. Consulatele de carieră ale României eliberează și ele duplicatul, din registrul electronic, după o programare. Alternativa este un împuternicit în țară, cu procură notarială sau un avocat cu împuternicire avocațială.',
            'Pentru instituțiile din statele Convenției CIEC nr. 16 (Italia, Spania, Germania, Franța și altele), extrasul multilingv de căsătorie înlocuiește traducerea și apostila. Pentru Regatul Unit, Irlanda sau SUA rămâne duplicatul cu traducere și, unde e nevoie, apostilă, în ordinea corectă: întâi apostila pe original, apoi traducerea.',
          ]}
          guides={[
            { title: 'Apostila pe acte de stare civilă: când e nevoie și când nu', desc: 'În UE nu; în afara UE, pe original.', href: '/ghiduri/apostila-acte-stare-civila/' },
            { title: 'Procură din străinătate: notar, consulat sau avocat', desc: 'Cum ceri duplicatul fără să vii în țară.', href: '/ghiduri/procura-din-strainatate-notar-consulat-avocat/' },
            { title: 'Acte necesare pentru duplicat', desc: 'Lista scurtă; aceeași logică și pentru căsătorie.', href: '/ghiduri/acte-necesare-duplicat-certificat-de-nastere/' },
          ]}
        />

        <Section className="mt-24 flex flex-col gap-5 lg:mt-32">
          <div className="flex flex-col gap-3">
            <Eyebrow>Pentru ce îl cer instituțiile</Eyebrow>
            <H2 className="sm:text-[36px]">Duplicat, extras multilingv sau apostilă? Depinde cine ți-l cere.</H2>
          </div>
          <InfoTable
            head={['Ai nevoie de el pentru', 'Ce ți se cere de obicei', 'Ce ceri la starea civilă']}
            rows={[
              ['Schimbarea numelui în buletin, la bancă, la angajator', 'certificatul de căsătorie actual', 'duplicatul'],
              ['Rezidența soțului sau soției într-un stat al convenției', 'act de căsătorie acceptat fără traducere', 'extrasul multilingv, singur sau cu duplicatul'],
              ['Schimbarea numelui în actele străine (stat al convenției)', 'act de căsătorie cu numele purtat după căsătorie', 'extrasul multilingv'],
              ['O nouă căsătorie, după divorț, în străinătate', 'dovada căsătoriei anterioare și a divorțului', 'duplicatul cu mențiunea de divorț, plus certificatul de celibat'],
              ['Pensie de urmaș, succesiune', 'certificatul cu mențiunea de deces', 'duplicatul'],
              ['Viză, cetățenie în afara UE', 'certificat apostilat și tradus', 'duplicatul, apoi apostilă și traducere'],
            ]}
          />
        </Section>

        <Section className="mt-24 flex flex-col gap-4 lg:mt-32">
          <Eyebrow>Termenul real</Eyebrow>
          <H2 className="sm:text-[36px]">Cât durează, de fapt?</H2>
          <div className="max-w-[820px]">
            <Prose
              paras={[
                'Termenul legal e „cel mult 30 de zile”. Actele de căsătorie vechi sunt mai des nescanate decât cele recente, iar un act din registrul de hârtie trebuie încărcat întâi de primăria care îl păstrează. Un act deja scanat se poate elibera pe loc sau în câteva zile.',
              ]}
            />
          </div>
        </Section>

        <Section className="mt-24 grid gap-8 lg:mt-32 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <Eyebrow>Întrebări frecvente</Eyebrow>
            <H2 className="sm:text-[36px]">Despre duplicatul certificatului de căsătorie</H2>
          </div>
          <div className="lg:col-span-8"><FaqList items={FAQ} /></div>
        </Section>

        <RelatedServices
          title="Citește și"
          items={[
            ['Extras multilingv de căsătorie', 'Aceleași date, acceptate fără traducere și apostilă în 23 de state.', '/extras-multilingv/#casatorie'],
            ['Certificat de celibat', 'După divorț, pentru o nouă căsătorie în străinătate ți se cer amândouă.', '/certificat-de-celibat/'],
            ['Certificat de naștere, duplicat', 'Aceeași procedură, pentru actul de naștere.', '/certificat-de-nastere/'],
          ]}
        />
      </main>
    </>
  );
}
