# Plan: Angular-App aus den Figma-Designs (ohne Tailwind, normales CSS)

## Ausgangslage

- **`Leistungen/`** — Figma-Make-Export, technisch **React 18 + Vite + Tailwind CSS v4**.
  Dient als **Referenz (visuell & inhaltlich)** für die neue App und wird **nicht verändert**.
  - `src/app/App.tsx` — Slideshow-Wrapper, blättert durch 9 Design-Seiten.
  - `src/imports/` — 9 exportierte Seiten (Header, Diagram, Today, OpenDurationHelper,
    Categories, Entries, NoEntriesPast, HeaderFloating, Dialog), je `index.tsx` + SVG-Pfade.
  - Layout = reine Tailwind-Utility-Klassen mit absoluten Figma-Werten (`text-[22px]`, `px-[32px]` …).
  - Schrift wird im Markup als `font-['Coop:Bold']` / `font-['Coop:Regular']` referenziert;
    `src/styles/fonts.css` mappt diese aktuell nur auf Arial/Helvetica (Fallback).
- **`Schrift/`** — Coop-Schriftdateien (Regular, Bold, Condensed Bold, Expanded Rg/Bd) als
  `.woff` / `.ttf` / `.eot`.

## Entscheidungen

- **CSS-Strategie:** Pro Seite umschreiben → sauberes, **component-scoped CSS/SCSS**, jeweils dann,
  wenn die Seite implementiert wird. Kein globales Tailwind-Nachbau-CSS.
- **Schriftschnitte:** Nur **Coop Regular + Coop Bold** (nur diese werden in den Designs gebraucht).
- **App-Ordner:** Neue Angular-App in **`app/`**, auf gleicher Ebene wie `Leistungen/` und `Schrift/`.

## Schriftdateien — Ablageort

In der neuen App liegen die Fonts unter:

    app/public/fonts/coop/

Benötigte Dateien (aus `Schrift/` kopiert; `.eot` wird weggelassen):

    app/public/fonts/coop/Coop_W_Rg.woff
    app/public/fonts/coop/Coop_W_Rg.ttf
    app/public/fonts/coop/Coop_W_Bd.woff
    app/public/fonts/coop/Coop_W_Bd.ttf

Alles unter `app/public/` wird unter der URL-Wurzel ausgeliefert → erreichbar z. B. als
`/fonts/coop/Coop_W_Rg.woff`. Genau dieser Pfad wird im `@font-face` referenziert.

## Schritt-für-Schritt

### Phase 1 — Angular-App aufsetzen
1. Neue Angular-App in `app/` (SCSS, ohne SSR, Standalone-Components).
2. Grundgerüst für die Seiten-Slideshow (analog `App.tsx`, als Angular-Komponente).
   `Leistungen/` bleibt unangetastet.

### Phase 2 — Schrift einbinden
3. `app/public/fonts/coop/` anlegen, die 4 Coop-Dateien (Rg/Bd, woff+ttf) dorthin kopieren.
4. Globale `_fonts.scss` mit `@font-face`:
   - `font-family: 'Coop'`, `font-weight: 400` → Coop Regular
   - `font-family: 'Coop'`, `font-weight: 700` → Coop Bold
5. `--font-coop` als CSS-Variable + Body-Default setzen, damit die Schrift global greift.

### Phase 3 — Globale Basis (einmalig)
6. Designfarben als CSS-Variablen: `#100c08`, `#f5f4f3`, `#04775b`, `#696561`, `#d9d9d9` …
7. CSS-Reset / Box-Sizing-Basis.

### Phase 4 — Seiten pro Stück (iterativ, auf Zuruf)
8. Pro genannter Seite: Figma-Export aus `Leistungen/src/imports/<Seite>` lesen.
9. Als Angular-Standalone-Komponente nachbauen (`.ts` / `.html` / `.scss`).
10. Tailwind-Utilities → normales, scoped CSS übersetzen; SVGs übernehmen;
    `Coop:Regular/Bold` → `font-family: 'Coop'` + passendes `font-weight`.
11. Komponente in Navigation einhängen und im Browser prüfen.

### Phase 5 — Laufend
12. Wiederkehrende Bausteine (Buttons, Header …) bei Bedarf in gemeinsame Komponenten extrahieren.

## Grundsätze

- `Leistungen/` ist **read-only Referenz** — niemals verändern.
- Kein Tailwind in der neuen App; ausschliesslich normales CSS/SCSS.
