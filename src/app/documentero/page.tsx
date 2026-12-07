import Image from 'next/image';
import Link from 'next/link';
import { HeaderDocumentero } from '@/components/documentero/header';
import { Arrow, Btn, Card, Eyebrow, FaqList, H2, Section } from '@/components/documentero/ui';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { documenteroHomeGraph } from '@/lib/seo/documentero-schema';
import { HOME_FAQ } from '@/lib/documentero/content';
import { DOCUMENTERO_INDEXABLE } from '@/config/documentero-nav';

const TITLE = 'Acte de Stare Civilă: Ghid pentru Duplicat și Extras — documentero.ro';
const DESCRIPTION =
  'Ghid despre actele de stare civilă din România: duplicatul certificatului de naștere și de căsătorie, certificatul de celibat și extrasele multilingve. Cine le eliberează, ce acte trebuie, termene, folosirea în străinătate.';

export const metadata = buildPageMetadata({
  brand: 'documentero',
  title: TITLE,
  description: DESCRIPTION,
  path: '/',
  ogImage: '/images/documentero/clienta-usa-certificat.webp',
  noindex: !DOCUMENTERO_INDEXABLE,
});

const ESSENTIALS = [
  ['Orice primărie', 'Din 2024, duplicatul se cere la orice S.P.C.L.E.P. sau primărie din țară, indiferent unde a fost înregistrat actul (H.G. 255/2024).'],
  ['Taxă mică sau deloc', 'Eliberarea duplicatului nu are taxă de stat; unele primării cer o taxă locală de câțiva lei, stabilită de consiliul local.'],
  ['Termen de până la 30 de zile', 'Dacă actul e deja în registrul electronic, multe primării îl eliberează pe loc sau în câteva zile; actele vechi, nescanate, durează mai mult.'],
  ['Și din străinătate', 'Consulatele României eliberează certificate și extrase multilingve. În 23 de state, între care Italia, Spania și Germania, extrasul multilingv ține loc de traducere și apostilă.'],
] as const;

const STEPS = [
  { e: 'Pasul 1', t: 'Afli ce act îți trebuie', d: 'Duplicat, extras multilingv sau certificat de celibat: depinde de instituția care ți-l cere și de țară. Fiecare act are pagina lui pe site.' },
  { e: 'Pasul 2', t: 'Depui cererea', d: 'La orice S.P.C.L.E.P. sau primărie, cu actul de identitate; din străinătate, la consulat. Pentru altcineva se poate prin procură notarială sau prin avocat cu împuternicire avocațială.' },
  { e: 'Pasul 3', t: 'Ridici actul', d: 'Termenul legal este de cel mult 30 de zile de la depunere. Pentru folosirea în afara UE, actul poate avea nevoie de apostilă și traducere.' },
];

export default function DocumenteroHome() {
  const acte = [
    { k: 'Naștere', t: 'Certificat de naștere', d: 'Duplicat: pierdut, deteriorat, model vechi, pentru străinătate.', h: '/certificat-de-nastere/', img: '/images/documentero/clienta-usa-certificat.webp', alt: 'Femeie în ușa apartamentului, cu certificatul de naștere în mână' },
    { k: 'Căsătorie', t: 'Certificat de căsătorie', d: 'Duplicat, inclusiv cu mențiunea de divorț sau pentru schimbarea numelui.', h: '/certificat-de-casatorie/', img: '/images/documentero/cuplu-certificat-casatorie.webp', alt: 'Cuplu verificând certificatul de căsătorie' },
    { k: 'Celibat', t: 'Certificat de celibat (Anexa 18)', d: 'Pentru căsătorie, ședere sau notar în străinătate.', h: '/certificat-de-celibat/', img: '/images/documentero/avocat-ghiseu-stare-civila.webp', alt: 'Ghișeul de stare civilă' },
    { k: 'Străinătate', t: 'Extras multilingv de naștere', d: 'Acceptat fără traducere și fără apostilă în 23 de state, între care Italia, Spania și Germania.', h: '/extras-multilingv/', img: null, alt: '' },
    { k: 'Străinătate', t: 'Extras multilingv de căsătorie', d: 'Aceeași procedură, pentru actul de căsătorie.', h: '/extras-multilingv/#casatorie', img: null, alt: '' },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(documenteroHomeGraph(HOME_FAQ)) }} />
      <HeaderDocumentero />
      <main id="main-content">
        {/* Hero: what the site explains, then the document picker right under it */}
        <Section reveal={false} className="mt-12 grid items-center gap-10 lg:mt-20 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="d-rise inline-flex items-center gap-2.5 self-start rounded-full bg-d-soft px-3.5 py-2 text-[13px] font-bold">
              <span className="h-2 w-2 rounded-full bg-d-acc" />
              Acte de stare civilă · ghid pe înțeles
            </div>
            <h1 className="d-rise m-0 text-[40px] font-bold leading-[1] tracking-[-0.035em] sm:text-[56px] lg:text-[64px]" style={{ animationDelay: '80ms' }}>
              Actele de stare civilă, explicate pas cu pas.
            </h1>
            <p className="d-rise m-0 max-w-[560px] text-[17px] leading-[1.55] text-d-muted sm:text-[19px]" style={{ animationDelay: '160ms' }}>
              Certificat de naștere, de căsătorie, certificat de celibat sau extras multilingv pentru străinătate: cine le
              eliberează, ce acte îți trebuie, cât durează și ce ți se cere când le folosești în altă țară.
            </p>
            <div className="d-rise flex flex-wrap items-center gap-3.5" style={{ animationDelay: '240ms' }}>
              <Btn href="#acte">Alege actul</Btn>
              <Btn href="#cum" primary={false}>Cum se obține</Btn>
            </div>
          </div>
          <div className="d-rise relative lg:col-span-6" style={{ animationDelay: '200ms' }}>
            <Image
              src="/images/documentero/clienta-usa-certificat.webp"
              alt="Femeie în ușa apartamentului, cu certificatul de stare civilă în mână"
              width={1370}
              height={1148}
              priority
              sizes="(min-width: 1024px) 640px, 100vw"
              className="h-[360px] w-full rounded-3xl object-cover sm:h-[480px] lg:h-[560px]"
            />
          </div>
        </Section>

        {/* Document picker: the real navigation of the site */}
        <Section id="acte" className="mt-20 flex flex-col gap-6 lg:mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <H2 className="sm:text-[40px]">Ce act ai nevoie?</H2>
            <span className="max-w-[420px] text-[15px] text-d-muted">Toate se eliberează de serviciile de stare civilă. Fiecare are pagina ei, cu actele necesare, termenul și situațiile frecvente.</span>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {acte.slice(0, 3).map((a) => (
              <Link key={a.t} href={a.h} className="group flex flex-col overflow-hidden rounded-[20px] border border-d-line bg-d-card transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-d-acc hover:shadow-[0_24px_48px_rgba(15,42,34,0.10)]">
                <div className="h-[180px] overflow-hidden">
                  <Image src={a.img!} alt={a.alt} width={1264} height={848} className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]" sizes="(min-width: 768px) 420px, 100vw" />
                </div>
                <div className="flex flex-1 flex-col gap-2.5 p-6">
                  <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-d-acc">{a.k}</span>
                  <span className="text-[20px] font-bold leading-[1.2] tracking-[-0.02em]">{a.t}</span>
                  <span className="text-[14px] leading-[1.5] text-d-muted">{a.d}</span>
                  <span className="mt-auto flex items-center justify-end pt-2 text-d-acc"><Arrow /></span>
                </div>
              </Link>
            ))}
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {acte.slice(3).map((a) => (
              <Link key={a.t} href={a.h} className="flex items-center justify-between gap-6 rounded-[20px] border border-d-line bg-d-card p-6 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-d-acc hover:shadow-[0_24px_48px_rgba(15,42,34,0.10)]">
                <span className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-d-acc">{a.k}</span>
                  <span className="text-[18px] font-bold leading-[1.2] tracking-[-0.02em]">{a.t}</span>
                  <span className="text-[14px] leading-[1.5] text-d-muted">{a.d}</span>
                </span>
                <span className="shrink-0 text-d-acc"><Arrow /></span>
              </Link>
            ))}
          </div>
        </Section>

        {/* Facts strip */}
        <Section className="mt-10">
          <Card className="grid gap-6 p-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-7">
            {[
              ['≤ 30 zile', 'termen legal de eliberare'],
              ['Orice primărie', 'din 2024, indiferent unde e actul'],
              ['0 lei taxă de stat', 'cel mult o taxă locală de câțiva lei'],
              ['23 de state', 'acceptă extrasul multilingv fără traducere'],
            ].map(([a, b]) => (
              <div key={a} className="flex flex-col gap-0.5">
                <span className="text-[24px] font-bold tracking-[-0.03em] sm:text-[26px]">{a}</span>
                <span className="text-[13px] text-d-muted">{b}</span>
              </div>
            ))}
          </Card>
        </Section>

        {/* Steps */}
        <Section id="cum" className="mt-24 flex flex-col gap-8 lg:mt-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <H2 className="max-w-[640px] sm:text-[44px]">Cum obții un act de stare civilă, în trei pași.</H2>
            <div className="h-[160px] w-full max-w-[380px] overflow-hidden rounded-[20px]">
              <Image src="/images/documentero/avocat-ghiseu-stare-civila.webp" alt="Ghișeul de stare civilă" width={1264} height={848} className="h-full w-full object-cover" sizes="(min-width: 1024px) 380px, 100vw" />
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {STEPS.map((s) => (
              <Card key={s.t} className="flex flex-col gap-2.5 p-6">
                <span className="text-[13px] font-bold uppercase text-d-acc">{s.e}</span>
                <span className="text-[20px] font-bold tracking-[-0.02em]">{s.t}</span>
                <span className="text-[15px] leading-[1.55] text-d-muted">{s.d}</span>
              </Card>
            ))}
          </div>
        </Section>

        {/* What to know */}
        <Section className="mt-24 grid gap-8 lg:mt-32 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <Eyebrow>Bine de știut</Eyebrow>
            <H2 className="sm:text-[36px]">Patru lucruri care scurtează drumul.</H2>
            <p className="m-0 text-[15px] leading-[1.6] text-d-muted">Regulile vin din Legea 119/1996 privind actele de stare civilă și din Normele metodologice aprobate prin H.G. 255/2024.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {ESSENTIALS.map(([t, d]) => (
              <Card key={t} className="flex flex-col gap-2.5 rounded-2xl p-6">
                <span className="text-[19px] font-bold">{t}</span>
                <span className="text-[15px] leading-[1.55] text-d-muted">{d}</span>
              </Card>
            ))}
          </div>
        </Section>

        {/* Plain text with real links: what the site is, for people and crawlers alike */}
        <Section className="mt-24 lg:mt-32">
          <Card className="flex flex-col gap-4 p-7 lg:p-10">
            <Eyebrow>Pe scurt</Eyebrow>
            <H2 className="sm:text-[32px]">Ce găsești pe documentero.ro</H2>
            <p className="m-0 max-w-[900px] text-[17px] leading-[1.7] text-d-body">
              Explicații despre{' '}
              <Link href="/certificat-de-nastere/" className="font-semibold underline underline-offset-2 hover:text-d-acc">duplicatul certificatului de naștere</Link>,{' '}
              <Link href="/certificat-de-casatorie/" className="font-semibold underline underline-offset-2 hover:text-d-acc">duplicatul certificatului de căsătorie</Link>{' '}
              (inclusiv cu mențiunea de divorț),{' '}
              <Link href="/certificat-de-celibat/" className="font-semibold underline underline-offset-2 hover:text-d-acc">certificatul de celibat</Link>{' '}
              (adeverința privind statutul civil, Anexa 18) și{' '}
              <Link href="/extras-multilingv/" className="font-semibold underline underline-offset-2 hover:text-d-acc">extrasele multilingve</Link>{' '}
              pentru Uniunea Europeană. Dacă ai pierdut certificatul, citește întâi{' '}
              <Link href="/ghiduri/certificat-de-nastere-pierdut/" className="font-semibold underline underline-offset-2 hover:text-d-acc">ce faci când ai pierdut certificatul de naștere</Link>; dacă ai nevoie de el în afara UE,{' '}
              <Link href="/ghiduri/apostila-acte-stare-civila/" className="font-semibold underline underline-offset-2 hover:text-d-acc">când e nevoie de apostilă și când nu</Link>; iar dacă te grăbești,{' '}
              <Link href="/ghiduri/cat-dureaza-duplicat-certificat-de-nastere/" className="font-semibold underline underline-offset-2 hover:text-d-acc">cât durează duplicatul și unde se poate mai repede</Link>. Toate ghidurile sunt la{' '}
              <Link href="/ghiduri/" className="font-semibold underline underline-offset-2 hover:text-d-acc">Ghiduri</Link>.
            </p>
          </Card>
        </Section>

        {/* FAQ */}
        <Section id="faq" className="mt-24 grid gap-8 lg:mt-32 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <Eyebrow>Întrebări frecvente</Eyebrow>
            <H2 className="sm:text-[36px]">Despre actele de stare civilă</H2>
          </div>
          <div className="lg:col-span-8"><FaqList items={HOME_FAQ} /></div>
        </Section>
      </main>
    </>
  );
}
