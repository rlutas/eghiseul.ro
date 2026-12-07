import Link from 'next/link';
import { buildPageMetadata, serviceUrl } from '@/lib/seo';
import { ArticleLayout } from '@/components/articole/article-layout';

const SLUG = 'taxa-cazier-judiciar';
const TITLE = 'Taxa pentru cazier judiciar: cât e de fapt și ce acte îți trebuie';
const DESCRIPTION =
  'La ghișeu, cazierul judiciar este gratuit din 2017 — taxele au fost eliminate. Ce acte îți trebuie, ' +
  'cine îl poate cere în locul tău și în ce situații ți se cere.';
// Data la care articolul e verificabil la acest URL (migrarea din WordPress).
// Înainte aici scria '2024-01-01' — un placeholder identic pe 12 articole, adică
// o dată inventată în schema. Dacă apare dovada datei reale de pe WP, se corectează.
const DATE_PUBLISHED = '2026-06-16';
const DATE_MODIFIED = '2026-12-07';

export const revalidate = 86400;

export const metadata = buildPageMetadata({
  title: `${TITLE}`,
  description: DESCRIPTION,
  path: `/${SLUG}/`,
  ogImage: `/images/articole/${SLUG}.webp`,
});

export default function Page() {
  return (
    <ArticleLayout
      slug={SLUG}
      category="Juridice"
      title={TITLE}
      description={DESCRIPTION}
      datePublished={DATE_PUBLISHED}
      dateModified={DATE_MODIFIED}
      publishedLabel="ianuarie 2024"
      updatedLabel="7 decembrie 2026"
      relatedServices={[
        {
          slug: 'cazier-judiciar',
          label: 'Cazier Judiciar',
          desc: 'Ce arată, cine îl eliberează și cât e valabil.',
        },
      ]}
      faqs={[
        {
          q: 'Cât costă cazierul judiciar la ghișeu?',
          a: 'Nimic. Taxa de eliberare (fostă 10 lei) și timbrul fiscal au fost eliminate la 1 februarie 2017. La ghișeul de cazier al poliției, certificatul se eliberează gratuit, în multe cazuri chiar pe loc.',
        },
        {
          q: 'Pot obține cazier judiciar pentru altcineva?',
          a: 'Da, dar numai cu procură notarială sau prin avocat, în baza împuternicirii avocațiale.',
        },
        {
          q: 'Cât e valabil cazierul judiciar?',
          a: '6 luni de la eliberare, conform Legii 290/2004. Atenție: unele instituții și angajatori cer un certificat mai proaspăt, de exemplu emis în ultimele 30 de zile — verifică cerința exactă înainte să-l ceri.',
        },
      ]}
    >
      <p>
        Să lămurim din start confuzia care aduce cei mai mulți oameni pe pagina asta: <strong>la ghișeu, cazierul
        judiciar nu mai costă nimic din 1 februarie 2017</strong>. Atunci s-au eliminat și taxa de eliberare de 10
        lei, și timbrul fiscal de 2 lei. Mergi la orice ghișeu de cazier al Poliției Române cu buletinul și primești
        certificatul gratuit, de regulă pe loc.
      </p>
      <p>
        Dacă ți se cere bani pentru cazier, nu e o taxă către stat: e plata pentru cineva care face drumul în
        locul tău, de exemplu un avocat.
      </p>

      <h2>De unde vine confuzia cu „taxa”</h2>
      <p>
        Ani de zile, cererea de cazier a mers împreună cu chitanța: 10 lei taxă de eliberare, plătită la trezorerie
        sau CEC, plus timbru fiscal. Formularul vechi încă circulă pe internet cu rubrica de chitanță, iar multe
        ghiduri nu au fost actualizate. Legea s-a schimbat însă în 2017, când taxele extrajudiciare de timbru pentru
        acte de acest tip au fost eliminate.
      </p>
      <p>
        Deci dacă cineva îți cere azi „dovada plății taxei de cazier” pentru ghișeu, lucrează după o procedură
        veche. Singura excepție reală: legalizările sau traducerile ulterioare ale certificatului, care se plătesc
        separat, la notar sau traducător.
      </p>

      <h2>Dacă nu poți ajunge la ghișeu</h2>
      <p>
        Statul nu eliberează cazierul printr-un click pentru oricine: îl primești la ghișeu, personal, sau prin
        împuternicit, cu procură notarială ori prin avocat, în baza împuternicirii avocațiale. Dacă stai la două
        stații de un ghișeu și ai o dimineață liberă, du-te personal — e gratuit.
      </p>
      <p>
        Ce arată certificatul, cât e valabil și cine îl eliberează am rezumat în ghidul despre{' '}
        <Link href={serviceUrl('cazier-judiciar')}>cazierul judiciar</Link>.
      </p>

      <h2>Ce acte îți trebuie</h2>
      <p>
        Pentru persoane fizice: actul de identitate valabil, buletin sau pașaport. Atât, la ghișeu.
        Prin împuternicit, se adaugă procura notarială sau împuternicirea avocațială.
      </p>
      <p>
        Câteva situații particulare:
      </p>
      <ul>
        <li>
          Minorii nu își pot cere singuri cazierul: cererea o depune părintele sau reprezentantul legal, cu
          certificatul de naștere al copilului.
        </li>
        <li>
          Pentru altă persoană poți cere doar cu procură notarială sau prin avocat.
        </li>
        <li>
          Românii din diaspora pot da procură unei persoane din țară, ca să nu mai depindă de programările la consulat.
        </li>
        <li>
          Firmele primesc certificat de cazier pe persoana juridică, în baza CUI-ului și a împuternicirii semnate de
          reprezentantul legal. Îl cer mai ales la licitații și autorizări.
        </li>
      </ul>

      <h2>Unde ți se cere cazierul</h2>
      <p>
        Cel mai des la angajare, mai ales în pază, transport, educație, sănătate și instituții publice. Apoi la
        concursuri pentru posturi la stat, la dosarele de cetățenie sau rezidență, la autorizarea pentru arme, la
        adopție sau tutelă și la unele vize. Firmele îl depun la licitații publice și la autorizările din domeniile
        reglementate.
      </p>
      <p>
        Un detaliu care scutește drumuri duble: certificatul e valabil 6 luni, dar instituția care ți-l cere poate
        pretinde unul mai recent. Întreabă întâi ce vechime maximă acceptă, apoi cere-l.
      </p>

      <h2>Pe scurt</h2>
      <p>
        Taxa de cazier judiciar nu mai există din 2017; la ghișeu, documentul e gratuit. Când nu poți ajunge
        personal, cererea o depune un împuternicit cu procură notarială sau un avocat. Ghișeul poliției rămâne
        varianta cea mai simplă și fără niciun cost; detalii despre document în{' '}
        <Link href="/servicii/cazier-judiciar-online/">ghidul despre cazierul judiciar</Link>.
      </p>
    </ArticleLayout>
  );
}
