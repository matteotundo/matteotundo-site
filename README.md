# matteotundo.com

Sito personale di Matteo Tundo, costruito con [Astro](https://astro.build) e pubblicato su GitHub Pages.
A ogni modifica sul ramo `main` il sito si ricompila e si pubblica da solo (in un paio di minuti).

**Sito online:** https://matteotundo.github.io/matteotundo-site/

## Dove sono i contenuti

| Cosa | File |
|---|---|
| Un brano (catalogo + scheda) | `src/works/<nome-brano>.md` |
| Agenda | `src/data/agenda.yaml` |
| Recordings | `src/data/recordings.yaml` |
| Biografia | `src/pages/biography.astro` |
| Testo della pagina Scores | `src/pages/scores.astro` |
| Menu, piè di pagina, social | `src/layouts/Base.astro` |
| Grafica | `src/styles/site.css` |

L'elenco delle partiture autoprodotte nella pagina Scores si costruisce da solo dai brani con `selfPublished: true`.

## Aggiungere una data in Agenda

In `src/data/agenda.yaml` aggiungi una voce (l'ordine nel file non conta, il sito ordina per data):

```yaml
- date: '2027-03-15'          # serve per ordinare e per la linea del tempo
  label: 15 Mar. 2027         # come appare sul sito
  text: Cuoio, for cello and electronics, performed by Elide Sulsenti. Lugano (CH).
  link: https://...           # facoltativo: rende cliccabile tutto il testo
```

Per più giorni aggiungi `end: '2027-03-17'`. Per rendere cliccabile solo una parte del testo: `[parole](https://...)`.

## Aggiungere un brano

Crea `src/works/nuovo-brano.md` (il nome del file diventa l'indirizzo: `matteotundo.com/nuovo-brano`):

```markdown
---
title: Nuovo brano
year: '2027'
page: true                    # false = solo riga nel catalogo, senza scheda
selfPublished: true           # compare nella pagina Scores
subtitle: for cello and electronics.
details:
- label: duration
  text: 10'00'' ca.
- label: première
  text: 15 March 2027, Lugano (CH), performed by ...
- text: dedicated to ...
- label: Technical notes
  text: |
    The electronic part consists of ...
    Stereo sound diffusion.
  italic: true
catalogue:
- category: Solo              # Solo, Chamber, Ensemble/Orchestra, Acousmatic, Audiovisual, Installation, Live performance
  text: ', for cello and electronics.'
  order: 1                    # posizione nella categoria
---
Qui le note di programma, un paragrafo per blocco di testo.
```

Per un brano pubblicato da un editore, al posto di `selfPublished` usa:

```yaml
publisher:
  name: Stradivarius Edizioni
  url: https://label.stradivarius.it/...
```

## Indirizzi vecchi di Wix

Gli indirizzi che su Wix avevano nomi provvisori (es. `copia-di-flysch`) rimandano automaticamente a quelli nuovi. L'elenco è in `astro.config.mjs`.

## Prima pubblicazione su GitHub

1. Crea un nuovo repository (anche privato va bene se il tuo piano GitHub lo consente per Pages; altrimenti pubblico).
2. Carica tutti i file di questa cartella, **compresa la cartella nascosta `.github`**.
3. In **Settings → Pages**, alla voce **Source** scegli **GitHub Actions**.
4. Nella scheda **Actions** vedi la pubblicazione in corso; alla fine il sito è su `https://<tuo-utente>.github.io/<nome-repository>/`.

## Dominio (ultimo passo)

In **Settings → Pages → Custom domain** scrivi `www.matteotundo.com`, poi nei DNS del dominio (oggi gestiti da Wix) si impostano i record che GitHub indica. Il sito si adatta da solo al nuovo indirizzo.

## Lavorare in locale (facoltativo)

```
npm install
npm run dev
```
