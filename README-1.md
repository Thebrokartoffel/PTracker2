# Praktikum Tracker — Buchbinderei Diller

Stundentracking fuer das Jahrespraktikum (FOS Medienproduktionstechnik,
August-Bebel-Schule Offenbach). Laeuft als PWA komplett offline im Browser.

## Kernidee: zwei parallele Zaehler

| | Was es zaehlt | Wofuer |
|---|---|---|
| **Offiziell** | Pauschal 8 h pro Anwesenheitstag, egal wann du gehst | Betrieb + Schule, zaehlt fuer die 800 h |
| **Real** | Echte Anwesenheitszeit aus Beginn/Ende | Nur fuer dich, zur Kontrolle |

Beide laufen unabhaengig auf 800 h zu und haben eine eigene Prognose
mit eigenem voraussichtlichen Enddatum.

## Auf GitHub Pages hochladen

1. Neues Repository anlegen, z. B. `praktikum-tracker` (public)
2. Diese 4 Dateien ins Root hochladen:
   `index.html` · `manifest.json` · `sw.js` · `icon.svg`
3. Settings → Pages → Source: `Deploy from a branch` → Branch `main`, Ordner `/ (root)` → Save
4. Nach ~1 Minute erreichbar unter
   `https://DEIN-NAME.github.io/praktikum-tracker/`
5. Auf dem Handy oeffnen → Teilen/Menue → **Zum Home-Bildschirm hinzufuegen**

## Wichtig: Backups

Die Daten liegen ausschliesslich im localStorage dieses Browsers.
Browserdaten loeschen = Daten weg. Unter **Mehr → Datensicherung**
regelmaessig ein Backup als `.json` speichern. Die App erinnert alle
14 Tage daran.

## Update einspielen

Neue `index.html` ins Repo hochladen. Der Service Worker holt sich die
neue Version beim naechsten Start automatisch (Network-first fuer HTML).
Bestehende Eintraege bleiben erhalten, weil sie im localStorage liegen
und nicht in der Datei.
