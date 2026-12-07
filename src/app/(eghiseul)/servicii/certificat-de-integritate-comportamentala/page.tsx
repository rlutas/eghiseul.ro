import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import {
  Clock,
  CheckCircle,
  ChevronRight,
  Landmark,
  Scale,
  GraduationCap,
  Baby,
  HeartHandshake,
  Stethoscope,
} from 'lucide-react';
import { Footer } from '@/components/home/footer';
import { ServiceFAQ } from '@/components/services/service-faq';
import { buildPageMetadata, buildInformationalPageGraph, BASE_URL } from '@/lib/seo';
import { PrivateServiceNotice } from '@/components/services/private-service-notice';
import { HowToObtainBox } from '@/components/services/how-to-obtain-box';

// Informational guide (no ordering): certificat de integritate is in
// DISCONTINUED_SERVICE_SLUGS (src/lib/services/discontinued.ts). The page does
// not read the `services` row, so it renders whatever the DB says.
// URL path keeps the WP-parity slug: indexed URL + backlinks.
const PAGE_PATH = '/servicii/certificat-de-integritate-comportamentala/';
const TITLE = 'Certificat de integritate comportamentală: ce este, cum îl obții';
const DESCRIPTION =
  'Certificatul de integritate comportamentală (Legea 118/2019) îl eliberează Poliția Română, ' +
  'gratuit, la ghișeu sau pe hub.mai.gov.ro. Cine îl cere, cât e valabil, diferența față de cazier.';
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
  about: 'Certificat de integritate comportamentală',
  datePublished: DATE_PUBLISHED,
  dateModified: DATE_MODIFIED,
  breadcrumb: [
    { name: 'Acasă', url: `${BASE_URL}/` },
    { name: 'Servicii', url: `${BASE_URL}/servicii/` },
    { name: 'Certificat de Integritate Comportamentală', url: `${BASE_URL}${PAGE_PATH}` },
  ],
});

export default function CertificatIntegritatePage() {
  // Targets the "cand ai nevoie de certificat de integritate comportamentala" cluster
  const useCases = [
    {
      icon: GraduationCap,
      title: 'Lucru cu minori',
      items: ['Școli și grădinițe', 'Creșe', 'Programe after-school'],
    },
    {
      icon: Baby,
      title: 'Sport & cluburi copii',
      items: ['Antrenori', 'Cluburi sportive', 'Tabere pentru copii'],
    },
    {
      icon: HeartHandshake,
      title: 'Voluntariat',
      items: ['ONG-uri cu minori', 'Programe educaționale', 'Activități sociale'],
    },
    {
      icon: Stethoscope,
      title: 'Medii sensibile',
      items: ['Personal medical', 'Asistență socială', 'Îngrijire persoane vulnerabile'],
    },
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
              <span className="text-white font-medium">Certificat de Integritate Comportamentală</span>
            </nav>

            <div className="flex flex-col-reverse lg:flex-row lg:justify-between gap-8 lg:gap-12">
              <div className="flex-1 max-w-[700px]">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-primary-500 text-secondary-900 font-bold px-3 py-1">
                    <Scale className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
                    Juridice
                  </Badge>
                  <Badge variant="outline" className="text-white/80 border-white/30 px-3 py-1">
                    <Landmark className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
                    IGPR / Poliție
                  </Badge>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
                  Certificat de Integritate Comportamentală{' '}
                  <span className="block text-primary-500">Ghid complet</span>
                </h1>

                <p className="text-lg sm:text-xl text-white/85 leading-relaxed mb-6">
                  Ce atestă certificatul introdus prin Legea 118/2019, cine îl cere, cum îl obții de la Poliția
                  Română și cât timp e valabil.
                </p>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20 mb-6">
                  <p className="text-white/90 leading-relaxed text-sm sm:text-base">
                    <strong className="text-primary-500">Certificatul de Integritate Comportamentală</strong> îl
                    eliberează Poliția Română (IGPR), fără taxă:
                  </p>
                  <ul className="mt-3 space-y-1.5 text-white/85 text-sm">
                    {[
                      'La ghișeul Poliției, cu actul de identitate',
                      'Online, pe hub.mai.gov.ro, dacă ai cont',
                      'Cerut la angajarea în lucrul cu minori',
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
                  documentName="certificatul de integritate"
                  issuer="Poliția Română (IGPR)"
                  methods={[
                    {
                      title: 'La ghișeul Poliției (IPJ)',
                      description: 'Fără taxă. Certificatul se eliberează pe hârtie, la ghișeu.',
                    },
                    {
                      title: 'Online, pe hub.mai.gov.ro',
                      description: 'Dacă ai cont pe platformă și mijloacele de autentificare cerute.',
                    },
                    {
                      title: 'Prin împuternicit',
                      description: 'Cererea poate fi depusă și de altă persoană, pe bază de împuternicire.',
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        <PrivateServiceNotice
          informational
          institutionLabel="gratuit, la ghișeul IPJ sau online pe hub.mai.gov.ro"
          institutionUrl="https://hub.mai.gov.ro"
        />

        {/* SEO Intro */}
        <section className="py-12 lg:py-16 bg-neutral-50">
          <div className="container mx-auto px-4 max-w-[820px]">
            <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-5">
              Ce este Certificatul de Integritate Comportamentală
            </h2>
            <div className="space-y-4 text-neutral-700 leading-relaxed">
              <p>
                <strong>Certificatul de integritate comportamentala</strong> este documentul eliberat de
                Inspectoratul General al Poliției Române (<strong>IGPR</strong>), introdus prin
                <strong> Legea 118/2019</strong>. El atestă faptul că persoana <strong>nu a fost condamnată sau
                sancționată</strong> pentru infracțiuni săvârșite asupra unor categorii de persoane vulnerabile,
                în special <strong>minori</strong>. Documentul este cerut tot mai des la angajarea în roluri care
                presupun contact direct cu copiii sau cu persoane aflate în situații de risc.
              </p>
              <p>
                <strong>Eliberarea certificatului de integritate comportamentală</strong> se face la Poliție:
                personal, la ghișeu, sau online, pe <strong>hub.mai.gov.ro</strong>, dacă ai cont și mijloacele de
                autentificare cerute. Cererea poate fi depusă și de un împuternicit.
              </p>
              <div className="rounded-2xl border border-neutral-200 bg-white p-6">
                <h3 className="font-bold text-secondary-900 mb-2">
                  Cât costă certificatul de integritate comportamentală? Este gratuit?
                </h3>
                {/* Taxă (verificat 02.11.2026): pagina IGPR pentru certificatul de integritate nu prevede nicio taxă https://politiaromana.ro/ro/utile/documente-eliberari-acte/obtinerea-certificatului-de-cazier-judiciar-de-integritate-comportamentala/obtinerea-certificatului-de-integritate-comportamentala1 ; Legea nr. 1/2017 art. VI a abrogat taxele extrajudiciare de timbru (Legea 117/1999) https://legislatie.just.ro/Public/DetaliiDocument/185507 . Nu plătim IGPR nimic pe aceste comenzi (fără taxa_institutie în supplier_tariffs). */}
                <p className="text-sm text-neutral-700 leading-relaxed">
                  Mulți caută „certificat de integritate comportamentala online gratuit”. La ghișeul Poliției nu se
                  plătește taxă: pagina IGPR nu prevede niciuna, iar taxele extrajudiciare de timbru au fost abrogate
                  din februarie 2017.
                </p>
                <p className="text-sm text-neutral-700 leading-relaxed mt-3">
                  <Link
                    href="/ghid-complet-certificat-de-integritate-comportamentala/"
                    className="text-primary-600 font-semibold hover:text-primary-700"
                  >
                    Vezi ghidul complet despre certificatul de integritate comportamentală
                  </Link>
                  .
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
                Când Ai Nevoie de Certificat de Integritate Comportamentală?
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
          </div>
        </section>

        {/* Difference vs cazier judiciar + validity — neutral-50 so the white
            Specimen section above alternates cleanly; inner cards → bg-white. */}
        <section className="py-12 lg:py-20 bg-neutral-50">
          <div className="container mx-auto px-4 max-w-[900px]">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-neutral-200 bg-white p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Scale className="w-5 h-5 text-primary-600" aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-bold text-secondary-900">Diferența față de cazierul judiciar</h2>
                </div>
                <p className="text-sm text-neutral-700 leading-relaxed mb-3">
                  Certificatul de integritate comportamentală <strong>nu este același lucru</strong> cu cazierul
                  judiciar. Cazierul judiciar prezintă toate condamnările penale ale unei persoane, în timp ce
                  acest certificat are un <strong>scop mult mai restrâns</strong>: atestă strict că persoana nu a
                  fost sancționată pentru infracțiuni împotriva minorilor sau a altor categorii vulnerabile.
                </p>
                <p className="text-sm text-neutral-700 leading-relaxed mb-3">
                  Vrei comparația detaliată?{' '}
                  <Link href="/cazier-judiciar-vs-certificat-integritate-comportamentala/" className="text-primary-600 font-semibold hover:text-primary-700">
                    cazier judiciar vs. certificat de integritate comportamentală
                  </Link>
                  .
                </p>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  Ai nevoie și de cazierul judiciar? Vezi{' '}
                  <Link href="/servicii/cazier-judiciar-online/" className="text-primary-600 font-semibold hover:text-primary-700">
                    ce este cazierul judiciar și cum îl obții
                  </Link>
                  .
                </p>
              </div>
              <div className="rounded-2xl border border-neutral-200 p-6 bg-white">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-primary-600" aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-bold text-secondary-900">Cât este valabil</h2>
                </div>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  Certificatul de integritate comportamentală este valabil, de regulă, <strong>aproximativ 6
                  luni</strong> de la data eliberării. În practică, valabilitatea efectivă depinde de cerințele
                  instituției sau ale angajatorului care îl solicită — unii acceptă doar un certificat emis recent.
                  Îți recomandăm să verifici termenul cerut înainte de a depune dosarul.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Denumiri + oraș — white, keeps the pre-FAQ section bg-white */}
        <section className="py-12 lg:py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[900px]">
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 lg:p-8">
              <h2 className="text-xl font-bold text-secondary-900 mb-4">
                Certificat sau adeverință de integritate comportamentală?
              </h2>
              <p className="text-sm text-neutral-700 leading-relaxed">
                Unele instituții sau angajatori folosesc denumirea de{' '}
                <strong>„adeverință de integritate comportamentală”</strong> — este vorba despre <strong>același
                document</strong> emis de IGPR conform Legii 118/2019. Cererea online, pe hub.mai.gov.ro, se poate
                face din orice localitate.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <ServiceFAQ
          title="Întrebări Frecvente — Certificat de Integritate Comportamentală"
          faqs={[
            { q: 'Ce este certificatul de integritate comportamentală?', a: 'Este documentul eliberat de IGPR (Poliția Română) care atestă că persoana nu a fost sancționată pentru infracțiuni împotriva unor categorii vulnerabile, în special minori. A fost introdus prin Legea 118/2019.' },
            { q: 'Care este diferența față de cazierul judiciar?', a: 'Nu sunt același document. Cazierul judiciar arată toate condamnările penale, pe când certificatul de integritate comportamentală are un scop mult mai restrâns — atestă strict lipsa sancțiunilor pentru infracțiuni asupra minorilor și a persoanelor vulnerabile.' },
            { q: 'Când este obligatoriu?', a: 'Conform Legii 118/2019, este cerut la angajarea în roluri care presupun contact direct cu minori sau cu persoane vulnerabile: școli, creșe, after-school, cluburi sportive de copii, voluntariat și medii sensibile precum cel medical sau social.' },
            { q: 'Cât este valabil certificatul?', a: 'De regulă aproximativ 6 luni de la eliberare, însă valabilitatea efectivă depinde de cerințele instituției sau angajatorului care îl solicită. Verifică termenul cerut înainte de depunere.' },
            { q: 'Pot obține certificatul de integritate comportamentală online, fără să merg la Poliție?', a: 'Da, pe hub.mai.gov.ro, dacă ai cont pe platformă și mijloacele de autentificare cerute. Altfel, cererea se depune la ghișeul Poliției, personal sau prin împuternicit.' },
            // Taxă (verificat 02.11.2026): pagina IGPR pentru certificatul de integritate nu prevede nicio taxă https://politiaromana.ro/ro/utile/documente-eliberari-acte/obtinerea-certificatului-de-cazier-judiciar-de-integritate-comportamentala/obtinerea-certificatului-de-integritate-comportamentala1 ; Legea nr. 1/2017 art. VI a abrogat taxele extrajudiciare de timbru (Legea 117/1999) https://legislatie.just.ro/Public/DetaliiDocument/185507 . Nu plătim IGPR nimic pe aceste comenzi (fără taxa_institutie în supplier_tariffs).
            { q: 'Certificatul de integritate comportamentală este gratuit?', a: 'Da. La ghișeul Poliției nu se plătește taxă: pagina IGPR nu prevede niciuna, iar taxele extrajudiciare de timbru au fost abrogate din februarie 2017.' },
            { q: '„Adeverința de integritate comportamentală” este același lucru cu certificatul?', a: 'Da. Unele instituții folosesc denumirea de adeverință, dar se referă la același document emis de IGPR conform Legii 118/2019.' },
            { q: 'Certificatul vine pe email sau pe hârtie?', a: 'La ghișeu, Poliția Română eliberează certificatul pe hârtie.' },
          ]}
        />
      </main>

      <Footer />
    </>
  );
}
