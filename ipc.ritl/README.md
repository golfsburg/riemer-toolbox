# IPC.ritl

IPC-Report auswerten – Kategorien, Kategorie-Δ je Kunde, Cross-Selling-Lücken und Kunden-Steckbrief · RIEMER Tools `#ritl_ipc`.

**Online:** https://golfsburg.github.io/riemer-toolbox/ipc.ritl/
**Lizenz:** `LicenseRef-Proprietary` – siehe [LICENSE](LICENSE)

> 🔒 Geschütztes Tool: `index.html` ist nur die Schlüssel-Abfrage (Tool-ID `ipc-ritl`). Der eigentliche Code wird nach
> erfolgreicher Lizenzprüfung vom Server geladen – siehe [`../lizenz/LIZENZVERWALTUNG.md`](../lizenz/LIZENZVERWALTUNG.md).

## Bereiche
KPI · Kategorien (Baum aus „IPC-Disc-Groups“) mit Gewinnern und Verlierern je Kategorie · Cross-Selling-Lücken (Kunde × Unterkategorie) ·
Power-Tabelle mit Spaltenfiltern · Kunden-Steckbrief mit allen Kennzahlen und Kategorien.

**Daten & Import:** IPC-Report (SAP-BI-Export, XLSX mit den Blättern „Report“ und „IPC-Disc-Groups“) einlesen – Kopfzeile, Spaltengruppen und
Kontrollsummen werden automatisch erkannt. Ein Datenstand = Segment + Monat; mehrere Monate und Segmente stehen nebeneinander.
**Exporte:** XLSX und PowerPoint (ritl-export), immer die gefilterte Sicht.

Grundgerüst aus JFC.ritl. Änderungen je Version: [CHANGELOG](CHANGELOG.md)

**Kundendaten bleiben lokal** im Browser (IndexedDB) bzw. in der Backup-Datei `Backup_IPC-ritl.json` (ritl-bk) – nichts geht von selbst auf den Server.

## Home-Bildschirm-App (Regel S-29)
`manifest.webmanifest` und die Symbole (`apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`) liegen in diesem Ordner
und sind in `index.html` und im Tool-Head verlinkt.

© 2026 Peter Riemer · toolbox@riemer.co
