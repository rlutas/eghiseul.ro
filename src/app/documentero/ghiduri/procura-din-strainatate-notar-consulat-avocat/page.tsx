import Image from 'next/image';
import Link from 'next/link';
import { HeaderDocumentero } from '@/components/documentero/header';
import { Card, Eyebrow, H2, InfoTable, Section } from '@/components/documentero/ui';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { documenteroArticleGraph } from '@/lib/seo/documentero-schema';
import { fmtDateRo, GUIDES, guideHref, LEGAL_BASIS } from '@/lib/documentero/content';
import { SITE_AUTHOR } from '@/lib/seo/author';
import { DOCUMENTERO_INDEXABLE } from '@/config/documentero-nav';

export const revalidate = 3600;

const SLUG = 'procura-din-strainatate-notar-consulat-avocat';
const PATH = `/ghiduri/${SLUG}/`;
const TITLE = 'Procură din străinătate pentru acte de stare civilă: notar, consulat sau avocat';
const DESCRIPTION =
  'Ești plecat și ai nevoie de certificatul de naștere, de căsătorie sau de celibat din România. Trei căi ca să ceară cineva în locul tău: procura la notarul de acolo, procura la consulat, împuternicirea avocațială. Ce costă, cât durează, ce poate merge prost.';
const DATE_PUBLISHED = '2026-09-21';
const DATE_MODIFIED = '2026-12-07';

export const metadata = buildPageMetadata({
  brand: 'documentero',
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ogImage: '/images/documentero/clienta-usa-certificat.webp',
  noindex: !DOCUMENTERO_INDEXABLE,
});

const TOC = [
  ['s1', 'De ce ai nevoie de cineva în locul tău'],
  ['s2', 'Calea 1: procura la notarul din străinătate'],
  ['s3', 'Calea 2: procura la consulatul României'],
  ['s4', 'Calea 3: împuternicirea avocațială'],
  ['s5', 'Comparația, pe scurt'],
  ['s6', 'Ce poate merge prost'],
  ['s7', 'Ce faci cu documentul după ce ajunge la tine'],
] as const;

function H(props: { id: string; children: string }) {
  return <h2 id={props.id} className="m-0 mt-7 scroll-mt-24 text-[26px] font-bold leading-[1.15] tracking-[-0.03em] sm:text-[30px]">{props.children}</h2>;
}
function P({ children }: { children: React.ReactNode }) {
  return <p className="m-0 text-[17px] leading-[1.7] text-d-body sm:text-[18px]">{children}</p>;
}
function A({ href, children }: { href: string; children: string }) {
  return <Link href={href} className="font-semibold text-d-ink underline underline-offset-2 hover:text-d-acc">{children}</Link>;
}
function UL({ items }: { items: string[] }) {
  return (
    <ul className="m-0 flex flex-col gap-1.5 pl-6 text-[17px] leading-[1.7] text-d-body sm:text-[18px]">
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}

/*
 * Consulatul (verificat 02.11.2026): H.G. 255/2024, Normele metodologice de stare civilă,
 * https://legislatie.just.ro/Public/DetaliiDocument/280598 — art. 158 alin. (1): certificatele de stare civilă
 * se eliberează și de „misiune diplomatică sau oficiu consular de carieră a/al României în străinătate”;
 * art. 171 alin. (1): la fel extrasele multilingve; art. 158 alin. (18): la cererea depusă la consulat,
 * certificatul se poate livra în străinătate prin curier. Consulatul nu „trimite cererea în țară”, iar
 * „30–60 de zile” nu avea sursă: scos. Termenul rămâne cel din art. 162 alin. (2) (pe loc / până la 30 de zile).
 * Adeverința privind statutul civil (celibat) e în atribuțiile ofițerilor din S.P.C.L.E.P./primării (art. 12
 * lit. o); pentru consulate normele nu o spun la fel de clar, deci nu afirmăm.
 */
export default function GhidProcuraPage() {
  const graph = documenteroArticleGraph({
    path: PATH,
    headline: TITLE,
    description: DESCRIPTION,
    datePublished: DATE_PUBLISHED,
    dateModified: DATE_MODIFIED,
    image: '/images/documentero/clienta-usa-certificat.webp',
    breadcrumb: [{ name: 'Acasă', path: '/' }, { name: 'Ghiduri', path: '/ghiduri/' }, { name: 'Procură din străinătate', path: PATH }],
  });
  const related = GUIDES.filter((g) => g.published && g.slug !== SLUG).slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <HeaderDocumentero active="/ghiduri/" />
      <main id="main-content">
        <Section className="mt-10 grid gap-8 lg:grid-cols-12">
          <article className="flex flex-col gap-5 lg:col-span-8">
            <nav aria-label="breadcrumb" className="flex gap-2 text-[13px] text-d-muted">
              <Link href="/" className="hover:text-d-ink">Acasă</Link><span>/</span>
              <Link href="/ghiduri/" className="hover:text-d-ink">Ghiduri</Link><span>/</span>
              <span className="text-d-ink">Procură din străinătate</span>
            </nav>
            <Eyebrow>Diaspora · 7 minute de citit</Eyebrow>
            <h1 className="m-0 text-[36px] font-bold leading-[1.04] tracking-[-0.035em] sm:text-[54px]">{TITLE}</h1>
            <p className="m-0 text-[18px] leading-[1.55] text-d-muted sm:text-[20px]">{DESCRIPTION}</p>
            <div className="flex items-center gap-3.5 border-y border-d-line py-4">
              <Image src={SITE_AUTHOR.photo} alt={SITE_AUTHOR.name} width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
              <div className="flex flex-col">
                <span className="text-[14px] font-bold">
                  <a href={SITE_AUTHOR.url} className="hover:underline">{SITE_AUTHOR.name}</a>
                </span>
                <span className="text-[13px] text-d-muted">Actualizat {fmtDateRo(DATE_MODIFIED)}</span>
              </div>
            </div>
            <div className="h-[240px] overflow-hidden rounded-[20px] sm:h-[380px]">
              <Image src="/images/documentero/clienta-usa-certificat.webp" alt="Femeie în ușa apartamentului, cu un certificat de stare civilă în mână" width={1370} height={1148} className="h-full w-full object-cover" sizes="(min-width: 1024px) 860px, 100vw" priority />
            </div>

            <Card className="flex flex-col gap-2 border-l-4 border-l-d-acc p-5">
              <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-d-muted">Pe scurt</span>
              <P>Actele de stare civilă din România (certificat de naștere, de căsătorie, adeverința de celibat, extrasul multilingv) se eliberează titularului sau unei persoane împuternicite. Din străinătate ai trei căi: procură la un notar de acolo (apoi apostilă și traducere), procură la consulatul României (programare, apoi tot un om în țară care să depună) sau împuternicire avocațială ({LEGAL_BASIS.short}), cu care avocatul depune și ridică fără să ai pe nimeni în România.</P>
            </Card>

            <H id="s1">De ce ai nevoie de cineva în locul tău</H>
            <P>Primăria nu trimite certificate prin poștă la cerere prin email și nu eliberează nimic unui străin de dosar. Certificatul se dă titularului, părintelui pentru minor, sau unei persoane cu împuternicire. Consulatul de carieră al României poate elibera el însuși certificatele de naștere și de căsătorie și extrasele multilingve, dacă prinzi o programare și mergi personal. Cine nu poate merge are nevoie de un împuternicit. De aici întrebarea cea mai frecventă din diaspora: „pe cine împuternicesc și cum?”.</P>

            <H id="s2">Calea 1: procura la notarul din străinătate</H>
            <P>Mergi la un notar din țara unde locuiești și faci o procură specială pentru „obținerea duplicatului certificatului de naștere” (sau ce act îți trebuie), pe numele unei rude sau al unui prieten din România. Procura străină nu e valabilă în România așa cum e: are nevoie de apostilă (în statele Convenției de la Haga) sau de supralegalizare, apoi de traducere autorizată în română, făcută în România sau de un traducător recunoscut. Abia atunci persoana împuternicită merge la primărie.</P>
            <UL items={[
              'Costă: onorariul notarului străin (în Italia sau Germania, de regulă 50–150 de euro), apostila, traducerea.',
              'Durează: drumul la notar, apostila (de la o zi la două săptămâni, după țară), curierul cu originalul spre România, traducerea, drumul rudei la primărie.',
              'Depinde de: un om din țară care are timp, buletin valabil și răbdare la ghișeu.',
            ]} />

            <H id="s3">Calea 2: procura la consulatul României</H>
            <P>Consulatul român face procuri notariale în română, deci sare peste apostilă și traducere. Prinzi însă programarea: în orașele mari, sistemul de programări e plin cu săptămâni înainte, iar pentru o procură trebuie să te prezinți personal, cu actul de identitate. Procura consulară pleacă apoi tot în România, la ruda sau prietenul care merge la primărie. Dacă tot mergi la consulat și îți trebuie un certificat de naștere sau de căsătorie, poți cere direct duplicatul acolo: consulatele de carieră îl eliberează din registrul electronic și îl pot trimite prin curier.</P>
            <UL items={[
              'Costă: taxa consulară, mică sau zero pentru multe acte.',
              'Durează: programarea (săptămâni), drumul la consulat, curierul spre România, drumul rudei la primărie.',
              'Depinde de: programare și de un om în țară.',
            ]} />

            <H id="s4">Calea 3: împuternicirea avocațială</H>
            <P>Legea 119/1996 (art. 10) permite ca certificatele de stare civilă să fie cerute și de un avocat, în baza împuternicirii avocațiale, iar Legea 51/1995 și Statutul profesiei îi dau împuternicirii forța necesară în fața instituțiilor. Practic: încheii împuternicirea direct cu avocatul, fără notar, iar avocatul depune cererea pe baza ei și ridică documentul. Fără consulat și fără rudă în țară.</P>
            <UL items={[
              'Costă: onorariul avocatului, plus trimiterea documentului la tine.',
              'Durează: semnarea împuternicirii, depunerea, apoi termenul legal de eliberare de cel mult 30 de zile.',
              'Depinde de: un act de identitate valabil și de datele corecte ale actului.',
            ]} />
            <P>Cât stă cererea la primărie după depunere, pe etape: <A href="/ghiduri/cat-dureaza-duplicat-certificat-de-nastere/">cât durează duplicatul certificatului de naștere</A>.</P>

            <H id="s5">Comparația, pe scurt</H>
            <InfoTable
              head={['', 'Notar în străinătate', 'Consulat', 'Avocat cu împuternicire']}
              rows={[
                ['Drumuri pe care le faci tu', 'notar + poștă', 'consulat, cu programare', 'niciunul la notar sau consulat'],
                ['Apostilă și traducere pe procură', 'da, amândouă', 'nu', 'nu'],
                ['Om în România care să depună', 'da, obligatoriu', 'da, pentru procură; nu, dacă ceri actul direct la consulat', 'avocatul'],
                ['Cost estimat', '50–150 € + apostilă + traducere', 'taxă consulară mică', 'onorariul avocatului'],
                ['Timp până depune cineva la primărie', '2–4 săptămâni', '3–8 săptămâni (programarea)', 'după semnarea împuternicirii'],
                ['Cine ridică și trimite', 'ruda', 'ruda; sau consulatul, dacă îi ceri actul direct', 'avocatul, pe bază de împuternicire'],
              ]}
            />

            <H id="s6">Ce poate merge prost</H>
            <UL items={[
              'Procura e generală, nu specială. Primăria vrea să scrie în ea exact actul cerut. O procură „pentru orice acte” se refuză des.',
              'Apostila lipsește sau e pe copie, nu pe original. Procura străină fără apostilă nu se acceptă.',
              'Ruda are buletinul expirat sau nu are timp. Cererea stă.',
              'Actul tău de identitate e expirat. Nicio cale nu merge fără act valabil; pașaportul valabil salvează situația.',
              'Datele actului sunt scrise altfel în pașaportul străin (nume fără diacritice, altă dată). Verifică datele înainte; uneori e nevoie de rectificare, nu de duplicat.',
              'Te-ai născut în străinătate și nu ai avut niciodată act românesc: atunci nu e duplicat, e transcriere, altă procedură.',
            ]} />

            <H id="s7">Ce faci cu documentul după ce ajunge la tine</H>
            <P>Dacă îl folosești într-un stat al Convenției CIEC nr. 16 (Italia, Spania, Germania, Franța și altele), cere de la început <A href="/extras-multilingv/">extrasul multilingv</A>: instituțiile de acolo îl acceptă fără traducere și fără apostilă. În celelalte state, duplicatul are nevoie de traducere și, în afara UE, de <A href="/ghiduri/apostila-acte-stare-civila/">apostilă</A> pe original, în ordinea corectă: întâi apostila, apoi traducerea. Pentru căsătoria în străinătate, lângă certificatul de naștere ți se cere și <A href="/certificat-de-celibat/">certificatul de celibat</A>. Formularul lui nu are termen de valabilitate, dar instituțiile străine îl vor de regulă eliberat în ultimele 3–6 luni (vezi <A href="/ghiduri/valabilitate-certificat-de-celibat/">cât e valabil certificatul de celibat</A>), deci cere-l când știi data depunerii dosarului.</P>
          </article>

          <aside className="flex flex-col gap-5 self-start lg:sticky lg:top-24 lg:col-span-3 lg:col-start-10">
            <Card className="flex flex-col gap-2.5 rounded-2xl p-5">
              <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-d-muted">Cuprins</span>
              {TOC.map(([id, t]) => (
                <a key={id} href={`#${id}`} className="text-[14px] leading-[1.4] text-d-ink hover:text-d-acc">{t}</a>
              ))}
            </Card>
            <div className="flex flex-col gap-3 rounded-2xl bg-d-ink p-5 text-d-bg">
              <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-d-acc">Actele</span>
              <div className="flex flex-col gap-1.5 text-[14px]">
                <Link href="/certificat-de-nastere/" className="underline underline-offset-2 hover:text-d-acc">Certificat de naștere</Link>
                <Link href="/certificat-de-casatorie/" className="underline underline-offset-2 hover:text-d-acc">Certificat de căsătorie</Link>
                <Link href="/certificat-de-celibat/" className="underline underline-offset-2 hover:text-d-acc">Certificat de celibat</Link>
                <Link href="/extras-multilingv/" className="underline underline-offset-2 hover:text-d-acc">Extras multilingv</Link>
              </div>
            </div>
          </aside>
        </Section>

        <Section className="mt-20 flex flex-col gap-5">
          <H2 className="sm:text-[28px]">Citește și</H2>
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((g) => (
              <Link key={g.slug} href={guideHref(g) ?? '/ghiduri/'} className="flex flex-col gap-2 rounded-2xl border border-d-line bg-d-card p-5 hover:border-d-acc">
                <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-d-acc">{g.category}</span>
                <span className="text-[18px] font-bold leading-[1.25]">{g.title}</span>
              </Link>
            ))}
          </div>
        </Section>
      </main>
    </>
  );
}
