import Link from 'next/link';
import { buildPageMetadata, buildInformationalPageGraph, BASE_URL } from '@/lib/seo';
import { Badge } from '@/components/ui/badge';
import {
  Shield,
  CheckCircle,
  ChevronRight,
  User,
  Scale,
  Briefcase,
  Plane,
  Baby,
  Gavel,
} from 'lucide-react';
import { Footer } from '@/components/home/footer';
import { ServiceFAQ } from '@/components/services/service-faq';
import { PrivateServiceNotice } from '@/components/services/private-service-notice';
import { HowToObtainBox } from '@/components/services/how-to-obtain-box';

// Informational guide (no ordering): cazier judiciar PF is in
// DISCONTINUED_SERVICE_SLUGS (src/lib/services/discontinued.ts). The page does
// not read the `services` row, so it renders whatever the DB says.
// URL path is nested under the hub, NOT the DB slug.
const PAGE_PATH = '/servicii/cazier-judiciar-online/persoana-fizica/';
const TITLE = 'Cazier judiciar persoană fizică: cum îl obții, acte necesare, valabilitate';
const DESCRIPTION =
  'Cazierul judiciar pentru persoană fizică îl eliberează Poliția Română, gratuit: la ghișeul ' +
  'IPJ sau online pe hub.mai.gov.ro. Ce arată, ce acte îți trebuie, cât e valabil și când se cere.';
const DATE_PUBLISHED = '2026-04-16';
const DATE_MODIFIED = '2026-12-07';

// Hand-tuned SEO metadata (hub pattern) — differentiated from hub + PJ to avoid
// internal cannibalization. PF owns "cazier judiciar persoană fizică" long-tail.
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
  about: 'Cazier judiciar persoană fizică',
  datePublished: DATE_PUBLISHED,
  dateModified: DATE_MODIFIED,
  breadcrumb: [
    { name: 'Acasă', url: `${BASE_URL}/` },
    { name: 'Servicii', url: `${BASE_URL}/servicii/` },
    { name: 'Cazier Judiciar Online', url: `${BASE_URL}/servicii/cazier-judiciar-online/` },
    { name: 'Persoană Fizică', url: `${BASE_URL}${PAGE_PATH}` },
  ],
});

export default function CazierJudiciarPFPage() {
  // Use cases for Cazier Judiciar PF
  const useCases = [
    {
      icon: Briefcase,
      title: 'Angajare',
      items: ['Sector public', 'Sector privat', 'Promovare profesională'],
    },
    {
      icon: Plane,
      title: 'Emigrare',
      items: ['Viză de muncă', 'Rezidență permanentă', 'Cetățenie străină'],
    },
    {
      icon: Baby,
      title: 'Familie',
      items: ['Adopție', 'Tutelă', 'Custodie copii'],
    },
    {
      icon: Gavel,
      title: 'Proceduri Legale',
      items: ['Permis port-armă', 'Notariat', 'Instanțe judecătorești'],
    },
  ];

  return (
    <>
      {/* JSON-LD Structured Data — full @graph */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      <main id="main-content" className="min-h-screen bg-neutral-50 -mt-16 lg:-mt-[112px]">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-secondary-900 to-[#0C1A2F] pt-24 lg:pt-36 pb-16 lg:pb-24">
          {/* Background pattern */}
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
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-white/60 mb-8 flex-wrap">
              <Link href="/" className="hover:text-primary-500 transition-colors">
                Acasă
              </Link>
              <ChevronRight className="h-4 w-4" />
              <Link href="/#servicii" className="hover:text-primary-500 transition-colors">
                Servicii
              </Link>
              <ChevronRight className="h-4 w-4" />
              <Link href="/servicii/cazier-judiciar-online" className="hover:text-primary-500 transition-colors">
                Cazier Judiciar
              </Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-white font-medium">Persoană Fizică</span>
            </nav>

            <div className="flex flex-col-reverse lg:flex-row lg:justify-between gap-8 lg:gap-12">
              {/* Left Content */}
              <div className="flex-1 max-w-[700px]">
                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-primary-500 text-secondary-900 font-bold px-3 py-1">
                    <User className="h-3.5 w-3.5 mr-1" />
                    Persoană Fizică
                  </Badge>
                  <Badge variant="outline" className="text-white/80 border-white/30 px-3 py-1">
                    <Scale className="h-3.5 w-3.5 mr-1" />
                    Juridice
                  </Badge>
                </div>

                {/* H1 */}
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
                  Cazier Judiciar Online{' '}
                  <span className="block text-primary-500">Persoană Fizică</span>
                </h1>

                <p className="text-lg sm:text-xl text-white/85 leading-relaxed mb-6">
                  Ce arată cazierul judiciar al unei persoane fizice, cum îl obții de la Poliția Română, ce
                  acte îți trebuie și cât timp e valabil.
                </p>

                {/* SEO Content Box */}
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20 mb-6">
                  <p className="text-white/90 leading-relaxed text-sm sm:text-base">
                    <strong className="text-primary-500">Cazierul Judiciar</strong> este documentul
                    care atestă dacă ai sau nu antecedente penale. Îl eliberează Poliția Română, gratuit:
                  </p>
                  <ul className="mt-3 space-y-1.5 text-white/85 text-sm">
                    {[
                      'Personal, la orice secție de poliție sau ghișeu IPJ',
                      'Online, cu semnătură electronică, pe hub.mai.gov.ro',
                      'Ai nevoie de actul de identitate, CNP-ul și prenumele părinților',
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
                  documentName="cazierul judiciar"
                  issuer="Poliția Română (IGPR)"
                  methods={[
                    {
                      title: 'La ghișeul poliției',
                      description: 'Gratuit, personal, la orice secție de poliție sau ghișeu IPJ, cu actul de identitate.',
                    },
                    {
                      title: 'Online, pe hub.mai.gov.ro',
                      description: 'Gratuit, dacă ai semnătură electronică. Cererea se face din portalul MAI.',
                    },
                    {
                      title: 'Prin împuternicit',
                      description: 'Cererea poate fi depusă și de altă persoană, pe bază de împuternicire; util dacă ești în străinătate.',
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

        {/* SEO Intro Content — targets "cazier judiciar persoană fizică" + "gratuit" intent */}
        <section className="py-12 lg:py-16 bg-neutral-50">
          <div className="container mx-auto px-4 max-w-[820px]">
            <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-5">
              Cazier Judiciar pentru Persoană Fizică — ce este și de unde se obține
            </h2>
            <div className="space-y-4 text-neutral-700 leading-relaxed">
              <p>
                <strong>Cazierul judiciar pentru persoană fizică</strong> este documentul emis de
                Inspectoratul General al Poliției Române (conform Legii 290/2004) care atestă dacă o persoană
                are sau nu antecedente penale. Este cerut frecvent la angajare în România și în străinătate,
                pentru obținerea unei vize de muncă, pentru adopție, tutelă, permis de port-armă sau alte
                proceduri legale.
              </p>
              <p>
                Cererea pentru <strong>cazierul judiciar al unei persoane fizice</strong> se depune la Poliția
                Română: personal, la ghișeu, sau online, cu semnătură electronică. Ai nevoie de actul de
                identitate, de CNP, de adresa completă și de prenumele părinților, care apar și pe certificat.
              </p>
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
                <h3 className="font-bold text-secondary-900 mb-2">
                  Cazier judiciar gratuit: la ghișeu sau online
                </h3>
                <p className="text-sm text-neutral-700">
                  Cazierul judiciar se poate obține <strong>gratuit</strong> personal, la orice secție de poliție,
                  sau cu semnătură electronică prin portalul <em>hub.mai.gov.ro</em>. La ghișeu ții cont de
                  program și de deplasare; pentru cei din diaspora, varianta la îndemână este cererea online,
                  cu semnătură electronică, sau prin împuternicit.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-12 lg:py-20 bg-neutral-50">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="text-center mb-10">
              <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 text-sm font-semibold rounded-full mb-4">
                Cazuri de utilizare
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-3">
                Când Ai Nevoie de Cazier Judiciar?
              </h2>
              <p className="text-neutral-600 max-w-2xl mx-auto">
                Documentul este solicitat în numeroase situații

              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {useCases.map((useCase, index) => (
                <div key={index} className="bg-white rounded-2xl p-5 border border-neutral-200 hover:border-primary-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center mb-4">
                    <useCase.icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-bold text-secondary-900 mb-3">{useCase.title}</h3>
                  <div className="space-y-2">
                    {useCase.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-neutral-700">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Required Documents */}
        <section className="py-12 lg:py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1280px]">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-3">
                Documente Necesare
              </h2>
              <p className="text-neutral-600 max-w-xl mx-auto">
                Ce îți trebuie pentru cererea de cazier judiciar
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto mb-8">
              {[
                'Act de identitate valabil',
                'CNP și adresa completă',
                'Prenumele mamei și al tatălui',
                'Împuternicire, dacă cererea o depune altă persoană',
              ].map((doc, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-5 bg-neutral-50 rounded-xl border border-neutral-200 hover:border-green-200 hover:bg-green-50/50 transition-all"
                >
                  <div className="w-11 h-11 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <span className="text-secondary-900 font-medium">{doc}</span>
                </div>
              ))}
            </div>

            <div className="p-6 bg-primary-50 rounded-2xl border border-primary-200 max-w-3xl mx-auto">
              <h3 className="font-bold text-secondary-900 mb-2 flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary-600" />
                Important pentru cetățeni străini
              </h3>
              <p className="text-sm text-secondary-700 leading-relaxed">
                Cetățenii europeni și non-UE pot solicita cazier judiciar cu documente suplimentare:
                permis de rezidență și certificat de înregistrare. Timpul de procesare poate fi mai lung.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <ServiceFAQ
          title="Întrebări Frecvente - Cazier Judiciar Persoană Fizică"
          faqs={[
            {
              q: 'Ce este Cazierul Judiciar?',
              a: 'Cazierul Judiciar este un document emis de Poliția Română care atestă dacă o persoană are sau nu antecedente penale. Arată condamnările definitive.',
            },
            {
              q: 'Care e diferența dintre Cazier Judiciar și Cazier Fiscal?',
              a: 'Cazierul judiciar arată antecedentele penale și îl eliberează Poliția. Cazierul fiscal arată faptele sancționate de legile fiscale și îl eliberează ANAF. Sunt documente complet diferite.',
            },
            {
              q: 'De ce se cer datele părinților?',
              a: 'Poliția Română cere prenumele mamei și tatălui pentru identificare corectă. Aceste date apar și pe cazierul judiciar emis.',
            },
            {
              q: 'Cât timp este valabil Cazierul Judiciar?',
              a: 'În general 6 luni, dar depinde de instituția care îl solicită. Unele cer cazier emis în ultimele 30 de zile.',
            },
            {
              q: 'Cazierul judiciar este gratuit?',
              a: 'Da. Poliția Română eliberează cazierul judiciar gratuit, la ghișeu sau online, pe hub.mai.gov.ro, cu semnătură electronică.',
            },
            {
              q: 'Pot cere cazier pentru altcineva?',
              a: 'Cazierul judiciar privește doar titularul. Cererea o poate depune însă și altă persoană, pe bază de împuternicire.',
            },
            {
              q: 'Ce se întâmplă dacă am antecedente penale?',
              a: 'Cazierul va arăta condamnările definitive. Documentul se emite oricum - reflectă situația reală din baza de date a Poliției.',
            },
          ]}
        />
      </main>

      <Footer />
    </>
  );
}
