import Link from 'next/link';
import type { ReactNode } from 'react';
import type { PublicServiceFacts } from '@/lib/services/public-facts';

/**
 * Homepage FAQ — rich answers (lists + internal links) for display + a `plain`
 * string for the FAQPage JSON-LD (schema text must match the visible meaning).
 * `HOMEPAGE_FAQS` (derived) keeps the {question, answer} shape used by
 * buildHomepageGraph. Internal links boost the service hub pages (SEO).
 *
 * Terms are NOT written here: they come from the `services` row through
 * `getPublicServiceFacts()` (same text as the service pages). Hardcoded
 * „24-48 de ore" / „instant pe email" contradicted the service pages (SEO
 * audit 02.11.2026, H1). A term missing from the DB is left out, not guessed.
 */
export interface HomepageFaqItem {
  question: string;
  answer: ReactNode;
  plain: string;
}

const A = 'text-primary-600 font-medium underline hover:text-primary-700';

/** „ în 3-5 zile lucrătoare" when the term is known, else empty. */
function inTerm(facts: PublicServiceFacts, slug: string): string {
  const t = facts[slug]?.term;
  return t ? ` în ${t}` : '';
}

export function buildHomepageFaqItems(facts: PublicServiceFacts): HomepageFaqItem[] {
  // Discontinued services (src/lib/services/discontinued.ts) have no FAQ here:
  // the homepage FAQ talks about what eGhișeul.ro obtains, and their pages
  // carry their own informational FAQ.
  const cfTerm = facts['extras-carte-funciara']?.term;
  const constatatorTerm = facts['certificat-constatator']?.term;
  return [
  {
    question: 'Pot obține documente dacă sunt în străinătate?',
    answer: (
      <>
        <p><strong>Da.</strong> Formularul se completează online, de oriunde. Poți obține:</p>
        <ul>
          <li><Link href="/servicii/extras-de-carte-funciara/" className={A}>Extras de carte funciară</Link>, extras de plan cadastral, identificare imobil</li>
          <li><Link href="/servicii/certificat-constatator-online/" className={A}>Certificat constatator</Link> de la Registrul Comerțului</li>
        </ul>
        <p>Extrasul de carte funciară și certificatul constatator vin pe email.</p>
      </>
    ),
    plain: 'Da. Formularul se completează online, de oriunde. Poți obține extras de carte funciară, extras de plan cadastral, identificare imobil și certificat constatator de la Registrul Comerțului. Extrasul de carte funciară și certificatul constatator vin pe email.',
  },
  {
    question: 'Documentele obținute prin eGhișeul sunt valabile?',
    answer: (
      <>
        <p><strong>Da.</strong> Documentele le eliberează instituțiile competente ale statului român:</p>
        <ul>
          <li>Extrasul CF și extrasul de plan cadastral — de la ANCPI</li>
          <li>Certificatul constatator — de la Registrul Comerțului (ONRC)</li>
        </ul>
      </>
    ),
    plain: 'Da. Documentele le eliberează instituțiile competente ale statului român: extrasul CF și extrasul de plan cadastral de la ANCPI, certificatul constatator de la Registrul Comerțului (ONRC).',
  },
  {
    question: 'Ce metode de plată acceptați?',
    answer: (
      <>
        <p>Acceptăm următoarele metode de plată:</p>
        <ul>
          <li><strong>Card bancar</strong> — Visa, Mastercard, Maestro (plată securizată prin Stripe cu 3D Secure)</li>
          <li><strong>Transfer bancar</strong> — RON sau EUR</li>
        </ul>
        <p>Toate tranzacțiile sunt procesate securizat și primești factură fiscală.</p>
      </>
    ),
    plain: 'Acceptăm card bancar (Visa, Mastercard, Maestro) cu plată securizată prin Stripe cu 3D Secure și transfer bancar în RON sau EUR. Toate tranzacțiile sunt procesate securizat și primești factură fiscală.',
  },
  {
    question: 'Cum funcționează livrarea documentelor?',
    answer: (
      <>
        <p><strong>Pe email:</strong> extras de carte funciară{inTerm(facts, 'extras-carte-funciara')}, certificat constatator ONRC{inTerm(facts, 'certificat-constatator')}.</p>
        <p>Termenul fiecărui document e cel afișat pe pagina serviciului. Pentru livrările prin curier primești notificare și tracking.</p>
      </>
    ),
    plain: `Pe email: extras de carte funciară${inTerm(facts, 'extras-carte-funciara')}, certificat constatator ONRC${inTerm(facts, 'certificat-constatator')}. Termenul fiecărui document e cel afișat pe pagina serviciului.`,
  },
  {
    question: 'Ce fac dacă am nevoie de traducere legalizată?',
    answer: (
      <>
        <p>Oferim servicii complete de <strong>traducere legalizată</strong> pentru toate documentele:</p>
        <ul>
          <li>Traduceri autorizate în engleză, germană, franceză, spaniolă și alte limbi</li>
          <li>Apostilare pentru recunoaștere internațională</li>
          <li>Supralegalizare pentru țările care nu sunt parte la Convenția de la Haga</li>
        </ul>
        <p>Poți comanda traducerea odată cu documentul sau separat. Contactează-ne pe WhatsApp pentru detalii.</p>
      </>
    ),
    plain: 'Oferim traducere legalizată în engleză, germană, franceză, spaniolă și alte limbi, plus apostilare pentru recunoaștere internațională și supralegalizare pentru țările care nu sunt parte la Convenția de la Haga.',
  },
  {
    question: 'Ce este extrasul de carte funciară și când am nevoie de el?',
    answer: (
      <>
        <p><strong><Link href="/servicii/extras-de-carte-funciara/" className={A}>Extrasul de carte funciară</Link></strong> este documentul de la ANCPI care arată situația juridică a unui imobil. Ai nevoie de el pentru:</p>
        <ul>
          <li>Vânzare sau cumpărare proprietate</li>
          <li>Obținere credit ipotecar</li>
          <li>Verificare sarcini și ipoteci</li>
          <li>Moșteniri și partaje</li>
          <li>Închiriere sau autorizații de construire</li>
        </ul>
        <p>{cfTerm ? <>Îl primești în format digital pe email, în {cfTerm}.</> : <>Îl primești în format digital pe email.</>}</p>
      </>
    ),
    plain: `Extrasul de carte funciară este documentul de la ANCPI care arată situația juridică a unui imobil. Este necesar pentru vânzare sau cumpărare proprietate, credit ipotecar, verificare sarcini și ipoteci, moșteniri sau autorizații de construire.${cfTerm ? ` Îl primești în format digital pe email, în ${cfTerm}.` : ''}`,
  },
  {
    question: 'Ce documente sunt necesare pentru a solicita documente online?',
    answer: (
      <>
        <p>Pentru a solicita documente prin eGhișeul ai nevoie de:</p>
        <ul>
          <li><strong>CNP</strong> (Codul Numeric Personal)</li>
          <li><strong>Date personale</strong> — nume, prenume, data și locul nașterii</li>
          <li><strong>Adresă de livrare</strong> — unde dorești să primești documentul</li>
          <li><strong>Act de identitate</strong> — poză cu buletinul/cartea de identitate</li>
          <li><strong>Selfie pentru verificare</strong> — pentru confirmarea identității</li>
        </ul>
        <p>Procesul de verificare este necesar pentru securitatea ta și conformitatea legală. Completezi formularul online, încarci documentele și noi ne ocupăm de restul.</p>
      </>
    ),
    plain: 'Ai nevoie de CNP, date personale (nume, prenume, data și locul nașterii), adresă de livrare, poză cu actul de identitate și un selfie pentru verificarea identității. Procesul de verificare este necesar pentru securitate și conformitate legală.',
  },
  {
    question: 'Ce este certificatul constatator și când este necesar?',
    answer: (
      <>
        <p><strong><Link href="/servicii/certificat-constatator-online/" className={A}>Certificatul constatator</Link></strong> este emis de Registrul Comerțului (ONRC) și conține datele înregistrate despre o firmă:</p>
        <ul>
          <li>Denumire, sediu social, CUI</li>
          <li>Asociați și administratori</li>
          <li>Capital social și obiect de activitate</li>
          <li>Puncte de lucru și sucursale</li>
        </ul>
        <p>Este necesar pentru licitații, contracte, verificări due-diligence și orice situație în care trebuie să dovedești existența legală a unei firme.{constatatorTerm ? ` Îl primești pe email, în ${constatatorTerm}.` : ''}</p>
      </>
    ),
    plain: `Certificatul constatator este emis de Registrul Comerțului (ONRC) și conține datele înregistrate despre o firmă: denumire, sediu, asociați, administratori, capital social. Este necesar pentru licitații, contracte și verificări due-diligence.${constatatorTerm ? ` Îl primești pe email, în ${constatatorTerm}.` : ''}`,
  },
  ];
}

/** Plain {question, answer} pairs for FAQPage JSON-LD. */
export function toFaqSchemaPairs(items: HomepageFaqItem[]) {
  return items.map((i) => ({ question: i.question, answer: i.plain }));
}