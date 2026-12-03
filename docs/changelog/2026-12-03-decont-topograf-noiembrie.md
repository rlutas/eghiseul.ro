# 03.12.2026 — Decontul cu topograful: octombrie marcat plătit, noiembrie calculat
<!-- categorie: clienti -->

## Pentru echipă

- **Octombrie e trecut ca plătit:** 1.161 lei pentru fiecare parte. Topograful a primit factura de comision de 135 lei și transferul de 1.026 lei.
- **Noiembrie:**
  - 41 de comenzi, încasat 4.309,60 lei;
  - taxe OCPI 965 lei, Stripe 108,51 lei, fără reclamă și fără curier;
  - **din noiembrie, 500 de lei pe lună pentru găzduire, domenii și programe** se scad înainte de împărțire, în fiecare lună (decizia lui Raul, 03.12);
  - partea fiecăruia pe noiembrie: 701,42 lei.
- **De plătit acum: 655,37 lei pentru fiecare parte.** Taxele OCPI întârziate au coborât octombrie la 1.114,95 lei, deci s-au plătit 46,05 lei în plus, iar suma asta se scade din noiembrie.
- Topograful facturează comisionul pe noiembrie, 60 de lei (4 comenzi × 15, TVA inclus), și primește 595,37 lei prin transfer.
- Două comenzi de pe standby n-au încă taxa OCPI trecută (~47 de lei). Intră singure în decontul pe decembrie.
- În decont, cei 500 de lei apar pe un rând separat, „Costuri comune ale platformei”, cu explicația: găzduire și servere, email, domenii, programe și AI, trimiterea emailurilor, unelte de reclamă. Se scad înainte de împărțire, deci fiecare parte suportă jumătate. Reclama apare separat.
- În portal, la „Decont lunar”, octombrie apare plătit, iar noiembrie arată suma de mai sus.

---

- `src/lib/collaborator/settlement.ts`: third `DISTRIBUTIONS` entry (on 2026-11-03, forMonth 2026-10, 1.161 per side, cash 1.026, invoiced 135).
- November checked against the bank statements: no imobiliare ads in Oct–Nov (Google Ads account 677-995-5005 billed nothing after 01.10), no courier on the 84 Oct–Nov orders, all 84 paid orders (9.890,82) in the settlement.
- Recomputed with `buildMonthlyStatement` (same as `/api/collaborator/earnings`): November `dueEach` 831,77, correction from October −46,05, commission 60, transfer 771,77.
- Same day: `FIXED_MONTHLY_COST` (500 lei from 2026-11) via `withFixedMonthlyCosts()`, which adds one period cost row per month in `/api/collaborator/earnings` and `/api/admin/collaborators/orders`. It lowers each side by 500 × 0,84 × 0,84 / 2 = 176,40: November 701,42 per side, due 655,37, commission 60, transfer 595,37. The statement row is now "Reclamă, găzduire, domenii, programe". Earlier months are unchanged.
