# 03.12.2026 — Decontul avocatei pe noiembrie
<!-- categorie: plati -->

## Pentru echipă

- **Noiembrie:** 93 de comenzi pe cele 4 site-uri, 31.553,89 lei cu TVA, pe partea cabinetului. Traducerea, legalizarea, apostila notarilor și livrarea nu intră.
- **Cheltuieli scăzute:** angajați 12.000, programe 1.000, contabilitate 1.500 și reclama la cazier fiscal 377 lei (campania e oprită din 03.12).
- **Celibatul din iulie (retur și dispută bancară):** cabinetul preia partea lui din pierdere, adică 488,60 din retur și 751,33 din dispută. Dacă banca ne dă dreptate la dispută (decizie până pe 6 ianuarie), cei 751,33 lei revin cabinetului în decontul următor.
- **Către cabinet pe noiembrie:** factura de onorarii 1.395 + factura lunară 1.250 + transfer 678,53 = 3.323,53 lei.
- **Ce mai e de plătit cabinetului** (în admin, la „Deconturi închise”, cu total jos):
  - septembrie: transferul TM, 3.165,82;
  - octombrie: factura de onorarii 1.470 + transferul TM 957,44 = 2.427,44;
  - noiembrie: tot, 3.323,53;
  - **total 8.916,79 lei**, la care se adaugă decembrie.

---

- `src/lib/admin/avocat-settlements.ts`: November entry (93 positions, transfer 678,53, `paid: false`); October note: monthly invoice and transfer paid, onorarii 1.470 outstanding.
- Ads cost read in Google Ads 933-520-0143 for last month (12–30.11): 377 RON. The two TFVDH lines use the cabinet share 698 / 1.308,80 of the refund (916,16) and of the dispute (1.308,80 + 100 fee).
- `AvocatSettlement.unpaid` lists the parts still owed; `settlementOutstanding()` feeds the status chip and the footer total in `/admin/colaboratori`. September: transfer; October: onorarii + transfer; November: everything.
- Excel: `buildAvocatDecontWorkbook` with these cost lines.
