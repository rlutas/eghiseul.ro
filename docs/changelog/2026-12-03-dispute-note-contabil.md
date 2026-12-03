# 03.12.2026 — Disputele bancare, explicate în Decontări
<!-- categorie: plati -->

## Pentru echipă

- În **Decontări**, rândurile cu dispute bancare (chargeback) au acum o notă care explică ce s-a întâmplat. Contabilul nu mai trebuie să întrebe.
- **Comanda de certificat de celibat din 11.07:** clientul a primit retur 916,16 lei pe 11.11. Pe 16.11 a deschis dispută pe toată suma de 1.308,80 lei. Stripe a contestat-o automat pe 02.12, iar decizia băncii vine până pe 06.01.2027.
- **Taxa de 100 lei din 16.10:** e taxa de contestare pentru disputa de 79,99 lei (extras CF plătit prin vechiul site). Disputa a fost pierdută pe 29.10.
- **De reținut:** Stripe ia 100 lei la deschiderea disputei și încă 100 lei când o contestăm. Când clientul cere banii înapoi, faceți ori retur, ori contestație, niciodată amândouă pe aceeași plată fără să vorbiți cu Raul.

---

`DISPUTE_NOTES` in `src/lib/accounting/disputes.ts` adds an owner note to a dispute row whatever its status. It is keyed by the disputed charge id, or by the balance transaction id for fee lines, which carry no charge reference. `describeDisputeRow` takes the row id; `refreshDisputeRows` passes it. The fee label now says that countering costs another 100 lei. The two existing rows were re-described directly in `stripe_payout_transactions`, because the local Stripe key returns 401. The 79,99 charge has no order in the platform (old WordPress), so it is outside the topograph settlement.
