import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import {
  CheckCircle,
  ChevronRight,
  Landmark,
  Heart,
  Globe,
  IdCard,
  CalendarDays,
  Plane,
  GraduationCap,
} from 'lucide-react';
import { Footer } from '@/components/home/footer';
import { ServiceFAQ } from '@/components/services/service-faq';
import { buildPageMetadata, buildInformationalPageGraph, BASE_URL } from '@/lib/seo';
import { ServiceAnswerBlock } from '@/components/services/service-answer-block';
import { PrivateServiceNotice } from '@/components/services/private-service-notice';
import { HowToObtainBox } from '@/components/services/how-to-obtain-box';

// Informational guide (no ordering): extras-multilingv-certificat-nastere is in
// DISCONTINUED_SERVICE_SLUGS (src/lib/services/discontinued.ts). The page does
// not read the `services` row, so it renders whatever the DB says.
const PAGE_PATH = '/servicii/extras-multilingv-certificat-nastere/';
const TITLE = 'Extras multilingv certificat de naștere: ce este, unde se cere, unde e acceptat';
const DESCRIPTION =
  'Extrasul multilingv al actului de naștere (Convenția CIEC nr. 16) e acceptat fără traducere și ' +
  'fără apostilă în 23 de state. Cine îl eliberează, unde depui cererea și ce conține.';
const DATE_PUBLISHED = '2026-06-25';
const DATE_MODIFIED = '2026-12-07';

export const metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PAGE_PATH,
  ogImage: '/og/ghid-informativ.png',
});

const jsonLdGraph = buildInformationalPageGraph({
  path: PAGE_PATH,
  name: TITLE,
  description: DESCRIPTION,
  about: 'Extras multilingv al actului de naștere',
  datePublished: DATE_PUBLISHED,
  dateModified: DATE_MODIFIED,
  breadcrumb: [
    { name: 'Acasă', url: `${BASE_URL}/` },
    { name: 'Servicii', url: `${BASE_URL}/servicii/` },
    { name: 'Extras Multilingv Certificat de Naștere', url: `${BASE_URL}${PAGE_PATH}` },
  ],
});

export default function ExtrasMultilingvNasterePage() {
  // When you need the multilingual extract — main EU use cases
  const useCases = [
    { icon: Heart, title: 'Căsătorie în străinătate', items: ['Dosar de căsătorie în străinătate', 'Acte la ofițerul stării civile străin', 'Împreună cu dovada de celibat'] },
    { icon: Plane, title: 'Ședere & muncă în străinătate', items: ['Permis de ședere', 'Dosar de angajare', 'Înregistrare rezidență'] },
    { icon: GraduationCap, title: 'Școală & familie', items: ['Înscrierea copilului la școală', 'Grădiniță în străinătate', 'Dosare de familie'] },
    { icon: Landmark, title: 'Dosare administrative în străinătate', items: ['Alocații și asigurări sociale', 'Acte de identitate străine', 'Alte proceduri administrative'] },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      <main id="main-content" className="min-h-screen bg-neutral-50 -mt-16 lg:-mt-[112px]">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-secondary-900 to-[#0C1A2F] pt-24 lg:pt-36 pb-16 lg:pb-24">
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, #ECB95F 1px, transparent 0)',
                backgroundSize: '40px 40px',
              }}
            />
          </div>

          <div className="relative container mx-auto px-4 max-w-[1280px]">
            <nav className="flex items-center gap-2 text-sm text-white/60 mb-8 flex-wrap" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-primary-500 transition-colors">Acasă</Link>
              <ChevronRight className="h-4 w-4" />
              <Link href="/servicii/" className="hover:text-primary-500 transition-colors">Servicii</Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-white font-medium">Extras Multilingv Certificat de Naștere</span>
            </nav>

            <div className="flex flex-col-reverse lg:flex-row lg:justify-between gap-8 lg:gap-12">
              <div className="flex-1 max-w-[700px]">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-primary-500 text-secondary-900 font-bold px-3 py-1">
                    <Globe className="h-3.5 w-3.5 mr-1" />
                    Acceptat în 23 de state
                  </Badge>
                  <Badge className="bg-green-600 text-white font-bold px-3 py-1">
                    <CheckCircle className="h-3.5 w-3.5 mr-1" />
                    Fără traducere
                  </Badge>
                  <Badge variant="outline" className="text-white/80 border-white/30 px-3 py-1">
                    <Landmark className="h-3.5 w-3.5 mr-1" />
                    Stare Civilă
                  </Badge>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
                  Extras Multilingv{' '}
                  <span className="block text-primary-500">Certificat de Naștere — pentru Străinătate</span>
                </h1>

                <p className="text-lg sm:text-xl text-white/85 leading-relaxed mb-6">
                  Extrasul multilingv al actului de naștere, după Convenția CIEC nr. 16 (Viena, 1976).
                  Are aceeași putere doveditoare ca certificatul și e acceptat fără traducere și fără
                  apostilă în Italia, Spania, Germania, Franța și alte 19 state.
                </p>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20 mb-6">
                  <p className="text-white/90 leading-relaxed text-sm sm:text-base">
                    <strong className="text-primary-500">Extrasul multilingv</strong> îl eliberează starea civilă,
                    după actul de naștere din registru:
                  </p>
                  <ul className="mt-3 space-y-1.5 text-white/85 text-sm">
                    {[
                      'La orice serviciu de stare civilă sau primărie din țară (din 2024)',
                      'Din străinătate, la consulatele de carieră ale României',
                      'Nu îți trebuie certificatul de naștere ca să-l ceri',
                      'Se folosește doar în statele Convenției CIEC nr. 16, nu în România',
                    ].map((step) => (
                      <li key={step} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary-500 flex-shrink-0" />
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:w-[360px] flex-shrink-0 lg:self-center">
                <HowToObtainBox
                  documentName="extrasul multilingv de naștere"
                  issuer="Starea civilă (SPCLEP / primărie)"
                  methods={[
                    {
                      title: 'La orice stare civilă din țară',
                      description: 'Din 2024, cererea se depune la orice serviciu de stare civilă sau primărie, nu doar unde s-a înregistrat nașterea (HG 255/2024, art. 171).',
                    },
                    {
                      title: 'La consulat, din străinătate',
                      description: 'Misiunile diplomatice și oficiile consulare de carieră ale României eliberează și ele extrasul.',
                    },
                    {
                      title: 'Prin împuternicit',
                      description: 'Dacă ești plecat din țară, cererea o poate depune la ghișeu altă persoană, pe bază de împuternicire.',
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        <ServiceAnswerBlock
          updated={DATE_MODIFIED}
          facts={[
            { label: 'Cine îl eliberează', value: 'Oficiul de stare civilă' },
            { label: 'Unde depui cererea', value: 'Orice stare civilă din țară sau consulat' },
            { label: 'Traducere / apostilă', value: 'Nu, în statele convenției' },
            { label: 'Unde se folosește', value: 'în cele 23 de state ale Convenției CIEC nr. 16' },
          ]}
        >
          Extrasul multilingv al actului de naștere e documentul din Convenția CIEC nr. 16 (Viena, 1976). În statele
          care aplică convenția, printre care Italia, Spania, Germania și Franța, e primit fără traducere, legalizare sau
          apostilă. În fața autorităților române nu se folosește, iar pentru Regatul Unit, Irlanda sau SUA îți trebuie
          duplicatul certificatului, cu traducere (plus apostilă în afara UE).
        </ServiceAnswerBlock>

        {/* Notă de neafiliere (02.11.2026): extrasele multilingve se eliberează „de către oricare S.P.C.L.E.P. sau,
            după caz, primărie […] ori misiune diplomatică sau oficiu consular de carieră” — HG 255/2024, Normele
            metodologice, art. 171 alin. (1), https://legislatie.just.ro/Public/DetaliiDocument/280598 . Formularea
            veche („Starea Civilă a primăriei care deține actul”) era regula dinainte de 31.03.2024; aliniat cu
            nota de pe naștere/căsătorie. */}
        <PrivateServiceNotice
          informational
          institutionLabel="la orice serviciu de stare civilă din țară"
          institutionUrl="https://depabd.mai.gov.ro/"
        />

        {/* SEO Intro */}
        <section className="py-12 lg:py-16 bg-neutral-50">
          <div className="container mx-auto px-4 max-w-[820px]">
            <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-5">
              Extras Multilingv de pe Certificatul de Naștere — Ce Trebuie Să Știi
            </h2>
            <div className="space-y-4 text-neutral-700 leading-relaxed">
              <p>
                Extrasul multilingv e documentul prevăzut de <strong>Convenția CIEC nr. 16</strong>,
                semnată la Viena în 1976, la care România a aderat prin Legea nr. 65/2012. Îl eliberează
                starea civilă după actul de naștere din registru, cu rubricile în română și franceză și
                traducerea lor pe verso. Autoritățile din statele care aplică convenția îl primesc
                direct, fără traducere autorizată și fără apostilă.
              </p>
              <p>
                Un lucru care încurcă des lumea: extrasul <strong>nu se folosește în România</strong>.
                În fața autorităților române ți se cere certificatul de naștere. În statele convenției,
                extrasul are aceeași putere doveditoare ca certificatul, iar ca să-l obții nu ai nevoie
                de certificat: se eliberează după actul din registru.
              </p>
              {/* Primăria competentă (verificat 02.11.2026): HG 255/2024, Normele metodologice de stare civilă, în vigoare 31.03.2024 — art. 158 alin. (1): certificatele de stare civilă se eliberează „de către oricare S.P.C.L.E.P. sau, după caz, primărie”; art. 171 alin. (1): la fel extrasele multilingve; art. 12 lit. o): ofițerii de stare civilă din S.P.C.L.E.P. eliberează adeverința privind statutul civil (Anexa 18); art. 28 alin. (3): un act nedigitizat se validează în 3 zile la cererea serviciului care are cererea. https://legislatie.just.ro/Public/DetaliiDocument/280598 — aplicat de SPCLEP: „cererea pentru certificat duplicat/extras sau formular multilingv/Adeverință cu privire la statutul civil se poate depune la oricare primărie/serviciu de stare civilă/SPCLEP din România” https://primariatgfrumos.ro/wp-content/uploads/2023/01/Extrasele-multilingve-1.pdf */}
              <p>
                Din 2024, cererea se poate depune la <strong>orice serviciu de stare civilă din țară</strong>,
                nu doar la primăria unde s-a înregistrat nașterea (HG 255/2024, art. 171). Cine e plecat din
                țară poate merge la un consulat de carieră al României sau poate împuternici pe cineva să
                depună cererea la ghișeu.
              </p>
              <p>
                Dacă nașterea a avut loc în străinătate, actul românesc există abia după{' '}
                <strong>transcrierea certificatului străin</strong> în registrele de stare civilă din
                România. Fără transcriere nu are cine să elibereze extrasul, fiindcă nu există act
                românesc de naștere.
              </p>
              <p>
                Dacă nu mai ai certificatul de naștere sau ai nevoie de un exemplar nou, citește despre{' '}
                <Link href="/servicii/eliberare-certificat-de-nastere/" className="text-primary-600 font-medium hover:underline">
                  duplicatul certificatului de naștere
                </Link>
                . Pentru dosarul de căsătorie în străinătate, extrasul multilingv merge de obicei împreună cu{' '}
                <Link href="/servicii/eliberare-certificat-de-celibat/" className="text-primary-600 font-medium hover:underline">
                  certificatul de celibat
                </Link>
                . Vezi și{' '}
                <Link href="/servicii/extras-multilingv-certificat-casatorie/" className="text-primary-600 font-medium hover:underline">
                  extrasul multilingv de pe certificatul de căsătorie
                </Link>
                .
              </p>
              <div className="rounded-2xl border border-neutral-200 bg-white p-5">
                <h3 className="font-bold text-secondary-900 mb-2">
                  Important: doar în statele Convenției CIEC nr. 16
                </h3>
                <p className="text-sm text-neutral-700">
                  Extrasul multilingv e recunoscut fără traducere în <strong>23 de state</strong>: Italia, Spania, Germania, Franța, Austria, Belgia, Olanda, Luxemburg, Portugalia, Polonia, Elveția, Turcia, Republica Moldova, Bulgaria, Croația, Slovenia, Lituania, Estonia, Serbia, Bosnia și Herțegovina, Muntenegru, Macedonia de Nord și Capul Verde.
                  Pentru celelalte (Marea Britanie, Irlanda, țările nordice, Cehia, Ungaria, Grecia, SUA,
                  Canada etc.) folosești certificatul, cu <strong>traducere</strong> și, în afara UE, cu{' '}
                  <strong>apostila de la Haga</strong>. Dacă nu ești sigur, verifică ce îți cere autoritatea
                  străină înainte să depui cererea.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Use cases */}
        <section className="py-12 lg:py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="text-center mb-10">
              <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 text-sm font-semibold rounded-full mb-4">
                Când ai nevoie
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-3">
                Când Ai Nevoie de Extrasul Multilingv?
              </h2>
              <p className="text-neutral-600 max-w-2xl mx-auto">
                Ori de câte ori îți cere actul de naștere o autoritate dintr-un stat care aplică Convenția CIEC nr. 16.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {useCases.map((uc) => (
                <div key={uc.title} className="bg-neutral-50 rounded-2xl p-5 border border-neutral-200 hover:border-primary-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center mb-4">
                    <uc.icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-bold text-secondary-900 mb-3">{uc.title}</h3>
                  <div className="space-y-2">
                    {uc.items.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-neutral-700">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* UE vs non-UE — ce înlocuiește extrasul multilingv */}
            <div className="mt-16 lg:mt-20 max-w-[1100px] mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-3">
                  Înlocuiește traducerea și apostila?
                </h2>
                <p className="text-neutral-600 max-w-2xl mx-auto">
                  Da, în statele care aplică Convenția CIEC nr. 16. În celelalte, dosarul cere alt
                  set de acte.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="bg-green-50 rounded-2xl p-6 border border-green-200">
                  <div className="flex items-center gap-2 mb-4">
                    <Globe className="w-6 h-6 text-green-600" />
                    <h3 className="text-lg font-bold text-secondary-900">În statele convenției</h3>
                  </div>
                  <ul className="space-y-2.5 text-sm text-neutral-700">
                    {[
                      'Certificatul de naștere + extrasul sunt acceptate direct la ghișeu',
                      'Nu-ți mai trebuie traducător autorizat pentru filiație',
                      'Nu-ți mai trebuie apostilă de la prefectură',
                      'Funcționarul citește rubricile numerotate, fără să știe română',
                    ].map((row) => (
                      <li key={row} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        {row}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200">
                  <div className="flex items-center gap-2 mb-4">
                    <Plane className="w-6 h-6 text-neutral-500" />
                    <h3 className="text-lg font-bold text-secondary-900">În celelalte state</h3>
                  </div>
                  <ul className="space-y-2.5 text-sm text-neutral-700">
                    {[
                      'Extrasul multilingv NU e recunoscut automat',
                      'Folosești certificatul, cu traducere autorizată',
                      'În afara UE se cere și apostila de la Haga',
                      'Verifică cerințele exacte ale autorității străine înainte de depunere',
                    ].map((row) => (
                      <li key={row} className="flex items-start gap-2">
                        <ChevronRight className="w-4 h-4 text-neutral-400 flex-shrink-0 mt-0.5" />
                        {row}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="text-sm text-neutral-600 text-center mt-6 max-w-2xl mx-auto">
                Extrasul multilingv nu se folosește în fața autorităților române; acolo îți trebuie{' '}
                <strong>certificatul de naștere</strong>.
                Dacă actul tău e pierdut sau deteriorat, vezi ghidul despre{' '}
                <Link href="/acte-necesare-certificat-de-nastere/" className="text-primary-600 font-medium hover:underline">
                  duplicatul certificatului de naștere
                </Link>
                , iar dacă te-ai născut în străinătate și actul nu e încă înregistrat în România, citește despre{' '}
                <Link href="/acte-necesare-certificat-de-nastere/" className="text-primary-600 font-medium hover:underline">
                  transcrierea certificatului de naștere
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
        {/* Specimen — cum arată documentul */}
        <section className="py-12 lg:py-16 bg-neutral-50">
          <div className="container mx-auto px-4 max-w-[900px]">
            <div className="grid lg:grid-cols-[5fr_6fr] gap-8 lg:gap-14 items-center">
              <div className="relative">
                <div className="absolute -inset-3 bg-gradient-to-br from-primary-500/10 to-secondary-900/5 rounded-[2rem] blur-xl" aria-hidden="true" />
                <div className="relative bg-white rounded-2xl p-3 ring-1 ring-neutral-200 shadow-[0_20px_50px_rgba(6,16,31,0.16)]">
                  <Image
                    src="/images/specimens/extras-multilingv-nastere.webp"
                    alt="Specimen extrasul multilingv de naștere — exemplu cu date anonimizate"
                    width={1000}
                    height={1414}
                    className="w-full h-auto rounded-lg"
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 500px"
                  />
                  <p className="text-xs text-neutral-400 mt-2 text-center italic">Exemplu — date anonimizate.</p>
                </div>
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-4">Ce scrie în extrasul de naștere</h2>
                <p className="text-neutral-700 leading-relaxed mb-4">
                  Rubricile sunt numerotate identic în toate statele membre, ca funcționarul străin să
                  le găsească fără să știe română: numele și prenumele titularului, data și locul
                  nașterii, sexul, plus <strong>numele complet al mamei și al tatălui</strong>. Filiația
                  e partea pentru care se cere cel mai des documentul, în dosarele de cetățenie prin
                  descendență și la înscrierea copilului într-o instituție din altă țară.
                </p>
                <p className="text-neutral-700 leading-relaxed mb-3">
                  Cine îl cere, în practică: școala sau grădinița la înscrierea copilului, casa de
                  asigurări la alocație și la medicul de familie, consulatul altui stat în dosarele de
                  cetățenie prin descendență, și ofițerul de stare civilă străin când te căsătorești
                  acolo — acolo merge împreună cu certificatul de celibat.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  Ce NU dovedește: nu spune dacă ești căsătorit, nu ține loc de act de identitate și nu
                  înlocuiește certificatul de naștere. E o filă care traduce oficial certificatul, nu un
                  document de sine stătător.
                </p>
              </div>
            </div>
          </div>
        </section>


        {/* Secțiune proprie: copil născut în străinătate. Nu are corespondent pe
            pagina de căsătorie — sunt situații diferite, cu ordine diferită. */}
        <section className="py-12 lg:py-16 bg-white border-t border-neutral-200">
          <div className="container mx-auto px-4 max-w-[820px]">
            <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-3">
              Copil născut în străinătate: ordinea contează
            </h2>
            <p className="text-neutral-600 mb-6">
              Cea mai frecventă cerere respinsă din motive care se puteau evita.
            </p>
            <div className="space-y-4 text-neutral-700 leading-relaxed">
              <p>
                Dacă nașterea a fost înregistrată în altă țară, în registrele românești nu există
                niciun act de naștere până la <strong>transcriere</strong>. Iar fără act românesc nu
                are cine elibera extrasul multilingv — nu e o chestiune de termen, pur și simplu nu
                există documentul din care s-ar extrage datele.
              </p>
              <p>Ordinea corectă, pe scurt:</p>
              <ol className="space-y-2 pl-5 list-decimal marker:text-primary-600 marker:font-semibold">
                <li>
                  certificatul străin de naștere, apostilat sau supralegalizat, după țara emitentă;
                </li>
                <li>
                  transcrierea la primăria de domiciliu a părinților sau prin misiunea diplomatică —
                  aici se naște actul românesc;
                </li>
                <li>abia apoi certificatul de naștere românesc și extrasul multilingv de pe el.</li>
              </ol>
              <p>
                Dacă ai deja certificatul de naștere românesc în mână, transcrierea s-a făcut și poți
                cere extrasul direct, la orice serviciu de stare civilă.
              </p>
            </div>
          </div>
        </section>

        {/* Needs */}
        <section className="py-12 lg:py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[900px]">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <IdCard className="w-5 h-5 text-primary-600" />
                  <h2 className="text-xl font-bold text-secondary-900">Acte necesare pentru extrasul multilingv</h2>
                </div>
                <ul className="space-y-2.5 text-sm text-neutral-700">
                  {[
                    'Act de identitate valabil (CI sau pașaport)',
                    'Datele actului de naștere: data, locul înregistrării, numele părinților',
                    'Dacă cererea e pentru un copil minor: actul tău de identitate ca părinte',
                    'Dacă depune altă persoană: împuternicirea ta',
                  ].map((row) => (
                    <li key={row} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      {row}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-neutral-200 p-6 bg-primary-50/40">
                <div className="flex items-center gap-2 mb-4">
                  <CalendarDays className="w-5 h-5 text-primary-600" />
                  <h2 className="text-xl font-bold text-secondary-900">Cât durează</h2>
                </div>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  Termenul depinde de oficiul stării civile care deține actul de naștere. Dacă actul vechi nu e
                  încă în sistemul electronic, primăria care îl păstrează îl încarcă întâi, așa că eliberarea
                  poate dura câteva zile în plus.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <ServiceFAQ
          title="Întrebări Frecvente — Extras Multilingv Certificat de Naștere"
          faqs={[
            { q: 'Ce este extrasul multilingv de pe certificatul de naștere?', a: 'Este extrasul prevăzut de Convenția CIEC nr. 16 (Viena, 1976), la care România a aderat prin Legea nr. 65/2012. Îl eliberează starea civilă după actul de naștere din registru, are aceeași putere doveditoare ca certificatul și e acceptat fără traducere în statele care aplică convenția. Nu e același lucru cu formularul standard multilingv din Regulamentul (UE) 2016/1191, care doar însoțește un certificat.' },
            { q: 'Înlocuiește traducerea și apostila?', a: 'Da, în cele 23 de state care aplică Convenția CIEC nr. 16, între care Italia, Spania, Germania și Franța: extrasul e primit fără traducere, legalizare sau apostilă. În celelalte state folosești certificatul, cu traducere și, în afara UE, cu apostila de la Haga.' },
            { q: 'Când am nevoie de extrasul multilingv?', a: 'Când îți cere actul de naștere o autoritate dintr-un stat care aplică Convenția CIEC nr. 16: căsătorie în străinătate, permis de ședere sau dosar de muncă, înscrierea copilului la școală, alocații și asigurări sociale sau alte dosare administrative.' },
            { q: 'De unde se eliberează și cine depune cererea?', a: 'Din 2024 îl eliberează orice serviciu de stare civilă sau primărie din țară, precum și consulatele de carieră ale României, nu doar primăria care deține actul de naștere (HG 255/2024, art. 171). Cererea o depune titularul sau un împuternicit.' },
            { q: 'Ce acte îmi trebuie ca să cer extrasul?', a: 'Actul de identitate și datele actului de naștere: data, locul înregistrării și numele părinților. Pentru un copil minor, cererea o face părintele, cu actul său de identitate; dacă depune altă persoană, îi trebuie împuternicirea ta.' },
            { q: 'Extrasul multilingv înlocuiește certificatul de naștere?', a: 'În statele convenției, da: are aceeași putere doveditoare. În România, nu: aici ți se cere certificatul. Ca să obții extrasul nu ai nevoie de certificat, pentru că se eliberează după actul din registru.' },
            { q: 'Copilul s-a născut în străinătate. Pot cere extrasul multilingv?', a: 'Nu direct. Actul de naștere românesc există abia după transcrierea certificatului străin în registrele de stare civilă din România. Până la transcriere nu are cine elibera extrasul, fiindcă nu există act românesc de naștere. Transcrierea se face la primăria de domiciliu sau prin misiunea diplomatică.' },
            // Primăria competentă (verificat 02.11.2026): HG 255/2024, Normele metodologice de stare civilă, în vigoare 31.03.2024 — art. 158 alin. (1): certificatele de stare civilă se eliberează „de către oricare S.P.C.L.E.P. sau, după caz, primărie”; art. 171 alin. (1): la fel extrasele multilingve; art. 12 lit. o): ofițerii de stare civilă din S.P.C.L.E.P. eliberează adeverința privind statutul civil (Anexa 18); art. 28 alin. (3): un act nedigitizat se validează în 3 zile la cererea serviciului care are cererea. https://legislatie.just.ro/Public/DetaliiDocument/280598 — aplicat de SPCLEP: „cererea pentru certificat duplicat/extras sau formular multilingv/Adeverință cu privire la statutul civil se poate depune la oricare primărie/serviciu de stare civilă/SPCLEP din România” https://primariatgfrumos.ro/wp-content/uploads/2023/01/Extrasele-multilingve-1.pdf
            { q: 'La ce primărie se depune cererea?', a: 'Din 2024, la orice serviciu de stare civilă sau primărie din țară, nu doar la cea unde s-a înregistrat nașterea (HG 255/2024, art. 171). Dacă actul vechi nu e încă în sistemul electronic, primăria care îl păstrează îl încarcă întâi, așa că poate dura câteva zile în plus.' },
            { q: 'Îmi trebuie extrasul de naștere sau cel de căsătorie?', a: 'Depinde ce dovedești. Extrasul de naștere dovedește data, locul nașterii și filiația (numele părinților) — se cere la înscrierea copilului la școală, la alocații, la dosarele de cetățenie prin descendență. Extrasul de căsătorie dovedește căsătoria și numele purtat după căsătorie. Sunt documente distincte; unele dosare le cer pe amândouă.' },
          ]}
        />
      </main>

      <Footer />
    </>
  );
}
