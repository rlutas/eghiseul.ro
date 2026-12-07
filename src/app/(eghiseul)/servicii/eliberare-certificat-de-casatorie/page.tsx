import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import {
  CheckCircle,
  ChevronRight,
  Landmark,
  Banknote,
  Scale,
  Globe,
  HeartHandshake,
  FileWarning,
  Users,
} from 'lucide-react';
import { Footer } from '@/components/home/footer';
import { ServiceFAQ } from '@/components/services/service-faq';
import { buildPageMetadata, buildInformationalPageGraph, BASE_URL } from '@/lib/seo';
import { PrivateServiceNotice } from '@/components/services/private-service-notice';
import { HowToObtainBox } from '@/components/services/how-to-obtain-box';

// Informational guide (no ordering): certificat-casatorie is in
// DISCONTINUED_SERVICE_SLUGS (src/lib/services/discontinued.ts). The page does
// not read the `services` row, so it renders whatever the DB says.
// URL path keeps the WP slug (eliberare-certificat-de-casatorie): indexed URL + backlinks.
const PAGE_PATH = '/servicii/eliberare-certificat-de-casatorie/';
const TITLE = 'Certificat de căsătorie: duplicat, acte necesare și cine îl eliberează';
const DESCRIPTION =
  'Duplicatul certificatului de căsătorie îl eliberează starea civilă, la orice primărie din țară, ' +
  'fără taxă de timbru. Cine îl poate cere, ce acte îți trebuie, diferența față de copia legalizată.';
const DATE_PUBLISHED = '2026-06-14';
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
  about: 'Certificat de căsătorie',
  datePublished: DATE_PUBLISHED,
  dateModified: DATE_MODIFIED,
  breadcrumb: [
    { name: 'Acasă', url: `${BASE_URL}/` },
    { name: 'Servicii', url: `${BASE_URL}/servicii/` },
    { name: 'Certificat de Căsătorie', url: `${BASE_URL}${PAGE_PATH}` },
  ],
});

export default function CertificatCasatoriePage() {
  // When a marriage certificate (duplicate / legalized copy) is needed
  const useCases = [
    { icon: Globe, title: 'Obținere cetățenie', items: ['Dosar cetățenie', 'Reîntregire familie', 'Recunoaștere act'] },
    { icon: Scale, title: 'Proceduri juridice', items: ['Divorț', 'Moștenire & succesiune', 'Partaj bunuri'] },
    { icon: Banknote, title: 'Administrative & bancă', items: ['Deschidere cont comun', 'Credit & ipotecă', 'Alocații & ajutoare'] },
    { icon: FileWarning, title: 'Act pierdut sau deteriorat', items: ['Certificat pierdut', 'Document deteriorat', 'Certificat furat'] },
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
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
              <Link href="/servicii/" className="hover:text-primary-500 transition-colors">Servicii</Link>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
              <span className="text-white font-medium">Certificat de Căsătorie</span>
            </nav>

            <div className="flex flex-col-reverse lg:flex-row lg:justify-between gap-8 lg:gap-12">
              <div className="flex-1 max-w-[700px]">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-primary-500 text-secondary-900 font-bold px-3 py-1">
                    <HeartHandshake className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
                    Personale
                  </Badge>
                  <Badge variant="outline" className="text-white/80 border-white/30 px-3 py-1">
                    <Landmark className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
                    Stare Civilă
                  </Badge>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
                  Certificat de Căsătorie{' '}
                  <span className="block text-primary-500">Duplicat de la Starea Civilă</span>
                </h1>

                <p className="text-lg sm:text-xl text-white/85 leading-relaxed mb-6">
                  Ce faci dacă ai pierdut certificatul de căsătorie sau îți trebuie un exemplar nou pentru un dosar:
                  cine îl eliberează, cine îl poate cere și ce acte sunt necesare.
                </p>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20 mb-6">
                  <p className="text-white/90 leading-relaxed text-sm sm:text-base">
                    <strong className="text-primary-500">Duplicatul certificatului de căsătorie</strong> îl
                    eliberează Starea Civilă, pe baza actului din registru:
                  </p>
                  <ul className="mt-3 space-y-1.5 text-white/85 text-sm">
                    {[
                      'Îl poate cere oricare dintre soți sau un împuternicit',
                      'La orice primărie din țară, nu doar unde v-ați căsătorit',
                      'Fără taxă de timbru',
                    ].map((step) => (
                      <li key={step} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary-500 flex-shrink-0" aria-hidden="true" />
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:w-[360px] flex-shrink-0 lg:self-center">
                <HowToObtainBox
                  documentName="duplicatul certificatului de căsătorie"
                  issuer="Starea Civilă (SPCLEP sau primărie)"
                  methods={[
                    {
                      title: 'Unul dintre soți, la Starea Civilă',
                      description: 'Personal, cu actul de identitate și datele căsătoriei, la oricare serviciu de stare civilă sau primărie din țară (HG 255/2024, art. 158).',
                    },
                    {
                      title: 'O persoană împuternicită',
                      description: 'Cererea o poate depune altcineva, pe bază de împuternicire, cu datele complete ale soților.',
                    },
                    {
                      title: 'Descendenți sau alte persoane cu interes legitim',
                      description: 'În caz de succesiune sau deces, cu documente justificative.',
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        <PrivateServiceNotice
          informational
          institutionLabel="la orice serviciu de stare civilă din țară"
          institutionUrl="https://depabd.mai.gov.ro/"
        />

        {/* SEO Intro */}
        <section className="py-12 lg:py-16 bg-neutral-50">
          <div className="container mx-auto px-4 max-w-[820px]">
            <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-5">
              Certificat de Căsătorie — Duplicat sau Copie Legalizată
            </h2>
            <div className="space-y-4 text-neutral-700 leading-relaxed">
              <p>
                <strong>Certificatul de căsătorie</strong> este actul de stare civilă care atestă încheierea căsătoriei
                dintre doi soți. Dacă ai pierdut originalul, l-ai deteriorat sau ai nevoie de un exemplar suplimentar,
                poți obține un <strong>duplicat al certificatului de căsătorie</strong> sau o <strong>copie legalizată</strong>
                {' '}de la Starea Civilă a localității unde a fost înregistrată căsătoria.
              </p>
              <p>
                Cererea se depune la Direcția de Evidență a Persoanelor (Starea Civilă), cu datele soților și
                locul căsătoriei. Duplicatul e cerut mai ales în proceduri de cetățenie, divorț, moștenire sau
                dosare administrative.
              </p>
              <div className="rounded-2xl border border-neutral-200 bg-white p-5">
                <h3 className="font-bold text-secondary-900 mb-2">
                  Unde se cere și cât costă
                </h3>
                {/* Taxe (verificat 02.11.2026): Legea nr. 1/2017, art. VI, a abrogat Legea nr. 117/1999 privind
                    taxele extrajudiciare de timbru, de la 01.02.2017 —
                    https://legislatie.just.ro/Public/DetaliiDocument/185507 (înainte, OUG nr. 41/2016 scutise deja
                    duplicatele de stare civilă: https://www.primariagalati.ro/portal/act/comspclep_18072016.pdf).
                    Unele primării percep doar o taxă locală pentru eliberarea în regim de urgență, ex.
                    https://primariatgfrumos.ro/wp-content/uploads/2023/01/Eliberare-la-cerere-a-certificatelor-de-nastere-1.pdf */}
                {/* Primăria competentă (verificat 02.11.2026): HG 255/2024, Normele metodologice de stare civilă, în vigoare 31.03.2024 — art. 158 alin. (1): certificatele de stare civilă se eliberează „de către oricare S.P.C.L.E.P. sau, după caz, primărie”; art. 171 alin. (1): la fel extrasele multilingve; art. 12 lit. o): ofițerii de stare civilă din S.P.C.L.E.P. eliberează adeverința privind statutul civil (Anexa 18); art. 28 alin. (3): un act nedigitizat se validează în 3 zile la cererea serviciului care are cererea. https://legislatie.just.ro/Public/DetaliiDocument/280598 — aplicat de SPCLEP: „cererea pentru certificat duplicat/extras sau formular multilingv/Adeverință cu privire la statutul civil se poate depune la oricare primărie/serviciu de stare civilă/SPCLEP din România” https://primariatgfrumos.ro/wp-content/uploads/2023/01/Extrasele-multilingve-1.pdf */}
                <p className="text-sm text-neutral-700">
                  Eliberarea unui duplicat se poate face <strong>personal și fără taxă de timbru, la Starea Civilă</strong>
                  {' '}din orice localitate din țară, nu doar din cea unde v-ați căsătorit (HG 255/2024, art. 158). Dacă
                  nu poți ajunge la ghișeu, de exemplu când ești în <strong>diaspora</strong>, cererea o poate depune
                  în țară o persoană <strong>pe bază de împuternicire</strong>. Unele primării percep doar o taxă
                  locală pentru eliberarea în regim de urgență.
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
                Când Ai Nevoie de Certificat de Căsătorie?
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {useCases.map((uc) => (
                <div key={uc.title} className="bg-neutral-50 rounded-2xl p-5 border border-neutral-200 hover:border-primary-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center mb-4">
                    <uc.icon className="w-6 h-6 text-primary-600" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-secondary-900 mb-3">{uc.title}</h3>
                  <div className="space-y-2">
                    {uc.items.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-neutral-700">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" aria-hidden="true" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Situații frecvente — duplicat certificat de căsătorie */}
            <div className="mt-16 lg:mt-20 max-w-[1100px] mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-3">
                  Situații frecvente — duplicat certificat de căsătorie
                </h2>
                <p className="text-neutral-600 max-w-2xl mx-auto">
                  Starea Civilă eliberează un exemplar nou al certificatului, pe baza actului de căsătorie din
                  registru, oricare ar fi motivul cererii.
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    icon: FileWarning,
                    title: 'Certificat de căsătorie pierdut sau deteriorat',
                    desc: 'Dacă ai pierdut certificatul de căsătorie, ți-a fost furat sau s-a deteriorat, soliciți un duplicat — un certificat nou, emis de Serviciul de Stare Civilă.',
                  },
                  {
                    icon: Landmark,
                    title: 'Din altă localitate',
                    desc: 'Din 2024, duplicatul se poate cere de la oricare serviciu de stare civilă sau primărie din țară, nu doar de la cea care are registrul (HG 255/2024 art. 158).',
                  },
                  {
                    icon: Users,
                    title: 'Prin împuternicire',
                    desc: 'Cererea o poate depune oricare dintre soți sau o persoană împuternicită, cu datele complete ale soților (nume, prenume, CNP), data și localitatea căsătoriei.',
                  },
                  {
                    icon: Globe,
                    title: 'Din diaspora',
                    desc: 'Românii plecați din țară pot obține duplicatul printr-o persoană împuternicită, care depune cererea la Starea Civilă — util pentru dosare de cetățenie sau acte la autoritățile străine.',
                  },
                ].map((c) => (
                  <div
                    key={c.title}
                    className="bg-neutral-50 rounded-2xl p-5 border border-neutral-200 hover:border-primary-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center mb-4">
                      <c.icon className="w-6 h-6 text-primary-600" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-secondary-900 mb-2 leading-snug">{c.title}</h3>
                    <p className="text-sm text-neutral-700 leading-relaxed">{c.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-neutral-600 text-center mt-6 max-w-2xl mx-auto">
                Duplicatul este un document emis de Starea Civilă, nu un document generat instant. Despre alte
                acte de stare civilă:{' '}
                <Link href="/servicii/eliberare-certificat-de-nastere/" className="text-primary-600 font-medium hover:underline">
                  certificatul de naștere
                </Link>{' '}
                și{' '}
                <Link href="/servicii/eliberare-certificat-de-celibat/" className="text-primary-600 font-medium hover:underline">
                  certificatul de celibat
                </Link>
                . Ai nevoie de certificat pentru o autoritate din străinătate? Vezi{' '}
                <Link href="/servicii/extras-multilingv-certificat-casatorie/" className="text-primary-600 font-medium hover:underline">
                  extrasul multilingv de pe certificatul de căsătorie
                </Link>
                , acceptat fără traducere și fără apostilă în statele Convenției CIEC nr. 16. Te-ai căsătorit în străinătate? Vezi ghidul de{' '}
                <Link href="/acte-necesare-casatorie/" className="text-primary-600 font-medium hover:underline">
                  transcriere a certificatului de căsătorie
                </Link>
                , iar dacă vrei să vezi{' '}
                <Link href="/acte-necesare-casatorie/" className="text-primary-600 font-medium hover:underline">
                  cum arată modelul certificatului
                </Link>
                , avem un ghid dedicat. Vezi și{' '}
                <Link href="/cum-vor-arata-documentele-de-stare-civila-2025/" className="text-primary-600 font-medium hover:underline">
                  cum vor arăta documentele de stare civilă în 2025
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
        {/* Documents needed + duration — targets "acte necesare" + "cat dureaza" */}
        <section className="py-12 lg:py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[900px]">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
                <h2 className="text-xl font-bold text-secondary-900 mb-4">Acte necesare</h2>
                <ul className="space-y-2.5 text-sm text-neutral-700">
                  {[
                    'Datele soților (nume, prenume, CNP)',
                    'Data și locul (localitatea) căsătoriei',
                    'Actul de identitate al solicitantului',
                    'Împuternicire, dacă cererea o depune altă persoană',
                  ].map((row) => (
                    <li key={row} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      {row}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-neutral-200 p-6 bg-primary-50/40">
                <h2 className="text-xl font-bold text-secondary-900 mb-4">Cât durează</h2>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  Termenul depinde de Starea Civilă care primește cererea. Pentru căsătorii înregistrate în
                  <strong> altă localitate</strong> sau mai vechi, poate dura mai mult: un act nedigitizat trebuie
                  întâi validat de serviciul care deține registrul. Unele primării eliberează duplicatul și în regim
                  de urgență, contra unei taxe locale.
                </p>
              </div>
            </div>
          </div>
        </section>


        {/* FAQ */}
        <ServiceFAQ
          title="Întrebări Frecvente — Certificat de Căsătorie"
          faqs={[
            { q: 'Ce este certificatul de căsătorie?', a: 'Este actul de stare civilă care atestă încheierea căsătoriei dintre doi soți. Primul certificat se eliberează la încheierea căsătoriei; un exemplar nou se poate cere de la oricare serviciu de stare civilă sau primărie din țară (HG 255/2024 art. 158).' },
            { q: 'Care e diferența dintre duplicat și copie legalizată?', a: 'Duplicatul este un nou exemplar al certificatului, eliberat de Starea Civilă, care înlocuiește originalul pierdut sau deteriorat. Copia legalizată este o fotocopie a certificatului existent, certificată conform cu originalul de un notar — folosită când trebuie să depui mai multe exemplare.' },
            { q: 'Am pierdut certificatul de căsătorie. Ce fac?', a: 'Soliciți un duplicat la oricare serviciu de stare civilă sau primărie din țară (HG 255/2024 art. 158), personal sau prin împuternicit.' },
            // Primăria competentă (verificat 02.11.2026): HG 255/2024, Normele metodologice de stare civilă, în vigoare 31.03.2024 — art. 158 alin. (1): certificatele de stare civilă se eliberează „de către oricare S.P.C.L.E.P. sau, după caz, primărie”; art. 171 alin. (1): la fel extrasele multilingve; art. 12 lit. o): ofițerii de stare civilă din S.P.C.L.E.P. eliberează adeverința privind statutul civil (Anexa 18); art. 28 alin. (3): un act nedigitizat se validează în 3 zile la cererea serviciului care are cererea. https://legislatie.just.ro/Public/DetaliiDocument/280598 — aplicat de SPCLEP: „cererea pentru certificat duplicat/extras sau formular multilingv/Adeverință cu privire la statutul civil se poate depune la oricare primărie/serviciu de stare civilă/SPCLEP din România” https://primariatgfrumos.ro/wp-content/uploads/2023/01/Extrasele-multilingve-1.pdf
            { q: 'Pot obține certificatul dintr-o altă localitate sau din străinătate?', a: 'Din 2024 cererea se poate depune la orice primărie din țară, nu doar la cea unde v-ați căsătorit (HG 255/2024 art. 158). Dacă ești în străinătate, cererea o poate depune în țară o persoană împuternicită.' },
            { q: 'Cât este valabil certificatul de căsătorie?', a: 'Certificatul de căsătorie nu expiră — atestă un eveniment de stare civilă. Totuși, unele instituții (în special pentru proceduri de cetățenie) pot cere un duplicat recent, emis în ultimele luni.' },
            { q: 'Cine poate cere un duplicat?', a: 'Oricare dintre soți, sau o persoană împuternicită. În anumite cazuri (succesiune, deces), îl pot solicita și descendenții sau persoanele cu interes legitim, cu documente justificative.' },
            { q: 'Primesc originalul sau o copie legalizată?', a: 'Starea Civilă eliberează duplicatul, adică un certificat original. Copia legalizată se face la notar, după un certificat existent.' },
            { q: 'Ce este certificatul de căsătorie digital sau în format 2025?', a: 'Din 2025 actele de stare civilă se emit și în format digitalizat, cu noul model securizat. Indiferent de model, duplicatul rămâne un document emis de Starea Civilă, nu un document generat instant online.' },
            { q: 'Ce acte îmi trebuie pentru un duplicat de certificat de căsătorie?', a: 'Ai nevoie de un act de identitate valabil al solicitantului și de datele căsătoriei: numele și prenumele soților, CNP-urile, data și localitatea unde a fost înregistrată căsătoria. Dacă cererea o depune altă persoană, se adaugă o împuternicire.' },
          ]}
        />
      </main>

      <Footer />
    </>
  );
}
