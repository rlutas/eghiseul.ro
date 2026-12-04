# 04.12.2026 — Texte noi pe paginile de cazier și stare civilă
<!-- categorie: seo -->

## Pentru echipă

- Paginile de cazier judiciar, cazier auto, cazier fiscal, certificat de integritate și acte de stare civilă descriu procedura neutru: clientul completează formularul, semnează online împuternicirea, iar cererea se depune pe baza ei. Documentul îl eliberează instituția.
- Am scos de pe homepage, din „Despre noi” și de pe paginile de serviciu insignele și frazele de tipul „avocat colaborator”, „avocat în Barou”, „onorariu avocat inclus” și „noi depunem cererea”.
- La fel pe documentero.ro și cazierfiscal.com (titluri, „Despre”, ghiduri, footer). Pe cazierjudiciaronline.com și ecazier.ro schimbarea e în repo-ul lor.
- Prețurile, termenii, formularele de comandă și pașii din admin nu se schimbă.
- Imaginile care apar când distribuiți un link documentero.ro sau cazierfiscal.com pe WhatsApp/Facebook au text nou.
- La telefon și pe WhatsApp, folosiți aceeași formulare: „cererea se depune pe baza împuternicirii pe care o semnați online”.

---

Copy-only change; no logic, prices, routes or flows changed.

- `src/components/home/*`: hero, why-us, how-it-works, final CTA, featured services, footer disclosure and the homepage FAQ (one FAQ item removed, together with its JSON-LD).
- Service pages (cazier PF/PJ/auto/fiscal, integritate, naștere/căsătorie/celibat, extras multilingv) and related guides: titles, meta descriptions, JSON-LD descriptions, FAQ answers and body copy use neutral wording ("cererea se depune pe bază de împuternicire").
- `despre-noi`, `despre-noi/raul-lutas` and `llms.txt` were updated to match.
- Generic legal information stays (who may request a document under Legea 119/1996, "consultă un avocat" on calculators).
- Not changed: terms and conditions, privacy policy, GDPR page, contracts and invoices.
- Share images: `public/og/documentero-2026-12.png` and `public/og/cazierfiscal-2026-12.png` replace the `*-default.png` files (new names so social caches refresh); referenced from `src/lib/brand/brands.ts`. Unused `public/images/documentero/avocat-tarta-ana-gabriela.webp` removed.
