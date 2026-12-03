# CHANGELOG – MED.ritl (RIEMER Tools)

Medikamenten-Plan: Tages- und Wochenübersicht, wann welches Medikament eingenommen wird – zum Abhaken · #ritl_med
Neueste Version oben.

## V1.0.4 · 03.12.2026 · DEV
**Neu**
- **Home-Bildschirm-App (S-29, R-25):** MED läuft vom iPhone-Home-Bildschirm wie eine App (Manifest, Symbole 180/192/512/maskable, Statusleiste `black-translucent`, kein Weißblitz). Mobil-Umfang: voll.
- Zurück-Chip in der App auch in der Plan-Bearbeitung (schließt die Bearbeitung); Modulwechsel bleiben im Verlauf.
- Erststart in der App: Lizenz und „Daten aus Backup übernehmen“ oder leer beginnen.
- Beim Zurückkommen in die App (nach längerer Pause): Ansicht neu zeichnen, Backup-Abgleich anstoßen.

**Geändert**
- RITL-UI 1.9: Header am Handy einzeilig, „⋯“-Menü als Bottom-Sheet.
- Handy: Tab-Leiste unten einzeilig (4 Reiter, nur Symbol + Name), Fußzeile scrollt am Ende des Inhalts mit, Header fest am oberen Rand, Tippziele ≥ 44 px.

## V1.0.3 · 02.12.2026 · DEV
**Behoben**
- Mobil: Tipp auf „Datum wählen“ (Tag, Woche, Zeitraum) öffnet jetzt die Kalenderauswahl. Das Datumsfeld liegt unsichtbar über der Anzeige und nimmt den Tipp direkt entgegen.

## V1.0.2 · 02.12.2026 · DEV
**Geändert**
- Backup-Hinweis: Beim zentralen Backup (Stufe C) liegen Pläne und Einnahmen (Gesundheitsdaten) auf dem RIEMER-Server; die Server-Stufe ist freiwillig (Anleitung und Backup-Dialog).
- Fußzeile präzisiert: „Häkchen lokal gespeichert, Server nur mit zentralem Backup“.
- README und LICENSE ergänzt.

## V1.0.1 · 01.12.2026 · DEV
**Neu**
- **MEDPLAN.ritl:** eigenes Ribbon für die Pläne – Übersicht des gewählten Plans (Medikament, Stärke, ab/bis, Morgen – Mittag – Abend, Tablettenzahl je Tag) und Bearbeiten: Medikamente, Stärke, Änderungen ab Datum oder ab einem Ereignis (z. B. „Ket-Start“), Ende, aktiv/inaktiv. Weitere Pläne neu anlegen oder kopieren; aktive Pläne erscheinen in TAG, WOCHE und MEDDASHBOARD.
- **MEDDASHBOARD.ritl:** Woche, Monat oder Jahr mit Einnahmetreue, Eingenommen, Versäumt, Tabletten, Verlauf als Diagramm, Tabellen je Medikament und je Zeitpunkt.
- **Export (ritl-export):** Gesamt-Export im Header sowie XLSX/PPTX-Knöpfe an Plan-Übersicht, Verlauf, Je Medikament und Je Zeitpunkt.
- Datumsauswahl: Klick auf das angezeigte Datum (TAG, WOCHE, MEDDASHBOARD) öffnet den Kalender.
- Offene Ereignisse (z. B. Ket-Start) lassen sich direkt in TAG mit Datum festlegen.

**Geändert**
- Plan und Ket-Start stehen nicht mehr in der Anleitung („?“), sondern in MEDPLAN; die Anleitung erklärt nur noch die Bedienung.
- Kalender-Knopf „Ket-Start“ im Header entfällt (Ereignis in TAG bzw. MEDPLAN festlegen); neuer Header-Knopf Export.
- Backup enthält jetzt alle Pläne; Häkchen und Ket-Start aus V1.0 werden übernommen.

**Behoben**
- Beim Weiterblättern unter TAG springen die Pfeile nicht mehr – das Datum hat eine feste Breite.

## V1.0 · 01.12.2026 · DEV
**Neu**
- Erste Version als RIEMER Tool (aus dem Einzel-HTML vom selben Tag übernommen).
- **TAG.ritl:** Morgen, Mittag und Abend als Boxen (Bereichsfarben Blau/Bernstein/Violett), jedes Medikament zum Abhaken, „Alle“ je Einnahmezeitpunkt, Tagesfortschritt, Hinweise an Tagen mit Änderung (neue Einnahme, höhere Dosis).
- **WOCHE.ritl:** sieben Tage mit Kalenderwoche, Abhaken direkt in der Woche, Fortschritt je Tag, Tageskopf öffnet die Tagesansicht, Drucken.
- Plan ab 01.12.2026 (Medikamente nur mit den ersten drei Buchstaben): Des, Fam, Ket, Pen 200 mg, Alp 200 mg mit Steigerung am 15.12. (400 mg) und 01.01. (600 mg).
- Ket-Start über das Kalender-Symbol festlegbar – ab diesem Tag Ket abends, Des abends entfällt.
- Backup über ritl-bk in drei Stufen (settings · datenbank · storage): lokal, OneDrive-/SharePoint-Ordner und zentral bzw. Server als Datenquelle – Häkchen auf Handy und Computer gleich.
- Header RITL-UI, Hell/Dunkel, Module im Link (#tag, #woche), Mobil mit Tab-Leiste unten, Anleitung mit Plan-Tabelle.
