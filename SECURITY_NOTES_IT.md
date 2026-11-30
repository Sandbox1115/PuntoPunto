# Sicurezza, dipendenze e dati dei progetti

[English](SECURITY_NOTES.md)

## Landing e indicizzazione

Le pagine pubbliche italiana e inglese presentano contenuti statici e il fiore di esempio. La sitemap elenca esclusivamente le due landing. Progetti aperti, PDF e progressi personali sono elaborati nel browser. La preferenza linguistica è salvata sullo stesso dominio dell’editor. Font, immagini, script e animazione sono distribuiti con il sito.

## Editor e dipendenze

Il motore PDF.js 6.4.299, il relativo worker e il catalogo DMC sono verificati mediante SHA-256. I limiti dei PDF restano 30 MB e 2.000 pagine. L’editor usa risorse locali e limita l’esecuzione dei contenuti PDF. Il pacchetto offline incorpora le risorse richieste per aprire lo schema senza server. Le licenze di PDF.js, dei filati e dei font sono riportate nella pagina [Licenze](licenze.html).

I salvataggi dipendono dal browser e dall’origine. Esportare un backup JSON prima di eliminare i dati del sito. Per i metadati tecnici dell’hosting e le informazioni di contatto ancora da completare consultare [Privacy](privacy.html). Le segnalazioni tecniche pubbliche devono escludere progetti riservati e dati personali.
