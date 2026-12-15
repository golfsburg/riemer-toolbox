# CHANGELOG – DRIVE.ritl (RIEMER Tools)

Fahrtenbuch, Fahrzeuge, Tanken, Werkstatt, Pickerl §57a und Statistik · #ritl_drive
Neueste Version oben.

## V2.5.1 · 15.12.2026 · DEV
**Geändert**
- Dev-Folgeversion nach der Beta V2.5: gleicher Stand wie V2.5, nur Versionsnummer. Weitere Entwicklung ab hier.

## V2.5 · 15.12.2026 · BETA
Freigabe-Fassung aus DEV V2.4.10 – fasst die DEV-Versionen V1.2 bis V2.4.10 seit Stabil V1.1 zusammen (Details in den Einträgen darunter).

**Neu**
- **Home-Bildschirm-App (Regel S-29, Rollout R-25, Mobil-Umfang „voll“):** DRIVE.ritl lässt sich am iPhone über „Teilen → Zum Home-Bildschirm“ als App ablegen (eigenes Symbol, Manifest im Loader-Ordner, Statusleiste durchscheinend, kein Weißblitz im Dunkelmodus). In der App gibt es in jedem Modul einen Zurück-Chip, beim ersten Start ohne Daten die Wahl „Daten aus Backup übernehmen“ oder leer beginnen, und beim Zurückkommen nach mehr als 5 Minuten einen Abgleich.
- **Ziehen zum Aktualisieren** in der App bewusst deutlich (erst ab ≈ 220 px Fingerweg, Schwelle 110 px).
- **Export XLSX/PPTX (Regel S-27, Rollout R-23, Baustein ritl-export 1.0.1):** Jede Datentabelle lässt sich einzeln als XLSX oder PPTX speichern – Fahrtenbuch, Tankvorgänge, Werkstatt & Kosten, Werkstätten, Pickerl je Fahrzeug, Begutachtungen, Fristen nach §57a, Kennzahlen, Auswertung, Fahrtzwecke und Kosten je Fahrzeug, Fahrzeuge, Orte und Fahrer. Die Diagramme (Tank-Verbrauch/Preis, Auswertung in STATS) gibt es als PPTX. Im Kopf öffnet **Export** den Gesamt-Export mit Auswahl (eine XLSX mit einem Blatt je Tabelle, eine PPTX mit Titel- und Inhaltsfolie). Die Auswahl wird im Backup (Einstellungen) mitgesichert.
- Die bisherigen Exporte (XLSX, PDF, CSV, Report PDF/PowerPoint/XLSX, „Alle Daten“) bleiben unverändert in den Werkzeugleisten und stehen im Export-Dialog zusätzlich als „eigene Datei“.
- **Tool-Typ „Datenbank“ (Pilot, Regel S-23):** DRIVE.ritl ist als Typ `datenbank` gekennzeichnet (Adapter `typ:'datenbank'`, `ritl.json` `typ`; am Server steht `tools.typ` bereits darauf). Fahrten, Fahrzeuge, Tanken, Werkstatt und Pickerl bleiben wie bisher in der Datenbank des Tools – keine Projektdateien.
- **Module im Link (Regel S-21):** Jedes Modul hat einen eigenen Link mit `#name` (#fahrt, #log, #tank …). Ein Link oder Lesezeichen öffnet direkt dieses Modul, Neu laden bleibt im Modul, „Zurück“/„Vor“ im Browser wechseln zwischen den zuletzt geöffneten Modulen.
- **Teilen-Blatt beim Speichern am Handy und Tablet:** Exporte und „Backup speichern“ öffnen am Touchscreen das Teilen-Blatt („In Dateien sichern“, AirDrop, Mail) – in der Home-Bildschirm-App zeigte iOS Downloads bisher nur als Vorschau. Am Computer bleibt es beim normalen Download; lässt der Browser das Teilen nicht zu, wird ebenfalls normal geladen.
- **Einheitliches Backup (ritl-bk 2.0):** Das Backup kommt jetzt aus dem gemeinsamen Baustein aller RIEMER Tools. Fenster und Abläufe bleiben wie gewohnt.
- **Neue Begriffe:** Datenquelle **A · Lokal**, **B · Ordner**, **C · Server** und Stufe **1 · settings**, **2 · datenbank**, **3 · storage** (kurz z. B. C3).
- **„Backup einrichten“:** zeigt oben, was die Lizenz höchstens erlaubt (z. B. „Lizenz: höchstens C3“) und das Kontingent. Du wählst Datenquelle und Stufe darunter; was über der Lizenz liegt, ist gesperrt („· durch die Lizenz begrenzt“). Die Wahl gilt für DRIVE.ritl auf allen Geräten. „Vorgabe der Lizenz verwenden“ setzt sie zurück.
- **Datenquelle wechseln** mit Rückfrage – der Stand wird dabei übernommen (in den Ordner geschrieben bzw. mit dem Server abgeglichen).
- **Fenster „Backup“ › 03 Zentral:** Stände der Historie lassen sich mit 🗑 löschen; darunter steht die Belegung „x von y MB“.
- Ein neues Gerät ohne eigene Daten übernimmt den Stand vom Server bzw. aus dem Ordner ohne Rückfrage.
- **Stufe 3 · storage** enthält alle Belege (Fotos, PDFs); bei C3 gehen sie einzeln über den Server auf deine anderen Geräte.
- **Backup-Stufe je Lizenz:** Die Stufe (settings, datenbank oder storage) legt der Anbieter im Lizenz-Admin fest. Sie gilt auf allen Geräten und in allen RIEMER Tools – das Backup muss nicht mehr auf jedem Gerät eingerichtet werden. Mit storage werden die Belege auf jedem Gerät abgeglichen.
  - Lokal (01) gilt die Stufe der Lizenz (bei A mindestens datenbank). Zentral (02): bei B die Stufe der Lizenz (mindestens datenbank), bei A settings, ohne Server-Freigabe höchstens datenbank.
  - Zentrales Sichern ist mit Lizenz immer eingeschaltet. Nur „Lokal in den Ordner sichern“ bleibt je Gerät (der Ordner muss auf jedem Gerät verknüpft werden).
- „Backup einrichten“ öffnet sich mit Lizenz nicht mehr von selbst (nur bei A, solange kein Ordner verknüpft ist) und zeigt oben die Stufe der Lizenz; die Auswahl ist gesperrt („durch die Lizenz festgelegt“).
- **Datenquelle je Lizenz (Admin):** Welche Variante gilt, legt der Anbieter im Lizenz-Admin fest – nicht mehr du selbst.
  - **A · Ordner ist die Datenbank (Datenhoheit):** Die Datei `Backup_DRIVE-ritl.json` im verknüpften OneDrive-/SharePoint-Ordner ist der aktuelle Stand. DRIVE.ritl lädt sie beim Start, schreibt jede Änderung nach wenigen Sekunden zurück und erkennt Änderungen anderer Geräte (beim Zurückkehren ins Fenster und alle 20 s). Jeder Stand hat eine Nummer; bei gleichzeitigen Änderungen fragt das Tool „Stand im Ordner übernehmen“ oder „Meinen Stand behalten“. Ein leeres neues Gerät übernimmt den Stand im Ordner ohne Rückfrage. Konfliktkopien von OneDrive werden angezeigt. Am Server liegen nur die Einstellungen (settings) samt Ordnername – Fahrzeuge, Fahrten und Kosten bleiben im Ordner.
  - **B · Server ist die Datenbank:** „Server ist die Datenquelle“ ist automatisch eingeschaltet (Stufe datenbank oder storage) – auf allen Geräten und in jedem Browser, auch ohne vorher „Backup einrichten“.
- „Backup einrichten“ zeigt die Variante der Lizenz und sperrt die Auswahl, die dazu nicht passt. Ohne verknüpften Ordner öffnet es sich bei Variante A beim Start von selbst.
- Ziehen zum Aktualisieren (Home-Bildschirm-App) gleicht bei Variante A mit dem Ordner ab.
- Server als Datenquelle (RITL-Sync, Vorbild MUSTER.ritl V3.2): Häkchen „Server ist die Datenquelle“ in „Backup einrichten“ › 02 Zentral (schaltet „zentral sichern“ mit ein), Stufen settings, datenbank und storage (storage nur mit Datenquelle). Nur wählbar, wenn die Lizenz im Admin mit „Server freigeben“ freigeschaltet ist – sonst gesperrt mit Hinweis und normales zentrales Backup.
- Abgleich: beim Start und nach dem Wiederverbinden Serverstand holen, Änderungen nach 2,5 s mit Stand-Nummer speichern, alle 60 s und beim Zurückkehren ins Fenster prüfen; Konfliktdialog „Neuerer Stand am Server“ (Meinen Stand behalten / Serverstand übernehmen). Ein leeres neues Gerät übernimmt den Serverstand ohne Rückfrage.
- Belege (Foto, PDF) bei Tanken, Ausgaben und Pickerl – gespeichert in der Dateiablage RITLF, Fotos verkleinert; mit storage über den Server einzeln abgeglichen (Kontingent 50 MB je Lizenz).
- Status in 03 Zentral „Server ist die Datenquelle · Stufe … · Stand n“, Tooltip am Backup-Symbol „Server (Datenquelle)“.
- Höhenmeter bergauf/bergab in der Fahrt und im Fahrtenbuch, aktuelle Höhe während der Live-Fahrt.
- Backup-Stufe **storage** für 01 Lokal: alles aus `datenbank` plus alle Dateien der Dateiablage (IndexedDB `drive_files`). Noch lädt DRIVE.ritl selbst keine Dateien hoch (z. B. Belege, Fotos) – die Stufe ist dafür vorbereitet und sichert bis dahin wie `datenbank`.
- GPS-Strecken direkt an TRACK.ritl übergeben (Fahrt › „→ TRACK.ritl“, LOG › „GPX → TRACK.ritl“ für alle gefilterten Fahrten mit Strecke); Übergabe über „ritl-handoff“ auf der Toolbox-Domain, TRACK.ritl öffnet sich mit #ritl-handoff.
- Eigenes App-Symbol für „Zum Home-Bildschirm“ (iPhone/iPad) statt Buchstabe „D“.
- Home-Bildschirm-App: oben nach unten ziehen zum Aktualisieren (mit Geräte-Abgleich: Daten vom Server holen, sonst neu laden).
- Mehr › „Aktualisieren“ und „App neu laden“.
- STATS.ritl: zu „Alle“ gibt es immer auch „Keine“ (Fahrzeugauswahl).
- Kilometer, die nicht im Fahrtenbuch stehen (z. B. Fahrzeuge nur mit Tank- und Ausgaben-Daten), werden aus den km-Ständen von Tanken, Ausgaben und Pickerl ergänzt – in Diagramm, Tabelle, Kennzahlen, Fahrtzwecken (eigene Farbe „nicht im Fahrtenbuch“) und Kosten je 100 km.
- Geräte-Abgleich über das zentrale Backup (Stufe datenbank): Änderungen gehen automatisch auf den Server, beim Öffnen und beim Zurückkehren in die App wird der neueste Stand der anderen Geräte geholt; bei Konflikt Rückfrage (Server-Stand übernehmen oder eigenen hochladen). „Jetzt abgleichen“ im Backup-Dialog.
- Tanken: aus zwei von Menge, Preis je Einheit und Betrag wird der dritte berechnet (die zuletzt eingegebenen zwei zählen).
- Driverslog-Pro-Export wird erkannt (Fahrten und Ausgaben): Spalten fertig zugeordnet, Kategorie aus Fahrtzweck bzw. distanceBusiness/Commute/…, Ausgaben-Datei wird in Tankvorgänge, Ausgaben und Pickerl-Begutachtungen aufgeteilt, Werkstätten aus dem Ort übernommen.
- Neues Fahrzeug beim Import: Name aus dem Dateinamen, Bauart und „historisch“ wählbar.

**Geändert**
- RITL-UI 1.9: Header am Handy einzeilig (≤ 64 px), „Schnell erfassen“ bleibt angeheftet, alles andere im „⋯“-Bottom-Sheet.
- Handy-Layout wie MUSTER mobil: Header und Tab-Leiste fest am Rand, Fußzeile scrollt mit dem Inhalt und sitzt über der Tab-Leiste, Hinweise (Toast) über der Tab-Leiste.
- **Bereichsfarben eindeutig (S-28):** eine Farbe = eine Funktion im ganzen Tool. Zone a (Blau): Übersicht/Status – Überblick, Summen, Tankstatistik, Statistik-Kennzahlen, Service-Fälligkeit, Pickerl je Fahrzeug, Fristen §57a · Zone b (Laubgrün): Arbeiten/Eingabe – Fahrten, Tankvorgänge, Werkstatt & Kosten, Werkstätten, Begutachtungen, Fahrzeuge, Orte & Fahrer, Vergleich einstellen · Zone c (Bernstein): Auswertung – Diagramm, Fahrtzwecke, Kosten je Fahrzeug · Zone d (Violett): Einstellungen. Gegenüber V2.4.8 lag Zone c doppelt (Fristen und Auswertung); die Fristen sind jetzt Zone a, die Begutachtungsliste Zone b.
- **Bereichsfarben (Regel S-28, Rollout R-24):** Boxen und Kennzahl-Kacheln tragen je Funktion eine Farbe (Tokens `--zone-a..d`, hell/dunkel; keine Zone auf Rot). Zuordnung: Zone a (Blau): Übersicht/Kennzahlen – Überblick, Summen, Tankstatistik, Statistik-Kennzahlen · Zone b (Laubgrün): Arbeiten/Eingabe – Fahrten, Tankvorgänge, Werkstatt & Kosten, Werkstätten, Fahrzeuge, Orte & Fahrer, Vergleich einstellen · Zone c (Bernstein): Planung/Auswertung – Service-Fälligkeit, Pickerl je Fahrzeug, Begutachtungen, Fristen §57a, Diagramm, Fahrtzwecke, Kosten je Fahrzeug · Zone d (Violett): Einstellungen. Je Ansicht höchstens 4 Zonen.
- R-21 (Enter/Esc), R-22 (Ribbon kompakt) und R-23 (Export XLSX/PPTX) waren bereits in V2.4.7 enthalten.
- **Enter/Esc in Dialogen (Regel S-25, Rollout R-21):** Ein zentraler Tastenhandler: Enter löst den Hauptknopf aus (in Textfeldern; nicht in Mehrzeilenfeldern, Auswahl, Checkboxen, Knöpfen), Esc schließt genau eine Ebene. Info-Dialoge ohne Hauptknopf (Menü, Anleitung) schließen mit Enter; im Favoriten-Dialog ist „Schließen“ der Hauptknopf.
- **Ribbon kompakt (Regel S-26, Rollout R-22):** Die Modul-Leiste ist nur noch ≈45 px hoch (vorher 70 px), zeigt nie eine Bildlaufleiste und blendet bei vielen Modulen eine Verlaufskante ein; der Tastaturfokus auf einem Reiter ist sichtbar.
- Bausteine: **RITL-UI 1.7**, **ritl-bk 2.14**, neu **ritl-export 1.0.1** (mit JSZip 3.10.1).
- **Scrollen nach Ebenen (Regel S-18 neu, Rollout R-20):** Bei offenem Dialog (Fahrt/Fahrzeug, Menü, Hilfe, Favoriten, Backup) scrollt die Seite im Hintergrund nicht mehr – weder Mausrad noch Touch noch Tastatur; die Sperre kommt zentral aus RITL-UI 1.7. `overscroll-behavior:contain` gilt nur noch für Dialoge. Das Mausrad über dem Ribbon scrollt wieder die Seite (eigener `wheel`-Handler entfernt); Listen reichen am Ende an das Fenster weiter.
- Bausteine aktualisiert: **RITL-UI 1.7**, **ritl-bk 2.14**.
- Backup-Baustein auf **ritl-bk 2.12** aktualisiert (Verhalten für Typ „Datenbank“ unverändert).
- **Scrollen (R-15):** Der Kopfbereich läuft beim Scrollen aus dem Bild, die Modul-Leiste (Ribbon) bleibt oben stehen. Das Mausrad über der Leiste schiebt nur die Leiste seitlich, nie die Seite; Dialoge und innere Listen scrollen für sich. Anker-Sprünge berücksichtigen die Leistenhöhe. Am Handy bleibt die untere Tabbar unverändert.
- **Aktualisieren ohne Neuladen:** Mit Geräte-Abgleich (C · Server bzw. B · Ordner) gleicht **Mehr › Aktualisieren** bzw. das Ziehen nach unten in der Home-Bildschirm-App jetzt sofort ab – neuere Stände werden geholt, eigene Änderungen gesendet, mit Meldung „Abgeglichen“. Die App wird dabei nicht mehr neu geladen; eine neue Version holt weiter **App neu laden**. Ohne Geräte-Abgleich lädt „Aktualisieren“ wie bisher neu.
- **Backup:** Geöffnetes Modul und auf-/zugeklappte Bereiche werden wieder mitgesichert und beim Wiederherstellen eines Backups übernommen. Sie zählen nicht als Änderung (kein neuer Stand am Server, im Ordner oder in der Historie), und der automatische Abgleich zwischen Geräten lässt die Ansicht jedes Geräts unverändert.
- Mit Lizenz gilt die Vorgabe sofort, ohne dass sich „Backup einrichten“ öffnet (nur bei B ohne verknüpften Ordner).
- C · Server mit Stufe 1 gleicht nur die Einstellungen über den Server ab; die Daten bleiben im Browser.
- **Favoriten › OneDrive & SharePoint:** Ordner-Status und Knöpfe wie im Fenster „Backup“ (Ordner verknüpfen, Zugriff erneuern, In Ordner teilen, Aus Ordner übernehmen).
- Stufe 1 · settings sichert Auswertungen, Filter, Favoriten und Einstellungen; das gerade offene Modul und auf-/zugeklappte Bereiche bleiben je Gerät (ältere Backups mit diesen Angaben lassen sich weiter laden).
- **Aktualisieren** (Ziehen nach unten bzw. Mehr › Aktualisieren) lädt die App neu und gleicht dabei mit dem Server bzw. Ordner ab.
- „Backup einrichten“ erscheint ohne Lizenz schon beim ersten Start.
- Von der Lizenz festgelegte Häkchen und Stufen (Datenquelle A und B) tragen den Hinweis „durch die Lizenz festgelegt“ – die Sperre ist gewollt.
- Gesperrte storage-Zeile unter 02 Zentral: „nur mit ‚Server ist die Datenquelle‘ (Freigabe im Admin)“ statt „zentral folgt später“.
- In der Admin-Vorschau zeigt 02 Zentral (und der Status im Backup-Fenster) „Admin-Vorschau – zentrale Funktionen hier nicht verfügbar“ statt einer stillen Sperre.
- Variante A funktioniert nur in Chrome oder Edge am Computer. In Safari, Firefox und auf iPhone/iPad erklärt das Tool das im Backup-Dialog; Daten lassen sich dort nur per „Backup speichern“ in den Ordner legen.
- Bei Variante A ersetzt der Ordner-Abgleich das automatische Sichern in den Ordner; 03 Zentral zeigt „Am Server nur Einstellungen (Datenhoheit)“.
- Ersetzt den Geräte-Abgleich aus V1.3; wer ihn mit Stufe datenbank genutzt hat, behält ihn als „Server ist die Datenquelle“ (sofern freigegeben).
- Offline-Version: zentrales Backup und Datenquelle immer aus, Abschnitt 03 Zentral ausgeblendet.
- Fußzeile mit toolbox@riemer.co, immer am unteren Fensterrand.
- Die laufende Live-Fahrt bleibt auf dem Gerät und wird nicht mitgesichert.
- „Backup einrichten“: storage lokal wählbar, zentral gesperrt („nur lokal, zentral folgt später“).
- Zahlen mit Tausenderpunkt (153.621 km, 1.833,84 €); Kilometer mit einer Kommastelle, wenn nicht ganzzahlig (z. B. GPS-Strecken).
- GPX-Dateiname einer einzelnen Fahrt: Datum_Start-Ziel.gpx.
- Diagramm und Tabelle zeigen alle gewählten Fahrzeuge; Fahrzeuge ohne Daten im Zeitraum werden genannt. Bereich 04 listet alle gewählten Fahrzeuge.
- Zentrales Backup startet mit Stufe datenbank.

**Behoben**
- Nach „Backup wiederherstellen“ zeigt TANK.ritl wieder das gesicherte Diagramm (Verbrauch, Preis oder Kosten).
- Datenquelle B (Server ist die Datenbank): In „Backup einrichten“ › 02 Zentral ist die Stufe **storage** (inkl. Belege) jetzt immer wählbar – auch wenn die Prüfung am Server gerade nicht klappt (z. B. kurz offline). Wählbar sind datenbank und storage, nur settings ist gesperrt.
- Datenquelle B: storage bleibt nach „Übernehmen“ eingestellt und springt nicht mehr auf datenbank zurück.
- Datenquelle A (Ordner ist die Datenbank): Ändert ein anderes Gerät nur Einstellungen (z. B. Hell/Dunkel, Filter, Favoriten), fragt DRIVE.ritl nicht mehr fälschlich „Neuerer Stand im Ordner“. Für den Ordner zählen nur noch die Arbeitsdaten (Fahrzeuge, Fahrten, Tanken, Werkstatt, Pickerl und Dateien); die Einstellungen gleicht der Server ab.
- Gibt es gleichzeitig eine Abfrage für den Ordner und eine für den Server, kommen sie nacheinander – die zweite überschreibt die erste nicht mehr.
- „Ordner verknüpfen“ in „Backup einrichten“: Der Abgleich startet erst mit „Übernehmen“, die Abfrage schiebt sich nicht mehr über das offene Fenster.
- Lässt sich die Ordner-Verknüpfung im Browser nicht speichern, bleibt DRIVE.ritl nicht mehr hängen.
- GPS-Aufzeichnung speichert jetzt die Höhe; GPX-Import übernimmt `<ele>`, GPX-Export und Übergabe an TRACK.ritl schreiben sie mit.
- iPhone/iPad: JSON-Dateien (Backup, Favoriten) lassen sich in der Dateiauswahl wählen.
- Beträge wie „€ 7.500“ werden je Spalte richtig als Tausender erkannt.
- Ø Preis in TANK.ritl ignoriert Tankvorgänge ohne Menge.
- Pickerl-Frist für historische Fahrzeuge auch ohne Erstzulassung (aus letzter Begutachtung).

## V2.4.10 · 03.12.2026 · DEV
**Neu**
- **Home-Bildschirm-App (Regel S-29, Rollout R-25, Mobil-Umfang „voll“):** DRIVE.ritl lässt sich am iPhone über „Teilen → Zum Home-Bildschirm“ als App ablegen (eigenes Symbol, Manifest im Loader-Ordner, Statusleiste durchscheinend, kein Weißblitz im Dunkelmodus). In der App gibt es in jedem Modul einen Zurück-Chip, beim ersten Start ohne Daten die Wahl „Daten aus Backup übernehmen“ oder leer beginnen, und beim Zurückkommen nach mehr als 5 Minuten einen Abgleich.
- **Ziehen zum Aktualisieren** in der App bewusst deutlich (erst ab ≈ 220 px Fingerweg, Schwelle 110 px).
**Geändert**
- RITL-UI 1.9: Header am Handy einzeilig (≤ 64 px), „Schnell erfassen“ bleibt angeheftet, alles andere im „⋯“-Bottom-Sheet.
- Handy-Layout wie MUSTER mobil: Header und Tab-Leiste fest am Rand, Fußzeile scrollt mit dem Inhalt und sitzt über der Tab-Leiste, Hinweise (Toast) über der Tab-Leiste.

## V2.4.9 · 28.11.2026 · DEV
**Geändert**
- **Bereichsfarben eindeutig (S-28):** eine Farbe = eine Funktion im ganzen Tool. Zone a (Blau): Übersicht/Status – Überblick, Summen, Tankstatistik, Statistik-Kennzahlen, Service-Fälligkeit, Pickerl je Fahrzeug, Fristen §57a · Zone b (Laubgrün): Arbeiten/Eingabe – Fahrten, Tankvorgänge, Werkstatt & Kosten, Werkstätten, Begutachtungen, Fahrzeuge, Orte & Fahrer, Vergleich einstellen · Zone c (Bernstein): Auswertung – Diagramm, Fahrtzwecke, Kosten je Fahrzeug · Zone d (Violett): Einstellungen. Gegenüber V2.4.8 lag Zone c doppelt (Fristen und Auswertung); die Fristen sind jetzt Zone a, die Begutachtungsliste Zone b.

## V2.4.8 · 28.11.2026 · DEV
**Geändert**
- **Bereichsfarben (Regel S-28, Rollout R-24):** Boxen und Kennzahl-Kacheln tragen je Funktion eine Farbe (Tokens `--zone-a..d`, hell/dunkel; keine Zone auf Rot). Zuordnung: Zone a (Blau): Übersicht/Kennzahlen – Überblick, Summen, Tankstatistik, Statistik-Kennzahlen · Zone b (Laubgrün): Arbeiten/Eingabe – Fahrten, Tankvorgänge, Werkstatt & Kosten, Werkstätten, Fahrzeuge, Orte & Fahrer, Vergleich einstellen · Zone c (Bernstein): Planung/Auswertung – Service-Fälligkeit, Pickerl je Fahrzeug, Begutachtungen, Fristen §57a, Diagramm, Fahrtzwecke, Kosten je Fahrzeug · Zone d (Violett): Einstellungen. Je Ansicht höchstens 4 Zonen.
- R-21 (Enter/Esc), R-22 (Ribbon kompakt) und R-23 (Export XLSX/PPTX) waren bereits in V2.4.7 enthalten.

## V2.4.7 · 27.11.2026 · DEV
**Neu**
- **Export XLSX/PPTX (Regel S-27, Rollout R-23, Baustein ritl-export 1.0.1):** Jede Datentabelle lässt sich einzeln als XLSX oder PPTX speichern – Fahrtenbuch, Tankvorgänge, Werkstatt & Kosten, Werkstätten, Pickerl je Fahrzeug, Begutachtungen, Fristen nach §57a, Kennzahlen, Auswertung, Fahrtzwecke und Kosten je Fahrzeug, Fahrzeuge, Orte und Fahrer. Die Diagramme (Tank-Verbrauch/Preis, Auswertung in STATS) gibt es als PPTX. Im Kopf öffnet **Export** den Gesamt-Export mit Auswahl (eine XLSX mit einem Blatt je Tabelle, eine PPTX mit Titel- und Inhaltsfolie). Die Auswahl wird im Backup (Einstellungen) mitgesichert.
- Die bisherigen Exporte (XLSX, PDF, CSV, Report PDF/PowerPoint/XLSX, „Alle Daten“) bleiben unverändert in den Werkzeugleisten und stehen im Export-Dialog zusätzlich als „eigene Datei“.

**Geändert**
- **Enter/Esc in Dialogen (Regel S-25, Rollout R-21):** Ein zentraler Tastenhandler: Enter löst den Hauptknopf aus (in Textfeldern; nicht in Mehrzeilenfeldern, Auswahl, Checkboxen, Knöpfen), Esc schließt genau eine Ebene. Info-Dialoge ohne Hauptknopf (Menü, Anleitung) schließen mit Enter; im Favoriten-Dialog ist „Schließen“ der Hauptknopf.
- **Ribbon kompakt (Regel S-26, Rollout R-22):** Die Modul-Leiste ist nur noch ≈45 px hoch (vorher 70 px), zeigt nie eine Bildlaufleiste und blendet bei vielen Modulen eine Verlaufskante ein; der Tastaturfokus auf einem Reiter ist sichtbar.
- Bausteine: **RITL-UI 1.7**, **ritl-bk 2.14**, neu **ritl-export 1.0.1** (mit JSZip 3.10.1).

## V2.4.6 · 26.11.2026 · DEV
**Geändert**
- **Scrollen nach Ebenen (Regel S-18 neu, Rollout R-20):** Bei offenem Dialog (Fahrt/Fahrzeug, Menü, Hilfe, Favoriten, Backup) scrollt die Seite im Hintergrund nicht mehr – weder Mausrad noch Touch noch Tastatur; die Sperre kommt zentral aus RITL-UI 1.7. `overscroll-behavior:contain` gilt nur noch für Dialoge. Das Mausrad über dem Ribbon scrollt wieder die Seite (eigener `wheel`-Handler entfernt); Listen reichen am Ende an das Fenster weiter.
- Bausteine aktualisiert: **RITL-UI 1.7**, **ritl-bk 2.14**.

## V2.4.5 · 25.11.2026 · DEV
**Neu**
- **Tool-Typ „Datenbank“ (Pilot, Regel S-23):** DRIVE.ritl ist als Typ `datenbank` gekennzeichnet (Adapter `typ:'datenbank'`, `ritl.json` `typ`; am Server steht `tools.typ` bereits darauf). Fahrten, Fahrzeuge, Tanken, Werkstatt und Pickerl bleiben wie bisher in der Datenbank des Tools – keine Projektdateien.

**Geändert**
- Backup-Baustein auf **ritl-bk 2.12** aktualisiert (Verhalten für Typ „Datenbank“ unverändert).

## V2.4.4 · 25.11.2026 · DEV
**Geändert**
- **Scrollen (R-15):** Der Kopfbereich läuft beim Scrollen aus dem Bild, die Modul-Leiste (Ribbon) bleibt oben stehen. Das Mausrad über der Leiste schiebt nur die Leiste seitlich, nie die Seite; Dialoge und innere Listen scrollen für sich. Anker-Sprünge berücksichtigen die Leistenhöhe. Am Handy bleibt die untere Tabbar unverändert.

## V2.4.3 · 22.11.2026 · DEV
**Geändert**
- **Aktualisieren ohne Neuladen:** Mit Geräte-Abgleich (C · Server bzw. B · Ordner) gleicht **Mehr › Aktualisieren** bzw. das Ziehen nach unten in der Home-Bildschirm-App jetzt sofort ab – neuere Stände werden geholt, eigene Änderungen gesendet, mit Meldung „Abgeglichen“. Die App wird dabei nicht mehr neu geladen; eine neue Version holt weiter **App neu laden**. Ohne Geräte-Abgleich lädt „Aktualisieren“ wie bisher neu.
- **Backup:** Geöffnetes Modul und auf-/zugeklappte Bereiche werden wieder mitgesichert und beim Wiederherstellen eines Backups übernommen. Sie zählen nicht als Änderung (kein neuer Stand am Server, im Ordner oder in der Historie), und der automatische Abgleich zwischen Geräten lässt die Ansicht jedes Geräts unverändert.

## V2.4.2 · 22.11.2026 · DEV
**Neu**
- **Module im Link (Regel S-21):** Jedes Modul hat einen eigenen Link mit `#name` (#fahrt, #log, #tank …). Ein Link oder Lesezeichen öffnet direkt dieses Modul, Neu laden bleibt im Modul, „Zurück“/„Vor“ im Browser wechseln zwischen den zuletzt geöffneten Modulen.

## V2.4.1 · 22.11.2026 · DEV
**Neu**
- **Teilen-Blatt beim Speichern am Handy und Tablet:** Exporte und „Backup speichern“ öffnen am Touchscreen das Teilen-Blatt („In Dateien sichern“, AirDrop, Mail) – in der Home-Bildschirm-App zeigte iOS Downloads bisher nur als Vorschau. Am Computer bleibt es beim normalen Download; lässt der Browser das Teilen nicht zu, wird ebenfalls normal geladen.

## V2.4 · 19.11.2026 · DEV
**Neu**
- **Einheitliches Backup (ritl-bk 2.0):** Das Backup kommt jetzt aus dem gemeinsamen Baustein aller RIEMER Tools. Fenster und Abläufe bleiben wie gewohnt.
- **Neue Begriffe:** Datenquelle **A · Lokal**, **B · Ordner**, **C · Server** und Stufe **1 · settings**, **2 · datenbank**, **3 · storage** (kurz z. B. C3).
- **„Backup einrichten“:** zeigt oben, was die Lizenz höchstens erlaubt (z. B. „Lizenz: höchstens C3“) und das Kontingent. Du wählst Datenquelle und Stufe darunter; was über der Lizenz liegt, ist gesperrt („· durch die Lizenz begrenzt“). Die Wahl gilt für DRIVE.ritl auf allen Geräten. „Vorgabe der Lizenz verwenden“ setzt sie zurück.
- **Datenquelle wechseln** mit Rückfrage – der Stand wird dabei übernommen (in den Ordner geschrieben bzw. mit dem Server abgeglichen).
- **Fenster „Backup“ › 03 Zentral:** Stände der Historie lassen sich mit 🗑 löschen; darunter steht die Belegung „x von y MB“.
- Ein neues Gerät ohne eigene Daten übernimmt den Stand vom Server bzw. aus dem Ordner ohne Rückfrage.
- **Stufe 3 · storage** enthält alle Belege (Fotos, PDFs); bei C3 gehen sie einzeln über den Server auf deine anderen Geräte.

**Geändert**
- Mit Lizenz gilt die Vorgabe sofort, ohne dass sich „Backup einrichten“ öffnet (nur bei B ohne verknüpften Ordner).
- C · Server mit Stufe 1 gleicht nur die Einstellungen über den Server ab; die Daten bleiben im Browser.
- **Favoriten › OneDrive & SharePoint:** Ordner-Status und Knöpfe wie im Fenster „Backup“ (Ordner verknüpfen, Zugriff erneuern, In Ordner teilen, Aus Ordner übernehmen).
- Stufe 1 · settings sichert Auswertungen, Filter, Favoriten und Einstellungen; das gerade offene Modul und auf-/zugeklappte Bereiche bleiben je Gerät (ältere Backups mit diesen Angaben lassen sich weiter laden).
- **Aktualisieren** (Ziehen nach unten bzw. Mehr › Aktualisieren) lädt die App neu und gleicht dabei mit dem Server bzw. Ordner ab.
- „Backup einrichten“ erscheint ohne Lizenz schon beim ersten Start.

**Behoben**
- Nach „Backup wiederherstellen“ zeigt TANK.ritl wieder das gesicherte Diagramm (Verbrauch, Preis oder Kosten).

## V2.3 · 19.11.2026 · DEV
**Neu**
- **Backup-Stufe je Lizenz:** Die Stufe (settings, datenbank oder storage) legt der Anbieter im Lizenz-Admin fest. Sie gilt auf allen Geräten und in allen RIEMER Tools – das Backup muss nicht mehr auf jedem Gerät eingerichtet werden. Mit storage werden die Belege auf jedem Gerät abgeglichen.
  - Lokal (01) gilt die Stufe der Lizenz (bei A mindestens datenbank). Zentral (02): bei B die Stufe der Lizenz (mindestens datenbank), bei A settings, ohne Server-Freigabe höchstens datenbank.
  - Zentrales Sichern ist mit Lizenz immer eingeschaltet. Nur „Lokal in den Ordner sichern“ bleibt je Gerät (der Ordner muss auf jedem Gerät verknüpft werden).
- „Backup einrichten“ öffnet sich mit Lizenz nicht mehr von selbst (nur bei A, solange kein Ordner verknüpft ist) und zeigt oben die Stufe der Lizenz; die Auswahl ist gesperrt („durch die Lizenz festgelegt“).

## V2.2 · 19.11.2026 · DEV
**Behoben**
- Datenquelle B (Server ist die Datenbank): In „Backup einrichten“ › 02 Zentral ist die Stufe **storage** (inkl. Belege) jetzt immer wählbar – auch wenn die Prüfung am Server gerade nicht klappt (z. B. kurz offline). Wählbar sind datenbank und storage, nur settings ist gesperrt.
- Datenquelle B: storage bleibt nach „Übernehmen“ eingestellt und springt nicht mehr auf datenbank zurück.

**Geändert**
- Von der Lizenz festgelegte Häkchen und Stufen (Datenquelle A und B) tragen den Hinweis „durch die Lizenz festgelegt“ – die Sperre ist gewollt.
- Gesperrte storage-Zeile unter 02 Zentral: „nur mit ‚Server ist die Datenquelle‘ (Freigabe im Admin)“ statt „zentral folgt später“.
- In der Admin-Vorschau zeigt 02 Zentral (und der Status im Backup-Fenster) „Admin-Vorschau – zentrale Funktionen hier nicht verfügbar“ statt einer stillen Sperre.

## V2.1 · 19.11.2026 · DEV
**Behoben**
- Datenquelle A (Ordner ist die Datenbank): Ändert ein anderes Gerät nur Einstellungen (z. B. Hell/Dunkel, Filter, Favoriten), fragt DRIVE.ritl nicht mehr fälschlich „Neuerer Stand im Ordner“. Für den Ordner zählen nur noch die Arbeitsdaten (Fahrzeuge, Fahrten, Tanken, Werkstatt, Pickerl und Dateien); die Einstellungen gleicht der Server ab.
- Gibt es gleichzeitig eine Abfrage für den Ordner und eine für den Server, kommen sie nacheinander – die zweite überschreibt die erste nicht mehr.
- „Ordner verknüpfen“ in „Backup einrichten“: Der Abgleich startet erst mit „Übernehmen“, die Abfrage schiebt sich nicht mehr über das offene Fenster.
- Lässt sich die Ordner-Verknüpfung im Browser nicht speichern, bleibt DRIVE.ritl nicht mehr hängen.

## V2.0 · 19.11.2026 · DEV
**Neu**
- **Datenquelle je Lizenz (Admin):** Welche Variante gilt, legt der Anbieter im Lizenz-Admin fest – nicht mehr du selbst.
  - **A · Ordner ist die Datenbank (Datenhoheit):** Die Datei `Backup_DRIVE-ritl.json` im verknüpften OneDrive-/SharePoint-Ordner ist der aktuelle Stand. DRIVE.ritl lädt sie beim Start, schreibt jede Änderung nach wenigen Sekunden zurück und erkennt Änderungen anderer Geräte (beim Zurückkehren ins Fenster und alle 20 s). Jeder Stand hat eine Nummer; bei gleichzeitigen Änderungen fragt das Tool „Stand im Ordner übernehmen“ oder „Meinen Stand behalten“. Ein leeres neues Gerät übernimmt den Stand im Ordner ohne Rückfrage. Konfliktkopien von OneDrive werden angezeigt. Am Server liegen nur die Einstellungen (settings) samt Ordnername – Fahrzeuge, Fahrten und Kosten bleiben im Ordner.
  - **B · Server ist die Datenbank:** „Server ist die Datenquelle“ ist automatisch eingeschaltet (Stufe datenbank oder storage) – auf allen Geräten und in jedem Browser, auch ohne vorher „Backup einrichten“.
- „Backup einrichten“ zeigt die Variante der Lizenz und sperrt die Auswahl, die dazu nicht passt. Ohne verknüpften Ordner öffnet es sich bei Variante A beim Start von selbst.
- Ziehen zum Aktualisieren (Home-Bildschirm-App) gleicht bei Variante A mit dem Ordner ab.

**Geändert**
- Variante A funktioniert nur in Chrome oder Edge am Computer. In Safari, Firefox und auf iPhone/iPad erklärt das Tool das im Backup-Dialog; Daten lassen sich dort nur per „Backup speichern“ in den Ordner legen.
- Bei Variante A ersetzt der Ordner-Abgleich das automatische Sichern in den Ordner; 03 Zentral zeigt „Am Server nur Einstellungen (Datenhoheit)“.

## V1.9 · 19.11.2026 · DEV
**Neu**
- Server als Datenquelle (RITL-Sync, Vorbild MUSTER.ritl V3.2): Häkchen „Server ist die Datenquelle“ in „Backup einrichten“ › 02 Zentral (schaltet „zentral sichern“ mit ein), Stufen settings, datenbank und storage (storage nur mit Datenquelle). Nur wählbar, wenn die Lizenz im Admin mit „Server freigeben“ freigeschaltet ist – sonst gesperrt mit Hinweis und normales zentrales Backup.
- Abgleich: beim Start und nach dem Wiederverbinden Serverstand holen, Änderungen nach 2,5 s mit Stand-Nummer speichern, alle 60 s und beim Zurückkehren ins Fenster prüfen; Konfliktdialog „Neuerer Stand am Server“ (Meinen Stand behalten / Serverstand übernehmen). Ein leeres neues Gerät übernimmt den Serverstand ohne Rückfrage.
- Belege (Foto, PDF) bei Tanken, Ausgaben und Pickerl – gespeichert in der Dateiablage RITLF, Fotos verkleinert; mit storage über den Server einzeln abgeglichen (Kontingent 50 MB je Lizenz).
- Status in 03 Zentral „Server ist die Datenquelle · Stufe … · Stand n“, Tooltip am Backup-Symbol „Server (Datenquelle)“.

**Geändert**
- Ersetzt den Geräte-Abgleich aus V1.3; wer ihn mit Stufe datenbank genutzt hat, behält ihn als „Server ist die Datenquelle“ (sofern freigegeben).
- Offline-Version: zentrales Backup und Datenquelle immer aus, Abschnitt 03 Zentral ausgeblendet.
- Fußzeile mit toolbox@riemer.co, immer am unteren Fensterrand.
- Die laufende Live-Fahrt bleibt auf dem Gerät und wird nicht mitgesichert.

## V1.8 · 18.11.2026 · DEV
**Behoben**
- GPS-Aufzeichnung speichert jetzt die Höhe; GPX-Import übernimmt `<ele>`, GPX-Export und Übergabe an TRACK.ritl schreiben sie mit.

**Neu**
- Höhenmeter bergauf/bergab in der Fahrt und im Fahrtenbuch, aktuelle Höhe während der Live-Fahrt.

## V1.7 · 18.11.2026 · DEV
**Neu**
- Backup-Stufe **storage** für 01 Lokal: alles aus `datenbank` plus alle Dateien der Dateiablage (IndexedDB `drive_files`). Noch lädt DRIVE.ritl selbst keine Dateien hoch (z. B. Belege, Fotos) – die Stufe ist dafür vorbereitet und sichert bis dahin wie `datenbank`.

**Geändert**
- „Backup einrichten“: storage lokal wählbar, zentral gesperrt („nur lokal, zentral folgt später“).

## V1.6 · 16.11.2026 · DEV
**Neu**
- GPS-Strecken direkt an TRACK.ritl übergeben (Fahrt › „→ TRACK.ritl“, LOG › „GPX → TRACK.ritl“ für alle gefilterten Fahrten mit Strecke); Übergabe über „ritl-handoff“ auf der Toolbox-Domain, TRACK.ritl öffnet sich mit #ritl-handoff.

**Geändert**
- Zahlen mit Tausenderpunkt (153.621 km, 1.833,84 €); Kilometer mit einer Kommastelle, wenn nicht ganzzahlig (z. B. GPS-Strecken).
- GPX-Dateiname einer einzelnen Fahrt: Datum_Start-Ziel.gpx.

## V1.5 · 16.11.2026 · DEV
**Neu**
- Eigenes App-Symbol für „Zum Home-Bildschirm“ (iPhone/iPad) statt Buchstabe „D“.
- Home-Bildschirm-App: oben nach unten ziehen zum Aktualisieren (mit Geräte-Abgleich: Daten vom Server holen, sonst neu laden).
- Mehr › „Aktualisieren“ und „App neu laden“.

## V1.4 · 16.11.2026 · DEV
**Neu**
- STATS.ritl: zu „Alle“ gibt es immer auch „Keine“ (Fahrzeugauswahl).
- Kilometer, die nicht im Fahrtenbuch stehen (z. B. Fahrzeuge nur mit Tank- und Ausgaben-Daten), werden aus den km-Ständen von Tanken, Ausgaben und Pickerl ergänzt – in Diagramm, Tabelle, Kennzahlen, Fahrtzwecken (eigene Farbe „nicht im Fahrtenbuch“) und Kosten je 100 km.

**Geändert**
- Diagramm und Tabelle zeigen alle gewählten Fahrzeuge; Fahrzeuge ohne Daten im Zeitraum werden genannt. Bereich 04 listet alle gewählten Fahrzeuge.

## V1.3 · 16.11.2026 · DEV
**Neu**
- Geräte-Abgleich über das zentrale Backup (Stufe datenbank): Änderungen gehen automatisch auf den Server, beim Öffnen und beim Zurückkehren in die App wird der neueste Stand der anderen Geräte geholt; bei Konflikt Rückfrage (Server-Stand übernehmen oder eigenen hochladen). „Jetzt abgleichen“ im Backup-Dialog.
- Tanken: aus zwei von Menge, Preis je Einheit und Betrag wird der dritte berechnet (die zuletzt eingegebenen zwei zählen).

**Geändert**
- Zentrales Backup startet mit Stufe datenbank.

**Behoben**
- iPhone/iPad: JSON-Dateien (Backup, Favoriten) lassen sich in der Dateiauswahl wählen.

## V1.2 · 16.11.2026 · DEV
**Neu**
- Driverslog-Pro-Export wird erkannt (Fahrten und Ausgaben): Spalten fertig zugeordnet, Kategorie aus Fahrtzweck bzw. distanceBusiness/Commute/…, Ausgaben-Datei wird in Tankvorgänge, Ausgaben und Pickerl-Begutachtungen aufgeteilt, Werkstätten aus dem Ort übernommen.
- Neues Fahrzeug beim Import: Name aus dem Dateinamen, Bauart und „historisch“ wählbar.

**Behoben**
- Beträge wie „€ 7.500“ werden je Spalte richtig als Tausender erkannt.
- Ø Preis in TANK.ritl ignoriert Tankvorgänge ohne Menge.
- Pickerl-Frist für historische Fahrzeuge auch ohne Erstzulassung (aus letzter Begutachtung).

## V1.1 · 16.11.2026 · DEV
**Neu**
- Import CSV/XLSX für Fahrten, Tanken/Laden und Ausgaben (in LOG, TANK, SERVICE und GARAGE): erkennt Spalten von Driverslog Pro und anderen Fahrtenbüchern automatisch (Deutsch/Englisch), Zuordnung anpassbar, Vorschau, legt fehlende Fahrzeuge an, überspringt Doppelte.
- Erkennt deutsche und englische Zahlen- und Datumsformate (z. B. 82.038 km, 1,639 €/l, 03.11.2026 07:12, Excel-Datumswerte), Fahrttyp Geschäftlich/Privat/Arbeitsweg.

**Geändert**
- Hinweis bei Driverslog-Backups (.dlp2b): verschlüsselt, bitte als CSV/Excel exportieren.
- Pickerl-Frist rechnet nach Fahrzeugalter (3-2-1 bzw. ab 19.05.2027 4-2-2-2-1) statt nach Anzahl erfasster Begutachtungen.
- Lange Listen (Fahrtenbuch, Tanken, Ausgaben) werden schrittweise geladen; Report-PDF deutlich kleiner.

## V1.0 · 16.11.2026 · DEV
**Neu**
- Eigenes Tool, angelehnt an Driverslog Pro, mobil-first für iPhone/iPad (Tab-Leiste unten, Bottom-Sheets, Safe-Area, Home-Bildschirm-fähig).
- 7 Module: FAHRT.ritl (Live-Fahrt mit Timer und optionaler GPS-Aufzeichnung, manuell), LOG.ritl (Fahrtenbuch Dienst/Privat/Oldtimer/Ausfahrt, Kilometergeld, Export XLSX/PDF/CSV, GPX-Import/-Export), TANK.ritl (Voll-zu-voll-Verbrauch, Preis, Kosten, Strom in kWh), SERVICE.ritl (Werkstätten, Kosten, Service-Fälligkeit), CHECK.ritl (Pickerl-Frist §57a inkl. Regel ab 19.05.2027, .ics), STATS.ritl (interaktiver Vergleich, PDF/PowerPoint/XLSX-Report), GARAGE.ritl (ein- und mehrspurige Fahrzeuge, Orte, Fahrer, Einstellungen).
- Header über RITL-UI 1.1, Backup als `Backup_DRIVE-ritl.json` (lokal, OneDrive/SharePoint, zentral mit Stufen), Favoriten = gespeicherte Auswertungen.
