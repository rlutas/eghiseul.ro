# 07.12.2026 — Catalog restrâns: caziere și stare civilă nu mai primesc comenzi
<!-- categorie: comenzi -->

## Pentru echipă

- De azi **nu se mai pot plasa comenzi** pentru cazier judiciar (PF, PJ), cazier auto, cazier fiscal, certificat de integritate, certificat de naștere, căsătorie, celibat și extrasele multilingve. Nu se mai pot comanda nici pe eghiseul.ro, nici pe documentero.ro sau cazierfiscal.com.
- **Comenzile deja plătite merg mai departe normal**: le procesați din admin ca până acum (documente, AWB, emailuri, facturi).
- În „Comandă telefonică” aceste servicii nu mai apar în listă. Dacă sună un client pentru ele, nu se poate face comanda; paginile site-ului explică de unde obține documentul direct de la instituție.
- Rămân active: certificat constatator, extras de carte funciară, toate serviciile cu topograful, apostila.
- Emailurile automate de recuperare, „mai ai nevoie de…”, reminderul de expirare, cererea de recenzie, campaniile pe serviciu și campania warm-up nu mai pleacă pentru serviciile oprite. Emailurile despre comenzile deja plătite (status, AWB, document gata, factură) pleacă în continuare.

---

Rezumat tehnic:

- `src/lib/services/discontinued.ts`: `DISCONTINUED_SERVICE_SLUGS` (11 sluguri), `isServiceDiscontinued()`, `WARMUP_CAMPAIGN_PAUSED`. Rândurile din `services` rămân `is_active = true`, ca fluxul comenzilor plătite să nu se rupă.
- Gărzi 410 `SERVICE_DISCONTINUED`: `POST /api/orders/draft`, `POST /api/orders/[id]/submit` (neplătite), `POST /api/orders/[id]/payment`, `POST /api/orders/[id]/bank-transfer` (înregistrare nouă).
- `brandSellsService()` refuză sluguri oprite pe orice brand, deci wizardul `/comanda/<slug>` dă 404 (și `isOrderPathBlockedOnHost` în proxy).
- Cron: `recovery-emails`, `reengage-orders`, `lifecycle-emails` (expirare) sar peste serviciile oprite; `warmup-campaign` oprit.
- Admin `orders/new` și catalogul din contul clientului ascund serviciile oprite.
- Paginile publice ale celor 11 servicii rămân 200, indexabile, fără preț/buton/Offer în schema (`buildInformationalPageGraph`, `HowToObtainBox`); scoase din nav, homepage, `/servicii/`, footer, llms.txt.
- documentero.ro și cazierfiscal.com: site-uri informative, fără comandă, fără date de firmă; `termeni-si-conditii`, `politica-de-anulare`, `contact` → redirect permanent spre home.
