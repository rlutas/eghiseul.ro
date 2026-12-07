import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Footer } from '@/components/home/footer';
import { ServiceAnswerBlock } from '@/components/services/service-answer-block';
import { PrivateServiceNotice } from '@/components/services/private-service-notice';
import { HowToObtainBox } from '@/components/services/how-to-obtain-box';
import { ServiceFAQ, type FAQ } from '@/components/services/service-faq';
import { buildPageMetadata, buildInformationalPageGraph, BASE_URL } from '@/lib/seo';
import { SITE_AUTHOR } from '@/lib/seo/author';
import { cn } from '@/lib/utils';
import {
  ArrowRight,
  User,
  Building2,
  CheckCircle,
  Shield,
  ChevronRight,
  Scale,
  FileText,
  Award,
  Globe,
  Briefcase,
  GraduationCap,
  Heart,
  Plane,
  MapPin,
  Landmark,
  CalendarClock,
} from 'lucide-react';

// =============================================================================
// METADATA + SCHEMA
// Informational guide (no ordering): cazier judiciar is in
// DISCONTINUED_SERVICE_SLUGS (src/lib/services/discontinued.ts).
// =============================================================================

const PAGE_PATH = '/servicii/cazier-judiciar-online/';
// Root layout appends „ | eGhiseul.ro", so keep this under ~50 characters.
const TITLE = 'Cazier judiciar online: cum îl obții, valabilitate';
const DESCRIPTION =
  'Cazierul judiciar îl eliberează Poliția Română, gratuit, la ghișeu sau online pe hub.mai.gov.ro. ' +
  'Ce apare pe el, cât e valabil (6 luni) și cum îl ceri din străinătate.';

const DATE_PUBLISHED = '2026-04-16';
const DATE_MODIFIED = '2026-12-07';
const DATE_MODIFIED_DISPLAY = '7 decembrie 2026';

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PAGE_PATH,
  ogImage: '/og/ghid-informativ.png',
});

const jsonLdGraph = buildInformationalPageGraph({
  path: PAGE_PATH,
  name: TITLE,
  description: DESCRIPTION,
  about: 'Certificat de cazier judiciar',
  datePublished: DATE_PUBLISHED,
  dateModified: DATE_MODIFIED,
  breadcrumb: [
    { name: 'Acasă', url: `${BASE_URL}/` },
    { name: 'Servicii', url: `${BASE_URL}/servicii/` },
    { name: 'Cazier Judiciar Online', url: `${BASE_URL}${PAGE_PATH}` },
  ],
});

// =============================================================================
// CÂND ȚI SE CERE — doar situații în care cazierul e cerut efectiv
// (scoase 06.10.2026: renunțare la cetățenie, repatriere, custodie la divorț,
// acreditări ANAF/ANRE/ANCOM, Erasmus — nesusținute)
// =============================================================================

const USE_CASE_CATEGORIES = [
  {
    icon: Briefcase,
    title: 'Angajare',
    iconBg: 'bg-gradient-to-br from-primary-100 to-primary-200',
    iconColor: 'text-primary-600',
    borderHover: 'hover:border-primary-300',
    cases: [
      'Concurs pentru o funcție publică sau un post în instituții (MAI, justiție, administrație)',
      'Posturi cu acces la informații clasificate',
      'Agent de pază (atestatul cere lipsa anumitor condamnări)',
      'Angajatori privați care îl cer prin fișa postului: bănci, curierat, transport de valori',
    ],
  },
  {
    icon: Plane,
    title: 'Vize și rezidență în afara UE',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    borderHover: 'hover:border-blue-300',
    cases: [
      'Viză de imigrant sau rezidență permanentă: SUA, Canada, Australia, Noua Zeelandă',
      'Anumite vize de muncă, mai ales pentru posturi în sănătate și educație',
      'Reîntregirea familiei, unde statul gazdă cere cazierul tuturor adulților',
    ],
  },
  {
    icon: Heart,
    title: 'Familie și copii',
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-600',
    borderHover: 'hover:border-rose-300',
    cases: [
      'Adopție, în dosarul de la DGASPC',
      'Asistent maternal profesionist',
      'Tutelă sau curatelă pentru un minor',
      'Orice post cu copii: aici se cere, de regulă, și certificatul de integritate',
    ],
  },
  {
    icon: Shield,
    title: 'Permise și autorizații',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    borderHover: 'hover:border-purple-300',
    cases: [
      'Permis de armă (vânătoare, apărare)',
      'Licență de detectiv particular',
      'Manager de transport (onorabilitatea se dovedește cu cazierul)',
    ],
  },
  {
    icon: GraduationCap,
    title: 'Profesii cu colegiu sau barou',
    iconBg: 'bg-teal-100',
    iconColor: 'text-teal-600',
    borderHover: 'hover:border-teal-300',
    cases: [
      'Înscriere în Colegiul Medicilor, al Medicilor Dentiști, al Farmaciștilor',
      'Înscriere în barou, la notari sau la executori judecătorești',
      'Echivalarea diplomei și dreptul de practică într-un alt stat',
    ],
  },
  {
    icon: Building2,
    title: 'Firme',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    borderHover: 'hover:border-green-300',
    cases: [
      'Licitații publice: se cer cazierul firmei și al celor din conducerea ei',
      'Proiecte cu fonduri europene, la depunere sau la contractare',
      'Contracte cu clienți mari, unde e condiție de eligibilitate',
    ],
  },
];

// =============================================================================
// FAQ — fiecare întrebare apare doar aici (setul repetat pe 18 pagini a ieșit)
// ⚠️ ServiceFAQ randează `a` ca text simplu: fără HTML în răspunsuri.
// =============================================================================

const FAQ_ITEMS: FAQ[] = [
  {
    q: 'În cât timp se eliberează cazierul judiciar?',
    a: 'La ghișeul de cazier al poliției, certificatul se eliberează gratuit, de regulă pe loc sau în cel mult 3 zile. Pentru cetățenii străini, poliția face verificări suplimentare, iar termenul e mai lung.',
  },
  {
    q: 'Poate depune altcineva cererea pentru mine?',
    a: 'Da, o persoană din țară, pe bază de procură. Certificatul îl eliberează tot Poliția Română și e același ca atunci când mergi personal.',
  },
  {
    q: 'Ce acte îmi trebuie?',
    a: 'Pentru persoană fizică: actul de identitate (buletin, carte de identitate sau pașaport), neexpirat; actul expirat nu e acceptat. În cerere apar și prenumele părinților. Pentru firmă: datele firmei (CUI) și actul de identitate al reprezentantului legal.',
  },
  {
    q: 'Cât timp e valabil certificatul de cazier judiciar?',
    a: 'Șase luni de la data eliberării, conform Legii 290/2004. Instituția care ți-l cere poate fi mai strictă: unele ambasade sau angajatori acceptă doar certificate de cel mult 30 sau 90 de zile, așa că întreabă înainte.',
  },
  {
    q: 'Ce apare și ce nu apare pe cazierul judiciar?',
    a: 'Apar doar condamnările din hotărâri judecătorești definitive. Nu apar dosarele penale aflate încă în anchetă sau în judecată, amenzile contravenționale (cele de la poliția rutieră, de exemplu) și condamnările scoase din evidență prin reabilitare, amnistie sau dezincriminare. Dacă nu ai nimic înscris, certificatul spune că nu figurezi în cazierul judiciar.',
  },
  {
    q: 'După cât timp dispare o condamnare de pe cazier?',
    a: 'După reabilitare. Pentru amendă penală, închisoare de cel mult 2 ani sau pedeapsă cu suspendare sub supraveghere, reabilitarea vine de drept, dacă în 3 ani nu ai comis altă infracțiune (Codul penal, art. 165). Pentru pedepse mai mari se cere instanței, după 4, 5, 7 sau 10 ani, în funcție de mărimea pedepsei (art. 166). Termenele curg de la executarea pedepsei, nu de la condamnare.',
  },
  {
    q: 'Locuiesc în străinătate. Ce variante am?',
    a: 'Poți cere cazierul la consulatul României din țara în care stai. Termenul și eventualele taxe diferă de la un consulat la altul, așa că întreabă-i direct. A doua variantă e o persoană din țară care îl ridică pentru tine, cu procură.',
  },
  {
    q: 'Îmi trebuie apostilă Haga sau supralegalizare?',
    a: 'Apostila de la Haga, dacă țara în care îl folosești a semnat Convenția de la Haga: toate statele UE, SUA, Marea Britanie, Canada, Australia și multe altele. Apostila se pune pe original, la prefectură. Pentru statele care nu au semnat-o se face supralegalizare, prin ministerul de externe și ambasada statului respectiv.',
  },
  {
    q: 'Cât costă cazierul judiciar?',
    a: 'La poliție, nimic. Taxa de eliberare și timbrul fiscal au fost eliminate la 1 februarie 2017, iar la ghișeu primești certificatul gratuit, de regulă pe loc.',
  },
  {
    q: 'Am PFA. Iau cazier de persoană fizică sau de firmă?',
    a: 'De persoană fizică. PFA, întreprinderea individuală și cea familială nu sunt persoane juridice, iar cazierul se eliberează pe titular. Cazierul de firmă există doar pentru SRL, SA, ONG și celelalte persoane juridice.',
  },
  {
    q: 'Pot cere cazierul pentru altcineva?',
    a: 'Doar cu acordul titularului: cererea o depune el sau o persoană împuternicită de el, cu procură. Fără acordul titularului, cererea nu poate fi depusă.',
  },
];

// =============================================================================
// PAGE
// =============================================================================

const linkClass =
  'text-primary-600 font-semibold underline underline-offset-2 hover:text-primary-700';

export default function CazierJudiciarHubPage() {
  return (
    <>
      {/* JSON-LD @graph (Organization + WebSite + BreadcrumbList + WebPage) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      <main id="main-content" className="min-h-screen bg-neutral-50 -mt-16 lg:-mt-[112px]">
        {/* ──────────────── HERO ──────────────── */}
        <section className="relative overflow-hidden bg-gradient-to-b from-secondary-900 to-[#0C1A2F] pt-24 lg:pt-36 pb-16 lg:pb-24">
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 1px 1px, #ECB95F 1px, transparent 0)',
                backgroundSize: '40px 40px',
              }}
            />
          </div>

          <div className="relative container mx-auto px-4 max-w-[1280px]">
            <nav className="flex items-center gap-2 text-sm text-white/60 mb-8" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-primary-500 transition-colors">Acasă</Link>
              <ChevronRight className="h-4 w-4" />
              <Link href="/servicii/" className="hover:text-primary-500 transition-colors">Servicii</Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-white font-medium">Cazier Judiciar Online</span>
            </nav>

            <div className="flex flex-col-reverse lg:flex-row lg:justify-between gap-8 lg:gap-12">
              {/* Left: content */}
              <div className="flex-1 max-w-[700px]">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-primary-500 text-secondary-900 font-bold px-3 py-1">
                    <Scale className="h-3.5 w-3.5 mr-1" />
                    {/* NU „oficial" lângă document/serviciu (memoria google-ads-documente-oficiale). */}
                    Ghid cazier judiciar
                  </Badge>
                  <Badge className="bg-green-600 text-white font-bold px-3 py-1">
                    <CalendarClock className="h-3.5 w-3.5 mr-1" />
                    Valabil 6 luni
                  </Badge>
                  <Badge variant="outline" className="text-white/80 border-white/30 px-3 py-1">
                    <Award className="h-3.5 w-3.5 mr-1" />
                    Eliberat de Poliția Română
                  </Badge>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
                  Cazier Judiciar{' '}
                  <span className="block text-primary-500">Online</span>
                </h1>

                <p className="text-lg sm:text-xl text-white/85 leading-relaxed mb-6">
                  Certificatul de cazier judiciar îl eliberează <strong className="text-primary-500">Poliția Română</strong>,
                  gratuit, la ghișeul de cazier sau online pe hub.mai.gov.ro. Ce apare pe el, cât e valabil și cum îl ceri
                  pentru <strong>persoane fizice, firme și cetățeni străini</strong>.
                </p>

                {/* Diaspora */}
                <div className="flex items-start gap-3 rounded-xl bg-primary-500/15 border border-primary-500/40 p-4 mb-6">
                  <Globe className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
                  <p className="text-white/95 text-sm sm:text-base leading-relaxed">
                    Ești în <strong className="text-primary-500">străinătate</strong>? Cazierul se cere la consulatul
                    României din țara în care stai sau prin cineva din țară, cu procură.
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20 mb-6">
                  <p className="text-white/90 leading-relaxed text-sm sm:text-base">
                    <strong className="text-primary-500">Ce îți trebuie</strong> la ghișeu:
                  </p>
                  <ul className="mt-3 space-y-1.5 text-white/85 text-sm">
                    {[
                      'Actul de identitate, neexpirat',
                      'Pentru firmă: CUI-ul și actul reprezentantului legal',
                      'Nicio taxă: certificatul se eliberează gratuit',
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
                  documentName="cazierul judiciar"
                  issuer="Poliția Română (IPJ / DCPI)"
                  methods={[
                    {
                      title: 'La ghișeul de cazier al poliției',
                      description: 'Gratuit, cu actul de identitate. Certificatul se eliberează de regulă pe loc sau în cel mult 3 zile.',
                    },
                    {
                      title: 'Online, pe hub.mai.gov.ro',
                      description: 'Cererea se poate face și online, pe platforma Ministerului Afacerilor Interne, gratuit.',
                    },
                    {
                      title: 'La consulat, din străinătate',
                      description: 'Mergi personal la consulatul României. Termenul și eventualele taxe diferă de la un consulat la altul.',
                    },
                    {
                      title: 'Prin împuternicit, cu procură',
                      description: 'O persoană din țară depune cererea și ridică certificatul pentru tine.',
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
            { label: 'Cine îl eliberează', value: 'Poliția Română (IPJ / DCPI)' },
            { label: 'Cost la poliție', value: 'Gratuit' },
            { label: 'Valabil', value: '6 luni de la eliberare' },
            { label: 'Pentru', value: 'Persoane fizice, firme, cetățeni străini' },
          ]}
        >
          Certificatul de cazier judiciar îl eliberează Poliția Română, gratuit la ghișeu sau online pe hub.mai.gov.ro.
          Din străinătate îl poți cere la consulat sau prin cineva din țară, cu procură. Există cazier pentru persoane
          fizice și cazier pentru firme, iar certificatul e valabil 6 luni de la eliberare.
        </ServiceAnswerBlock>

        <PrivateServiceNotice
          informational
          institutionLabel="gratuit, la ghișeul IPJ sau online pe hub.mai.gov.ro"
          institutionUrl="https://hub.mai.gov.ro"
        />

        {/* ──────────────── TIPUL DE CAZIER ──────────────── */}
        <section id="alege-tip" className="py-12 lg:py-20 bg-white scroll-mt-24">
          <div className="container mx-auto px-4 max-w-[1000px]">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-3">
                Cazier judiciar pentru persoană fizică sau juridică
              </h2>
              <p className="text-neutral-600 max-w-xl mx-auto">
                Sunt două certificate diferite: cazierul firmei nu spune nimic despre administrator,
                iar al tău nu spune nimic despre firmă.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              <Link href="/servicii/cazier-judiciar-online/persoana-fizica/" className="group">
                <Card className="h-full border-2 border-neutral-200 hover:border-primary-500 transition-all hover:shadow-xl cursor-pointer">
                  <CardContent className="p-6 lg:p-8">
                    <div className="flex flex-col h-full">
                      <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary-500 group-hover:scale-110 transition-all">
                        <User className="w-8 h-8 text-primary-600 group-hover:text-secondary-900" />
                      </div>
                      <h3 className="text-xl lg:text-2xl font-bold text-secondary-900 mb-3">
                        Persoană fizică
                      </h3>
                      <p className="text-neutral-600 mb-5 flex-1">
                        Cazierul tău, pe CNP. Tot aici intră titularii de PFA, întreprindere individuală
                        sau familială, care nu au cazier separat de firmă.
                      </p>
                      <div className="space-y-2 mb-6">
                        {[
                          'Buletin, carte de identitate sau pașaport, neexpirate',
                          'Cetățenii străini au termen mai lung, cu verificări suplimentare',
                          'La posturile cu copii se cere și certificatul de integritate',
                        ].map((feature, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-neutral-700">
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                            {feature}
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-end pt-5 border-t border-neutral-200">
                        <div className="flex items-center gap-2 text-primary-600 font-semibold group-hover:text-primary-700">
                          Ghid persoană fizică
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/servicii/cazier-judiciar-online/persoana-juridica/" className="group">
                <Card className="h-full border-2 border-neutral-200 hover:border-primary-500 transition-all hover:shadow-xl cursor-pointer">
                  <CardContent className="p-6 lg:p-8">
                    <div className="flex flex-col h-full">
                      <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary-500 group-hover:scale-110 transition-all">
                        <Building2 className="w-8 h-8 text-blue-600 group-hover:text-secondary-900" />
                      </div>
                      <h3 className="text-xl lg:text-2xl font-bold text-secondary-900 mb-3">
                        Persoană juridică (firmă)
                      </h3>
                      <p className="text-neutral-600 mb-5 flex-1">
                        Cazierul societății, pe CUI: SRL, SA, ONG, cooperativă. Îl cer de regulă licitațiile
                        publice și proiectele cu fonduri europene.
                      </p>
                      <div className="space-y-2 mb-6">
                        {[
                          'Datele firmei, după CUI',
                          'Actul de identitate al reprezentantului legal',
                          'PFA, II și IF nu au cazier de firmă: se cere cel al titularului',
                        ].map((feature, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-neutral-700">
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                            {feature}
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-end pt-5 border-t border-neutral-200">
                        <div className="flex items-center gap-2 text-primary-600 font-semibold group-hover:text-primary-700">
                          Ghid persoană juridică
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>
        </section>


        {/* ──────────────── CE ESTE + CE APARE ──────────────── */}
        <section className="py-12 lg:py-20 bg-neutral-50">
          <div className="container mx-auto px-4 max-w-[900px]">
            <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-6 text-center">
              Ce scrie pe cazierul judiciar și ce nu scrie
            </h2>

            <div className="bg-white rounded-2xl p-6 lg:p-8 border border-neutral-200 space-y-4 text-neutral-700 leading-relaxed">
              <p>
                Certificatul de cazier judiciar e emis de poliție din evidența ținută după{' '}
                <strong className="text-secondary-900">Legea nr. 290/2004</strong>. Pe el se trec{' '}
                <strong>condamnările din hotărâri judecătorești definitive</strong>: instanța, fapta,
                pedeapsa. Dacă nu ai nimic înscris, certificatul spune că nu figurezi în cazierul judiciar.
                Asta e situația pentru marea majoritate a celor care îl cer.
              </p>

              <p>Câteva lucruri pe care oamenii se tem să le vadă și care <strong>nu apar</strong>:</p>
              <ul className="space-y-2 pl-1">
                {[
                  'Un dosar penal în care ești cercetat sau judecat, dar fără hotărâre definitivă.',
                  'Amenzile contravenționale: de circulație, de la primărie, de la ITM. Nu sunt pedepse penale.',
                  'Abaterile rutiere și punctele de penalizare. Acelea sunt în cazierul auto, alt document.',
                  'Condamnările scoase din evidență prin reabilitare, amnistie sau pentru că fapta nu mai e infracțiune.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="text-lg font-bold text-secondary-900 pt-2">Când iese o condamnare de pe cazier</h3>
              <p>
                Prin reabilitare. Pentru amendă penală, închisoare de cel mult 2 ani sau pedeapsă cu suspendare
                sub supraveghere, reabilitarea vine <strong>de drept după 3 ani</strong> fără o nouă infracțiune
                (Codul penal, art. 165). Pentru pedepse mai mari, o ceri instanței după{' '}
                <strong>4, 5, 7 sau 10 ani</strong>, în funcție de pedeapsă (art. 166). Termenele se numără de la
                terminarea executării, nu de la data condamnării. Dacă ai o condamnare veche și nu știi dacă mai
                apare, cel mai simplu e să ceri certificatul și să vezi.
              </p>

              <h3 className="text-lg font-bold text-secondary-900 pt-2">Cât e valabil cazierul judiciar</h3>
              <p>
                <strong>Șase luni de la eliberare</strong> (Legea 290/2004, art. 27). Asta e regula legii; instituția
                care ți-l cere poate pretinde unul mai recent, iar ambasadele și angajatorii din străinătate o fac des.
                Întreabă înainte să-l ceri cât de nou trebuie să fie.
              </p>

              <div className="bg-primary-50/50 border-l-4 border-primary-500 p-4 rounded-r-lg mt-6">
                <p className="text-sm">
                  <strong className="text-secondary-900">Nu îl confunda cu certificatul de integritate comportamentală.</strong>{' '}
                  Acela verifică doar registrul persoanelor condamnate pentru infracțiuni sexuale, de exploatare
                  sau asupra minorilor (Legea 118/2019) și se cere la orice post cu copii. Multe școli cer ambele.
                  Diferențele le-am pus una lângă alta în{' '}
                  <Link href="/cazier-judiciar-vs-certificat-integritate-comportamentala/" className={linkClass}>
                    cazier judiciar vs certificat de integritate
                  </Link>
                  , iar pentru profesori în{' '}
                  <Link href="/cazier-si-certificat-de-integritate-pentru-profesori/" className={linkClass}>
                    ghidul pentru cadre didactice
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ──────────────── SPECIMEN + ONLINE VS GHIȘEU ──────────────── */}
        <section className="py-12 lg:py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1200px]">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-3">
                Cazier judiciar online sau la ghișeu
              </h2>
              <p className="text-neutral-600 max-w-2xl mx-auto">
                Certificatul e același, indiferent cine depune cererea. Diferă doar drumul până la el.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Specimen image */}
              <div className="relative bg-neutral-50 rounded-2xl p-4 border border-neutral-200 shadow-sm">
                <Image
                  src="/images/cazier-judiciar-specimen.webp"
                  alt="Specimen de certificat de cazier judiciar eliberat de Poliția Română, cu datele personale anonimizate"
                  width={1414}
                  height={2000}
                  className="w-full h-auto rounded-lg"
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 600px"
                />
                <p className="text-xs text-neutral-500 mt-3 text-center italic">
                  Exemplu, cu datele personale anonimizate.
                </p>
              </div>

              {/* Ways to obtain it — informational, no comparison with us */}
              <div>
                <h3 className="text-xl font-bold text-secondary-900 mb-4">
                  Unde ceri cazierul judiciar
                </h3>
                <ul className="space-y-4">
                  {[
                    { icon: Landmark, title: 'La ghișeul de cazier (IPJ)', desc: 'Gratuit. Pleci de cele mai multe ori cu certificatul în mână, pe loc sau în cel mult 3 zile.' },
                    { icon: FileText, title: 'Online, pe hub.mai.gov.ro', desc: 'Cererea se face pe platforma Ministerului Afacerilor Interne, fără drum la ghișeu.' },
                    { icon: Globe, title: 'Din străinătate', desc: 'La consulatul României sau prin cineva din țară, cu procură.' },
                  ].map((f) => (
                    <li key={f.title} className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-100 to-primary-200">
                        <f.icon className="h-5 w-5 text-primary-700" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-bold text-secondary-900 text-[15px]">{f.title}</p>
                        <p className="text-sm text-neutral-600 leading-relaxed">{f.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <p className="text-sm text-neutral-600 mt-4 leading-relaxed">
                  Cum s-a ajuns la „gratuit” găsești în{' '}
                  <Link href="/taxa-cazier-judiciar/" className={linkClass}>
                    ghidul despre taxa de cazier judiciar
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ──────────────── CÂND ȚI SE CERE ──────────────── */}
        <section className="py-12 lg:py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1200px]">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-3">
                Cine îți cere cazierul judiciar
              </h2>
              <p className="text-neutral-600 max-w-2xl mx-auto">
                Situațiile în care cazierul e cerut cel mai des. La cele din străinătate, verifică întâi dacă
                îți trebuie și traducere și apostilă.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {USE_CASE_CATEGORIES.map((category) => {
                const Icon = category.icon;
                return (
                  <div
                    key={category.title}
                    className={cn(
                      'bg-white rounded-2xl p-6 border-2 border-neutral-200 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200',
                      category.borderHover,
                    )}
                  >
                    <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center mb-4', category.iconBg)}>
                      <Icon className={cn('w-6 h-6', category.iconColor)} aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-secondary-900 mb-3">{category.title}</h3>
                    <ul className="space-y-2">
                      {category.cases.map((useCase) => (
                        <li key={useCase} className="flex items-start gap-2 text-sm text-neutral-700 leading-relaxed">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                          <span>{useCase}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ──────────────── DIASPORA ──────────────── */}
        <section className="py-12 lg:py-20 bg-neutral-50">
          <div className="container mx-auto px-4 max-w-[900px]">
            <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-6 text-center">
              Cazier judiciar din străinătate
            </h2>
            <div className="bg-white rounded-2xl p-6 lg:p-8 border border-neutral-200 space-y-4 text-neutral-700 leading-relaxed">
              <p>Ai două drumuri:</p>
              <ol className="space-y-3 list-decimal pl-5">
                <li>
                  <strong className="text-secondary-900">Consulatul României.</strong> Mergi personal la consulat.
                  Termenul și eventualele taxe diferă de la un consulat la altul, așa că întreabă-i înainte.
                </li>
                <li>
                  <strong className="text-secondary-900">Cineva din țară, cu procură.</strong> La ghișeu e gratuit,
                  dar procura notarială făcută în străinătate costă, iar originalul trebuie apoi trimis la tine.
                </li>
              </ol>

              <h3 className="text-lg font-bold text-secondary-900 pt-2">Traducere și apostilă: în ce ordine</h3>
              <p>
                Majoritatea autorităților străine cer certificatul <strong>apostilat</strong> și{' '}
                <strong>tradus autorizat</strong>. Ordinea contează: apostila de la Haga se pune pe original, la
                prefectură, iar traducerea se face după, ca să cuprindă și textul apostilei. Dacă instituția îți cere
                traducere legalizată, înseamnă traducere autorizată plus legalizare notarială.
                Pentru statele care nu au semnat Convenția de la Haga e nevoie de supralegalizare.
              </p>
            </div>
          </div>
        </section>


        {/* ──────────────── SERVICII CONEXE — INTERNAL LINKS ──────────────── */}
        <section className="py-12 lg:py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1100px]">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-3">
                Alte caziere, alte instituții
              </h2>
              <p className="text-neutral-600 max-w-2xl mx-auto">
                Fiecare are evidența lui. Cazierul judiciar nu le înlocuiește pe celelalte.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  href: '/servicii/certificat-de-integritate-comportamentala/',
                  icon: Shield,
                  title: 'Certificat de integritate comportamentală',
                  desc: 'Registrul infracțiunilor sexuale, de exploatare și asupra minorilor. Cerut la orice post cu copii.',
                },
                {
                  href: '/servicii/cazier-fiscal-online/',
                  icon: FileText,
                  title: 'Cazier fiscal',
                  desc: 'De la ANAF, pentru persoane fizice: faptele sancționate de legislația fiscală. Valabil 30 de zile.',
                },
                {
                  href: '/servicii/cazier-auto-online/',
                  icon: MapPin,
                  title: 'Cazier auto',
                  desc: 'Fișa șoferului de la Poliția Rutieră: sancțiuni, puncte de penalizare, suspendări ale permisului.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.href} href={item.href} className="group">
                    <Card className="h-full border-2 border-neutral-200 hover:border-primary-500 hover:shadow-lg transition-all">
                      <CardContent className="p-6">
                        <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-500 transition-colors">
                          <Icon className="w-6 h-6 text-primary-600 group-hover:text-secondary-900" />
                        </div>
                        <h3 className="font-bold text-secondary-900 mb-2">{item.title}</h3>
                        <p className="text-sm text-neutral-600 mb-3">{item.desc}</p>
                        <span className="text-primary-600 font-semibold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                          Citește ghidul <ArrowRight className="w-4 h-4" />
                        </span>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ──────────────── EDITORIAL NOTE — E-E-A-T ──────────────── */}
        <section className="py-8 bg-white border-t border-neutral-200">
          <div className="container mx-auto px-4 max-w-[900px]">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 text-sm text-neutral-600 bg-neutral-50 rounded-xl p-4 border border-neutral-200">
              <Award className="w-5 h-5 text-primary-600 flex-shrink-0" />
              <div>
                <p>
                  Scris de{' '}
                  <Link href={SITE_AUTHOR.path} className="font-semibold text-secondary-900 underline underline-offset-2">
                    {SITE_AUTHOR.name}
                  </Link>
                  , {SITE_AUTHOR.jobTitle.toLowerCase()}.
                </p>
                <p className="text-xs mt-1 text-neutral-500">
                  Ultima actualizare:{' '}
                  <time dateTime={DATE_MODIFIED}>{DATE_MODIFIED_DISPLAY}</time> &middot;
                  Surse: Legea 290/2004 privind cazierul judiciar, Codul penal (art. 165-166), Legea 118/2019
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ──────────────── FAQ ──────────────── */}
        <ServiceFAQ
          faqs={FAQ_ITEMS}
          title="Întrebări despre cazierul judiciar"
        />

      </main>

      <Footer />
    </>
  );
}
