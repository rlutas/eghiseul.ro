import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/providers/query-provider";
import { AttributionTracker } from "@/components/analytics/attribution-tracker";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

// Homepage = hub de brand (audit SEO 02.11.2026, C1): title-ul nu mai începe cu
// „cazier", ca homepage-ul să nu concureze cu /servicii/cazier-judiciar-online/.
// Fără termene aici: „24-48 ore" contrazicea paginile de serviciu (H1); termenul
// stă doar în tabela `services` și pe pagina fiecărui serviciu.
const HOME_TITLE = "eGhișeul.ro — Servicii de obținere a documentelor, fără ghișeu";
const HOME_DESCRIPTION =
  "Obținem extras de carte funciară, extras de plan cadastral și alte acte cadastrale, plus certificatul constatator ONRC, fără să mergi la ghișeu.";

export const metadata: Metadata = {
  metadataBase: new URL("https://eghiseul.ro"),
  title: {
    default: HOME_TITLE,
    template: "%s | eGhiseul.ro",
  },
  description: HOME_DESCRIPTION,
  // `keywords` scos (09.09.2026): Google îl ignoră de ~15 ani, iar la noi era
  // IDENTIC pe 231 din 233 de pagini — inclusiv pe /gdpr/ și pe calculatoare.
  // Ca semnal nu valora nimic; ca amprentă era semnătura de generare la scară.
  authors: [{ name: "eGhiseul.ro" }],
  creator: "eGhiseul.ro",
  alternates: { canonical: "https://eghiseul.ro/" },
  // Confirmarea proprietății în Google Search Console. Stă în cod, nu ca fișier
  // răzleț în public/ — fișierul googleXXXX.html a rămas pe WordPress la
  // migrare și proprietatea a picat pe „neverificat" (12.08.2026). Nu șterge.
  verification: {
    google: "w6SjQgz9vo_z7BX04cgbOvc81kBNJjdYbJOxcVrG7NY",
  },
  openGraph: {
    type: "website",
    locale: "ro_RO",
    url: "https://eghiseul.ro/",
    siteName: "eGhiseul.ro",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [
      { url: "/og/default.png", width: 1200, height: 630, alt: "eGhiseul.ro — documente online" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["/og/default.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      {/* Google Analytics NU se mai încarcă necondiționat — gtag.js e injectat
          de CookieConsent DOAR după opt-in analitice (Consent Mode v2, default
          denied). Vezi docs/plans/2026-07-14-cookie-consent-gdpr.md. */}
      <head />
      <body className={`${inter.variable} font-sans antialiased`} suppressHydrationWarning>
        {/* Skip-to-content link for keyboard / screen-reader users. Hidden until focused. */}
        <a href="#main-content" className="skip-to-content">
          Sari la conținut
        </a>
        <QueryProvider>
          {/* Header + WhatsApp float live in the route-group layouts:
              `(eghiseul)` (static eghiseul chrome), `(order)` (chrome chosen
              per host, shared wizard/account) and `documentero/` — two brands,
              one deployment. See src/lib/brand/. */}
          {/* CookieConsent stă în layout-urile de grup, ca să citească brandul. */}
          {children}
          {/* Atribuire proprie (ce canal aduce comenzi). Nu e profilare
              cross-site și nu implică terți, deci nu depinde de consimțământul
              pentru cookies de marketing — spre deosebire de GA4, care e
              încărcat din CookieConsent doar după opt-in. */}
          <AttributionTracker />
        </QueryProvider>
      </body>
    </html>
  );
}
