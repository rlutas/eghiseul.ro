import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import {
  CheckCircle,
  ChevronRight,
  Heart,
  Globe,
  Landmark,
  Scale,
  ScrollText,
  Stamp,
  IdCard,
} from 'lucide-react';
import { Footer } from '@/components/home/footer';
import { ServiceFAQ } from '@/components/services/service-faq';
import { buildPageMetadata, buildInformationalPageGraph, BASE_URL } from '@/lib/seo';
import { ServiceAnswerBlock } from '@/components/services/service-answer-block';
import { PrivateServiceNotice } from '@/components/services/private-service-notice';
import { HowToObtainBox } from '@/components/services/how-to-obtain-box';

// Informational guide (no ordering): certificat-celibat is in
// DISCONTINUED_SERVICE_SLUGS (src/lib/services/discontinued.ts). The page does
// not read the `services` row, so it renders whatever the DB says.
// URL path uses the SEO-friendly slug (eliberare-certificat-DE-celibat).
const PAGE_PATH = '/servicii/eliberare-certificat-de-celibat/';
const TITLE = 'Certificat de celibat România: ce este, unde se cere, acte necesare';
const DESCRIPTION =
  'Certificatul de celibat (adeverința privind statutul civil) îl eliberează starea civilă, la orice ' +
  'serviciu din țară. Ce atestă, acte necesare, apostilă pentru căsătoria în străinătate.';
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
  about: 'Certificat de celibat',
  datePublished: DATE_PUBLISHED,
  dateModified: DATE_MODIFIED,
  breadcrumb: [
    { name: 'Acasă', url: `${BASE_URL}/` },
    { name: 'Servicii', url: `${BASE_URL}/servicii/` },
    { name: 'Certificat de Celibat', url: `${BASE_URL}${PAGE_PATH}` },
  ],
});

export default function CertificatCelibatPage() {
  // Situations where a certificat de celibat is required
  const useCases = [
    { icon: Heart, title: 'Căsătorie în străinătate', items: ['Dosar de căsătorie', 'Cerut de primării străine', 'Dovadă stare civilă'] },
    { icon: Globe, title: 'Obținere cetățenie', items: ['Dosar de cetățenie', 'Naturalizare', 'Reședință permanentă'] },
    { icon: Scale, title: 'Proceduri juridice', items: ['Acte notariale', 'Litigii de familie', 'Recunoaștere drepturi'] },
    { icon: Landmark, title: 'Autorități străine', items: ['Dovadă stare civilă', 'Dosare administrative', 'Solicitări consulare'] },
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
              <span className="text-white font-medium">Certificat de Celibat</span>
            </nav>

            <div className="flex flex-col-reverse lg:flex-row lg:justify-between gap-8 lg:gap-12">
              <div className="flex-1 max-w-[700px]">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-primary-500 text-secondary-900 font-bold px-3 py-1">
                    <IdCard className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
                    Personale
                  </Badge>
                  <Badge variant="outline" className="text-white/80 border-white/30 px-3 py-1">
                    <Landmark className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
                    Stare Civilă
                  </Badge>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
                  Certificat de Celibat{' '}
                  <span className="block text-primary-500">în România</span>
                </h1>


                <p className="text-base sm:text-lg text-primary-500/90 font-semibold mb-4">
                  Dovada că nu ești căsătorit(ă)
                </p>

                <p className="text-lg sm:text-xl text-white/85 leading-relaxed mb-6">
                  Ce atestă certificatul de celibat, unde se depune cererea, ce acte îți trebuie și ce mai adaugi
                  când îl folosești în străinătate.
                </p>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20 mb-6">
                  <p className="text-white/90 leading-relaxed text-sm sm:text-base">
                    <strong className="text-primary-500">Certificatul de Celibat</strong> atestă că nu
                    figurezi căsătorit(ă) în registrele de stare civilă din România:
                  </p>
                  <ul className="mt-3 space-y-1.5 text-white/85 text-sm">
                    {[
                      'Numele legal: adeverință privind statutul civil (Anexa 18)',
                      'Se cere la orice serviciu de stare civilă din țară',
                      'Fără taxă de timbru',
                      'Pentru străinătate: de regulă cu apostilă și traducere',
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
                  documentName="certificatul de celibat"
                  issuer="serviciul de stare civilă (SPCLEP)"
                  methods={[
                    {
                      title: 'Personal, la Starea Civilă',
                      description: 'Persoana în cauză depune cererea, cu actul de identitate, la orice serviciu de stare civilă din țară, nu doar la cel din localitatea de naștere sau de domiciliu.',
                    },
                    {
                      title: 'Prin împuternicit',
                      description: 'Dacă ești plecat din țară, cererea o poate depune o persoană împuternicită.',
                    },
                    {
                      title: 'Apostilă pentru străinătate',
                      description: 'După eliberare, pentru autoritățile străine se adaugă de regulă apostila de la Haga și o traducere legalizată.',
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
            { label: 'Cine îl eliberează', value: 'Serviciul de stare civilă' },
            { label: 'Unde se cere', value: 'La orice serviciu de stare civilă din țară' },
            { label: 'Taxă de timbru', value: 'Nu' },
            { label: 'Valabil', value: 'legea nu fixează un termen; statul străin cere de obicei sub 3-6 luni' },
          ]}
        >
          {/* Primăria competentă (verificat 02.11.2026): HG 255/2024, Normele metodologice de stare civilă, în vigoare 31.03.2024 — art. 158 alin. (1): certificatele de stare civilă se eliberează „de către oricare S.P.C.L.E.P. sau, după caz, primărie”; art. 171 alin. (1): la fel extrasele multilingve; art. 12 lit. o): ofițerii de stare civilă din S.P.C.L.E.P. eliberează adeverința privind statutul civil (Anexa 18); art. 28 alin. (3): un act nedigitizat se validează în 3 zile la cererea serviciului care are cererea. https://legislatie.just.ro/Public/DetaliiDocument/280598 — aplicat de SPCLEP: „cererea pentru certificat duplicat/extras sau formular multilingv/Adeverință cu privire la statutul civil se poate depune la oricare primărie/serviciu de stare civilă/SPCLEP din România” https://primariatgfrumos.ro/wp-content/uploads/2023/01/Extrasele-multilingve-1.pdf */}
          Certificatul de celibat se numește legal adeverință privind statutul civil (Anexa 18 la H.G. 255/2024). O
          eliberează serviciul de stare civilă, iar din 2024 cererea se poate depune la oricare din țară, nu doar la cel
          din localitatea de naștere sau de domiciliu. Confirmă că în registrele din România nu figurezi căsătorit. Se cere de obicei pentru o căsătorie în străinătate.
        </ServiceAnswerBlock>

        <PrivateServiceNotice
          informational
          institutionLabel="direct la Starea Civilă a primăriei"
          institutionUrl="https://www.mai.gov.ro/"
        />

        {/* SEO Intro */}
        <section className="py-12 lg:py-16 bg-neutral-50">
          <div className="container mx-auto px-4 max-w-[820px]">
            <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-5">
              Ce este Certificatul de Celibat
            </h2>
            <div className="space-y-4 text-neutral-700 leading-relaxed">
              <p>
                <strong>Certificatul de celibat</strong> (numit și <strong>certificat de stare civilă</strong> sau
                <strong> adeverință de celibat</strong>) este documentul de Stare Civilă care atestă că o
                persoană <strong>nu este căsătorită</strong>. Practic, este dovada legală a faptului că ești
                necăsătorit(ă) la data eliberării, eliberată pe baza datelor din registrele de stare civilă.
              </p>
              <p>
                Documentul este folosit cel mai des pentru <strong>căsătoria în străinătate</strong>, dar și
                pentru dosare de cetățenie sau alte proceduri juridice. În România îl cunoști sub mai multe nume —
                <strong> certificat de celibat romania</strong>, certificat de stare civilă sau adeverință de celibat —
                dar se referă la același document.
              </p>
              <div className="rounded-2xl border border-neutral-200 bg-white p-5">
                <h3 className="font-bold text-secondary-900 mb-2">
                  Unde se depune cererea
                </h3>
                <p className="text-sm text-neutral-700">
                  Certificatul de celibat se solicită la un serviciu de stare civilă — din 2024, la oricare din țară,
                  nu doar la cel din localitatea de naștere sau de domiciliu. La ghișeu nu se plătește taxă de
                  timbru: taxele extrajudiciare de timbru au fost abrogate din februarie 2017.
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
                Când Ai Nevoie de Certificat de Celibat?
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
        {/* Acte necesare + Apostilă & traducere */}
        <section className="py-12 lg:py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[900px]">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center flex-shrink-0">
                    <ScrollText className="w-5 h-5 text-primary-600" aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-bold text-secondary-900">Acte necesare</h2>
                </div>
                <ul className="space-y-2.5 text-sm text-neutral-700">
                  {[
                    'Datele tale de identificare (CNP, nume complet)',
                    'Actul de identitate (carte de identitate)',
                    'Scopul solicitării (ex: căsătorie în străinătate)',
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
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Stamp className="w-5 h-5 text-primary-600" aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-bold text-secondary-900">Apostilă & traducere</h2>
                </div>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  Dacă folosești certificatul de celibat <strong>în străinătate</strong>, de cele mai multe ori ai
                  nevoie și de <strong>apostila de la Haga</strong> (sau supralegalizare) și de o
                  <strong> traducere legalizată</strong> în limba țării unde îl depui. Verifică lista cerută de
                  autoritatea străină înainte de a depune cererea.
                </p>
              </div>

            </div>

            <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Globe className="w-5 h-5 text-primary-600" aria-hidden="true" />
                </div>
                <h2 className="text-xl font-bold text-secondary-900">
                  Certificat de celibat din altă localitate sau din diaspora
                </h2>
              </div>
              <div className="space-y-3 text-sm text-neutral-700 leading-relaxed">
                {/* Primăria competentă (verificat 02.11.2026): HG 255/2024, Normele metodologice de stare civilă, în vigoare 31.03.2024 — art. 158 alin. (1): certificatele de stare civilă se eliberează „de către oricare S.P.C.L.E.P. sau, după caz, primărie”; art. 171 alin. (1): la fel extrasele multilingve; art. 12 lit. o): ofițerii de stare civilă din S.P.C.L.E.P. eliberează adeverința privind statutul civil (Anexa 18); art. 28 alin. (3): un act nedigitizat se validează în 3 zile la cererea serviciului care are cererea. https://legislatie.just.ro/Public/DetaliiDocument/280598 — aplicat de SPCLEP: „cererea pentru certificat duplicat/extras sau formular multilingv/Adeverință cu privire la statutul civil se poate depune la oricare primărie/serviciu de stare civilă/SPCLEP din România” https://primariatgfrumos.ro/wp-content/uploads/2023/01/Extrasele-multilingve-1.pdf */}
                <p>
                  Din 2024, cererea pentru certificatul de celibat se poate depune la{' '}
                  <strong>orice serviciu de stare civilă din țară</strong>, nu doar la cel din localitatea de naștere
                  sau de domiciliu. Dacă ești plecat în alt oraș, o depui acolo unde locuiești. Dacă ești în
                  <strong> diaspora</strong>, cererea o poate depune în țară o persoană împuternicită.
                </p>
                <p className="text-neutral-600">
                  Despre alte documente de stare civilă vezi și{' '}
                  <Link href="/servicii/eliberare-certificat-de-nastere/" className="text-primary-600 font-semibold hover:underline">
                    certificatul de naștere
                  </Link>{' '}
                  și{' '}
                  <Link href="/servicii/eliberare-certificat-de-casatorie/" className="text-primary-600 font-semibold hover:underline">
                    certificatul de căsătorie
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <ServiceFAQ
          title="Întrebări Frecvente — Certificat de Celibat"
          faqs={[
            // Primăria competentă (verificat 02.11.2026): HG 255/2024, Normele metodologice de stare civilă, în vigoare 31.03.2024 — art. 158 alin. (1): certificatele de stare civilă se eliberează „de către oricare S.P.C.L.E.P. sau, după caz, primărie”; art. 171 alin. (1): la fel extrasele multilingve; art. 12 lit. o): ofițerii de stare civilă din S.P.C.L.E.P. eliberează adeverința privind statutul civil (Anexa 18); art. 28 alin. (3): un act nedigitizat se validează în 3 zile la cererea serviciului care are cererea. https://legislatie.just.ro/Public/DetaliiDocument/280598 — aplicat de SPCLEP: „cererea pentru certificat duplicat/extras sau formular multilingv/Adeverință cu privire la statutul civil se poate depune la oricare primărie/serviciu de stare civilă/SPCLEP din România” https://primariatgfrumos.ro/wp-content/uploads/2023/01/Extrasele-multilingve-1.pdf
            { q: 'Ce este certificatul de celibat?', a: 'Este adeverința privind statutul civil (Anexa 18 la HG 255/2024), nu un certificat de stare civilă. Atestă că persoana nu figurează căsătorită în registrele de stare civilă din România la data eliberării și o eliberează serviciul de stare civilă.' },
            { q: 'Certificatul de celibat este același cu adeverința de celibat?', a: 'Da. Certificatul de celibat, adeverința de celibat și adeverința privind statutul civil se referă la același document — dovada că nu ești căsătorit(ă). Diferă doar denumirea folosită de diverse instituții.' },
            { q: 'Pot folosi certificatul de celibat pentru căsătoria în străinătate?', a: 'Da, acesta este cel mai frecvent motiv. Multe primării din străinătate cer dovada că ești necăsătorit(ă) pentru a întocmi dosarul de căsătorie. De obicei mai e nevoie de apostilă și traducere legalizată.' },
            { q: 'Am nevoie de apostilă pe certificatul de celibat?', a: 'Dacă îl folosești în străinătate, de regulă da — apostila de la Haga (sau supralegalizarea) confirmă autenticitatea documentului pentru autoritățile străine. De obicei se cere și o traducere legalizată.' },
            { q: 'Cât este valabil certificatul de celibat?', a: 'Reflectă situația din ziua eliberării. În practică, autoritățile (mai ales cele străine) cer un certificat emis recent — de obicei în ultimele 3-6 luni. Verifică termenul cerut de instituția unde îl depui.' },
            { q: 'Cine poate cere certificatul de celibat?', a: 'Persoana în cauză, pe baza datelor proprii de stare civilă, sau o persoană împuternicită de ea.' },
            { q: 'Pot obține certificatul de celibat din altă localitate sau din diaspora?', a: 'Din 2024 cererea se poate depune la orice serviciu de stare civilă din țară (HG 255/2024), nu doar în localitatea de naștere sau de domiciliu. Din diaspora, cererea o poate depune în țară o persoană împuternicită.' },
            // Taxa de timbru: Legea nr. 1/2017 art. VI abrogă Legea nr. 117/1999 (taxe extrajudiciare de timbru),
            // în vigoare 01.02.2017 — https://legislatie.just.ro/Public/DetaliiDocument/185507 (verificat 02.11.2026)
            { q: 'Cât costă certificatul de celibat în România?', a: 'La ghișeul Stării Civile nu se plătește taxă de timbru (taxele extrajudiciare de timbru au fost abrogate din februarie 2017). Dacă îl folosești în străinătate, apostila și traducerea legalizată au costurile lor separate.' },
          ]}
        />
      </main>

      <Footer />
    </>
  );
}
