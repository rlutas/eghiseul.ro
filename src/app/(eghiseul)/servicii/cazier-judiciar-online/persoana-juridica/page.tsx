import Link from 'next/link';
import { buildPageMetadata, buildInformationalPageGraph, BASE_URL } from '@/lib/seo';
import { Badge } from '@/components/ui/badge';
import {
  CheckCircle,
  ChevronRight,
  Building2,
  Scale,
  Briefcase,
  FileCheck,
  Handshake,
  Euro,
  AlertTriangle,
} from 'lucide-react';
import { Footer } from '@/components/home/footer';
import { ServiceFAQ } from '@/components/services/service-faq';
import { PrivateServiceNotice } from '@/components/services/private-service-notice';
import { HowToObtainBox } from '@/components/services/how-to-obtain-box';

// Informational guide (no ordering): cazier judiciar PJ is in
// DISCONTINUED_SERVICE_SLUGS (src/lib/services/discontinued.ts). The page does
// not read the `services` row, so it renders whatever the DB says.
// URL path is nested under the hub, NOT the DB slug.
const PAGE_PATH = '/servicii/cazier-judiciar-online/persoana-juridica/';
const TITLE = 'Cazier judiciar firmă (persoană juridică): cum îl obții, cine îl cere';
const DESCRIPTION =
  'Cazierul judiciar pentru firmă (persoană juridică) îl eliberează Poliția Română. Când se cere ' +
  '(licitații SEAP, contracte cu statul, fonduri europene), cine depune cererea și ce acte îți trebuie.';
const DATE_PUBLISHED = '2026-04-16';
const DATE_MODIFIED = '2026-12-07';

// Hand-tuned SEO metadata (hub pattern) — differentiated from hub + PF to avoid
// internal cannibalization. PJ owns "cazier judiciar firmă / persoană juridică" long-tail.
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
  about: 'Cazier judiciar persoană juridică',
  datePublished: DATE_PUBLISHED,
  dateModified: DATE_MODIFIED,
  breadcrumb: [
    { name: 'Acasă', url: `${BASE_URL}/` },
    { name: 'Servicii', url: `${BASE_URL}/servicii/` },
    { name: 'Cazier Judiciar Online', url: `${BASE_URL}/servicii/cazier-judiciar-online/` },
    { name: 'Persoană Juridică', url: `${BASE_URL}${PAGE_PATH}` },
  ],
});

export default function CazierJudiciarPJPage() {
  // Use cases for Cazier Judiciar PJ
  const useCases = [
    {
      icon: FileCheck,
      title: 'Licitații Publice',
      items: ['Achiziții publice SEAP', 'Licitații locale', 'Contracte cadru'],
    },
    {
      icon: Handshake,
      title: 'Contracte cu Statul',
      items: ['Instituții publice', 'Ministere', 'Administrație locală'],
    },
    {
      icon: Euro,
      title: 'Fonduri Europene',
      items: ['PNRR', 'Fonduri structurale', 'Programul IMM'],
    },
    {
      icon: Briefcase,
      title: 'Parteneriate',
      items: ['Due diligence', 'Joint ventures', 'Fuziuni/Achiziții'],
    },
  ];

  // Company types supported
  const companyTypes = [
    { code: 'SRL', name: 'Societate cu Răspundere Limitată' },
    { code: 'SA', name: 'Societate pe Acțiuni' },
    { code: 'SCS', name: 'Societate în Comandită Simplă' },
    { code: 'SNC', name: 'Societate în Nume Colectiv' },
    { code: 'PFA', name: 'Persoană Fizică Autorizată', note: 'Se eliberează pe persoana fizică' },
    { code: 'II', name: 'Întreprindere Individuală', note: 'Se eliberează pe persoana fizică' },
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
              <span className="text-white font-medium">Persoană Juridică</span>
            </nav>

            <div className="flex flex-col-reverse lg:flex-row lg:justify-between gap-8 lg:gap-12">
              {/* Left Content */}
              <div className="flex-1 max-w-[700px]">
                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-blue-500 text-white font-bold px-3 py-1">
                    <Building2 className="h-3.5 w-3.5 mr-1" />
                    Persoană Juridică
                  </Badge>
                  <Badge variant="outline" className="text-white/80 border-white/30 px-3 py-1">
                    <Scale className="h-3.5 w-3.5 mr-1" />
                    Juridice
                  </Badge>
                </div>

                {/* H1 */}
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
                  Cazier Judiciar Online{' '}
                  <span className="block text-blue-400">Persoană Juridică / Firmă</span>
                </h1>

                <p className="text-lg sm:text-xl text-white/85 leading-relaxed mb-6">
                  Ce atestă cazierul judiciar al unei firme, când îl cer autoritățile contractante, cine depune
                  cererea la Poliția Română și ce informații îți trebuie.
                </p>

                {/* SEO Content Box */}
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20 mb-6">
                  <p className="text-white/90 leading-relaxed text-sm sm:text-base">
                    <strong className="text-blue-400">Cazierul Judiciar pentru Firmă</strong> atestă dacă
                    persoana juridică are sau nu antecedente penale. Îl eliberează Poliția Română, pe baza:
                  </p>
                  <ul className="mt-3 space-y-1.5 text-white/85 text-sm">
                    {[
                      'CUI-ului și datelor firmei din registrul comerțului (ONRC)',
                      'Cererii reprezentantului legal sau a unui împuternicit',
                      'Actului de identitate al celui care depune cererea',
                    ].map((step) => (
                      <li key={step} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-blue-400 flex-shrink-0" aria-hidden="true" />
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:w-[360px] flex-shrink-0 lg:self-center">
                <HowToObtainBox
                  documentName="cazierul judiciar al firmei"
                  issuer="Poliția Română (IGPR)"
                  methods={[
                    {
                      title: 'Reprezentantul legal, la ghișeu',
                      description: 'Administratorul firmei depune cererea la ghișeul IPJ, cu CUI-ul societății și actul de identitate.',
                    },
                    {
                      title: 'Online, pe hub.mai.gov.ro',
                      description: 'Cererea se poate face și din portalul MAI, cu semnătură electronică.',
                    },
                    {
                      title: 'Prin împuternicit',
                      description: 'O altă persoană poate depune cererea pentru firmă, cu delegație notarială.',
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

        {/* SEO Intro Content — targets "cazier judiciar firmă / persoană juridică" + SEAP */}
        <section className="py-12 lg:py-16 bg-neutral-50">
          <div className="container mx-auto px-4 max-w-[820px]">
            <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-5">
              Cazier Judiciar pentru Firmă (Persoană Juridică) — ce este și cine îl cere
            </h2>
            <div className="space-y-4 text-neutral-700 leading-relaxed">
              <p>
                <strong>Cazierul judiciar pentru persoană juridică</strong> este documentul emis de
                Inspectoratul General al Poliției Române care atestă că o firmă nu are antecedente penale. Este
                solicitat cel mai des la <strong>licitații publice în SEAP</strong>, la încheierea de contracte cu
                instituții ale statului, în procese de due diligence, fuziuni și achiziții, precum și la accesarea
                de fonduri europene (PNRR, fonduri structurale).
              </p>
              <p>
                Cererea pentru <strong>cazierul judiciar al firmei</strong> o depune reprezentantul legal al
                societății (administratorul) sau o persoană împuternicită. Se identifică firma prin CUI, iar
                datele ei sunt cele din registrul comerțului (ONRC). Cazierul se eliberează pentru SRL, SA, SCS,
                SNC și alte forme juridice.
              </p>
              <div className="rounded-2xl border border-neutral-200 bg-white p-5">
                <h3 className="font-bold text-secondary-900 mb-2">
                  Atenție: PFA, II și ÎF nu sunt persoane juridice
                </h3>
                <p className="text-sm text-neutral-700">
                  Pentru Persoană Fizică Autorizată (PFA), Întreprindere Individuală (II) și Întreprindere Familială
                  (ÎF), cazierul judiciar se eliberează pe numele <strong>persoanei fizice titulare</strong>, nu pe
                  entitate. Vezi ghidul pentru{' '}
                  <Link href="/servicii/cazier-judiciar-online/persoana-fizica/" className="text-blue-600 underline font-semibold">
                    cazier judiciar persoană fizică
                  </Link>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Company Types */}
        <section className="py-12 lg:py-16 bg-white">
          <div className="container mx-auto px-4 max-w-[1200px]">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-3">
                Tipuri de Entități Acceptate
              </h2>
              <p className="text-neutral-600 max-w-xl mx-auto">
                Cazierul judiciar pentru persoane juridice se eliberează pentru aceste tipuri de firme

              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {companyTypes.map((type) => (
                <div key={type.code} className="bg-neutral-50 rounded-xl p-4 border border-neutral-200 text-center hover:border-blue-300 transition-colors">
                  <p className="text-xl font-black text-secondary-900 mb-1">{type.code}</p>
                  <p className="text-xs text-neutral-600">{type.name}</p>
                  {type.note && (
                    <p className="text-[10px] text-orange-600 mt-2 flex items-start gap-1">
                      <AlertTriangle className="w-3 h-3 flex-shrink-0 mt-0.5" />
                      {type.note}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Warning for PFA/II/IF */}
            <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-200 flex items-start gap-3 max-w-2xl mx-auto">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-amber-800 text-sm">Important pentru PFA, II, IF</p>
                <p className="text-amber-700 text-sm">
                  Pentru Persoană Fizică Autorizată, Întreprindere Individuală și Întreprindere Familială,
                  cazierul se eliberează pe numele persoanei fizice titulare. Detalii în ghidul pentru{' '}
                  <Link href="/servicii/cazier-judiciar-online/persoana-fizica/" className="underline font-semibold">
                    Persoană Fizică
                  </Link>.

                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-12 lg:py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="text-center mb-10">
              <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full mb-4">
                Cazuri de utilizare
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-3">
                Când Ai Nevoie de Cazier Judiciar pentru Firmă?
              </h2>
              <p className="text-neutral-600 max-w-2xl mx-auto">
                Documentul este solicitat în numeroase situații de business
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {useCases.map((useCase, index) => (
                <div key={index} className="bg-neutral-50 rounded-2xl p-5 border border-neutral-200 hover:border-blue-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center mb-4">
                    <useCase.icon className="w-6 h-6 text-blue-600" />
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
                Ce Ai Nevoie
              </h2>
              <p className="text-neutral-600 max-w-xl mx-auto">
                Informațiile cerute pentru cazierul judiciar al unei firme
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto mb-8">
              {[
                'CUI-ul firmei (Cod Unic de Identificare)',
                'Date reprezentant legal (CNP, adresă)',
                'Carte identitate reprezentant',
                'Delegație notarială, dacă depune un împuternicit',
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
          </div>
        </section>

        {/* FAQ Section */}
        <ServiceFAQ
          title="Întrebări Frecvente - Cazier Judiciar Firmă"
          faqs={[
            {
              q: 'Ce este Cazierul Judiciar pentru Persoană Juridică?',
              a: 'Este un document care atestă că firma (persoana juridică) nu are antecedente penale. Se emite de Poliția Română.',
            },
            {
              q: 'Ce firmă poate solicita cazier judiciar?',
              a: 'SRL, SA, SCS, SNC și alte forme juridice. PFA, II și IF primesc cazier pe persoana fizică titulară.',
            },
            {
              q: 'Cine poate solicita cazierul pentru firmă?',
              a: 'Reprezentantul legal al firmei (administratorul) sau o persoană împuternicită cu delegație notarială.',
            },
            {
              q: 'Unde se depune cererea?',
              a: 'La Poliția Română: la ghișeul IPJ sau online, pe hub.mai.gov.ro, cu semnătură electronică.',
            },
            {
              q: 'Ce se întâmplă dacă firma are antecedente?',
              a: 'Cazierul va arăta condamnările definitive ale persoanei juridice. Documentul se emite oricum.',
            },
            {
              q: 'Este valabil pentru licitații SEAP?',
              a: 'Da, cazierul judiciar pentru PJ este acceptat pentru licitații publice, fonduri europene și contracte cu statul.',
            },
          ]}
        />
      </main>

      <Footer />
    </>
  );
}
