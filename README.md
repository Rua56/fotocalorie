# FotoCalorie

Conta le calorie con una foto, in italiano. Modello: **CalAI / CalBuddy** (Starter Story: la copia israeliana in ebraico è arrivata a oltre 80k $/mese con creator pagati a percentuale), rifatto per il mercato italiano.

## Cosa fa

- Foto del piatto (o descrizione a parole) → Claude riconosce il piatto, separa i componenti (pasta, condimento, formaggio, olio), stima porzioni, calorie e macronutrienti. I totali li calcola il codice.
- Correzione a parole ("senza olio", "erano 2 fette") e scelta della porzione (½ … doppia).
- Diario per giorno e pasto, obiettivo calorico (Mifflin-St Jeor, con soglia minima prudente), grafico della settimana, esportazione/importazione.
- **Niente account e niente dati di salute sul server**: il diario resta nel `localStorage` del telefono; la foto viene ridotta nel browser (1024 px) ed elaborata in memoria.
- Web app installabile (manifest, icone): si aggiunge alla schermata Home, niente App Store.
- SEO: `/calorie` e 30 schede `/calorie/<piatto>` con valori per porzione vera.
- Programma creator `/creator`: link `?c=codice` → cookie 60 giorni → `metadata.creator` sulla sessione Stripe e sull'abbonamento. 50% per 12 mesi.

## Prezzi

5 analisi gratuite per browser (cookie firmato + tetto per IP). **Pro 4,99 €/mese o 29,99 €/anno** con Stripe Checkout senza account (stesso schema di Formulista: cookie firmato con l'id abbonamento, ricontrollato ogni 2 giorni; il link `/api/pro?sid=…` attiva Pro su un altro dispositivo; `/api/portale` per disdire). Codici promozionali abilitati nel Checkout.

## Variabili d'ambiente (Vercel)

| Nome | A cosa serve |
|---|---|
| `ANTHROPIC_API_KEY` | obbligatoria per l'analisi |
| `STRIPE_SECRET_KEY` | attiva i limiti gratuiti e l'abbonamento; senza, le analisi sono illimitate |
| `PASS_SECRET` | facoltativa, firma i cookie (se manca si deriva dalla chiave Stripe) |
| `ANTHROPIC_MODEL` | facoltativa, predefinito `claude-opus-5-5` con effort basso |
| `SITO_URL` | dominio definitivo per sitemap e canonical |

## Comandi

```
npm install
npm run prova -- foto.jpg   # analisi reale, serve ANTHROPIC_API_KEY (senza argomenti prova una descrizione)
npm run dev
```

Regione Vercel fra1. Progetto Vercel `fotocalorie`.
