import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import {
  CheckCircle,
  ChevronRight,
  Landmark,
  User,
  Heart,
  Globe,
  IdCard,
  CalendarDays,
  Plane,
  Users,
} from 'lucide-react';
import { Footer } from '@/components/home/footer';
import { ServiceFAQ } from '@/components/services/service-faq';
import { buildPageMetadata, buildInformationalPageGraph, BASE_URL } from '@/lib/seo';
import { PrivateServiceNotice } from '@/components/services/private-service-notice';
import { HowToObtainBox } from '@/components/services/how-to-obtain-box';

// Informational guide (no ordering): extras-multilingv-certificat-casatorie is in
// DISCONTINUED_SERVICE_SLUGS (src/lib/services/discontinued.ts). The page does
// not read the `services` row, so it renders whatever the DB says.
const PAGE_PATH = '/servicii/extras-multilingv-certificat-casatorie/';
const TITLE = 'Extras multilingv certificat de căsătorie: ce este, unde se cere, la ce folosește';
const DESCRIPTION =
  'Extrasul multilingv al actului de căsătorie (Convenția CIEC nr. 16) e acceptat fără traducere și ' +
  'fără apostilă în 23 de state. Cine îl eliberează, ce arată și când îl ceri pentru schimbarea numelui.';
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
  about: 'Extras multilingv al actului de căsătorie',
  datePublished: DATE_PUBLISHED,
  dateModified: DATE_MODIFIED,
  breadcrumb: [
    { name: 'Acasă', url: `${BASE_URL}/` },
    { name: 'Servicii', url: `${BASE_URL}/servicii/` },
    { name: 'Extras Multilingv Certificat de Căsătorie', url: `${BASE_URL}${PAGE_PATH}` },
  ],
});

export default function ExtrasMultilingvCasatoriePage() {
  // When you need the multilingual extract — main EU use cases
  const useCases = [
    { icon: Heart, title: 'Recunoașterea căsătoriei', items: ['Căsătorie dovedită în alt stat', 'Acte la autoritățile străine', 'Dosare de reîntregire a familiei'] },
    { icon: Landmark, title: 'Regim matrimonial', items: ['Dovada regimului matrimonial', 'Acte notariale în străinătate', 'Achiziții imobiliare în străinătate'] },
    { icon: User, title: 'Schimbarea numelui', items: ['Actualizarea numelui după căsătorie', 'Acte de identitate în alt stat', 'Conturi bancare și contracte'] },
    { icon: Users, title: 'Dosare de familie', items: ['Permis de ședere pentru soț/soție', 'Alocații și asigurări sociale', 'Alte proceduri administrative'] },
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
              <span className="text-white font-medium">Extras Multilingv Certificat de Căsătorie</span>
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
                  <span className="block text-primary-500">Certificat de Căsătorie — pentru Străinătate</span>
                </h1>

                <p className="text-lg sm:text-xl text-white/85 leading-relaxed mb-6">
                  Extrasul multilingv al actului de căsătorie, după Convenția CIEC nr. 16 (Viena, 1976).
                  Are aceeași putere doveditoare ca certificatul și e acceptat fără traducere și fără
                  apostilă în Italia, Spania, Germania, Franța și alte 19 state.
                </p>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20 mb-6">
                  <p className="text-white/90 leading-relaxed text-sm sm:text-base">
                    <strong className="text-primary-500">Extrasul multilingv</strong> dovedește o căsătorie
                    încheiată și numele purtat după ea. Pe scurt:
                  </p>
                  <ul className="mt-3 space-y-1.5 text-white/85 text-sm">
                    {[
                      'Îl eliberează starea civilă, după actul de căsătorie din registru',
                      'Arată numele fiecărui soț înainte și după căsătorie',
                      'Pentru o căsătorie viitoare în străinătate îți trebuie certificatul de celibat',
                      'Căsătoria încheiată în străinătate cere întâi transcrierea în România',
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
                  documentName="extrasul multilingv de căsătorie"
                  issuer="Serviciul de stare civilă"
                  methods={[
                    {
                      title: 'Orice serviciu de stare civilă',
                      description: 'Nu doar primăria unde s-a încheiat căsătoria: din 2024 cererea merge la orice stare civilă sau primărie din țară.',
                    },
                    {
                      title: 'Consulatele de carieră',
                      description: 'Dacă locuiți în străinătate, extrasul îl eliberează și consulatele de carieră ale României.',
                    },
                    {
                      title: 'Prin împuternicit',
                      description: 'Un soț sau altă persoană poate depune cererea în locul tău, cu împuternicirea ta.',
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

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
              Extras Multilingv de pe Certificatul de Căsătorie — Ce Trebuie Să Știi
            </h2>
            <div className="space-y-4 text-neutral-700 leading-relaxed">
              <p>
                Extrasul multilingv e documentul prevăzut de <strong>Convenția CIEC nr. 16</strong>,
                semnată la Viena în 1976, la care România a aderat prin Legea nr. 65/2012. Îl eliberează
                starea civilă după actul de căsătorie din registru, cu rubricile în română și franceză și
                traducerea lor pe verso. Autoritățile din statele care aplică convenția îl primesc
                direct, fără traducere autorizată și fără apostilă.
              </p>
              <p>
                Confuzia cea mai frecventă, și cea mai costisitoare: extrasul de căsătorie dovedește o
                căsătorie care <strong>există deja</strong>. Dacă vrei să te căsătorești în altă țară,
                ofițerul de stare civilă de acolo îți cere certificatul de celibat, care spune exact
                opusul. Sunt două documente diferite, pentru două momente diferite.
              </p>
              <p>
                Pe lângă numele soților și data căsătoriei, extrasul arată și{' '}
                <strong>numele purtat de fiecare soț după căsătorie</strong>. Ăsta e, în practică,
                motivul pentru care e cerut cel mai des: e dovada oficială care leagă numele vechi de cel
                nou, când îți schimbi numele în actele, la banca sau la angajatorul din altă țară.
              </p>
              {/* Primăria competentă (verificat 02.11.2026): HG 255/2024, Normele metodologice de stare civilă, în vigoare 31.03.2024 — art. 158 alin. (1): certificatele de stare civilă se eliberează „de către oricare S.P.C.L.E.P. sau, după caz, primărie”; art. 171 alin. (1): la fel extrasele multilingve; art. 12 lit. o): ofițerii de stare civilă din S.P.C.L.E.P. eliberează adeverința privind statutul civil (Anexa 18); art. 28 alin. (3): un act nedigitizat se validează în 3 zile la cererea serviciului care are cererea. https://legislatie.just.ro/Public/DetaliiDocument/280598 — aplicat de SPCLEP: „cererea pentru certificat duplicat/extras sau formular multilingv/Adeverință cu privire la statutul civil se poate depune la oricare primărie/serviciu de stare civilă/SPCLEP din România” https://primariatgfrumos.ro/wp-content/uploads/2023/01/Extrasele-multilingve-1.pdf */}
              <p>
                Din 2024, cererea se poate depune la <strong>orice serviciu de stare civilă din țară</strong>,
                nu doar la primăria unde s-a încheiat căsătoria (HG 255/2024, art. 171). Din străinătate,
                o poți depune la un consulat de carieră al României sau prin cineva împuternicit.
              </p>
              <p>
                Dacă v-ați căsătorit în străinătate, actul românesc există abia după{' '}
                <strong>transcrierea certificatului străin</strong> în registrele de stare civilă din
                România. Fără transcriere nu are cine elibera extrasul.
              </p>
              <p>
                Dacă nu mai ai certificatul de căsătorie sau ai nevoie de un exemplar nou, citește despre{' '}
                <Link href="/servicii/eliberare-certificat-de-casatorie/" className="text-primary-600 font-medium hover:underline">
                  duplicatul certificatului de căsătorie
                </Link>
                . Pentru o căsătorie viitoare în străinătate îți poate trebui, în schimb,{' '}
                <Link href="/servicii/eliberare-certificat-de-celibat/" className="text-primary-600 font-medium hover:underline">
                  certificatul de celibat
                </Link>
                . Vezi și{' '}
                <Link href="/servicii/extras-multilingv-certificat-nastere/" className="text-primary-600 font-medium hover:underline">
                  extrasul multilingv de pe certificatul de naștere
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
                  Canada etc.) folosești certificatul, cu <strong>traducere</strong> și, în afara UE, cu 
                  <strong>apostila de la Haga</strong>. Întreabă autoritatea străină ce acte cere înainte
                  să depui cererea la starea civilă.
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
                Ori de câte ori îți cere actul de căsătorie o autoritate dintr-un stat care aplică Convenția CIEC nr. 16.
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
                  Da, în statele care aplică Convenția CIEC nr. 16. Pentru un dosar depus în alt stat,
                  schimbarea numelui cere certificatul, cu traducere și, în afara UE, cu apostilă.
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
                      'Certificatul de căsătorie + extrasul se depun ca atare',
                      'Numele de dinainte și cel de după se citesc fără traducător',
                      'Nu-ți mai trebuie apostilă de la prefectură',
                      'Aceeași numerotare a rubricilor în toate statele membre',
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
                <strong>certificatul de căsătorie</strong>.
                Dacă actul tău e pierdut sau deteriorat, vezi ghidul despre{' '}
                <Link href="/acte-necesare-casatorie/" className="text-primary-600 font-medium hover:underline">
                  duplicatul certificatului de căsătorie
                </Link>
                , iar dacă te-ai căsătorit în străinătate și actul nu e încă înregistrat în România, citește despre{' '}
                <Link href="/acte-necesare-casatorie/" className="text-primary-600 font-medium hover:underline">
                  transcrierea certificatului de căsătorie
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
                    src="/images/specimens/extras-multilingv-casatorie.webp"
                    alt="Specimen extrasul multilingv de căsătorie — exemplu cu date anonimizate"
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
                <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-4">Ce scrie în extrasul de căsătorie</h2>
                <p className="text-neutral-700 leading-relaxed mb-4">
                  Rubricile sunt numerotate identic în toate statele membre, ca funcționarul străin să
                  le găsească fără să știe română: numele fiecărui soț înainte de căsătorie, data și
                  locul încheierii căsătoriei și <strong>numele purtat după căsătorie</strong>. Ultima
                  rubrică e cea care contează în practică, fiindcă ea leagă oficial numele vechi de cel
                  nou în fața unei bănci, a unui angajator sau a unui registru din altă țară.
                </p>
                <p className="text-neutral-700 leading-relaxed mb-3">
                  Cine îl cere, în practică: registrul de evidență a populației din statul unde
                  locuiți, când îți schimbi numele după căsătorie; oficiul de imigrări, la permisul de
                  ședere pentru soț sau soție; notarul, la o achiziție imobiliară în doi, ca să știe
                  regimul matrimonial; casa de asigurări, la drepturile de soț supraviețuitor.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  Ce NU dovedește: nu spune nimic despre copii, despre domiciliu sau despre bunuri. Și
                  nu ține loc de certificat de celibat — dimpotrivă, spune exact opusul, că ești
                  căsătorit.
                </p>
              </div>
            </div>
          </div>
        </section>


        {/* Secțiune proprie: schimbarea numelui. Nu are corespondent pe pagina de
            naștere — e situația în care documentul ăsta e cerut cel mai des. */}
        <section className="py-12 lg:py-16 bg-white border-t border-neutral-200">
          <div className="container mx-auto px-4 max-w-[820px]">
            <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-3">
              Schimbarea numelui după căsătorie, în alt stat
            </h2>
            <p className="text-neutral-600 mb-6">
              Motivul numărul unu pentru care e cerut extrasul, și locul unde se blochează dosarele.
            </p>
            <div className="space-y-4 text-neutral-700 leading-relaxed">
              <p>
                Ai luat numele soțului sau al soției, iar în țara unde locuiești apari în continuare
                cu cel vechi. Ca să-l schimbi, fiecare instituție de acolo îți cere{' '}
                <strong>dovada oficială că cele două nume aparțin aceleiași persoane</strong>. Exact
                asta face rubrica de „nume purtat după căsătorie” din extras.
              </p>
              <p>
                Ordinea în care le iei contează, fiindcă unele se sprijină pe celelalte: întâi
                registrul de evidență a populației sau primăria locală, apoi actul de identitate emis
                acolo, apoi banca, angajatorul și casa de asigurări — care aproape toate cer să vadă
                deja actul nou.
              </p>
              <p>
                Două lucruri de știut înainte: instituțiile publice din statele convenției acceptă
                extrasul ca atare, dar <strong>băncile și angajatorii privați își pot cere propriile
                documente</strong>, iar dacă v-ați căsătorit în străinătate actul românesc există abia
                după transcriere. Cere lista lor înainte, ca să nu ceri extrasul de două ori.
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
                    'Datele actului de căsătorie: data, locul înregistrării, numele ambilor soți',
                    'Numele purtat de fiecare soț după căsătorie, dacă s-a schimbat',
                    'Împuternicirea, dacă cererea o depune altă persoană',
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
                  <h2 className="text-xl font-bold text-secondary-900">De ce depinde termenul</h2>
                </div>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  Termenul îl stabilește oficiul stării civile la care depui cererea și depinde de primăria
                  care deține actul de căsătorie. Un act vechi, încă nedigitizat, trebuie întâi încărcat în
                  sistemul electronic de primăria care îl păstrează.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <ServiceFAQ
          title="Întrebări Frecvente — Extras Multilingv Certificat de Căsătorie"
          faqs={[
            { q: 'Ce este extrasul multilingv de pe certificatul de căsătorie?', a: 'Este extrasul prevăzut de Convenția CIEC nr. 16 (Viena, 1976), la care România a aderat prin Legea nr. 65/2012. Îl eliberează starea civilă după actul de căsătorie din registru, are aceeași putere doveditoare ca certificatul și e acceptat fără traducere în statele care aplică convenția. Nu e același lucru cu formularul standard multilingv din Regulamentul (UE) 2016/1191, care doar însoțește un certificat.' },
            { q: 'Înlocuiește traducerea și apostila?', a: 'Da, în cele 23 de state care aplică Convenția CIEC nr. 16, între care Italia, Spania, Germania și Franța: extrasul e primit fără traducere, legalizare sau apostilă. În celelalte state folosești certificatul, cu traducere și, în afara UE, cu apostila de la Haga.' },
            { q: 'Când am nevoie de extrasul multilingv?', a: 'Când îți cere actul de căsătorie o autoritate dintr-un stat care aplică Convenția CIEC nr. 16: dovada căsătoriei, dovada regimului matrimonial, schimbarea numelui după căsătorie în actele din acel stat, permis de ședere pentru soț/soție sau alte dosare de familie.' },
            { q: 'De unde se eliberează și cine depune cererea?', a: 'Din 2024 îl eliberează orice serviciu de stare civilă sau primărie din țară, precum și consulatele de carieră ale României, nu doar primăria care deține actul de căsătorie (HG 255/2024, art. 171). Cererea o depune titularul sau o persoană împuternicită de el.' },
            { q: 'Ce acte îmi trebuie ca să cer extrasul?', a: 'Actul de identitate și datele actului de căsătorie: data, locul înregistrării și numele soților. Dacă depune cererea altă persoană, îi trebuie împuternicirea ta.' },
            { q: 'Mă căsătoresc în străinătate. Îmi trebuie extrasul ăsta?', a: 'Nu. Extrasul de căsătorie dovedește o căsătorie deja încheiată. Pentru o căsătorie viitoare, ofițerul de stare civilă din străinătate cere certificatul de celibat (dovada că nu ești căsătorit). Sunt două documente opuse ca sens.' },
            { q: 'Ce scrie, mai exact, în extras?', a: 'Numele soților înainte și după căsătorie, data și locul încheierii căsătoriei, plus datele de identificare ale fiecărui soț. Rubrica cu numele purtat după căsătorie e cea mai importantă în practică: e dovada care leagă numele vechi de cel nou.' },
            { q: 'Îmi ajunge pentru schimbarea numelui în alt stat?', a: 'În statele care aplică Convenția CIEC nr. 16, pentru registrele civile și pentru majoritatea instituțiilor publice, da: extrasul e primit fără traducere. Băncile și angajatorii privați își pot cere propriile documente suplimentare; verifică lista lor înainte, ca să nu ceri extrasul de două ori.' },
            { q: 'Ne-am căsătorit în străinătate. Pot cere extrasul din România?', a: 'Doar după transcrierea certificatului străin de căsătorie în registrele de stare civilă din România. Fără act românesc de căsătorie nu există ce extras să se elibereze.' },
            { q: 'Am divorțat. Mai pot cere extrasul de căsătorie?', a: 'Da. Actul de căsătorie rămâne în registre și după divorț, iar extrasul se poate elibera în continuare — e util, de exemplu, când trebuie să dovedești numele purtat într-o anumită perioadă. Mențiunea de divorț se regăsește pe certificatul de căsătorie.' },
          ]}
        />
      </main>

      <Footer />
    </>
  );
}
