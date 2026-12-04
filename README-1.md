# Praktikum Tracker v4 — Buchbinderei Diller

Stundentracking für das Jahrespraktikum (FOS Medienproduktionstechnik,
August-Bebel-Schule Offenbach). Läuft als PWA komplett offline im Browser.

## Was v4 anders macht

- Neues Design: Ultramarin auf Papierweiß, große Schrift, hell und dunkel
- Startseite zeigt nur das Wichtige: Prozent, Stunden, Tage da, Tage noch, Fertig-Datum
- Die Naht: 100 Stiche = 100 Praktikumstage à 8 h, jede Reihe ein Viertel (200 h)
- 3 Bereiche statt 4: Übersicht, Tage (Kalender + Einträge), Statistik
- Zwischen den Bereichen wischen
- Einstellungen, Backup und Export im Zahnrad oben rechts
- Liquid Glass als Option (Einstellungen > Darstellung)
- Standardzeit jetzt 8–15 Uhr (7 h vor Ort + 1 h Lehrer = 8 h offiziell)

## Daten

Gleicher Speicherschlüssel und gleiches Format wie v3 (`diller-praktikum-v2`).
Backups aus v3 lassen sich direkt laden, Backups aus v4 auch in v3.
Läuft die neue Version unter derselben github.io-Adresse, sind die Daten sofort da.

## Auf GitHub Pages

Diese Dateien ins Root des Repos: `index.html`, `manifest.json`, `sw.js`,
`icon.svg`, `icon-192.png`, `icon-512.png`, `icon-512-maskable.png`, `apple-touch-icon.png`.
Bei jedem Update in `sw.js` die Cache-Version hochzählen.

## Backups

Daten liegen nur im localStorage dieses Browsers. Zahnrad > Backup speichern.
Die App erinnert alle 14 Tage daran.
