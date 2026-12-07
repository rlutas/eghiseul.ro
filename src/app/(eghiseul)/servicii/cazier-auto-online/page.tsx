import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import {
  CheckCircle,
  ChevronRight,
  Car,
  Gauge,
  AlertTriangle,
  Ban,
  FileText,
  Truck,
  Briefcase,
  Globe,
  Info,
} from 'lucide-react';
import { Footer } from '@/components/home/footer';
import { ServiceFAQ } from '@/components/services/service-faq';
import { buildPageMetadata, buildInformationalPageGraph, BASE_URL } from '@/lib/seo';
import { PrivateServiceNotice } from '@/components/services/private-service-notice';
import { HowToObtainBox } from '@/components/services/how-to-obtain-box';

// Informational guide (no ordering): cazier auto is in
// DISCONTINUED_SERVICE_SLUGS (src/lib/services/discontinued.ts). The page does
// not read the `services` row, so it renders whatever the DB says.
// URL path keeps the SEO slug (cazier-auto-online): indexed URL + backlinks.
const PAGE_PATH = '/servicii/cazier-auto-online/';
const TITLE = 'Cazier auto: ce conține fișa șoferului, cum o obții, valabilitate';
const DESCRIPTION =
  'Cazierul auto (fișa de evidență a conducătorului auto) îl eliberează Poliția Rutieră: ' +
  'sancțiuni, puncte de penalizare, suspendări. Cum îl obții, cât e valabil, permis străin.';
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
  about: 'Cazier auto (fișa de evidență a conducătorului auto)',
  datePublished: DATE_PUBLISHED,
  dateModified: DATE_MODIFIED,
  breadcrumb: [
    { name: 'Acasă', url: `${BASE_URL}/` },
    { name: 'Servicii', url: `${BASE_URL}/servicii/` },
    { name: 'Cazier Auto', url: `${BASE_URL}${PAGE_PATH}` },
  ],
});

export default function CazierAutoOnlinePage() {
  // What the driver record (fișa conducătorului auto) contains
  const checks = [
    { icon: AlertTriangle, title: 'Sancțiuni rutiere', desc: 'Amenzile și contravențiile rutiere înregistrate pe numele tău la Poliția Rutieră.' },
    { icon: Gauge, title: 'Puncte de penalizare active', desc: 'Punctele de penalizare în vigoare la data eliberării documentului.' },
    { icon: Ban, title: 'Suspendări ale permisului', desc: 'Perioadele în care exercitarea dreptului de a conduce a fost suspendată.' },
    { icon: FileText, title: 'Mențiuni despre abateri', desc: 'Mențiunile înregistrate în evidența conducătorilor auto despre abaterile constatate.' },
  ];

  const useCases = [
    { icon: Truck, title: 'Atestat profesional', items: ['Taxi, transport marfă sau persoane', 'Document obligatoriu la dosar', 'Cerut de ARR și angajatori'] },
    { icon: Briefcase, title: 'Angajare ca șofer', items: ['Firme de transport', 'Platforme de ride-sharing', 'Dovedești istoricul la volan'] },
    { icon: Gauge, title: 'Verifici punctele proprii', items: ['Afli punctele active', 'Vezi sancțiunile înregistrate', 'Situația la data eliberării'] },
    { icon: Globe, title: 'Permis din străinătate', items: ['Atestă faptele din România', 'Pentru instituții străine', 'Răspuns prin adresă a Poliției'] },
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
              <span className="text-white font-medium">Cazier Auto</span>
            </nav>

            <div className="flex flex-col-reverse lg:flex-row lg:justify-between gap-8 lg:gap-12">
              <div className="flex-1 max-w-[700px]">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-primary-500 text-secondary-900 font-bold px-3 py-1">
                    <Car className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
                    Auto
                  </Badge>
                  <Badge variant="outline" className="text-white/80 border-white/30 px-3 py-1">
                    <FileText className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
                    Fișa Conducătorului Auto
                  </Badge>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
                  Cazier Auto Online{' '}
                  <span className="block text-primary-500">Istoricul Sancțiunilor Rutiere</span>
                </h1>

                <p className="text-lg sm:text-xl text-white/85 leading-relaxed mb-6">
                  Ce conține fișa de evidență a conducătorului auto, cum o obții de la Poliția Rutieră și cât
                  timp o acceptă instituțiile.
                </p>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20 mb-6">
                  <p className="text-white/90 leading-relaxed text-sm sm:text-base">
                    <strong className="text-primary-500">Cazierul auto</strong> — fișa de evidență a
                    conducătorului auto — arată istoricul tău la volan. Îl eliberează Poliția Rutieră, pe baza
                    permisului de conducere:
                  </p>
                  <ul className="mt-3 space-y-1.5 text-white/85 text-sm">
                    {[
                      'Amenzile și contravențiile rutiere înregistrate',
                      'Punctele de penalizare active la data eliberării',
                      'Suspendările permisului de conducere',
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
                  documentName="cazierul auto"
                  issuer="Poliția Rutieră (serviciul rutier)"
                  methods={[
                    {
                      title: 'La serviciul rutier',
                      description: 'Cererea se depune personal, în programul de lucru al ghișeului, cu actul de identitate și permisul de conducere.',
                    },
                    {
                      title: 'Prin împuternicit',
                      description: 'Cererea poate fi depusă și de altă persoană, pe bază de împuternicire.',
                    },
                    {
                      title: 'Permis emis în străinătate',
                      description: 'Serviciul rutier verifică evidența permiselor străine și răspunde printr-o adresă, nu prin fișa de sancțiuni.',
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        <PrivateServiceNotice
          informational
          institutionLabel="la ghișeul Poliției Rutiere"
          institutionUrl="https://www.politiaromana.ro/"
        />

        {/* SEO Intro */}
        <section className="py-12 lg:py-16 bg-neutral-50">
          <div className="container mx-auto px-4 max-w-[820px]">
            <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-5">
              Ce este Cazierul Auto și ce conține
            </h2>
            <div className="space-y-4 text-neutral-700 leading-relaxed">
              <p>
                <strong>Cazierul auto</strong> este denumirea uzuală pentru <strong>fișa de evidență a
                conducătorului auto</strong>, document eliberat de <strong>Poliția Rutieră</strong> despre
                șofer, nu despre mașină. El adună istoricul tău rutier: <strong>amenzile</strong> și
                contravențiile înregistrate, <strong>punctele de penalizare</strong> active și
                eventualele <strong>suspendări ale permisului</strong> de conducere.
              </p>
              <p>
                Documentul se cere la <strong>serviciul rutier</strong> al Poliției, personal sau prin
                împuternicit. Ai nevoie de <strong>permisul de conducere</strong> și de actul de identitate;
                fișa reflectă situația ta la data eliberării.
              </p>
              <div className="rounded-2xl border border-neutral-200 bg-white p-5">
                <h3 className="font-bold text-secondary-900 mb-2 flex items-center gap-2">
                  <Info className="w-5 h-5 text-primary-600 flex-shrink-0" aria-hidden="true" />
                  Cazier auto (șofer) vs. istoricul vehiculului (mașină)
                </h3>
                <p className="text-sm text-neutral-700">
                  <strong>Cazierul conducătorului auto</strong> descrie situația ta de șofer
                  (sancțiuni, puncte de penalizare, suspendări). Unii caută sub același nume
                  <strong> istoricul vehiculului</strong> — un raport despre o <em>mașină</em> (accidente,
                  daune, rulaj), obținut după numărul de înmatriculare sau seria de șasiu. Acela
                  este un alt tip de verificare. Iar pentru infracțiuni există{' '}
                  <Link href="/servicii/cazier-judiciar-online/" className="text-primary-600 font-semibold hover:underline">
                    cazierul judiciar
                  </Link>
                  , un document separat.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What the document contains — feature cards */}
        <section className="py-12 lg:py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1100px]">
            <div className="text-center mb-10">
              <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 text-sm font-semibold rounded-full mb-4">
                Ce conține
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-3">
                Ce conține cazierul auto
              </h2>
              <p className="text-neutral-600 max-w-2xl mx-auto">
                Fișa de evidență arată, într-un singur document, situația ta ca șofer în evidențele Poliției Rutiere.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {checks.map((it) => (
                <div key={it.title} className="bg-neutral-50 rounded-2xl p-5 border border-neutral-200 hover:border-primary-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center mb-4">
                    <it.icon className="w-6 h-6 text-primary-600" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-secondary-900 mb-2">{it.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{it.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 p-5 bg-primary-50 rounded-2xl border border-primary-200 max-w-3xl mx-auto flex items-start gap-3">
              <Gauge className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-secondary-700">
                <strong>Punctele de penalizare</strong> se anulează la 6 luni de la data constatării, așa că
                fișa arată doar punctele active la data eliberării. Ai primit recent o amendă? Vezi{' '}
                <Link href="/calculator/amenda-circulatie/" className="text-primary-600 font-semibold hover:underline">
                  calculatorul de amenzi rutiere
                </Link>{' '}
                ca să afli cât ai de plată și câte puncte primești.
              </p>
            </div>
          </div>
        </section>

        {/* Use cases */}
        <section className="py-12 lg:py-20 bg-neutral-50">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="text-center mb-10">
              <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 text-sm font-semibold rounded-full mb-4">
                Când ai nevoie
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-3">
                Când Ai Nevoie de Cazier Auto?
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {useCases.map((uc) => (
                <div key={uc.title} className="bg-white rounded-2xl p-5 border border-neutral-200 hover:border-primary-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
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
          </div>
        </section>

        {/* Content + clarification — targets "ce contine" + vehicle-history intent */}
        <section className="py-12 lg:py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[900px]">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
                <h2 className="text-xl font-bold text-secondary-900 mb-4">Ce conține fișa conducătorului auto</h2>
                <ul className="space-y-2.5 text-sm text-neutral-700">
                  {[
                    'Sancțiunile rutiere înregistrate (amenzi, contravenții)',
                    'Punctele de penalizare active la data eliberării',
                    'Perioadele de suspendare a permisului de conducere',
                    'Mențiunile despre abateri din evidența Poliției Rutiere',
                  ].map((row) => (
                    <li key={row} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      {row}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-neutral-200 p-6 bg-primary-50/40">
                <h2 className="text-xl font-bold text-secondary-900 mb-4">Cauți istoricul mașinii?</h2>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  Dacă te interesează <strong>istoricul unui vehicul</strong> — accidente, daune, rulajul
                  real sau câți proprietari a avut, verificat după numărul de înmatriculare sau seria de
                  șasiu — acela este un alt tip de raport, despre <strong>mașină</strong>. Pagina de față
                  descrie <strong>cazierul conducătorului auto</strong>: situația ta de șofer în evidențele
                  Poliției Rutiere, obținută pe baza permisului de conducere.
                </p>
              </div>
            </div>

            {/* How to obtain — targets "cum obtii cazierul auto" */}
            <div className="mt-8 max-w-[820px] mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-4">
                Cum obții cazierul auto
              </h2>
              <div className="space-y-4 text-neutral-700 leading-relaxed">
                <p>
                  Cererea se depune la <strong>serviciul rutier</strong>, personal, în timpul programului de lucru,
                  sau prin împuternicit. Documentul atestă faptele comise pe teritoriul României, inclusiv pentru
                  <strong> permise emise în străinătate</strong>: în acest caz cererea se verifică în evidența
                  separată a permiselor de conducere străine, iar răspunsul vine ca adresă a Serviciului Rutier,{' '}
                  <a href="#permis-strain" className="text-primary-600 font-semibold hover:underline">
                    ca în exemplul de mai sus
                  </a>
                  .
                </p>
              </div>
            </div>

            {/* Validity + guide — targets "valabilitate cazier auto" */}
            <div className="mt-8 max-w-[820px] mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-4">
                Cât este valabil cazierul auto
              </h2>
              <div className="space-y-4 text-neutral-700 leading-relaxed">
                <p>
                  Legea nu stabilește un termen de valabilitate, dar în practică instituțiile acceptă fișa de
                  evidență a conducătorului auto emisă în ultimele <strong>30 de zile</strong> — documentul
                  reflectă situația ta la data eliberării, iar punctele de penalizare se schimbă în timp.
                  De aceea e bine să îl ceri cu puțin timp înainte de depunerea dosarului. Poți verifica
                  termenele uzuale pentru mai multe acte în{' '}
                  <Link href="/calculator/valabilitate-documente/" className="text-primary-600 font-semibold hover:underline">
                    calculatorul de valabilitate a documentelor
                  </Link>
                  .
                </p>
                <p>
                  Pentru <strong>atestatul profesional</strong> (taxi, transport marfă sau persoane), fișa
                  conducătorului auto este piesă obligatorie la dosar, iar firmele de transport și platformele
                  de ride-sharing o cer tot mai des la angajare. Detalii despre document, cine îl eliberează și
                  cum îl citești găsești în ghidul nostru{' '}
                  <Link href="/informatii-cazier-auto-online/" className="text-primary-600 font-semibold hover:underline">
                    informații despre cazierul auto online
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* FAQ */}
        <ServiceFAQ
          title="Întrebări Frecvente — Cazier Auto"
          faqs={[
            { q: 'Ce este cazierul auto?', a: 'Este fișa de evidență a conducătorului auto, un document eliberat de Poliția Rutieră despre șofer: istoricul sancțiunilor rutiere (amenzi, contravenții), punctele de penalizare active și suspendările permisului de conducere. Se obține pe baza permisului, nu pe numărul mașinii.' },
            { q: 'Ce acte îmi trebuie pentru cazierul auto?', a: 'La serviciul rutier ai nevoie de actul de identitate și de permisul de conducere. Dacă cererea o depune altă persoană, aceasta are nevoie de o împuternicire.' },
            { q: 'Am permis emis în străinătate. Pot obține cazierul auto din România?', a: 'Da. Documentul atestă faptele comise pe teritoriul României, indiferent de statul care a emis permisul. Cererea se verifică în evidența separată a permiselor de conducere străine, iar termenul e mai lung. Nu primești fișa „Istoric sancțiuni”, ci o adresă de la Serviciul Rutier care confirmă dacă ai abateri ce atrag suspendarea dreptului de a conduce în România.' },
            { q: 'Care e diferența dintre cazierul auto și cazierul judiciar?', a: 'Cazierul auto (fișa conducătorului auto) arată sancțiunile rutiere: amenzi, puncte de penalizare, suspendări ale permisului. Cazierul judiciar arată infracțiunile și condamnările penale și se eliberează de poliție pe alt circuit. Sunt documente diferite, cerute în situații diferite.' },
            { q: 'Care e diferența dintre cazierul auto și istoricul vehiculului?', a: 'Cazierul auto este despre șofer: sancțiunile și punctele de pe permisul tău. Istoricul vehiculului este despre o mașină (accidente, daune, rulaj), verificat după numărul de înmatriculare sau seria de șasiu — un alt tip de raport.' },
            { q: 'Cât este valabil cazierul auto?', a: 'Legea nu fixează un termen, dar în practică instituțiile cer un document emis în ultimele 30 de zile, pentru că punctele de penalizare și sancțiunile se schimbă în timp. Cere-l cu puțin timp înainte de depunerea dosarului.' },
            { q: 'Îmi trebuie cazier auto pentru atestatul profesional?', a: 'Da. Pentru atestatul profesional de taxi sau de transport marfă și persoane, fișa de evidență a conducătorului auto este document obligatoriu la dosar. Și angajatorii din transport sau ride-sharing o cer frecvent la angajare.' },
            { q: 'Trebuie să merg personal la Poliția Rutieră?', a: 'Cererea se depune la serviciul rutier, personal sau prin împuternicit, pe bază de împuternicire.' },
            { q: 'Pot vedea punctele mele de penalizare în cazierul auto?', a: 'Da. Fișa arată punctele de penalizare active la data eliberării — punctele se anulează la 6 luni de la data constatării, deci cele expirate nu mai apar.' },
          ]}
        />
      </main>

      <Footer />
    </>
  );
}
