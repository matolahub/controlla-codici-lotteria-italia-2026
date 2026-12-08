# Lotteria Italia 2026: i nostri biglietti

Una pagina per controllare se i nostri biglietti della Lotteria Italia 2026 hanno vinto un premio giornaliero (Affari Tuoi) o un premio dell'estrazione finale del 6 gennaio 2027.

## Cosa fa

- **Premi giornalieri, in automatico.** A ogni apertura la pagina scarica l'[elenco ufficiale dei vincitori](https://ldt.lotteria-italia.it/ldtwins/pdf/wins.pdf), lo legge e controlla tutti i biglietti per serie, numero e codice di 10 cifre.
- **Estrazione finale.** Dopo il 6 gennaio basta incollare l'elenco dei biglietti vincenti nel riquadro "Estrazione finale" e la pagina segnala le eventuali vincite.
- **Biglietti modificabili.** Dal riquadro "Modifica biglietti" si possono aggiungere o togliere biglietti. Le modifiche restano salvate nel browser.
- **Ricerca.** Il campo "Cerca numero" filtra le schede mentre si scrive.

Se il sito ufficiale non risponde, la pagina usa i dati incorporati, aggiornati al 05/12/2026, e lo segnala in arancione.

## Come si usa

È un solo file, `index.html`, senza build né dipendenze da installare. La libreria pdf.js che legge il PDF viene caricata da jsDelivr.

- **In locale:** apri `index.html` con un server, ad esempio `python3 -m http.server`, e poi vai su `http://localhost:8000`.
- **Online:** il sito è pubblicato su Netlify direttamente dalla cartella principale del repo.

## Da sapere

- Per i premi giornalieri valgono solo i codici registrati entro le **23:59 del 13 dicembre 2026** (app MyLotteries, lotteria-italia.it, SMS o telefono).
- I premi giornalieri sono di 10.000 €, e di 20.000 € dal 21 al 27 dicembre.
- Per riscuotere una vincita serve il **biglietto cartaceo**: conservateli tutti.
- Una vincita va sempre confermata su [lotteria-italia.it](https://www.lotteria-italia.it) o in ricevitoria. Questa pagina è solo un promemoria.
