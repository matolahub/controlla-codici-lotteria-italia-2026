# Lotteria Italia 2026: i nostri biglietti

Una pagina per controllare se i nostri biglietti della Lotteria Italia 2026 hanno vinto un premio giornaliero (Affari Tuoi) o un premio dell'estrazione finale del 6 gennaio 2027.

## Cosa fa

- **Premi giornalieri, in automatico.** A ogni apertura la pagina scarica l'[elenco ufficiale dei vincitori](https://ldt.lotteria-italia.it/ldtwins/pdf/wins.pdf), lo legge e controlla tutti i biglietti per serie, numero e codice di 10 cifre.
- **Estrazione finale.** Dopo il 6 gennaio basta incollare l'elenco dei biglietti vincenti nel riquadro "Estrazione finale" e la pagina segnala le eventuali vincite.
- **Biglietti condivisi.** Dal riquadro "Modifica biglietti" si possono aggiungere o togliere biglietti. Biglietti ed elenco della finale sono salvati su Netlify e uguali per tutti; per salvare serve un PIN.
- **Ricerca.** Il campo "Cerca numero" filtra le schede mentre si scrive.

Se il sito ufficiale non risponde, la pagina usa i dati incorporati, aggiornati al 05/12/2026, e lo segnala in arancione.

## Come si usa

- `public/index.html`: la pagina. La libreria pdf.js che legge il PDF viene caricata da jsDelivr.
- `netlify/functions/dati.mjs`: la funzione `/api/dati` che legge e salva biglietti ed elenco della finale su Netlify Blobs.

**Online:** il sito va pubblicato su Netlify collegando questo repo (le funzioni non vanno con il caricamento a mano). Nelle impostazioni del sito, in *Environment variables*, imposta `EDIT_PIN` con il PIN per salvare le modifiche.

**In locale:** `npm install`, poi `EDIT_PIN=1234 npx netlify-cli dev` e apri `http://localhost:8888`.

## Da sapere

- Per i premi giornalieri valgono solo i codici registrati entro le **23:59 del 13 dicembre 2026** (app MyLotteries, lotteria-italia.it, SMS o telefono).
- I premi giornalieri sono di 10.000 €, e di 20.000 € dal 21 al 27 dicembre.
- Per riscuotere una vincita serve il **biglietto cartaceo**: conservateli tutti.
- Una vincita va sempre confermata su [lotteria-italia.it](https://www.lotteria-italia.it) o in ricevitoria. Questa pagina è solo un promemoria.
