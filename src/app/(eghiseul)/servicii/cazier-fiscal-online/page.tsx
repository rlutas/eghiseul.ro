import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import {
  CheckCircle,
  ChevronRight,
  Landmark,
  Building2,
  Users,
  Trash2,
  Gavel,
  Receipt,
  CalendarClock,
} from 'lucide-react';
import { Footer } from '@/components/home/footer';
import { ServiceFAQ } from '@/components/services/service-faq';
import { buildPageMetadata, buildInformationalPageGraph, BASE_URL } from '@/lib/seo';
import { ServiceAnswerBlock } from '@/components/services/service-answer-block';
import { PrivateServiceNotice } from '@/components/services/private-service-notice';
import { HowToObtainBox } from '@/components/services/how-to-obtain-box';

// Informational guide (no ordering): cazier fiscal is in
// DISCONTINUED_SERVICE_SLUGS (src/lib/services/discontinued.ts). The page does
// not read the `services` row, so it renders whatever the DB says.
// URL path keeps the WP slug (cazier-fiscal-ONLINE): indexed URL + backlinks.
const PAGE_PATH = '/servicii/cazier-fiscal-online/';
const TITLE = 'Cazier fiscal persoană fizică: cum îl obții de la ANAF, valabilitate';
const DESCRIPTION =
  'Cazierul fiscal îl eliberează ANAF, gratuit, la ghișeu sau din SPV. Ce arată (fapte ' +
  'sancționate, nu datorii), cum îl obții, cât e valabil (30 de zile) și cine îl cere.';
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
  about: 'Cazier fiscal',
  datePublished: DATE_PUBLISHED,
  dateModified: DATE_MODIFIED,
  breadcrumb: [
    { name: 'Acasă', url: `${BASE_URL}/` },
    { name: 'Servicii', url: `${BASE_URL}/servicii/` },
    { name: 'Cazier Fiscal', url: `${BASE_URL}${PAGE_PATH}` },
  ],
});

export default function CazierFiscalOnlinePage() {
  // When you need a fiscal record — targets the "cazier fiscal" use-case cluster
  const useCases = [
    { icon: Building2, title: 'Înființare firmă / PFA', items: ['Constituire SRL', 'Înregistrare PFA / II', 'Dosar ONRC'] },
    { icon: Users, title: 'Asociat / administrator', items: ['Numire administrator', 'Cooptare asociat', 'Schimbare structură'] },
    { icon: Trash2, title: 'Radiere firmă', items: ['Dizolvare societate', 'Radiere PFA', 'Lichidare'] },
    { icon: Gavel, title: 'Licitații & contracte', items: ['Achiziții publice', 'Licitații SEAP', 'Contracte cu statul'] },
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
              <span className="text-white font-medium">Cazier Fiscal</span>
            </nav>

            <div className="flex flex-col-reverse lg:flex-row lg:justify-between gap-8 lg:gap-12">
              <div className="flex-1 max-w-[700px]">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-primary-500 text-secondary-900 font-bold px-3 py-1">
                    <Receipt className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
                    Fiscale
                  </Badge>
                  <Badge variant="outline" className="text-white/80 border-white/30 px-3 py-1">
                    <Landmark className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
                    ANAF
                  </Badge>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
                  Cazier Fiscal Online{' '}
                  <span className="block text-primary-500">Persoană Fizică</span>
                </h1>

                <p className="text-lg sm:text-xl text-white/85 leading-relaxed mb-6">
                  Ce arată cazierul fiscal, cum îl obții de la ANAF, la ghișeu sau din Spațiul Privat Virtual,
                  și cât timp e valabil.
                </p>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20 mb-6">
                  <p className="text-white/90 leading-relaxed text-sm sm:text-base">
                    <strong className="text-primary-500">Cazierul Fiscal</strong> arată dacă ai fapte
                    sancționate de legile fiscale înscrise la ANAF. Îl eliberează ANAF, gratuit:
                  </p>
                  <ul className="mt-3 space-y-1.5 text-white/85 text-sm">
                    {[
                      'La ghișeul ANAF, cu actul de identitate',
                      'Din Spațiul Privat Virtual (SPV), dacă ai cont',
                      'Valabil 30 de zile, pentru scopul cerut',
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
                  documentName="cazierul fiscal"
                  issuer="ANAF"
                  methods={[
                    {
                      title: 'La ghișeul ANAF',
                      description: 'Gratuit. Mergi cu actul de identitate; certificatul se eliberează pe hârtie, cu antetul ANAF.',
                    },
                    {
                      title: 'Online, din SPV',
                      description: 'Gratuit, dacă ai cont activ în Spațiul Privat Virtual. Primești certificatul semnat electronic de ANAF.',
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

        <ServiceAnswerBlock
          updated={DATE_MODIFIED}
          facts={[
            { label: 'Cine îl eliberează', value: 'ANAF' },
            { label: 'Cost la ANAF', value: 'Gratuit' },
            { label: 'Ce arată', value: 'Fapte sancționate, nu datorii' },
            { label: 'Valabil', value: '30 de zile, pentru scopul cerut' },
          ]}
        >
          Cazierul fiscal îl eliberează ANAF, gratuit la ghișeu sau din SPV dacă ai cont. Arată faptele sancționate de
          legislația fiscală, nu datoriile. Pentru o firmă se cere pe numele asociatului sau al administratorului.
        </ServiceAnswerBlock>

        <PrivateServiceNotice
          informational
          institutionLabel="la ANAF, la ghișeu sau prin SPV"
          institutionUrl="https://www.anaf.ro/"
        />

        {/* SEO Intro */}
        <section className="py-12 lg:py-16 bg-neutral-50">
          <div className="container mx-auto px-4 max-w-[820px]">
            <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-5">
              Ce este Cazierul Fiscal și de unde se obține
            </h2>
            <div className="space-y-4 text-neutral-700 leading-relaxed">
              <p>
                <strong>Cazierul fiscal</strong> (sau „certificat de cazier fiscal”) este documentul
                eliberat de <strong>ANAF</strong> care atestă că o persoană <strong>nu are înscrise fapte
                sancționate</strong> de legislația fiscală, contabilă, vamală sau de disciplină financiară.
                Atenție la o confuzie frecventă: cazierul arată <em>sancțiuni</em>, nu datorii — datoriile la
                buget se dovedesc cu certificatul de atestare fiscală, document separat. Cazierul fiscal este
                unul dintre cele mai cerute acte la <strong>înființarea unei firme</strong> sau la numirea ca
                asociat ori administrator. Am detaliat ce fapte se înscriu, când se radiază și cine îl cere în{' '}
                <Link href="/cazier-fiscal-fara-spv/">
                  ghidul despre cazierul fiscal al persoanei fizice
                </Link>
                .
              </p>
              <p>
                Cererea se depune la <strong>ANAF</strong>, personal sau prin împuternicit; ai nevoie de CNP și de
                un act de identitate. <strong>Certificatul de cazier fiscal</strong> se eliberează pe hârtie la
                ghișeu, iar din SPV îl primești în format electronic.
              </p>
              <div className="rounded-2xl border border-neutral-200 bg-white p-5">
                <h3 className="font-bold text-secondary-900 mb-2">
                  Cazier fiscal gratuit: prin SPV sau la ghișeu
                </h3>
                <p className="text-sm text-neutral-700">
                  {/* SPV (verificat 02.11.2026): OMFP 660/2017, Termeni și condiții SPV, art. 6 — persoanele fizice se identifică cu certificat calificat SAU cu utilizator + parolă + OTP; doar PJ și împuterniciții au nevoie de certificat calificat. https://static.anaf.ro/static/10/Anaf/termeni_conditii_spv.pdf ; cazierul fiscal se eliberează gratuit (AJFP Vrancea, https://static.anaf.ro/static/10/Galati/Vrancea/cazier-fiscal.pdf), deci fără „taxe ANAF incluse”. */}
                  Îți poți obține cazierul fiscal <strong>gratuit prin Spațiul Privat Virtual (SPV)</strong> al ANAF,
                  dacă ai un <strong>cont SPV activ</strong>. Fără cont SPV, cererea se depune la
                  <strong> ghișeul ANAF</strong>, tot gratuit, personal sau prin împuternicit.
                </p>
              </div>

              <div className="pt-2">
                <h3 className="text-xl font-bold text-secondary-900 mb-3">
                  Verificare cazier fiscal: cum îți afli situația la ANAF
                </h3>
                <p>
                  Mulți contribuabili caută o <strong>verificare a cazierului fiscal</strong> înainte de un dosar la
                  ONRC, la notar sau la bancă. În realitate nu există o „verificare” separată: singurul mod de
                  a afla dacă figurezi cu fapte înscrise este să <strong>soliciți certificatul de cazier
                  fiscal de la ANAF</strong>.
                </p>
                <p>
                  Poți face verificarea prin <strong>Spațiul Privat Virtual (SPV)</strong> al ANAF, dacă ai cont SPV,
                  sau la ghișeul ANAF. Certificatul arată exact ce conține cazierul tău fiscal la data emiterii.
                </p>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-5">
                <h3 className="font-bold text-secondary-900 mb-2">
                  Cazier fiscal vs. certificat de atestare fiscală
                </h3>
                <p className="text-sm text-neutral-700">
                  Sunt două documente diferite, ambele emise de <strong>ANAF</strong>.{' '}
                  <strong>Cazierul fiscal</strong> (numit și „certificat de cazier fiscal”) atestă că persoana nu
                  figurează cu fapte sancționate de legile fiscale — cel cerut,
                  de regulă, la <Link href="/servicii/certificat-constatator-online/" className="text-primary-600 underline underline-offset-2 hover:text-primary-700">înființarea unei firme</Link> sau la
                  numirea ca asociat/administrator. <strong>Certificatul de atestare fiscală</strong> este alt document,
                  care prezintă situația obligațiilor de plată la un moment dat. Această pagină se referă la{' '}
                  <strong>cazierul fiscal</strong>. Pentru situația penală ai nevoie de{' '}
                  <Link href="/servicii/cazier-judiciar-online/" className="text-primary-600 underline underline-offset-2 hover:text-primary-700">cazier judiciar online</Link>, emis de Poliție.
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
                Când Ai Nevoie de Cazier Fiscal?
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
        {/* Content + validity — targets "ce atesta" + "valabilitate cazier fiscal" */}
        <section className="py-12 lg:py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[900px]">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center mb-4">
                  <Receipt className="w-6 h-6 text-primary-600" aria-hidden="true" />
                </div>
                <h2 className="text-xl font-bold text-secondary-900 mb-4">Ce atestă cazierul fiscal</h2>
                <ul className="space-y-2.5 text-sm text-neutral-700">
                  {[
                    'Dacă ai fapte sancționate contravențional sau penal de legile fiscale, contabile, vamale sau de disciplină financiară',
                    'Pentru fiecare faptă înscrisă: sancțiunea, temeiul legal și data rămânerii definitive',
                    'Nu arată datoriile la stat: pentru ele există certificatul de atestare fiscală',
                  ].map((row) => (
                    <li key={row} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      {row}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-neutral-200 p-6 bg-primary-50/40">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center mb-4">
                  <CalendarClock className="w-6 h-6 text-primary-600" aria-hidden="true" />
                </div>
                <h2 className="text-xl font-bold text-secondary-900 mb-4">Valabilitate 30 de zile</h2>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  <strong>Cazierul fiscal este valabil 30 de zile</strong> de la data emiterii și numai în scopul pentru
                  care a fost eliberat (OG 39/2015 art. 9 alin. (7)). După acest termen,
                  instituțiile (notari, ONRC, bănci, autorități contractante) nu îl mai acceptă, fiindcă situația
                  fiscală a unei persoane se poate schimba rapid. De aceea îți recomandăm să soliciți
                  <strong> certificatul de cazier fiscal</strong> cât mai aproape de momentul în care îl depui.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <ServiceFAQ
          title="Întrebări Frecvente — Cazier Fiscal"
          faqs={[
            { q: 'Ce este cazierul fiscal?', a: 'Este certificatul eliberat de ANAF din evidența în care se înscriu faptele sancționate contravențional sau penal de legile fiscale, contabile, vamale și de disciplină financiară (OG 39/2015). Arată dacă titularul are sau nu fapte înscrise. Datoriile la stat nu apar în el.' },
            { q: 'Care este diferența dintre cazier fiscal și cazier judiciar?', a: 'Cazierul fiscal este emis de ANAF și se referă la faptele sancționate de legile fiscale, contabile și vamale. Cazierul judiciar este emis de Poliție/IGPR și conține eventualele condamnări penale. Sunt două documente diferite, cu instituții și scopuri diferite.' },
            { q: 'Cât este valabil cazierul fiscal?', a: 'Cazierul fiscal este valabil 30 de zile de la data emiterii și numai în scopul pentru care a fost eliberat (OG 39/2015 art. 9 alin. (7)). Pentru două dosare diferite se cer două certificate.' },
            { q: 'Pot cere cazier fiscal pentru o firmă?', a: 'Această pagină acoperă cazierul fiscal pentru persoană fizică. Pentru o firmă, cazierul fiscal se cere pe numele asociatului sau al administratorului.' },
            { q: 'Cazierul fiscal este gratuit?', a: 'Da. ANAF eliberează cazierul fiscal gratuit, la ghișeu sau prin Spațiul Privat Virtual (SPV), dacă ai cont SPV.' },
            { q: 'Cazierul fiscal vine ca PDF semnat de ANAF?', a: 'La ghișeu, ANAF eliberează certificatul pe hârtie. Varianta electronică, semnată de ANAF, o primești dacă îl ceri din SPV.' },
            { q: 'Cum verific cazierul fiscal?', a: 'Nu există o verificare separată de eliberare: singurul mod de a verifica situația ta în cazierul fiscal este să soliciți certificatul de cazier fiscal de la ANAF, prin SPV (cu cont) sau la ghișeu.' },
            { q: 'Care e diferența dintre cazierul fiscal și certificatul de atestare fiscală?', a: 'Cazierul fiscal arată dacă figurezi cu fapte sancționate de legile fiscale; datoriile nu apar în el. Certificatul de atestare fiscală arată situația obligațiilor tale de plată la un moment dat. Sunt documente ANAF diferite. Această pagină se referă la cazierul fiscal.' },
            { q: 'Pot obține cazierul fiscal fără cont SPV?', a: 'Da, la ghișeul ANAF, cu actul de identitate. Cererea o poate depune și un împuternicit.' },
          ]}
        />
      </main>

      <Footer />
    </>
  );
}
