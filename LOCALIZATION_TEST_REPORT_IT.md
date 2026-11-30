# Verifica della localizzazione di PuntoPunto

[English](LOCALIZATION_TEST_REPORT.md)

## Landing e passaggio all’editor · 30 novembre 2026

La prima visita alla radice apre la landing inglese. Gli URL dedicati `en/` e `it/` hanno titolo, descrizione, testo e otto risposte già nell’HTML. Il selettore aggiorna testo, indirizzo e nome accessibile dei comandi. La pagina di lingua esplicita ha la precedenza sulla preferenza salvata. Landing, editor, Privacy e Licenze condividono la chiave di lingua del browser.

Il test `qa/tests/test_landing.py` confronta le versioni statiche con il dizionario del selettore e verifica titoli principali, collegamenti tra lingue, canonical e sitemap. Le prove JavaScript dell’editor coprono traduzioni dei comandi, nomi dei filati, dati inseriti dall’utente e passaggio EN/IT. Per la verifica manuale aprire una FAQ, cambiare lingua e raggiungere l’editor.

## Copertura storica dell’editor

La revisione 0.9.8.8.19 ha verificato le descrizioni accessibili, le etichette OXS e i messaggi di esportazione PDF. La 21.2 ha esteso le verifiche a 489 filati DMC. La 21.3 ha coperto le azioni massive e i comandi da telefono. I dettagli dei rilasci sono nella [cronologia italiana](CHANGELOG_IT.md).
