import { LegalLayoutDocumentero } from '@/components/documentero/legal-layout';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { documenteroBreadcrumb, documenteroOrganizationNode, documenteroWebsiteNode } from '@/lib/seo/documentero-schema';
import { DOCUMENTERO_INDEXABLE } from '@/config/documentero-nav';

const PATH = '/politica-de-confidentialitate/';

export const metadata = buildPageMetadata({
  brand: 'documentero',
  title: 'Politica de confidențialitate',
  description: 'documentero.ro este un site informativ: fără cookie-uri, fără analiză de trafic, fără formulare. Ce date tehnice primește serverul de găzduire.',
  path: PATH,
  noindex: !DOCUMENTERO_INDEXABLE,
});

export const revalidate = 86400;

/**
 * documentero.ro is an informational site (12.2026): no forms, accounts or
 * payments on its pages, so the policy covers only browsing data and the
 * consent-based tags of the shared cookie banner
 * (src/components/consent/cookie-consent.tsx). Same structure as the
 * cazierfiscal.com policy.
 */
export default function Page() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      documenteroOrganizationNode(),
      documenteroWebsiteNode(),
      documenteroBreadcrumb([{ name: 'Acasă', path: '/' }, { name: 'Politica de confidențialitate', path: PATH }], PATH),
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <LegalLayoutDocumentero title="Politica de confidențialitate" path={PATH} updated="7 decembrie 2026">
        <p>
          <strong>documentero.ro</strong> este un site informativ. Nu are formulare, conturi, plăți sau newsletter și nu îți
          cere nume, CNP, acte de identitate ori date de contact.
        </p>

        <h2>1. Cookie-uri și măsurarea traficului</h2>
        <p>
          Site-ul nu plasează cookie-uri și nu folosește instrumente de analiză, de publicitate sau de urmărire
          (fără Google Analytics, fără pixeli de reclamă). Nu salvează nimic în browserul tău.
        </p>

        <h2>2. Date tehnice</h2>
        <p>
          Ca la orice site, serverul de găzduire primește la fiecare cerere date tehnice (adresa IP, tipul de
          browser, ora cererii), necesare ca pagina să ajungă la tine și ca site-ul să fie protejat de abuzuri.
          Aceste jurnale sunt păstrate de furnizorul de găzduire (Vercel) pe o perioadă scurtă și nu sunt folosite
          pentru a te identifica sau pentru publicitate.
        </p>

        <h2>3. Comenzi plasate înainte de 7 decembrie 2026</h2>
        <p>
          Cine a plasat o comandă înainte de această dată o poate urmări în continuare pe pagina de status a
          comenzii. Datele din acele comenzi se prelucrează conform contractului încheiat la momentul comenzii,
          care cuprinde și informarea privind datele personale.
        </p>

        <h2>4. Drepturile tale</h2>
        <p>
          Pentru că site-ul nu colectează date personale, nu există date despre tine pe care să le putem accesa,
          rectifica sau șterge. Ai oricând dreptul să depui o plângere la Autoritatea Națională de Supraveghere a
          Prelucrării Datelor cu Caracter Personal (ANSPDCP), www.dataprotection.ro.
        </p>

      </LegalLayoutDocumentero>
    </>
  );
}
