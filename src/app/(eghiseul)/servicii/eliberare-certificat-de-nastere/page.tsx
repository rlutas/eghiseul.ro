import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import {
  FileText,
  CheckCircle,
  ChevronRight,
  Landmark,
  User,
  Heart,
  Globe,
  Scale,
  IdCard,
  CalendarDays,
} from 'lucide-react';
import { Footer } from '@/components/home/footer';
import { ServiceFAQ } from '@/components/services/service-faq';
import { buildPageMetadata, buildInformationalPageGraph, BASE_URL } from '@/lib/seo';
import { ServiceAnswerBlock } from '@/components/services/service-answer-block';
import { PrivateServiceNotice } from '@/components/services/private-service-notice';
import { HowToObtainBox } from '@/components/services/how-to-obtain-box';

// Informational guide (no ordering): certificat-nastere is in
// DISCONTINUED_SERVICE_SLUGS (src/lib/services/discontinued.ts). The page does
// not read the `services` row, so it renders whatever the DB says.
// URL path uses the descriptive SEO slug (eliberare-certificat-DE-nastere).
const PAGE_PATH = '/servicii/eliberare-certificat-de-nastere/';
const TITLE = 'Certificat de naștere: duplicat de la Starea Civilă, acte necesare';
const DESCRIPTION =
  'Duplicatul certificatului de naștere îl eliberează starea civilă, de la orice primărie din țară. ' +
  'Acte necesare, cine îl poate cere, cât durează și ce faci din diaspora.';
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
  about: 'Certificat de naștere',
  datePublished: DATE_PUBLISHED,
  dateModified: DATE_MODIFIED,
  breadcrumb: [
    { name: 'Acasă', url: `${BASE_URL}/` },
    { name: 'Servicii', url: `${BASE_URL}/servicii/` },
    { name: 'Certificat de Naștere', url: `${BASE_URL}${PAGE_PATH}` },
  ],
});

export default function CertificatNasterePage() {
  // When you need a birth certificate duplicate — covers the main search intents
  const useCases = [
    { icon: FileText, title: 'Act pierdut sau deteriorat', items: ['Certificat pierdut', 'Document deteriorat', 'Furt sau distrugere'] },
    { icon: Heart, title: 'Căsătorie', items: ['Dosar de căsătorie', 'Acte la ofițerul stării civile', 'Schimbare de nume'] },
    { icon: Globe, title: 'Cetățenie & pașaport', items: ['Dosar de cetățenie', 'Pașaport românesc', 'Acte din diaspora'] },
    { icon: Scale, title: 'Proceduri juridice', items: ['Dezbatere succesorală', 'Moștenire', 'Acte notariale'] },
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
              <span className="text-white font-medium">Certificat de Naștere</span>
            </nav>

            <div className="flex flex-col-reverse lg:flex-row lg:justify-between gap-8 lg:gap-12">
              <div className="flex-1 max-w-[700px]">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-primary-500 text-secondary-900 font-bold px-3 py-1">
                    <User className="h-3.5 w-3.5 mr-1" />
                    Personale
                  </Badge>
                  <Badge variant="outline" className="text-white/80 border-white/30 px-3 py-1">
                    <Landmark className="h-3.5 w-3.5 mr-1" />
                    Stare Civilă
                  </Badge>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
                  Duplicat Certificat de Naștere{' '}
                  <span className="block text-primary-500">de la Starea Civilă</span>
                </h1>

                <p className="text-lg sm:text-xl text-white/85 leading-relaxed mb-6">
                  Ce faci când ai pierdut certificatul de naștere sau ai nevoie de unul nou: unde se cere duplicatul,
                  ce acte îți trebuie și cât durează.
                </p>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20 mb-6">
                  <p className="text-white/90 leading-relaxed text-sm sm:text-base">
                    <strong className="text-primary-500">Duplicatul certificatului de naștere</strong> îl eliberează
                    serviciul de stare civilă, pe baza actului din registru:
                  </p>
                  <ul className="mt-3 space-y-1.5 text-white/85 text-sm">
                    {[
                      'Se cere de la orice primărie din țară (HG 255/2024 art. 158)',
                      'Fără taxă de timbru (abrogată din februarie 2017)',
                      'Personal sau prin împuternicit',
                      'Certificatul de naștere nu expiră',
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
                  documentName="duplicatul certificatului de naștere"
                  issuer="serviciul de stare civilă"
                  methods={[
                    {
                      title: 'La ghișeul Stării Civile',
                      description: 'La orice serviciu de stare civilă sau primărie din țară, nu doar în localitatea nașterii. În București, la direcția de stare civilă a sectorului.',
                    },
                    {
                      title: 'Prin împuternicit',
                      description: 'Un membru al familiei sau altă persoană poate depune cererea, pe baza unei împuterniciri și cu datele complete ale titularului.',
                    },
                    {
                      title: 'Pentru un copil minor',
                      description: 'Cererea o face părintele sau reprezentantul legal, cu datele de naștere ale copilului și ale părinților.',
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
            { label: 'Unde se cere', value: 'La orice primărie din țară' },
            { label: 'Taxă de timbru', value: 'Nu (abrogată din 2017)' },
            { label: 'Valabil', value: 'Nu expiră' },
          ]}
        >
          Duplicatul certificatului de naștere îl eliberează oficiul de stare civilă, pe baza actului din registru, când
          certificatul s-a pierdut, s-a deteriorat sau trebuie înlocuit cu modelul nou. Din 2024 se poate cere de la orice
          primărie din țară, personal sau prin împuternicit.
        </ServiceAnswerBlock>

        <PrivateServiceNotice
          informational
          institutionLabel="la orice serviciu de stare civilă din țară"
          institutionUrl="https://depabd.mai.gov.ro/"
        />

        {/* SEO Intro */}
        <section className="py-12 lg:py-16 bg-neutral-50">
          <div className="container mx-auto px-4 max-w-[820px]">
            <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-5">
              Certificat de Naștere — Duplicat sau Copie Legalizată
            </h2>
            <div className="space-y-4 text-neutral-700 leading-relaxed">
              <p>
                <strong>Certificatul de naștere</strong> este actul care atestă identitatea, data și locul
                nașterii unei persoane. Dacă ai pierdut documentul original, ai nevoie de un <strong>duplicat
                certificat de naștere</strong>, un certificat nou eliberat de Starea Civilă. Pentru unele dosare
                se cere o copie legalizată, făcută de notar după original.
              </p>
              <p>
                <strong>Eliberarea certificatului de naștere</strong> (duplicat) se poate cere, din 2024, de la
                oricare serviciu public comunitar local de evidență a persoanelor sau primărie din țară, nu doar
                de la cea care are registrul nașterii (HG 255/2024 art. 158). Regula se aplică indiferent dacă ai
                un <strong>certificat de naștere pierdut</strong>, deteriorat sau furat.
              </p>
              <p>
                Asta înseamnă că nu mai trebuie să mergi în localitatea de naștere. Dacă te-ai născut în Galați
                sau Timișoara, dar locuiești în altă parte, depui cererea la primăria unde locuiești. Dacă nu poți
                merge personal, cererea o poate depune un împuternicit.
              </p>
              <div className="rounded-2xl border border-neutral-200 bg-white p-5">
                <h3 className="font-bold text-secondary-900 mb-2">
                  Cât costă duplicatul la Starea Civilă
                </h3>
                {/* Taxe (verificat 02.11.2026): Legea nr. 1/2017, art. VI, a abrogat Legea nr. 117/1999 privind
                    taxele extrajudiciare de timbru, de la 01.02.2017 —
                    https://legislatie.just.ro/Public/DetaliiDocument/185507 (înainte, OUG nr. 41/2016 scutise deja
                    duplicatele de stare civilă: https://www.primariagalati.ro/portal/act/comspclep_18072016.pdf).
                    Unele primării percep doar o taxă locală pentru eliberarea în regim de urgență, ex.
                    https://primariatgfrumos.ro/wp-content/uploads/2023/01/Eliberare-la-cerere-a-certificatelor-de-nastere-1.pdf */}
                <p className="text-sm text-neutral-700">
                  Duplicatul certificatului de naștere îl soliciți <strong>direct la ghișeul Stării Civile</strong>,
                  unde nu plătești taxă de timbru: taxele extrajudiciare de timbru au fost abrogate din februarie 2017.
                  Unele primării cer doar o taxă locală dacă vrei certificatul în regim de urgență.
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
                Când Ai Nevoie de Certificat de Naștere?
              </h2>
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

            {/* Situații frecvente — duplicat certificat de naștere */}
            <div className="mt-16 lg:mt-20 max-w-[1100px] mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-3">
                  Situații frecvente — duplicat certificat de naștere
                </h2>
                <p className="text-neutral-600 max-w-2xl mx-auto">
                  Indiferent de motiv, Starea Civilă eliberează un certificat nou, original, pe baza actului de
                  naștere din registru.
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    icon: FileText,
                    title: 'Certificat de naștere pierdut sau deteriorat',
                    desc: 'Dacă ai pierdut certificatul, ți-a fost furat sau s-a deteriorat, soliciți un duplicat — un certificat nou, original, emis de Serviciul de Stare Civilă.',
                  },
                  {
                    icon: Landmark,
                    title: 'Din altă localitate',
                    desc: 'Din 2024 certificatul se poate cere de la orice primărie din țară, nu doar de la cea unde a fost înregistrată nașterea (HG 255/2024 art. 158).',
                  },
                  {
                    icon: User,
                    title: 'Prin împuternicire (pentru altcineva)',
                    desc: 'Poți obține certificatul și pentru un membru al familiei, pe baza unei împuterniciri. Ai nevoie de datele complete ale titularului (nume, CNP, data și localitatea nașterii, numele părinților) și de acordul persoanei.',
                  },
                  {
                    icon: Heart,
                    title: 'Pentru copil',
                    desc: 'Pentru un copil minor, duplicatul se solicită de către părinte sau reprezentantul legal, cu datele de naștere ale copilului și ale părinților. Util pentru dosarul de grădiniță, școală, pașaport sau alocație.',
                  },
                ].map((c) => (
                  <div
                    key={c.title}
                    className="bg-neutral-50 rounded-2xl p-5 border border-neutral-200 hover:border-primary-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center mb-4">
                      <c.icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <h3 className="text-base font-bold text-secondary-900 mb-2 leading-snug">{c.title}</h3>
                    <p className="text-sm text-neutral-700 leading-relaxed">{c.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-neutral-600 text-center mt-6 max-w-2xl mx-auto">
                Duplicatul este un document emis de Starea Civilă, nu un document generat instant. Ai nevoie de
                certificat pentru o autoritate din străinătate? Vezi{' '}
                <Link href="/servicii/extras-multilingv-certificat-nastere/" className="text-primary-600 font-medium hover:underline">
                  extrasul multilingv de pe certificatul de naștere
                </Link>
                , acceptat fără traducere și fără apostilă în statele Convenției CIEC nr. 16. Despre alte acte de stare civilă:{' '}
                <Link href="/servicii/eliberare-certificat-de-casatorie/" className="text-primary-600 font-medium hover:underline">
                  certificatul de căsătorie
                </Link>{' '}
                și{' '}
                <Link href="/servicii/eliberare-certificat-de-celibat/" className="text-primary-600 font-medium hover:underline">
                  certificatul de celibat
                </Link>
                . Dacă{' '}
                <Link href="/acte-necesare-certificat-de-nastere/" className="text-primary-600 font-medium hover:underline">
                  ai pierdut certificatul de naștere
                </Link>
                , vezi pașii și actele necesare pentru eliberarea duplicatului. Iar dacă ai un{' '}
                <Link href="/schimbare-certificat-de-nastere-vechi/" className="text-primary-600 font-medium hover:underline">
                  certificat de naștere vechi sau deteriorat
                </Link>
                , poți cere un duplicat pe modelul actual.
              </p>
            </div>
          </div>
        </section>
        {/* Needs + timing — targets "acte necesare" + "cat dureaza eliberarea" */}
        <section className="py-12 lg:py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[900px]">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <IdCard className="w-5 h-5 text-primary-600" />
                  <h2 className="text-xl font-bold text-secondary-900">Acte necesare pentru duplicat certificat de naștere</h2>
                </div>
                <ul className="space-y-2.5 text-sm text-neutral-700">
                  {[
                    'Act de identitate valabil (CI sau pașaport)',
                    'Datele de naștere ale titularului (nume, CNP, dată, localitate)',
                    'Numele părinților, așa cum apar în actul de naștere',
                    'Împuternicire (când ceri pentru altcineva sau din diaspora)',
                  ].map((row) => (
                    <li key={row} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      {row}
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-neutral-600 mt-4">
                  Vezi lista completă pe situații (duplicat, nou-născut, diaspora) în ghidul{' '}
                  <Link href="/acte-necesare-certificat-de-nastere/" className="text-primary-600 font-medium hover:underline">
                    acte necesare certificat de naștere
                  </Link>
                  .
                </p>
              </div>
              <div className="rounded-2xl border border-neutral-200 p-6 bg-primary-50/40">
                <div className="flex items-center gap-2 mb-4">
                  <CalendarDays className="w-5 h-5 text-primary-600" />
                  <h2 className="text-xl font-bold text-secondary-900">Cât durează</h2>
                </div>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  Termenul îl stabilește Starea Civilă care primește cererea. Dacă sunt necesare verificări,
                  eliberarea poate dura până la 30 de zile (HG 255/2024 art. 162). Unele primării eliberează
                  certificatul și în regim de urgență, contra unei taxe locale.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Sectoare București + localități */}
        <section className="py-12 bg-neutral-50">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-secondary-900 mb-4">
              Certificat de naștere în București (toate sectoarele) și în orice localitate
            </h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Certificatul de naștere se eliberează de Serviciul de Stare Civilă din localitatea unde
              a fost înregistrată nașterea — în București, de Direcția de Stare Civilă a sectorului
              respectiv. Din 2024, duplicatul se poate cere și de la oricare altă primărie din țară
              (HG 255/2024 art. 158), care preia cererea indiferent de sector sau oraș.
            </p>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Regula e aceeași în toate sectoarele Bucureștiului — <strong>Sectorul 1, 2, 3, 4, 5 și 6</strong> —
              și în orice localitate din țară, inclusiv în orașe precum <strong>Iași, Galați, Constanța,
              Cluj-Napoca, Timișoara sau Brașov</strong>. Util mai ales dacă te-ai mutat din localitatea de
              naștere.
            </p>
            <p className="text-sm text-neutral-600">
              Indiferent de sectorul sau localitatea de naștere, pașii sunt aceiași — vezi{' '}
              <Link href="/acte-necesare-certificat-de-nastere/" className="text-primary-600 font-medium hover:underline">
                actele necesare
              </Link>{' '}
              sau cum procedezi dacă ai{' '}
              <Link href="/acte-necesare-certificat-de-nastere/" className="text-primary-600 font-medium hover:underline">
                pierdut certificatul
              </Link>
              . Găsești ghiduri separate și pentru{' '}
              <Link href="/acte-necesare-certificat-de-nastere/" className="text-primary-600 font-medium hover:underline">
                obținerea unui duplicat de la orice primărie
              </Link>{' '}
              și pentru{' '}
              <Link href="/acte-necesare-certificat-de-nastere/" className="text-primary-600 font-medium hover:underline">
                transcrierea certificatului obținut în străinătate
              </Link>
              .
            </p>
          </div>
        </section>

        {/* FAQ */}
        <ServiceFAQ
          title="Întrebări Frecvente — Certificat de Naștere"
          faqs={[
            { q: 'Ce este certificatul de naștere?', a: 'Este actul de stare civilă care atestă identitatea, data și locul nașterii unei persoane, precum și numele părinților. Primul certificat se eliberează la înregistrarea nașterii; un exemplar nou se poate cere de la oricare serviciu de stare civilă sau primărie din țară (HG 255/2024 art. 158).' },
            { q: 'Cum obțin un certificat de naștere pierdut?', a: 'Soliciți un nou exemplar de la Starea Civilă; din 2024 se poate cere de la orice primărie, nu doar de la cea a localității de naștere (HG 255/2024 art. 158). Cererea o depui personal sau prin împuternicit.' },
            { q: 'Pot obține certificatul din altă localitate sau din străinătate?', a: 'Din altă localitate, da: certificatul se poate cere de la orice primărie din țară (HG 255/2024 art. 158). Din străinătate, cererea o poate depune în țară un împuternicit.' },
            { q: 'În cât timp se eliberează duplicatul certificatului de naștere?', a: 'Termenul îl stabilește Starea Civilă. Dacă are nevoie de verificări, eliberarea poate dura până la 30 de zile (HG 255/2024 art. 162). Unele primării au și regim de urgență, contra unei taxe locale.' },
            { q: 'Cât timp este valabil certificatul de naștere?', a: 'Certificatul de naștere nu expiră — este valabil pe toată durata vieții. Unele instituții pot cere însă o copie legalizată recentă, emisă în ultimele luni, pentru anumite dosare.' },
            { q: 'Pot cere certificatul pentru altcineva?', a: 'Da, pe baza unei împuterniciri. Poți solicita certificatul de naștere pentru un membru al familiei sau o altă persoană, atâta timp cât ai acordul și împuternicirea necesară pentru depunerea cererii.' },
            { q: 'Pot obține certificatul de naștere dintr-o altă localitate, fără să mă deplasez acolo?', a: 'Da. Nașterea poate fi înregistrată la Galați, Timișoara sau oriunde altundeva; din 2024 certificatul se poate cere de la orice primărie din țară (HG 255/2024 art. 158), deci și de la cea unde locuiești.' },
            { q: 'Este gratuit duplicatul certificatului de naștere?', a: 'Nu se mai plătește taxă de timbru: taxele extrajudiciare de timbru au fost abrogate din februarie 2017. Unele primării percep o taxă locală doar pentru eliberarea în regim de urgență.' },
            { q: 'Ce acte îmi trebuie pentru un duplicat de certificat de naștere?', a: 'Ai nevoie de un act de identitate valabil și de datele de naștere ale titularului: nume complet, CNP, data și localitatea nașterii și numele părinților așa cum apar în actul de naștere. Pentru cereri în numele altei persoane sau din diaspora se adaugă o împuternicire.' },
            { q: 'Sunt cetățean român plecat din țară — pot cere certificatul din diaspora?', a: 'Da. Cererea se poate depune la Starea Civilă din țară pe bază de împuternicire, de o persoană pe care o împuternicești, fără să revii tu în țară.' },
          ]}
        />
      </main>

      <Footer />
    </>
  );
}
