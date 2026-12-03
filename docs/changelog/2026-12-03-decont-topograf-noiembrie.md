# 03.12.2026 — Decontul cu topograful: octombrie marcat plătit, noiembrie calculat
<!-- categorie: clienti -->

## Pentru echipă

- **Octombrie e trecut ca plătit:** 1.161 lei pentru fiecare parte. Topograful a primit factura de comision de 135 lei și transferul de 1.026 lei.
- **Noiembrie:**
  - 41 de comenzi, încasat 4.309,60 lei;
  - taxe OCPI 965 lei, Stripe 108,51 lei, fără reclamă și fără curier;
  - partea fiecăruia pe noiembrie: 877,82 lei.
- **De plătit acum: 831,77 lei pentru fiecare parte.** Taxele OCPI întârziate au coborât octombrie la 1.114,95 lei, deci s-au plătit 46,05 lei în plus, iar suma asta se scade din noiembrie.
- Topograful facturează comisionul pe noiembrie, 60 de lei (4 comenzi × 15, TVA inclus), și primește 771,77 lei prin transfer.
- Două comenzi de pe standby n-au încă taxa OCPI trecută (~47 de lei). Intră singure în decontul pe decembrie.
- În portal, la „Decont lunar”, octombrie apare plătit, iar noiembrie arată suma de mai sus.

---

- `src/lib/collaborator/settlement.ts`: third `DISTRIBUTIONS` entry (on 2026-11-03, forMonth 2026-10, 1.161 per side, cash 1.026, invoiced 135).
- November checked against the bank statements: no imobiliare ads in Oct–Nov (Google Ads account 677-995-5005 billed nothing after 01.10), no courier on the 84 Oct–Nov orders, all 84 paid orders (9.890,82) in the settlement.
- Recomputed with `buildMonthlyStatement` (same as `/api/collaborator/earnings`): November `dueEach` 831,77, correction from October −46,05, commission 60, transfer 771,77.
