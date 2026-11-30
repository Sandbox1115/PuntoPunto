# Controlli di rilascio di PuntoPunto

[English](RELEASE_CHECKS.md)

## Landing bilingue · 30 novembre 2026

- Controllare che la radice apra la landing e che i pulsanti delle due lingue portino a `editor.html`. Aprire il campione OXS e un PDF nell’editor.
- Verificare titoli e descrizioni, un solo H1 per pagina, collegamenti tra le lingue, canonical, assenza di noindex sulle landing, sitemap, destinazioni locali e collegamenti esterni.
- Verificare le otto FAQ, la demo e la lingua selezionata passando all’editor. Controllare le destinazioni di ritorno da Privacy e Licenze.
- Eseguire le suite Python e Node e generare entrambe le distribuzioni. Verificare i manifesti SHA-256 e controllare che l’indice offline apra l’editor senza richiedere la landing.
- Dopo il deploy controllare il commit servito da Pages e le risposte HTTP pubbliche. L’idoneità tecnica all’indicizzazione è verificabile al rilascio; la presenza effettiva nell’indice dipende dal motore di ricerca.

## Verifiche precedenti

La baseline dell’editor è 0.9.8.8.23.2.1. I controlli storici comprendono interazioni OXS, aggiornamenti PDF, salvataggi, font e asset originali. I dettagli dei singoli rilasci sono nel [changelog](CHANGELOG_IT.md). Per i comandi di build e distribuzione vedi [Pubblicazione](PUBBLICAZIONE_GITHUB.md).
