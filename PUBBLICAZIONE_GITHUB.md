# Pubblicazione PuntoPunto — 0.9.8.8.23.2.1

[English](PUBLISHING_EN.md)

## Distribuzione della landing · 30 novembre 2026

La radice apre la landing inglese alla prima visita. Le pagine `en/` e `it/` contengono l’intero testo in HTML. I pulsanti puntano a `editor.html`. La [sitemap](https://sandbox1115.github.io/PuntoPunto/sitemap.xml) contiene i due URL canonici. Dopo il rilascio si può indicarla a Google Search Console per monitorare la scansione.

Il repository e la cartella `dist/github-pages` condividono gli stessi percorsi pubblici. L’elenco `qa/runtime-files.json` comprende anche le pagine e gli asset della landing. Durante la build offline l’editor diventa `index.html` e vengono aggiornati i collegamenti delle pagine informative.

Repository: `Sandbox1115/PuntoPunto`, ramo `main`. Sito: https://sandbox1115.github.io/PuntoPunto/ . Pubblicazione della versione 0.9.8.8.23.2.1 autorizzata dal titolare l'11 novembre 2026. La release 23.1 è stata pubblicata il 10 novembre 2026.

## Preparazione e controlli

1. Modificare i sorgenti web, non copiare direttamente una distribuzione offline nel repository.
2. Aggiornare prima `CHANGELOG.md` in inglese, poi `CHANGELOG_IT.md`, guide, Privacy/Licenze se necessario, versione del lock, QA e percorso ZIP nel workflow.
3. Mantenere gli originali PDF.js e DMC con gli hash bloccati. Per Lora/Alegreya Sans conservare file originali, licenze OFL e `vendor/FONT_SOURCES.json`.
4. Verificare dati personali, credenziali, metadati dei campioni e contenuto di `qa/runtime-files.json`. Non includere progetti privati, screenshot, pagine di collaudo o archivio offline nella lista.
5. Eseguire dalla radice:

```sh
python3 qa/quality.py manifest --root .
python3 qa/quality.py verify --root . --mode web
python3 -m unittest discover -s qa/tests -v
node --test qa/tests/*.test.cjs
python3 qa/build.py --source . --output dist
```

Ripetere la build in una cartella temporanea esterna al repository e confrontare gli SHA-256 dei due ZIP per controllare la riproducibilità. Verificare le tre pagine e i flussi OXS/PDF su larghezze smartphone, tablet e desktop. I controlli Chromium non equivalgono al collaudo su tutti i dispositivi reali.

## Deploy

Sorgente raccomandata per un unico deploy vincolato ai test: **GitHub Actions**. Alla preparazione della release era attiva anche la pubblicazione dal ramo. `_config.yml` esclude i documenti e `qa/` anche da quella procedura; `.nojekyll` viene generato soltanto nella build del workflow. Per eliminare il deploy parallelo occorre selezionare GitHub Actions nelle impostazioni Pages con accesso amministrativo. Il workflow `.github/workflows/quality-pages.yml` valida sorgenti e regressioni, genera entrambi i pacchetti e pubblica soltanto `dist/github-pages`. Il job `deploy` dipende dal successo di `quality`. Le guide, i changelog e i test rimangono nel repository, non vengono serviti nell'artefatto Pages.

Dopo il push verificare il workflow relativo al commit, l'URL HTTPS, la versione visibile, il caricamento dei font e del motore PDF.js e l'assenza dei file esclusi. Non considerare la sola riuscita del push come conferma della pubblicazione.

## Rollback

Ripristinare tramite un nuovo commit la precedente versione verificata e lasciare che la stessa pipeline la ridistribuisca. Non riscrivere la cronologia pubblica. Conservare i backup dei progetti: l'interfaccia non cambia i formati OXS/JSON, ma i dati del browser dipendono dall'origine e dal dispositivo.


## Release 0.9.8.8.23.2.1 — 11 novembre 2026

Il rilascio OXS include i comandi di modifica mostrati solo in modalità Modifica, le preferenze del tessuto in un unico dialogo Vista, la vista ampia mobile e il tasto Schema funzionante, la marcatura con un singolo tap e il trascinamento senza marcature involontarie. Il logo, i font, PDF.js, il catalogo DMC e i salvataggi sono rimasti invariati. I pacchetti sono stati verificati prima del push; l'azione GitHub esegue di nuovo tutti i controlli QA prima del deploy.
