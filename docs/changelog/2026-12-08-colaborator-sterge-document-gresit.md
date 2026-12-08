# 08.12.2026 — Topograful poate șterge un document încărcat greșit
<!-- categorie: documente -->

## Pentru echipă

- Mircea are acum buton **„Șterge”** lângă fiecare PDF încărcat de el în comandă (cere confirmare: „Da, șterge”).
- După ștergere clientul nu mai vede documentul. Dacă era singurul, comanda trece înapoi „În procesare”.
- Când Mircea încarcă apoi documentul corect, clientul primește **din nou** emailul „documentul e gata”.
- Ștergerea apare în istoricul comenzii: ce fișier, cine l-a șters, dacă fusese deja livrat clientului.
- Nu poate șterge contractul, convenția sau actele clientului — doar ce a încărcat el.
- Prima folosire: la comanda E-261208-Q23LE (Copie inventar de coordonate) fusese încărcat un extras CF simplu; l-am șters noi, comanda așteaptă documentul corect de la Mircea.

Procedura: [Servicii imobiliare prin topograf](../admin/servicii/imobiliare-topograf.md).

---

## Tehnic

- `src/lib/collaborator/delete-upload.ts` — `deleteCollaboratorUpload()`: doar `metadata.source = 'collaborator'` (și `generated_by` = utilizatorul, din portal); șterge rândul din `order_documents` + obiectul S3; dacă nu mai rămâne niciun document al colaboratorului și comanda e `document_ready` → `processing`. Istoric: `order_history` `admin_action` cu `new_value.action = 'collaborator_document_deleted'` (fără migrare: tipul era deja permis).
- `DELETE /api/collaborator/orders/[id]/upload-pdf?docId=` — aceleași gărzi ca la upload (`requireCollaboratorForOrder` + `orders.pdf_upload`); previzualizarea de admin nu poate șterge.
- `deliverCollaboratorResult`: cheia de idempotență a emailului devine `collaborator-deliver-<id>-r<n>` după n ștergeri (`deliveryEmailKey`). Fără ștergeri rămâne cheia veche, deci un document suplimentar tot nu trimite al doilea email. Înainte, documentul corect urcat în 24h de la cel greșit nu mai pleca pe email.
- Portal: buton în cardul „Documente” din `/colaborator/orders/[id]`, confirmare în doi pași.
- Teste: `tests/unit/lib/collaborator/delete-upload.test.ts`.
- Incident: E-261208-Q23LE — PDF `10199100350.pdf` (extras CF) livrat la 08:13 pe „Copie inventar de coordonate”, email trimis clientului; echipa a mutat comanda pe `document_received`. Fișierul a fost șters cu aceeași funcție.
