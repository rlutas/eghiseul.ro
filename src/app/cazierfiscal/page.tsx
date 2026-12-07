import Image from 'next/image';
import Link from 'next/link';
import { HeaderCazierFiscal } from '@/components/cazierfiscal/header';
import { Card, Check, Eyebrow, FaqList, H2, InfoTable, Section, UpdatedLine } from '@/components/documentero/ui';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { cazierFiscalPageGraph } from '@/lib/seo/cazierfiscal-schema';
import { CAZIERFISCAL_INDEXABLE } from '@/config/cazierfiscal-nav';

const PATH = '/';
const PUBLISHED = '2026-11-10';
const UPDATED = '2026-12-07';
/** The query is „cazier fiscal online”; the page is an informational guide (07.12.2026). */
const TITLE = 'Cazier fiscal online: cum îl obții de la ANAF, din SPV sau de la ghișeu';
const DESCRIPTION =
  'Ghid despre cazierul fiscal: cum îl ceri din SPV sau de la ghișeul ANAF, prin împuternicit, ce arată certificatul și cât e valabil.';

export const metadata = buildPageMetadata({
  brand: 'cazierfiscal',
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  noindex: !CAZIERFISCAL_INDEXABLE,
});

/** Read 10.11.2026, re-checked 11.11.2026 (OG 39/2015 consolidated 08.11.2025). */
const SOURCES = [
  ['OG nr. 39/2015 privind cazierul fiscal, text consolidat (legislatie.just.ro)', 'https://legislatie.just.ro/Public/DetaliiDocument/303156'],
  ['OPANAF nr. 2594/2015: procedura de eliberare (legislatie.just.ro)', 'https://legislatie.just.ro/Public/DetaliiDocument/171983'],
  ['OPANAF nr. 2048/2023: formularele actuale de cerere și certificat (legislatie.just.ro)', 'https://legislatie.just.ro/Public/DetaliiDocument/277749'],
  ['ANAF: înregistrarea în Spațiul Privat Virtual', 'https://www.anaf.ro/anaf/internet/ANAF/servicii_online/inregistrare_utilizatori'],
] as const;

const ANAF_SPV = 'https://www.anaf.ro/anaf/internet/ANAF/servicii_online/inregistrare_utilizatori';

/** Visible on the page. No FAQPage schema: Google retired FAQ rich results on 07.05.2026. */
const FAQ = [
  {
    q: 'Cum obțin cazierul fiscal online?',
    a: 'Dacă ai cont în Spațiul Privat Virtual (SPV), îl ceri singur din Solicitări → Eliberare documente și îl primești gratuit, ca PDF semnat electronic. Fără cont SPV, mergi la ghișeul oricărei unități ANAF sau trimiți un împuternicit.',
  },
  {
    q: 'Cine eliberează cazierul fiscal?',
    a: 'Numai ANAF. cazierfiscal.com este un ghid informativ, nu o instituție, și nu are legătură cu ANAF.',
  },
  {
    q: 'Pot să-l iau gratuit?',
    a: 'Da. La ghișeul ANAF sau din SPV, dacă ai cont, certificatul nu costă nimic.',
  },
  {
    q: 'Apar datoriile mele în cazierul fiscal?',
    a: 'Nu ca atare. Datoriile restante la buget apar în certificatul de atestare fiscală, care este alt document. Excepția: dacă ANAF ți-a atras răspunderea solidară pentru datoriile unei firme, decizia se înscrie în cazierul fiscal (OG 39/2015, art. 4 alin. 4).',
  },
  {
    q: 'Cât timp e valabil certificatul de cazier fiscal?',
    a: '30 de zile de la emitere și doar pentru scopul trecut în cerere (OG 39/2015, art. 9 alin. 7). Dacă îți trebuie pentru două dosare diferite, ceri două certificate.',
  },
  {
    q: 'Poate cere altcineva cazierul fiscal pentru mine?',
    a: 'Da, un împuternicit (OG 39/2015, art. 9 alin. 1), inclusiv un avocat cu împuternicire avocațială (Codul de procedură fiscală, art. 18 alin. 3).',
  },
  {
    q: 'Sunt cetățean străin. Am nevoie de el?',
    a: 'Dacă nu ești înregistrat fiscal în România, la Registrul Comerțului (înființare de firmă, cesiune de părți sociale, numire de administrator) nu ți se cere certificatul: ajunge o declarație autentică, la notar, pe propria răspundere (OG 39/2015, art. 8 alin. 4). Pentru alte dosare, întreabă instituția care ți-l cere.',
  },
  {
    q: 'De unde se scoate cazierul fiscal?',
    a: 'De la ANAF: din Spațiul Privat Virtual, dacă ai cont, sau de la ghișeul oricărei unități ANAF, indiferent de domiciliu (OG 39/2015, art. 9). Fără SPV și fără drum la ghișeu, îl poate cere pentru tine un împuternicit.',
  },
  {
    q: 'Se poate cere de pe ghiseul.ro sau de pe Hub MAI?',
    a: 'Nu. Ghiseul.ro e portalul de plată al statului, iar Hub MAI ține de Ministerul Afacerilor Interne; niciunul nu eliberează cazierul fiscal. Certificatul îl eliberează doar ANAF și nu are taxă.',
  },
  {
    q: 'Cazierul financiar e același lucru?',
    a: 'Da, „cazier financiar” e un nume folosit des pentru cazierul fiscal. Documentul se numește certificat de cazier fiscal și îl eliberează ANAF. Nu îl confunda cu certificatul fiscal de la primărie (pentru impozitele locale), care e alt act.',
  },
  {
    q: 'Sunt în străinătate. Se poate?',
    a: 'Da. Din SPV îl ceri de oriunde, dacă ai cont. Altfel, cererea o poate depune la ANAF un împuternicit din țară, pe baza unei procuri sau a unei împuterniciri avocațiale.',
  },
];

const WAYS: Array<[string, string]> = [
  ['Din SPV', 'Cu cont în Spațiul Privat Virtual: Solicitări → Eliberare documente → Certificat de cazier fiscal. Certificatul vine în SPV, ca PDF semnat electronic.'],
  ['La ghișeul ANAF', 'La orice unitate ANAF, indiferent de domiciliu, cu actul de identitate.'],
  ['Prin împuternicit', 'Cererea o poate depune pentru tine un împuternicit sau un avocat cu împuternicire avocațială (OG 39/2015, art. 9 alin. 1).'],
];

export default function CazierFiscalHome() {
  const graph = cazierFiscalPageGraph({
    path: PATH,
    name: TITLE,
    description: DESCRIPTION,
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    breadcrumb: [{ name: 'Acasă', path: '/' }],
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <HeaderCazierFiscal active={PATH} />
      <main id="main-content">
        {/* Hero: dark band, H1 = the query; the "Cum obții" box sits right on desktop. */}
        <section className="relative overflow-hidden bg-d-ink text-white">
          <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-d-acc/25 blur-[120px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -left-32 h-[420px] w-[420px] rounded-full bg-[#7B3F8C]/40 blur-[120px]" />
          <div className="relative mx-auto grid max-w-[1312px] gap-8 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-6 lg:px-8 lg:pb-24 lg:pt-20">
            <h1 className="m-0 text-[44px] font-bold leading-[1] tracking-[-0.04em] sm:text-[60px] lg:col-span-7 lg:row-start-1 lg:self-end lg:text-[76px]">
              Cazier fiscal <span className="text-d-acc">online</span>
            </h1>

            <aside className="flex flex-col gap-4 rounded-3xl bg-d-card p-6 text-d-ink shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:p-7 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-center xl:col-span-4 xl:col-start-9">
              <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-d-muted">Cum obții cazierul fiscal</span>
              <ol className="m-0 flex list-none flex-col gap-3 p-0">
                {WAYS.map(([t, d], i) => (
                  <li key={t} className="flex gap-3 text-[15px] leading-[1.55]">
                    <span className="text-[20px] font-extrabold leading-none text-d-acc">{i + 1}</span>
                    <span><strong>{t}.</strong> <span className="text-d-muted">{d}</span></span>
                  </li>
                ))}
              </ol>
              <div className="h-px bg-d-line" />
              <span className="text-[14px] text-d-muted">Certificatul îl eliberează ANAF, gratuit, și e valabil 30 de zile.</span>
            </aside>

            <div className="flex flex-col gap-6 lg:col-span-7 lg:row-start-2">
              <p className="m-0 max-w-[600px] text-[18px] leading-[1.55] text-white/75 sm:text-[20px]">
                Certificatul de cazier fiscal îl eliberează ANAF, din Spațiul Privat Virtual sau de la ghișeu. Aici găsești
                ce arată, cât e valabil și cum îl ceri, inclusiv fără cont SPV.
              </p>
              <ul className="m-0 grid list-none gap-3 p-0 text-[15px] text-white/80 sm:grid-cols-3">
                {['Gratuit la ANAF', 'Valabil 30 de zile', 'Se poate cere prin împuternicit'].map((t) => (
                  <li key={t} className="flex items-center gap-2"><Check className="shrink-0 text-d-acc" />{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Section className="mt-14 lg:mt-20">
          <Card className="flex flex-col gap-3 border-l-4 border-l-d-acc p-6 sm:p-8">
            <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-d-muted">Pe scurt</span>
            <p className="m-0 text-[17px] leading-[1.65] text-d-body sm:text-[19px]">
              Certificatul de cazier fiscal îl eliberează ANAF, gratuit, la ghișeu sau din SPV. Arată faptele fiscale
              sancționate, nu datoriile, și e valabil 30 de zile, doar pentru scopul din cerere. Dacă nu ai cont SPV și
              nu ajungi la ghișeu, cererea o poate depune pentru tine un împuternicit.
            </p>
            <UpdatedLine date={UPDATED} />
          </Card>
        </Section>

        <Section id="variante" className="mt-24 flex scroll-mt-24 flex-col gap-7 lg:mt-32">
          <div className="flex flex-col gap-3">
            <Eyebrow>Trei variante</Eyebrow>
            <H2>De unde se scoate cazierul fiscal: SPV, ghișeu sau împuternicit</H2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            <Card className="flex flex-col gap-3 p-6">
              <span className="text-[13px] font-bold uppercase tracking-[0.06em] text-d-muted">Gratuit</span>
              <h3 className="m-0 text-[20px] font-bold">Din SPV, singur</h3>
              <p className="m-0 text-[15px] leading-[1.6] text-d-muted">
                Dacă ai cont în{' '}
                <a href={ANAF_SPV} target="_blank" rel="nofollow noopener" className="underline underline-offset-2">Spațiul Privat Virtual</a>,
                ceri din Solicitări → Eliberare documente → Certificat de cazier fiscal. Primești certificatul în SPV, ca PDF cu semnătura electronică a
                Ministerului Finanțelor.
              </p>
            </Card>
            <Card className="flex flex-col gap-3 p-6">
              <span className="text-[13px] font-bold uppercase tracking-[0.06em] text-d-muted">Gratuit</span>
              <h3 className="m-0 text-[20px] font-bold">La ghișeul ANAF</h3>
              <p className="m-0 text-[15px] leading-[1.6] text-d-muted">
                La orice unitate ANAF, indiferent de domiciliu. Mergi cu actul de identitate în programul ghișeului; legea
                cere ca certificatul să se elibereze „de îndată”.
              </p>
            </Card>
            <Card className="flex flex-col gap-3 p-6">
              <span className="text-[13px] font-bold uppercase tracking-[0.06em] text-d-muted">Prin altcineva</span>
              <h3 className="m-0 text-[20px] font-bold">Printr-un împuternicit</h3>
              <p className="m-0 text-[15px] leading-[1.6] text-d-muted">
                Când nu ai cont SPV, nu ai timp de ghișeu sau ești în altă țară, cererea o poate depune un împuternicit sau
                un avocat cu împuternicire avocațială.
              </p>
            </Card>
          </div>
        </Section>

        <Section id="fara-spv" className="mt-24 grid scroll-mt-24 gap-8 lg:mt-32 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <Eyebrow>Fără SPV</Eyebrow>
            <H2>Cazier fiscal fără SPV: ce poți face</H2>
            <p className="m-0 text-[17px] leading-[1.7] text-d-body">
              Fără cont în Spațiul Privat Virtual ai două drumuri: mergi la orice ghișeu ANAF cu actul de identitate sau
              trimiți pe cineva împuternicit. Legea permite ca cererea să fie depusă de un împuternicit sau de un avocat
              (OG 39/2015, art. 9 alin. 1).
            </p>
          </div>
          <div className="flex flex-col gap-3 self-start lg:col-span-4 lg:col-start-9">
            <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-d-muted">Ghiduri</span>
            <Link href="/ghiduri/cazier-fiscal-din-spv/" className="flex flex-col gap-1 rounded-2xl border border-d-line bg-d-card p-5 hover:border-d-acc">
              <span className="text-[16px] font-bold">Cazier fiscal din SPV, pas cu pas</span>
              <span className="text-[14px] text-d-muted">Dacă ai cont, îl ceri singur, gratuit.</span>
            </Link>
            <Link href="/ghiduri/cazier-fiscal-din-strainatate/" className="flex flex-col gap-1 rounded-2xl border border-d-line bg-d-card p-5 hover:border-d-acc">
              <span className="text-[16px] font-bold">Cazier fiscal din străinătate</span>
              <span className="text-[14px] text-d-muted">Fără drum în țară: SPV, împuternicit sau avocat.</span>
            </Link>
          </div>
        </Section>

        <Section className="mt-24 grid gap-10 lg:mt-32 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-6">
            <Eyebrow>Ce arată</Eyebrow>
            <H2>Ce scrie în certificatul de cazier fiscal</H2>
            <p className="m-0 text-[17px] leading-[1.7] text-d-body">
              În cazierul fiscal se înscriu faptele sancționate contravențional sau penal de legile fiscale, contabile,
              vamale și de disciplină financiară, după lista din HG 1000/2015. Se mai înscriu răspunderea solidară
              pentru datoriile unei firme și inactivitatea fiscală a firmei, în cazierul celor care o reprezentau
              legal. Faptele sancționate doar cu avertisment nu se înscriu. Certificatul spune scurt dacă ai sau nu
              fapte înscrise.
            </p>
            <p className="m-0 text-[17px] leading-[1.7] text-d-body">
              Mulți îl confundă cu certificatul de atestare fiscală. Datoriile la buget apar în acela, nu în cazierul
              fiscal.
            </p>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-5 lg:col-start-8">
            <Eyebrow>Valabilitate</Eyebrow>
            <H2>Cazierul fiscal e valabil 30 de zile</H2>
            <p className="m-0 text-[17px] leading-[1.7] text-d-body">
              Certificatul e valabil 30 de zile de la emitere și doar pentru scopul pe care îl treci în cerere: angajare,
              licitație, credit sau alt dosar. Dacă îl ceri prea devreme, poate expira înainte de depunere, așa că
              cere-l când știi data.
            </p>
          </div>
        </Section>

        <Section className="mt-24 grid items-start gap-10 lg:mt-32 lg:grid-cols-12">
          <figure className="m-0 lg:col-span-5">
            <div className="overflow-hidden rounded-[20px] border border-d-line bg-white p-3 shadow-[0_20px_50px_rgba(42,20,56,0.10)]">
              <Image
                src="/images/cazierfiscal/specimen-cazier-fiscal.webp"
                alt="Specimen de certificat de cazier fiscal (formularul 504 ANAF), cu mențiunea „NU are fapte înscrise în cazierul fiscal”"
                width={1000}
                height={1414}
                sizes="(min-width: 1024px) 480px, 100vw"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-[13px] leading-[1.5] text-d-muted">
              Specimen. Datele contribuabilului sunt șterse, iar exemplarul e marcat „SPECIMEN”.
            </figcaption>
          </figure>
          <div className="flex flex-col gap-4 lg:col-span-6 lg:col-start-7">
            <Eyebrow>Cum arată</Eyebrow>
            <H2>Cum arată certificatul de cazier fiscal</H2>
            <p className="m-0 text-[17px] leading-[1.7] text-d-body">
              Este formularul 504 al ANAF, pe o singură pagină. Pe el găsești, de sus în jos:
            </p>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {[
                ['Unitatea fiscală', 'unitatea ANAF care l-a emis, cu numărul de înregistrare și data.'],
                ['Contribuabilul', 'numele, codul de identificare fiscală (CNP-ul, la persoane fizice) și domiciliul fiscal.'],
                ['Rezultatul', 'o singură frază: „NU are fapte înscrise în cazierul fiscal” sau faptele înscrise.'],
                ['Scopul', 'pentru ce a fost cerut, plus mențiunea că e valabil 30 de zile și numai în acel scop.'],
                ['Semnătura', 'conducătorului unității și ștampila, pe exemplarul de hârtie.'],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-3 text-[16px] leading-[1.6] text-d-body">
                  <Check className="mt-1 shrink-0 text-d-acc" />
                  <span><strong className="text-d-ink">{t}:</strong> {d}</span>
                </li>
              ))}
            </ul>
            <p className="m-0 text-[17px] leading-[1.7] text-d-body">
              De la ghișeu îl primești pe hârtie. Din SPV vine ca PDF cu semnătura electronică a Ministerului Finanțelor.
            </p>
          </div>
        </Section>

        <Section className="mt-24 flex flex-col gap-7 lg:mt-32">
          <div className="flex flex-col gap-3">
            <Eyebrow>Nu le confunda</Eyebrow>
            <H2>Cazier fiscal, atestare fiscală, cazier judiciar</H2>
          </div>
          <InfoTable
            head={['Document', 'Ce arată', 'Cine îl eliberează']}
            rows={[
              ['Certificat de cazier fiscal', 'Fapte fiscale, contabile, vamale sancționate contravențional sau penal; răspundere solidară; inactivitatea firmei', 'ANAF'],
              ['Certificat de atestare fiscală', 'Datoriile la bugetul de stat', 'ANAF'],
              ['Certificat de cazier judiciar', 'Condamnări penale', 'Poliția Română'],
            ]}
          />
        </Section>

        <Section className="mt-24 grid gap-8 lg:mt-32 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-6">
            <Eyebrow>Ce îți trebuie</Eyebrow>
            <H2>Cazier fiscal pentru persoană fizică: acte necesare</H2>
            <p className="m-0 text-[17px] leading-[1.7] text-d-body">
              La ghișeu ceri certificatul cu actul de identitate și spui scopul pentru care îți trebuie. Dacă cererea o
              depune altcineva pentru tine, îi trebuie și împuternicirea.
            </p>
          </div>
          <Card className="flex flex-col gap-3 p-6 sm:p-7 lg:col-span-5 lg:col-start-8">
            <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[16px]">
              {[
                'Actul de identitate',
                'Scopul pentru care îți trebuie certificatul',
                'Împuternicirea, dacă cererea o depune altcineva',
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5"><Check className="mt-0.5 shrink-0 text-d-acc" /><span>{t}</span></li>
              ))}
            </ul>
          </Card>
        </Section>

        <Section id="intrebari" className="mt-24 grid scroll-mt-24 gap-8 lg:mt-32 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <Eyebrow>Întrebări frecvente</Eyebrow>
            <H2>Întrebări despre cazierul fiscal</H2>
          </div>
          <div className="lg:col-span-8"><FaqList items={FAQ} expanded /></div>
        </Section>

        <Section className="mt-16">
          <div className="flex flex-col gap-3 border-t border-d-line pt-6">
            <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-d-muted">Surse</span>
            <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[14px] text-d-body">
              {SOURCES.map(([label, href]) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="nofollow noopener" className="underline decoration-d-acc underline-offset-2">{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      </main>
    </>
  );
}
