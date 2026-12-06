# CHANGELOG – IPC.ritl (RIEMER Tools)

IPC-Report auswerten: Kategorien & Cross-Selling. Neueste Version oben.

## V0.1.3 · 06.12.2026 · DEV
**Behoben**
- Backup bei Datenquelle „lokal“ und „Ordner“ behält die Lizenz-Stufe (datenbank/storage); nur Server/zentral ist auf Einstellungen begrenzt (ritl-bk 2.15 nachgebessert).
- „Backup einrichten“ sperrt am Server datenbank/storage mit dem Hinweis „Kundendaten bleiben lokal“.

## V0.1.2 · 06.12.2026 · DEV
**Geändert**
- **Kundendaten nie ins zentrale Backup:** Das Backup-Adapter-Objekt begrenzt die zentrale Stufe (Server / zentrales Backup) fest auf Stufe 1 · settings (`zentralMax:'settings'`, ritl-bk 2.15). Datenstände (Stufe 2) und Original-Reports (Stufe 3) gehen nur noch lokal bzw. in den Ordner der Firma – egal, was Lizenz oder Servermodus erlauben. Anleitung und Backup-Texte entsprechend angepasst.
- Δ € / Δ % je Kategorie (Baum, Steckbrief, Gesamt-Export, Power-Tabelle) rechnen jetzt mit geprüften Zahlen: fehlende oder ungültige Werte zählen als 0, es erscheint nie `NaN` oder `Infinity`.

**Unverändert**
- Import, Datenstände, Filter, KPI, Lücken, Power-Tabelle und Export wie V0.1.1.

## V0.1.1 · 05.12.2026 · DEV
- Grundgerüst aus JFC.ritl: Import IPC-Report, Datenstände, Kategorien, Filter, KPI-Kacheln, Cross-Selling-Lücken, Power-Tabelle, Steckbrief, Export (XLSX/PPTX).
