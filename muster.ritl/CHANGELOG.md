# CHANGELOG – MUSTER.ritl (RIEMER Tools)

Vorlage und Spielwiese für den Skill `/riemer-webapp-design` · #ritl_muster
Neueste Version oben. Versionen ≤ V2.2 nachträglich aus den veröffentlichten Ständen (Tabelle `tool_versions`) rekonstruiert.

## V3.11.4 · 15.12.2026 · DEV

**Geändert**
- **Referenz ritl-doc 1.4.2** (Nachprüfung A-198): Notnagel ohne `istLeer()` fail-safe – Zahlen, `true` und Objekte unter Schlüsseln wie `datum`/`zeit` zählen als Inhalt; ohne gemerkten Leer-Stand fragt ritl-doc im Zweifel nach. MUSTER selbst hat `istLeer()` – Verhalten unverändert.

## V3.11.3 · 15.12.2026 · DEV

**Geändert**
- **Referenz ritl-doc 1.4.1** (Nacharbeit A-198): bei leerem Projekt setzt „Neues Projekt“/Esc wieder die Standardwerte (`leer()`); Einstellungen zählen als vorhandener Stand; Kennungen und Zeitstempel lösen keine unnötige Rückfrage aus. `istLeer()` ist jetzt Pflicht (Regel S-35).

## V3.11.2 · 15.12.2026 · DEV

**Geändert**
- **Referenz ritl-doc 1.4** (A-198, Regel S-35): Esc im Startbildschirm löscht nie einen vorhandenen Stand, Neu/Öffnen fragen bei so einem Stand nach, Knopf „Mit diesem Stand weiterarbeiten“.
- DOC.ritl: Adapter mit `istLeer()` als Vorbild (Standardwert „Entwurf“ zählt nicht als Inhalt).

## V3.11.1 · 15.12.2026 · DEV
**Geändert**
- Dev-Folgeversion nach der Beta V3.11: gleicher Stand wie V3.11, nur Versionsnummer. Weitere Entwicklung ab hier.

## V3.11 · 15.12.2026 · BETA
Freigabe-Fassung aus DEV V3.10.18 – fasst die DEV-Versionen V3.3 bis V3.10.18 seit Stabil V3.2 zusammen (Details in den Einträgen darunter).

**Neu**
- **Ziehen zum Aktualisieren (A-114):** In der Home-Bildschirm-App lädt MUSTER neu, wenn man ganz oben auf der Seite deutlich nach unten zieht. Eine Pille zeigt „Zum Aktualisieren ziehen“, ab genügend langem Zug „Loslassen zum Aktualisieren“. Kurzes Ziehen löst nichts aus (erst ab etwa 230 px Fingerweg). Nicht aktiv in Eingabefeldern, Dialogen, der fixierten Arbeitsfläche und auf großen Grafiken. Mit ritl-bk-Abgleich zeigt die Pille „Gleiche ab …“.
- **MUSTER mobil – Home-Bildschirm-App (Idee I-050 ①+②, Vorlage für Regel S-29):** MUSTER.ritl läuft vom iPhone-Home-Bildschirm wie eine App.
  - **Web-App-Manifest** im Loader-Ordner (`manifest.webmanifest` mit Name, Startadresse, Vollbild, Farben, Symbolen 180/192/512 + maskable), verlinkt in Loader-Seite und Tool.
  - **Statusleiste durchscheinend** (`black-translucent`): Inhalt bis ganz oben, dunkler Streifen unter der Uhrzeit; kein Weißblitz beim Start (Hintergrund hell/dunkel, Startbild des Loaders).
  - **Tab-Leiste unten** bis 860 px: die fünf Module als feste Leiste am unteren Rand (Symbol + Kurzname, Safe-Area); Toast und Hinweise sitzen darüber; Fenster als Bottom-Sheet.
  - **Zurück in der App:** Zurück-Knopf links im Header nach jedem Modulwechsel (RITL-UI 1.8).
  - **Erststart in der App:** Ohne Daten fragt MUSTER beim ersten Start „Daten aus Backup übernehmen …“ oder „Leer beginnen“ – die App hat einen eigenen Speicher, getrennt von Safari.
  - **Offline-Kennzeichen** im Header, solange keine Verbindung besteht.
  - Einstellungen › **03 App auf dem Home-Bildschirm**: Modus, Verbindung, Speicher sowie Knöpfe für Installationshinweis, Erststart, Bottom-Sheet und Toast.
- Beim Zurückkommen nach mehr als 5 Minuten stößt MUSTER den Abgleich (ritl-bk) an; dauerhafter Speicher wird in der App angefragt.
- **Entwurf Bereichsfarben (Idee I-020, zur Freigabe):** Boxen zeigen ihre Funktion mit einer eigenen, dezenten Farbe – wie Platzhalter.ritl › ▶ Platzieren › ① Steuerung. Die ganze Box ist getönt: Fläche 4 %, Rahmen 45 % (1,5 px), Kopfzeile 8 %, Überschrift und Nummer in der Bereichsfarbe. Vier Farb-Tokens `--zone-a` … `--zone-d` (Blau, Laubgrün, Bernstein, Violett) für Hell und Dunkel, höchstens 4 je Ansicht, Rot bleibt Fehler/Löschen vorbehalten. Text auf allen getönten Flächen ≥ 4,5:1.
- Kennzahl-Kacheln in MODUL.ritl tragen dieselben Farben (`--kc` Farbe, `--kb` 13 % Fläche).
- **Export für alle Tabellen und Darstellungen (Vorlage für Regel S-27):** Knopf **Export** im Header öffnet den Export-Dialog mit Auswahl je Modul – eine XLSX mit einem Blatt je Tabelle und eine PPTX mit Titelfolie, Inhaltsverzeichnis und allen gewählten Tabellen und Darstellungen. Dateinamen `JJJJMMDD-HHMM-MUSTER-ritl_<Bereich>.xlsx|pptx`.
- **Kleine Knöpfe XLSX/PPTX an jeder Tabelle:** MODUL.ritl › Ergebnis (Tabelle und Diagramm), MAP.ritl › Firmen & Ansprechpartner, Projekte & Gewerke, Beziehungen, Schlüsselpersonen, Risiken & Lücken; die Map selbst als PPTX-Folie (Knoten und Beziehungen als echte Formen mit Legende).
- Firmen und Gewerke lassen sich auch aus der Map-Ansicht exportieren (die Matrix muss nicht offen sein); aktive Filter, FOKUS und ausgeblendete Beziehungen stehen in Dialog, Fußzeile und Blatt „Export-Info“.
- Die Auswahl im Export-Dialog wird mit den Einstellungen gesichert (Backup Stufe 1).
- **Rückfrage beim Abbrechen (Vorlage):** Hat man im Beispiel-Dialog etwas geändert, fragen Esc und „Abbrechen“ gleichermaßen „Ungespeicherte Änderungen verwerfen?“. Ohne Änderung schließt der Dialog sofort.
- **Enter speichert, Esc bricht ab – in allen Dialogen (Regel S-25, Rollout R-21, Vorlage):** Ein zentraler Tasten-Handler für alle eigenen Dialoge und Popups. **Enter** löst den Hauptknopf aus (Speichern, Übernehmen), **Esc** schließt ohne Änderung. Im mehrzeiligen Notizfeld macht Enter eine neue Zeile, **Strg/⌘+Enter** speichert. Enter auf Auswahlfeld, Kontrollkästchen oder Knopf speichert nicht. Reine Info-Dialoge (Anleitung, Favoriten, FOKUS) schließen mit Enter und Esc. Gedrückt gehaltenes oder doppelt gedrücktes Enter speichert nur einmal und öffnet den Dialog nicht gleich wieder.
- **Beispiel-Dialog als Formular:** „Dialog zeigen“ hat jetzt Bezeichnung, Art, Notiz und „Als Vorlage merken“ – zum Ausprobieren der Tasten. Abbrechen verwirft die Eingabe, beim nächsten Öffnen steht wieder der gespeicherte Stand.
- **Fokus beim Öffnen:** Der Cursor steht im ersten Feld. Am Handy und Tablet bleibt die Bildschirmtastatur zu, bis man ins Feld tippt; Return im Feld speichert wie Enter.
- **Ribbon DOC.ritl – Referenz für den Tool-Typ „Dokument“ (ritl-doc 1.0):** Jedes Projekt ist eine eigene Datei `<Projektname>.muster.ritl` (z. B. `Angebot Muster.muster.ritl`) – nur auf dem Gerät bzw. im Ordner, nie am Server. Beispiel-Adapter `daten()`/`laden()`/`dateien()`/`leer()` mit Projektname, Auftraggeber, Status, Notizen und **Datei-Upload** (Auswahl oder Ziehen; Dateien werden in der Projektdatei mitgespeichert), „Beispiel laden“ und Anzeige der Projektdatei.
- **Startbildschirm im Modul:** „Neues Projekt“ · „Öffnen …“ · „Zuletzt geöffnet“. Header-Knöpfe **Neu · Öffnen … · Speichern · Speichern unter …** und Projektname mit „•“ aus RITL-UI 1.6, Tastenkürzel Strg+S / Strg+Umschalt+S / Strg+O. Zwischenspeicher, Warnung bei ungespeicherten Änderungen und Speichern ohne File System Access (Download) kommen aus ritl-doc.
- **Ein Tool mit beiden Typen (Vorlage):** MUSTER, TIMING, SETUP und MAP bleiben Typ „Datenbank“ (Backup ritl-bk 2.12, `tools.typ` = `datenbank`); der Typ „Dokument“ steht nur im Adapter von DOC.ritl. Die Dokument-Knöpfe und Tastenkürzel gibt es nur, solange DOC.ritl offen ist; ritl-doc startet erst beim ersten Öffnen von DOC.ritl (kein Startbildschirm oder Wiederherstellen-Dialog über anderen Modulen); DOC.ritl meldet Änderungen mit eigenem Ereignis, damit Map-Änderungen nicht als ungespeichertes Projekt zählen.
- Link `#doc` öffnet DOC.ritl direkt.
- **Module im Link (Regel S-21, Vorlage):** Jedes Modul hat einen eigenen Link mit `#name` (`#modul`, `#timing`, `#setup`, `#map`). Ein Link oder Lesezeichen öffnet direkt dieses Modul, Neu laden bleibt im Modul, „Zurück“/„Vor“ im Browser wechseln zwischen den zuletzt geöffneten Modulen. Unbekannte Namen führen ins erste Modul; fremde Anker (z. B. `#ritl-handoff`) bleiben unberührt.
- **Teilen-Blatt beim Speichern am Handy und Tablet:** Exporte und „Backup speichern“ öffnen am Touchscreen das Teilen-Blatt („In Dateien sichern“, AirDrop, Mail) – in der Home-Bildschirm-App zeigte iOS Downloads bisher nur als Vorschau. Am Computer bleibt es beim normalen Download; lässt der Browser das Teilen nicht zu, wird ebenfalls normal geladen.
- **Eigenes App-Symbol für den Home-Bildschirm:** In Safari „Teilen → Zum Home-Bildschirm“ legt MUSTER.ritl jetzt mit eigenem Symbol und Namen ab (vorher ein Bildschirmfoto der Seite). Gilt für die Anmeldeseite und das Tool.
- **Backup-Baustein ritl-bk 2.1:** Abgleich auf Knopfdruck, eigene Abschnitte im Fenster „Backup“ und weitere Möglichkeiten für alle RIEMER Tools – MUSTER.ritl ist die Vorlage dafür.
- Auf-/zugeklappte Bereiche und die Ansicht der Map gelten nicht mehr als Änderung: Sie lösen keinen neuen Stand am Server, im Ordner oder in der zentralen Historie aus (gesichert werden sie weiterhin).
- **Einheitliches Backup (ritl-bk 2.0, S-17):** Das Backup kommt jetzt aus einem gemeinsamen Baustein, den alle RIEMER Tools bekommen. Fenster und Abläufe bleiben wie gewohnt.
- **Neue Begriffe:** Datenquelle **A · Lokal**, **B · Ordner**, **C · Server** und Stufe **1 · settings**, **2 · datenbank**, **3 · storage** (kurz z. B. C3).
- **„Backup einrichten“:** zeigt oben, was die Lizenz höchstens erlaubt (z. B. „Lizenz: höchstens C3“) und das Kontingent. Du wählst Datenquelle und Stufe darunter; was über der Lizenz liegt, ist gesperrt („· durch die Lizenz begrenzt“). Die Wahl gilt für MUSTER.ritl auf allen Geräten. „Vorgabe der Lizenz verwenden“ setzt sie zurück.
- **Datenquelle wechseln** mit Rückfrage – der Stand wird dabei übernommen (in den Ordner geschrieben bzw. mit dem Server abgeglichen).
- **Fenster „Backup“ › 03 Zentral:** Stände der Historie lassen sich mit 🗑 löschen; darunter steht die Belegung „x von y MB“.
- Ein neues Gerät ohne eigene Daten übernimmt den Stand vom Server bzw. aus dem Ordner ohne Rückfrage.
- **Backup-Stufe je Lizenz (S-16):** Die Stufe (settings, datenbank oder storage) legt der Anbieter im Lizenz-Admin fest. Sie gilt in allen Tools und auf allen Geräten – du musst das Backup nicht mehr auf jedem Gerät einzeln einrichten.
  - Lokal (01) gilt die Stufe der Lizenz (bei A mindestens datenbank). Zentral (02): bei B die Stufe der Lizenz (mindestens datenbank), bei A settings, ohne Server-Freigabe höchstens datenbank.
  - Zentrales Sichern ist mit Lizenz immer eingeschaltet. Nur „Lokal in den Ordner sichern“ bleibt je Gerät, weil der Ordner auf jedem Gerät verknüpft werden muss.
- „Backup einrichten“ öffnet sich mit Lizenz nicht mehr von selbst (nur bei A, solange kein Ordner verknüpft ist) und zeigt oben die Stufe der Lizenz.
- **Datenquelle je Lizenz (Admin):** Welche Variante gilt, legt der Anbieter im Lizenz-Admin fest – nicht mehr die Nutzerin oder der Nutzer.
  - **A · Ordner ist die Datenbank (Datenhoheit):** Die Datei `Backup_MUSTER-ritl.json` im verknüpften OneDrive-/SharePoint-Ordner ist der aktuelle Stand. MUSTER.ritl lädt sie beim Start, schreibt jede Änderung nach wenigen Sekunden zurück und erkennt Änderungen anderer Geräte (beim Zurückkehren ins Fenster und alle 20 s). Jeder Stand hat eine Nummer; bei gleichzeitigen Änderungen fragt das Tool „Stand im Ordner übernehmen“ oder „Meinen Stand behalten“. Konfliktkopien von OneDrive werden angezeigt. Am Server liegen nur die Einstellungen (settings) samt Ordnername – so wissen neue Geräte, welcher Ordner zu verknüpfen ist.
  - **B · Server ist die Datenbank:** „Server ist die Datenquelle“ ist automatisch eingeschaltet (Stufe datenbank oder storage) – auf allen Geräten und in jedem Browser.
- „Backup einrichten“ zeigt die Variante der Lizenz und sperrt die Auswahl, die dazu nicht passt.

**Geändert**
- **Härtung der Datei-Bausteine (R-30, A-180):** ritl-doc 1.3 und ritl-bk 2.16 – abgewiesene Dateien werden gemeldet, Zwischenspeicher bleibt bei misslungenem Wiederherstellen erhalten, Texte im Backup-Dialog vollständig maskiert.
- **Eingabefeld bleibt über der Tastatur (A-174, RITL-UI 1.10):** Tippt man am Handy in ein Feld in einem Fenster (z. B. Dateiname bei „Speichern unter …“, Projektdaten, Backup), rückt das Fenster über die Bildschirmtastatur und das Feld bleibt sichtbar. MUSTER bringt dafür keinen eigenen Code mit – das macht RITL-UI 1.10 zentral (Regel S-33).
- **Header am Handy in einer Zeile (A-119, RITL-UI 1.9):** Bis 620 px zeigt der Header links Zurück, App-Bild, Name und Badges, rechts Apps-Kachel, „Speichern“ (nur im Modul DOC) und „⋯“. Alle übrigen Knöpfe (Favoriten, Export, Backup, Neu beginnen, Neu, Öffnen, Speichern unter, Anleitung, Sprache, Hell/Dunkel, Abmelden) stehen im Bottom-Sheet hinter „⋯“. Mehr Platz für den Inhalt.
- **Ziehen zum Neuladen im Safari-Tab wieder möglich:** Das Abschalten des Gummibands gilt nur noch in der Home-Bildschirm-App (dort eigenes Ziehen-zum-Aktualisieren).
- **Header am Handy fest oben (A-114):** Bis 860 px ist der Header wie die Tab-Leiste am Rand fixiert, der Inhalt scrollt darunter. Am Computer läuft der Header weiter aus.
- **Fußzeile klebt am Handy nicht mehr (A-114):** Bis 860 px und in der Home-Bildschirm-App scrollt die Fußzeile am Ende des Inhalts mit (kein `sticky`), damit mehr Bildschirm für den Inhalt bleibt. Bei kurzer Seite sitzt sie weiterhin ganz unten direkt über der Tab-Leiste. Am Computer unverändert.
- Header-Baustein RITL-UI 1.8 (Installationshinweis „Zum Home-Bildschirm“ in Safari, einmal je Gerät).
- Boxen in MODUL, TIMING, SETUP, MAP und DOC mit `data-zone` gekennzeichnet. Noch keine Regel und kein Rollout – Vorschlag für den Skill in `docs/vorschlag-skill-bereichsfarben.md` (privates Repo).
- „Exportieren“ in der Werkzeugleiste von MODUL.ritl öffnet den Export-Dialog für dieses Modul.
- Baustein **ritl-export 1.0.1** und JSZip 3.10.1 eingebaut (kein SheetJS).
- **Enter wirkt nur im Dialog oder Popup, in dem man gerade ist:** Ist z. B. die Filterliste der Map offen und man tippt in einem Feld der Seite, bleibt die Liste offen und Enter wirkt im Feld wie gewohnt.
- **Esc bei offener Auswahlliste** schließt zuerst nur die Liste; Eingaben mit Akzent- oder Silbenschrift (IME) bleiben unberührt.
- **Fokus zurück:** Schließt man Filterliste oder Favoriten-Popup, steht der Fokus wieder auf dem Knopf, mit dem man es geöffnet hat.
- **Gehaltenes Enter** schreibt im Notizfeld wieder mehrere Zeilen; die Sperre gegen doppeltes Speichern gilt nur in den eigenen Dialogen.
- Handy-Erkennung (Touch) wird laufend geprüft, z. B. bei Tablets mit angestecktem Eingabestift oder Maus.
- **Esc schließt genau eine Ebene:** zuerst die offene Filterliste oder das Favoriten-Popup, dann den Dialog, erst danach die fixierte Map (🔒).
- **Ribbon-Reiter mit Tastatur:** Der Fokus-Ring der Reiter ist in RIEMER-Blau gut sichtbar (Regel S-26, Rollout R-22).
- **Kompaktes Module-Ribbon ohne Bildlaufleiste (Regel S-26, Rollout R-22, Vorlage für alle Tools):** Das Ribbon ist jetzt rund **45 px** hoch statt 70 px (bei 1280 px bisher 90 px, weil Untertitel umbrachen) – Titel und Untertitel bleiben zweizeilig lesbar, Symbole etwas kleiner. Im Ribbon erscheint **nie** eine Bildlaufleiste, weder senkrecht noch waagrecht: Passen nicht alle Reiter ins Fenster (z. B. am Handy), scrollt das Ribbon seitlich mit Shift+Rad, Touchpad oder Wischen, eine dezente Verlaufskante am Rand zeigt weitere Reiter an. Bei wenig Platz verschwinden zuerst die Kennzeichen (`#ritl_…`), dann die Untertitel. Am Handy und Tablet bleiben die Reiter mindestens 40 px hoch.
- Die klebenden Bereiche unter dem Ribbon (`--rib-h`/`--stk`) passen sich der neuen Höhe automatisch an.
- **Scrollen nach Ebenen (Rollout R-20, Regel S-18 neu, Vorlage für alle Tools):** Solange ein Dialog, ein Popup (Filter, Filter-Favoriten, Rollenauswahl), die Anleitung, das Backup oder die fixierte Arbeitsfläche 🔒 offen ist, steht die Seite im Hintergrund – mit Mausrad, Wischen am iPhone/Android und Bild↓. Gekennzeichnet sind diese Ebenen mit `data-ritl-overlay`; die Sperre selbst kommt zentral aus RITL-UI 1.7 (eigene Sperre `body.wslocked`/`html:has(dialog…)` entfernt).
- Listen, Tabellen, Vorschau und Ribbons scrollen am Ende die Seite weiter (`overscroll-behavior:contain` nur noch auf Dialogen und Overlays). Über dem Ribbon scrollt das senkrechte Mausrad die Seite; waagrecht geht es mit Shift+Rad bzw. Touchpad/Wischen (Rad-Handler am Ribbon entfernt).
- Die Map ist als Zoom-Fläche gekennzeichnet (`data-ritl-zoom`): Im 🔒-Modus zoomt das Rad bzw. Pinch nur über der Zeichnung. Das Auswahl-Popup in der Map bleibt Teil der Map (`data-ritl-overlay="aus"`) und sperrt die Seite nicht.
- Bausteine aktualisiert: RITL-UI 1.7, ritl-bk 2.14, ritl-doc 1.2.
- Bausteine im Tool auf RITL-UI 1.6 und ritl-bk 2.12 (Typ datenbank) aktualisiert; ritl-doc 1.0 neu eingebaut.
- **Scrollen (Rollout R-15, Regeln S-18/S-19, Vorlage):** Der Header läuft beim Scrollen mit aus dem Bild, das Module-Ribbon klebt am oberen Fensterrand (`position:sticky; top:0`). Die Ribbon-Höhe wird als `--rib-h`/`--stk` gemessen (`stickyH()`), Sprungziele liegen dank `scroll-padding-top` nicht unter dem Ribbon. Innere Scrollbereiche (Matrix, Auswahl, Listen, Dialoge) haben `overscroll-behavior:contain` – am Ende scrollt nie die Seite im Hintergrund. Über dem Ribbon schiebt das Mausrad nur die Leiste waagrecht, nie die Seite.
- Höhe der Map und „Fixieren“ gehören zu den Einstellungen im Backup (Vorlage).
- **Am Handy und Tablet:** Eingabefelder in 16 px – iOS zoomt beim Antippen nicht mehr hinein.
- Fenster erscheinen am Handy als Blatt von unten über die volle Breite; die Seite dahinter scrollt nicht mit.
- Platz für Notch und Home-Leiste (Safe-Area); Knöpfe reagieren ohne Verzögerung auf Tippen.
- Vorlage für alle Tools: Mobil-Grundpaket als eigener Block `<style id="ritl-mobil">` (Rollout R-17, Skill riemer-webapp-mobil).
- Der erste Abgleich mit Server bzw. Ordner beginnt erst, wenn MUSTER.ritl vollständig geladen ist.
- Nach dem Übernehmen eines Stands (auch vom Server mit Dateien) sind Favoriten-Zähler und Liste sofort aktuell.
- Dateien am Server werden nach Prüfsumme verglichen – eine geänderte Datei mit gleicher Größe wird jetzt auch abgeglichen.
- Ein Gerät ohne eigene Daten ersetzt nie von selbst einen vorhandenen Stand am Server, im Ordner oder in der zentralen Historie.
- Mit Lizenz gilt die Vorgabe sofort, ohne dass sich „Backup einrichten“ öffnet (nur bei B ohne verknüpften Ordner).
- C · Server mit Stufe 1 gleicht nur die Einstellungen über den Server ab; die Daten bleiben im Browser.
- Von der Lizenz festgelegte Häkchen und Stufen tragen den Hinweis „durch die Lizenz festgelegt“.
- Gesperrte storage-Zeile unter 02 Zentral: „nur mit ‚Server ist die Datenquelle‘ (Freigabe im Admin)“ statt „zentral folgt später“.
- In der Admin-Vorschau steht „Admin-Vorschau – zentrale Funktionen hier nicht verfügbar“ statt einer stillen Sperre.
- Variante A funktioniert nur in Chrome oder Edge am Computer. In Safari, Firefox und auf iPhone/iPad erklärt das Tool das im Backup-Dialog; Daten lassen sich dort nur per „Backup speichern“ in den Ordner legen.
- Fußzeile: Kontakt per Mail `toolbox@riemer.co` statt Link auf riemer.co.

**Behoben**
- **Keine zusätzliche TXT-Datei mehr beim Speichern am iPhone/iPad (A-190):** Das Teilen-Blatt bekommt nur noch die Datei, ohne Titel (Baustein `ritl-teilen`, ritl-export 1.0.2). Regel S-34.
- **Hineinzoomen am Handy hebt kein Fenster mehr an (A-174, RITL-UI 1.10):** Pinch-Zoom wurde als offene Tastatur erkannt. Das Feld wird außerdem nur noch gescrollt, wenn es wirklich verdeckt ist.
- **Fußzeile und Tab-Leiste am iPhone (App, A-114):** Bei kurzer Seite hing die Fußzeile mitten auf der Seite. Jetzt ist `.app` mindestens `100dvh − Tab-Leiste` hoch, die Fußzeile sitzt mit `margin-top:auto` direkt über der Tab-Leiste (ab V3.10.11 ohne Kleben). `html`/`body` haben `min-height:100dvh`, der App-Hintergrund ist `--surface-muted` (kein weißer Streifen unter der Leiste).
- **Kontrast Beziehungsart-Kennzeichnung (A-080):** `.rpill` in MAP › Beziehungen (z. B. „entscheidet“) hatte nur 2,54:1. Der Text steht jetzt in `--ink2` (≥ 4,5:1 hell und dunkel), die Datenfarbe der Beziehungsart färbt nur noch den Strich. Dasselbe gilt für die Beschriftungen an den Linien im Beziehungsgraphen (Text neutral, Farbe nur am Rand der Beschriftung).
- **Esc nach einer Auswahl:** Hatte man in einem Popup ein Auswahlfeld benutzt, schloss das erste Esc das Popup nicht. Jetzt schließt es sofort; nur eine wirklich offene Vorschlagsliste eines Eingabefelds wird zuerst geschlossen.
- **Rückfrage bei schnellem doppeltem Esc:** Zweimal Esc hintereinander schloss den Beispiel-Dialog trotz „Abbrechen“ in der Rückfrage. Jetzt fragt jedes Esc nach, solange Änderungen offen sind.
- FOKUS-Dialog: der Cursor startet eindeutig im Auswahlfeld.
- Dateien, die kein Backup sind, werden beim Wiederherstellen mit einer klaren Meldung abgelehnt.
- Die Fenster „Backup“ und „Backup einrichten“ stehen immer mittig.
- „Anderer Speicherort …“ erscheint im Fenster „Backup“ erst, wenn schon ein Speicherort gewählt wurde.
- Ein neues Gerät mit Datenquelle C oder B fragt nicht mehr fälschlich „Neuerer Stand am Server/im Ordner“.
- Datenquelle B: storage ist unter 02 Zentral immer wählbar, auch wenn die Prüfung am Server gerade nicht klappt, und springt nach „Übernehmen“ nicht mehr auf datenbank zurück.
- Datenquelle A: Ändert ein Gerät nur Einstellungen, während ein anderes Gerät die Ordner-Datei neu geschrieben hat, holt es den neueren Stand, statt fälschlich „Neuerer Stand im Ordner“ zu fragen.
- Datenquelle A (Ordner ist die Datenbank): Ändert ein anderes Gerät nur Einstellungen (z. B. Hell/Dunkel, Filter), fragt MUSTER.ritl nicht mehr fälschlich „Neuerer Stand im Ordner“. Für den Ordner zählen nur noch die Arbeitsdaten; die Einstellungen gleicht der Server ab.
- Gibt es gleichzeitig eine Abfrage für den Ordner und eine für den Server, kommen sie nacheinander – die zweite überschreibt die erste nicht mehr.
- „Ordner verknüpfen“ in „Backup einrichten“: Der Abgleich startet erst mit „Übernehmen“, die Abfrage schiebt sich nicht mehr über das offene Fenster.
- Lässt sich die Ordner-Verknüpfung im Browser nicht speichern, bleibt MUSTER.ritl nicht mehr hängen.
- Bei Datenquelle A (Ordner ist die Datenbank) war im Backup-Dialog das Häkchen „Nach jeder Änderung automatisch im Ordner sichern“ noch sichtbar, obwohl es dort keine Wirkung hat. Es ist jetzt ausgeblendet.

## V3.10.18 · 15.12.2026 · DEV
**Behoben**
- **Keine zusätzliche TXT-Datei mehr beim Speichern am iPhone/iPad (A-190):** Das Teilen-Blatt („In Dateien sichern“) bekommt nur noch die Datei, ohne Titel – iOS hat den Titel bisher als eigene `.txt` daneben abgelegt. Gilt für alle Downloads (Baustein `ritl-teilen`) und für den XLSX/PPTX-Export (Baustein **ritl-export 1.0.2**). Datei, Dateiname und Format bleiben gleich. Neue Regel **S-34**, Rollout R-31.

## V3.10.17 · 14.12.2026 · DEV
**Geändert**
- **Härtung der Datei-Bausteine (R-30, A-180):** ritl-doc 1.3 – keine unbehandelte Promise-Rejection mehr, eine abgewiesene Datei (z. B. neueres Dateiformat) wird gemeldet, und der Zwischenspeicher bleibt erhalten, wenn das Wiederherstellen misslingt. ritl-bk 2.16 – Texte im Backup-Dialog werden vollständig maskiert (auch `'`), die Stand-Nummer im Konfliktdialog ebenso. Am Verhalten ändert sich sonst nichts.

## V3.10.16 · 13.12.2026 · DEV
**Behoben**
- **Hineinzoomen am Handy hebt kein Fenster mehr an (A-174, RITL-UI 1.10):** Pinch-Zoom wurde als offene Tastatur erkannt. Das Feld wird außerdem nur noch gescrollt, wenn es wirklich verdeckt ist.

## V3.10.15 · 13.12.2026 · DEV
**Geändert**
- **Eingabefeld bleibt über der Tastatur (A-174, RITL-UI 1.10):** Tippt man am Handy in ein Feld in einem Fenster (z. B. Dateiname bei „Speichern unter …“, Projektdaten, Backup), rückt das Fenster über die Bildschirmtastatur und das Feld bleibt sichtbar. MUSTER bringt dafür keinen eigenen Code mit – das macht RITL-UI 1.10 zentral (Regel S-33).
**Geprüft**
- `check.mjs` S-33: alle Dialoge mit Eingabefeld am iPhone mit simulierter Tastatur – Feld liegt über der Tastatur.

## V3.10.14 · 03.12.2026 · DEV
**Geändert**
- **Header am Handy in einer Zeile (A-119, RITL-UI 1.9):** Bis 620 px zeigt der Header links Zurück, App-Bild, Name und Badges, rechts Apps-Kachel, „Speichern“ (nur im Modul DOC) und „⋯“. Alle übrigen Knöpfe (Favoriten, Export, Backup, Neu beginnen, Neu, Öffnen, Speichern unter, Anleitung, Sprache, Hell/Dunkel, Abmelden) stehen im Bottom-Sheet hinter „⋯“. Mehr Platz für den Inhalt.
- **Ziehen zum Neuladen im Safari-Tab wieder möglich:** Das Abschalten des Gummibands gilt nur noch in der Home-Bildschirm-App (dort eigenes Ziehen-zum-Aktualisieren).
**Geprüft**
- `check.mjs` S-29: Header am Handy ≤ 64 px und einzeilig, Tippziele ≥ 44 px, „⋯“-Bottom-Sheet über Header und Tab-Leiste, Seite gesperrt, Esc schließt. Stapelfolge Header (46) gegen Tab-Leiste, Toast, Popups, fixierte Arbeitsfläche und Dialoge geprüft.

## V3.10.13 · 03.12.2026 · DEV
**Neu**
- **Ziehen zum Aktualisieren (A-114):** In der Home-Bildschirm-App lädt MUSTER neu, wenn man ganz oben auf der Seite deutlich nach unten zieht. Eine Pille zeigt „Zum Aktualisieren ziehen“, ab genügend langem Zug „Loslassen zum Aktualisieren“. Kurzes Ziehen löst nichts aus (erst ab etwa 230 px Fingerweg). Nicht aktiv in Eingabefeldern, Dialogen, der fixierten Arbeitsfläche und auf großen Grafiken. Mit ritl-bk-Abgleich zeigt die Pille „Gleiche ab …“.

## V3.10.12 · 03.12.2026 · DEV
**Geändert**
- **Header am Handy fest oben (A-114):** Bis 860 px ist der Header wie die Tab-Leiste am Rand fixiert, der Inhalt scrollt darunter. Am Computer läuft der Header weiter aus.
**Geprüft**
- `check.mjs` S-29: Header am Handy `fixed`, Oberkante 0 nach dem Scrollen.

## V3.10.11 · 02.12.2026 · DEV
**Geändert**
- **Fußzeile klebt am Handy nicht mehr (A-114):** Bis 860 px und in der Home-Bildschirm-App scrollt die Fußzeile am Ende des Inhalts mit (kein `sticky`), damit mehr Bildschirm für den Inhalt bleibt. Bei kurzer Seite sitzt sie weiterhin ganz unten direkt über der Tab-Leiste. Am Computer unverändert.
**Geprüft**
- `check.mjs` S-29: Fußzeile nie `sticky`/`fixed`; bei kurzer Seite Fußzeilen-Unterkante = Tab-Leisten-Oberkante.

## V3.10.10 · 02.12.2026 · DEV
**Behoben**
- **Fußzeile und Tab-Leiste am iPhone (App, A-114):** Bei kurzer Seite hing die Fußzeile mitten auf der Seite. Jetzt ist `.app` mindestens `100dvh − Tab-Leiste` hoch, die Fußzeile sitzt mit `margin-top:auto` direkt über der Tab-Leiste (ab V3.10.11 ohne Kleben). `html`/`body` haben `min-height:100dvh`, der App-Hintergrund ist `--surface-muted` (kein weißer Streifen unter der Leiste).
**Geprüft**
- `check.mjs` S-29 prüft neu: Fußzeilen-Unterkante = Tab-Leisten-Oberkante, Tab-Leiste ganz unten.

## V3.10.9 · 02.12.2026 · DEV
**Neu**
- **MUSTER mobil – Home-Bildschirm-App (Idee I-050 ①+②, Vorlage für Regel S-29):** MUSTER.ritl läuft vom iPhone-Home-Bildschirm wie eine App.
  - **Web-App-Manifest** im Loader-Ordner (`manifest.webmanifest` mit Name, Startadresse, Vollbild, Farben, Symbolen 180/192/512 + maskable), verlinkt in Loader-Seite und Tool.
  - **Statusleiste durchscheinend** (`black-translucent`): Inhalt bis ganz oben, dunkler Streifen unter der Uhrzeit; kein Weißblitz beim Start (Hintergrund hell/dunkel, Startbild des Loaders).
  - **Tab-Leiste unten** bis 860 px: die fünf Module als feste Leiste am unteren Rand (Symbol + Kurzname, Safe-Area); Toast und Hinweise sitzen darüber; Fenster als Bottom-Sheet.
  - **Zurück in der App:** Zurück-Knopf links im Header nach jedem Modulwechsel (RITL-UI 1.8).
  - **Erststart in der App:** Ohne Daten fragt MUSTER beim ersten Start „Daten aus Backup übernehmen …“ oder „Leer beginnen“ – die App hat einen eigenen Speicher, getrennt von Safari.
  - **Offline-Kennzeichen** im Header, solange keine Verbindung besteht.
  - Einstellungen › **03 App auf dem Home-Bildschirm**: Modus, Verbindung, Speicher sowie Knöpfe für Installationshinweis, Erststart, Bottom-Sheet und Toast.
- Beim Zurückkommen nach mehr als 5 Minuten stößt MUSTER den Abgleich (ritl-bk) an; dauerhafter Speicher wird in der App angefragt.

**Geändert**
- Header-Baustein RITL-UI 1.8 (Installationshinweis „Zum Home-Bildschirm“ in Safari, einmal je Gerät).

## V3.10.8 · 27.11.2026 · DEV
**Behoben**
- **Kontrast Beziehungsart-Kennzeichnung (A-080):** `.rpill` in MAP › Beziehungen (z. B. „entscheidet“) hatte nur 2,54:1. Der Text steht jetzt in `--ink2` (≥ 4,5:1 hell und dunkel), die Datenfarbe der Beziehungsart färbt nur noch den Strich. Dasselbe gilt für die Beschriftungen an den Linien im Beziehungsgraphen (Text neutral, Farbe nur am Rand der Beschriftung).

## V3.10.7 · 27.11.2026 · DEV
**Neu**
- **Entwurf Bereichsfarben (Idee I-020, zur Freigabe):** Boxen zeigen ihre Funktion mit einer eigenen, dezenten Farbe – wie Platzhalter.ritl › ▶ Platzieren › ① Steuerung. Die ganze Box ist getönt: Fläche 4 %, Rahmen 45 % (1,5 px), Kopfzeile 8 %, Überschrift und Nummer in der Bereichsfarbe. Vier Farb-Tokens `--zone-a` … `--zone-d` (Blau, Laubgrün, Bernstein, Violett) für Hell und Dunkel, höchstens 4 je Ansicht, Rot bleibt Fehler/Löschen vorbehalten. Text auf allen getönten Flächen ≥ 4,5:1.
- Kennzahl-Kacheln in MODUL.ritl tragen dieselben Farben (`--kc` Farbe, `--kb` 13 % Fläche).

**Geändert**
- Boxen in MODUL, TIMING, SETUP, MAP und DOC mit `data-zone` gekennzeichnet. Noch keine Regel und kein Rollout – Vorschlag für den Skill in `docs/vorschlag-skill-bereichsfarben.md` (privates Repo).

## V3.10.6 · 27.11.2026 · DEV
**Neu**
- **Export für alle Tabellen und Darstellungen (Vorlage für Regel S-27):** Knopf **Export** im Header öffnet den Export-Dialog mit Auswahl je Modul – eine XLSX mit einem Blatt je Tabelle und eine PPTX mit Titelfolie, Inhaltsverzeichnis und allen gewählten Tabellen und Darstellungen. Dateinamen `JJJJMMDD-HHMM-MUSTER-ritl_<Bereich>.xlsx|pptx`.
- **Kleine Knöpfe XLSX/PPTX an jeder Tabelle:** MODUL.ritl › Ergebnis (Tabelle und Diagramm), MAP.ritl › Firmen & Ansprechpartner, Projekte & Gewerke, Beziehungen, Schlüsselpersonen, Risiken & Lücken; die Map selbst als PPTX-Folie (Knoten und Beziehungen als echte Formen mit Legende).
- Firmen und Gewerke lassen sich auch aus der Map-Ansicht exportieren (die Matrix muss nicht offen sein); aktive Filter, FOKUS und ausgeblendete Beziehungen stehen in Dialog, Fußzeile und Blatt „Export-Info“.
- Die Auswahl im Export-Dialog wird mit den Einstellungen gesichert (Backup Stufe 1).

**Geändert**
- „Exportieren“ in der Werkzeugleiste von MODUL.ritl öffnet den Export-Dialog für dieses Modul.
- Baustein **ritl-export 1.0.1** und JSZip 3.10.1 eingebaut (kein SheetJS).

## V3.10.5 · 26.11.2026 · DEV
**Behoben**
- **Esc nach einer Auswahl:** Hatte man in einem Popup ein Auswahlfeld benutzt, schloss das erste Esc das Popup nicht. Jetzt schließt es sofort; nur eine wirklich offene Vorschlagsliste eines Eingabefelds wird zuerst geschlossen.
- **Rückfrage bei schnellem doppeltem Esc:** Zweimal Esc hintereinander schloss den Beispiel-Dialog trotz „Abbrechen“ in der Rückfrage. Jetzt fragt jedes Esc nach, solange Änderungen offen sind.

## V3.10.4 · 26.11.2026 · DEV
**Neu**
- **Rückfrage beim Abbrechen (Vorlage):** Hat man im Beispiel-Dialog etwas geändert, fragen Esc und „Abbrechen“ gleichermaßen „Ungespeicherte Änderungen verwerfen?“. Ohne Änderung schließt der Dialog sofort.

**Geändert**
- **Enter wirkt nur im Dialog oder Popup, in dem man gerade ist:** Ist z. B. die Filterliste der Map offen und man tippt in einem Feld der Seite, bleibt die Liste offen und Enter wirkt im Feld wie gewohnt.
- **Esc bei offener Auswahlliste** schließt zuerst nur die Liste; Eingaben mit Akzent- oder Silbenschrift (IME) bleiben unberührt.
- **Fokus zurück:** Schließt man Filterliste oder Favoriten-Popup, steht der Fokus wieder auf dem Knopf, mit dem man es geöffnet hat.
- **Gehaltenes Enter** schreibt im Notizfeld wieder mehrere Zeilen; die Sperre gegen doppeltes Speichern gilt nur in den eigenen Dialogen.
- Handy-Erkennung (Touch) wird laufend geprüft, z. B. bei Tablets mit angestecktem Eingabestift oder Maus.

**Behoben**
- FOKUS-Dialog: der Cursor startet eindeutig im Auswahlfeld.

## V3.10.3 · 26.11.2026 · DEV
**Neu**
- **Enter speichert, Esc bricht ab – in allen Dialogen (Regel S-25, Rollout R-21, Vorlage):** Ein zentraler Tasten-Handler für alle eigenen Dialoge und Popups. **Enter** löst den Hauptknopf aus (Speichern, Übernehmen), **Esc** schließt ohne Änderung. Im mehrzeiligen Notizfeld macht Enter eine neue Zeile, **Strg/⌘+Enter** speichert. Enter auf Auswahlfeld, Kontrollkästchen oder Knopf speichert nicht. Reine Info-Dialoge (Anleitung, Favoriten, FOKUS) schließen mit Enter und Esc. Gedrückt gehaltenes oder doppelt gedrücktes Enter speichert nur einmal und öffnet den Dialog nicht gleich wieder.
- **Beispiel-Dialog als Formular:** „Dialog zeigen“ hat jetzt Bezeichnung, Art, Notiz und „Als Vorlage merken“ – zum Ausprobieren der Tasten. Abbrechen verwirft die Eingabe, beim nächsten Öffnen steht wieder der gespeicherte Stand.
- **Fokus beim Öffnen:** Der Cursor steht im ersten Feld. Am Handy und Tablet bleibt die Bildschirmtastatur zu, bis man ins Feld tippt; Return im Feld speichert wie Enter.

**Geändert**
- **Esc schließt genau eine Ebene:** zuerst die offene Filterliste oder das Favoriten-Popup, dann den Dialog, erst danach die fixierte Map (🔒).
- **Ribbon-Reiter mit Tastatur:** Der Fokus-Ring der Reiter ist in RIEMER-Blau gut sichtbar (Regel S-26, Rollout R-22).

## V3.10.2 · 26.11.2026 · DEV
**Geändert**
- **Kompaktes Module-Ribbon ohne Bildlaufleiste (Regel S-26, Rollout R-22, Vorlage für alle Tools):** Das Ribbon ist jetzt rund **45 px** hoch statt 70 px (bei 1280 px bisher 90 px, weil Untertitel umbrachen) – Titel und Untertitel bleiben zweizeilig lesbar, Symbole etwas kleiner. Im Ribbon erscheint **nie** eine Bildlaufleiste, weder senkrecht noch waagrecht: Passen nicht alle Reiter ins Fenster (z. B. am Handy), scrollt das Ribbon seitlich mit Shift+Rad, Touchpad oder Wischen, eine dezente Verlaufskante am Rand zeigt weitere Reiter an. Bei wenig Platz verschwinden zuerst die Kennzeichen (`#ritl_…`), dann die Untertitel. Am Handy und Tablet bleiben die Reiter mindestens 40 px hoch.
- Die klebenden Bereiche unter dem Ribbon (`--rib-h`/`--stk`) passen sich der neuen Höhe automatisch an.

## V3.10.1 · 26.11.2026 · DEV
**Geändert**
- **Scrollen nach Ebenen (Rollout R-20, Regel S-18 neu, Vorlage für alle Tools):** Solange ein Dialog, ein Popup (Filter, Filter-Favoriten, Rollenauswahl), die Anleitung, das Backup oder die fixierte Arbeitsfläche 🔒 offen ist, steht die Seite im Hintergrund – mit Mausrad, Wischen am iPhone/Android und Bild↓. Gekennzeichnet sind diese Ebenen mit `data-ritl-overlay`; die Sperre selbst kommt zentral aus RITL-UI 1.7 (eigene Sperre `body.wslocked`/`html:has(dialog…)` entfernt).
- Listen, Tabellen, Vorschau und Ribbons scrollen am Ende die Seite weiter (`overscroll-behavior:contain` nur noch auf Dialogen und Overlays). Über dem Ribbon scrollt das senkrechte Mausrad die Seite; waagrecht geht es mit Shift+Rad bzw. Touchpad/Wischen (Rad-Handler am Ribbon entfernt).
- Die Map ist als Zoom-Fläche gekennzeichnet (`data-ritl-zoom`): Im 🔒-Modus zoomt das Rad bzw. Pinch nur über der Zeichnung. Das Auswahl-Popup in der Map bleibt Teil der Map (`data-ritl-overlay="aus"`) und sperrt die Seite nicht.
- Bausteine aktualisiert: RITL-UI 1.7, ritl-bk 2.14, ritl-doc 1.2.

## V3.10.0 · 25.11.2026 · DEV
**Neu**
- **Ribbon DOC.ritl – Referenz für den Tool-Typ „Dokument“ (ritl-doc 1.0):** Jedes Projekt ist eine eigene Datei `<Projektname>.muster.ritl` (z. B. `Angebot Muster.muster.ritl`) – nur auf dem Gerät bzw. im Ordner, nie am Server. Beispiel-Adapter `daten()`/`laden()`/`dateien()`/`leer()` mit Projektname, Auftraggeber, Status, Notizen und **Datei-Upload** (Auswahl oder Ziehen; Dateien werden in der Projektdatei mitgespeichert), „Beispiel laden“ und Anzeige der Projektdatei.
- **Startbildschirm im Modul:** „Neues Projekt“ · „Öffnen …“ · „Zuletzt geöffnet“. Header-Knöpfe **Neu · Öffnen … · Speichern · Speichern unter …** und Projektname mit „•“ aus RITL-UI 1.6, Tastenkürzel Strg+S / Strg+Umschalt+S / Strg+O. Zwischenspeicher, Warnung bei ungespeicherten Änderungen und Speichern ohne File System Access (Download) kommen aus ritl-doc.
- **Ein Tool mit beiden Typen (Vorlage):** MUSTER, TIMING, SETUP und MAP bleiben Typ „Datenbank“ (Backup ritl-bk 2.12, `tools.typ` = `datenbank`); der Typ „Dokument“ steht nur im Adapter von DOC.ritl. Die Dokument-Knöpfe und Tastenkürzel gibt es nur, solange DOC.ritl offen ist; ritl-doc startet erst beim ersten Öffnen von DOC.ritl (kein Startbildschirm oder Wiederherstellen-Dialog über anderen Modulen); DOC.ritl meldet Änderungen mit eigenem Ereignis, damit Map-Änderungen nicht als ungespeichertes Projekt zählen.
- Link `#doc` öffnet DOC.ritl direkt.

**Geändert**
- Bausteine im Tool auf RITL-UI 1.6 und ritl-bk 2.12 (Typ datenbank) aktualisiert; ritl-doc 1.0 neu eingebaut.

## V3.9.6 · 25.11.2026 · DEV
**Geändert**
- **Scrollen (Rollout R-15, Regeln S-18/S-19, Vorlage):** Der Header läuft beim Scrollen mit aus dem Bild, das Module-Ribbon klebt am oberen Fensterrand (`position:sticky; top:0`). Die Ribbon-Höhe wird als `--rib-h`/`--stk` gemessen (`stickyH()`), Sprungziele liegen dank `scroll-padding-top` nicht unter dem Ribbon. Innere Scrollbereiche (Matrix, Auswahl, Listen, Dialoge) haben `overscroll-behavior:contain` – am Ende scrollt nie die Seite im Hintergrund. Über dem Ribbon schiebt das Mausrad nur die Leiste waagrecht, nie die Seite.

## V3.9.5 · 23.11.2026 · DEV
**Geändert**
- Höhe der Map und „Fixieren“ gehören zu den Einstellungen im Backup (Vorlage).

## V3.9.4 · 22.11.2026 · DEV
**Neu**
- **Module im Link (Regel S-21, Vorlage):** Jedes Modul hat einen eigenen Link mit `#name` (`#modul`, `#timing`, `#setup`, `#map`). Ein Link oder Lesezeichen öffnet direkt dieses Modul, Neu laden bleibt im Modul, „Zurück“/„Vor“ im Browser wechseln zwischen den zuletzt geöffneten Modulen. Unbekannte Namen führen ins erste Modul; fremde Anker (z. B. `#ritl-handoff`) bleiben unberührt.

## V3.9.3 · 22.11.2026 · DEV
**Neu**
- **Teilen-Blatt beim Speichern am Handy und Tablet:** Exporte und „Backup speichern“ öffnen am Touchscreen das Teilen-Blatt („In Dateien sichern“, AirDrop, Mail) – in der Home-Bildschirm-App zeigte iOS Downloads bisher nur als Vorschau. Am Computer bleibt es beim normalen Download; lässt der Browser das Teilen nicht zu, wird ebenfalls normal geladen.

## V3.9.2 · 22.11.2026 · DEV
**Neu**
- **Eigenes App-Symbol für den Home-Bildschirm:** In Safari „Teilen → Zum Home-Bildschirm“ legt MUSTER.ritl jetzt mit eigenem Symbol und Namen ab (vorher ein Bildschirmfoto der Seite). Gilt für die Anmeldeseite und das Tool.

## V3.9.1 · 22.11.2026 · DEV
**Geändert**
- **Am Handy und Tablet:** Eingabefelder in 16 px – iOS zoomt beim Antippen nicht mehr hinein.
- Fenster erscheinen am Handy als Blatt von unten über die volle Breite; die Seite dahinter scrollt nicht mit.
- Platz für Notch und Home-Leiste (Safe-Area); Knöpfe reagieren ohne Verzögerung auf Tippen.
- Vorlage für alle Tools: Mobil-Grundpaket als eigener Block `<style id="ritl-mobil">` (Rollout R-17, Skill riemer-webapp-mobil).

## V3.9 · 19.11.2026 · DEV
**Neu**
- **Backup-Baustein ritl-bk 2.1:** Abgleich auf Knopfdruck, eigene Abschnitte im Fenster „Backup“ und weitere Möglichkeiten für alle RIEMER Tools – MUSTER.ritl ist die Vorlage dafür.
- Auf-/zugeklappte Bereiche und die Ansicht der Map gelten nicht mehr als Änderung: Sie lösen keinen neuen Stand am Server, im Ordner oder in der zentralen Historie aus (gesichert werden sie weiterhin).

**Geändert**
- Der erste Abgleich mit Server bzw. Ordner beginnt erst, wenn MUSTER.ritl vollständig geladen ist.
- Nach dem Übernehmen eines Stands (auch vom Server mit Dateien) sind Favoriten-Zähler und Liste sofort aktuell.
- Dateien am Server werden nach Prüfsumme verglichen – eine geänderte Datei mit gleicher Größe wird jetzt auch abgeglichen.
- Ein Gerät ohne eigene Daten ersetzt nie von selbst einen vorhandenen Stand am Server, im Ordner oder in der zentralen Historie.

**Behoben**
- Dateien, die kein Backup sind, werden beim Wiederherstellen mit einer klaren Meldung abgelehnt.
- Die Fenster „Backup“ und „Backup einrichten“ stehen immer mittig.

## V3.8 · 19.11.2026 · DEV
**Neu**
- **Einheitliches Backup (ritl-bk 2.0, S-17):** Das Backup kommt jetzt aus einem gemeinsamen Baustein, den alle RIEMER Tools bekommen. Fenster und Abläufe bleiben wie gewohnt.
- **Neue Begriffe:** Datenquelle **A · Lokal**, **B · Ordner**, **C · Server** und Stufe **1 · settings**, **2 · datenbank**, **3 · storage** (kurz z. B. C3).
- **„Backup einrichten“:** zeigt oben, was die Lizenz höchstens erlaubt (z. B. „Lizenz: höchstens C3“) und das Kontingent. Du wählst Datenquelle und Stufe darunter; was über der Lizenz liegt, ist gesperrt („· durch die Lizenz begrenzt“). Die Wahl gilt für MUSTER.ritl auf allen Geräten. „Vorgabe der Lizenz verwenden“ setzt sie zurück.
- **Datenquelle wechseln** mit Rückfrage – der Stand wird dabei übernommen (in den Ordner geschrieben bzw. mit dem Server abgeglichen).
- **Fenster „Backup“ › 03 Zentral:** Stände der Historie lassen sich mit 🗑 löschen; darunter steht die Belegung „x von y MB“.
- Ein neues Gerät ohne eigene Daten übernimmt den Stand vom Server bzw. aus dem Ordner ohne Rückfrage.

**Geändert**
- Mit Lizenz gilt die Vorgabe sofort, ohne dass sich „Backup einrichten“ öffnet (nur bei B ohne verknüpften Ordner).
- C · Server mit Stufe 1 gleicht nur die Einstellungen über den Server ab; die Daten bleiben im Browser.

**Behoben**
- „Anderer Speicherort …“ erscheint im Fenster „Backup“ erst, wenn schon ein Speicherort gewählt wurde.
- Ein neues Gerät mit Datenquelle C oder B fragt nicht mehr fälschlich „Neuerer Stand am Server/im Ordner“.

## V3.7 · 19.11.2026 · DEV
**Neu**
- **Backup-Stufe je Lizenz (S-16):** Die Stufe (settings, datenbank oder storage) legt der Anbieter im Lizenz-Admin fest. Sie gilt in allen Tools und auf allen Geräten – du musst das Backup nicht mehr auf jedem Gerät einzeln einrichten.
  - Lokal (01) gilt die Stufe der Lizenz (bei A mindestens datenbank). Zentral (02): bei B die Stufe der Lizenz (mindestens datenbank), bei A settings, ohne Server-Freigabe höchstens datenbank.
  - Zentrales Sichern ist mit Lizenz immer eingeschaltet. Nur „Lokal in den Ordner sichern“ bleibt je Gerät, weil der Ordner auf jedem Gerät verknüpft werden muss.
- „Backup einrichten“ öffnet sich mit Lizenz nicht mehr von selbst (nur bei A, solange kein Ordner verknüpft ist) und zeigt oben die Stufe der Lizenz.

**Geändert**
- Von der Lizenz festgelegte Häkchen und Stufen tragen den Hinweis „durch die Lizenz festgelegt“.
- Gesperrte storage-Zeile unter 02 Zentral: „nur mit ‚Server ist die Datenquelle‘ (Freigabe im Admin)“ statt „zentral folgt später“.
- In der Admin-Vorschau steht „Admin-Vorschau – zentrale Funktionen hier nicht verfügbar“ statt einer stillen Sperre.

**Behoben**
- Datenquelle B: storage ist unter 02 Zentral immer wählbar, auch wenn die Prüfung am Server gerade nicht klappt, und springt nach „Übernehmen“ nicht mehr auf datenbank zurück.

## V3.6 · 19.11.2026 · DEV
**Behoben**
- Datenquelle A: Ändert ein Gerät nur Einstellungen, während ein anderes Gerät die Ordner-Datei neu geschrieben hat, holt es den neueren Stand, statt fälschlich „Neuerer Stand im Ordner“ zu fragen.

## V3.5 · 19.11.2026 · DEV
**Behoben**
- Datenquelle A (Ordner ist die Datenbank): Ändert ein anderes Gerät nur Einstellungen (z. B. Hell/Dunkel, Filter), fragt MUSTER.ritl nicht mehr fälschlich „Neuerer Stand im Ordner“. Für den Ordner zählen nur noch die Arbeitsdaten; die Einstellungen gleicht der Server ab.
- Gibt es gleichzeitig eine Abfrage für den Ordner und eine für den Server, kommen sie nacheinander – die zweite überschreibt die erste nicht mehr.
- „Ordner verknüpfen“ in „Backup einrichten“: Der Abgleich startet erst mit „Übernehmen“, die Abfrage schiebt sich nicht mehr über das offene Fenster.
- Lässt sich die Ordner-Verknüpfung im Browser nicht speichern, bleibt MUSTER.ritl nicht mehr hängen.

## V3.4 · 19.11.2026 · DEV
**Behoben**
- Bei Datenquelle A (Ordner ist die Datenbank) war im Backup-Dialog das Häkchen „Nach jeder Änderung automatisch im Ordner sichern“ noch sichtbar, obwohl es dort keine Wirkung hat. Es ist jetzt ausgeblendet.

## V3.3 · 19.11.2026 · DEV
**Neu**
- **Datenquelle je Lizenz (Admin):** Welche Variante gilt, legt der Anbieter im Lizenz-Admin fest – nicht mehr die Nutzerin oder der Nutzer.
  - **A · Ordner ist die Datenbank (Datenhoheit):** Die Datei `Backup_MUSTER-ritl.json` im verknüpften OneDrive-/SharePoint-Ordner ist der aktuelle Stand. MUSTER.ritl lädt sie beim Start, schreibt jede Änderung nach wenigen Sekunden zurück und erkennt Änderungen anderer Geräte (beim Zurückkehren ins Fenster und alle 20 s). Jeder Stand hat eine Nummer; bei gleichzeitigen Änderungen fragt das Tool „Stand im Ordner übernehmen“ oder „Meinen Stand behalten“. Konfliktkopien von OneDrive werden angezeigt. Am Server liegen nur die Einstellungen (settings) samt Ordnername – so wissen neue Geräte, welcher Ordner zu verknüpfen ist.
  - **B · Server ist die Datenbank:** „Server ist die Datenquelle“ ist automatisch eingeschaltet (Stufe datenbank oder storage) – auf allen Geräten und in jedem Browser.
- „Backup einrichten“ zeigt die Variante der Lizenz und sperrt die Auswahl, die dazu nicht passt.

**Geändert**
- Variante A funktioniert nur in Chrome oder Edge am Computer. In Safari, Firefox und auf iPhone/iPad erklärt das Tool das im Backup-Dialog; Daten lassen sich dort nur per „Backup speichern“ in den Ordner legen.
- Fußzeile: Kontakt per Mail `toolbox@riemer.co` statt Link auf riemer.co.

## V3.2 · 19.11.2026
**Neu**
- **storage über den Server:** Ist „Server ist die Datenquelle“ an, lässt sich unter 02 Zentral auch die Stufe `storage` wählen. Hochgeladene Dateien (Dateiablage) werden dann einzeln im Server-Speicher abgelegt und auf allen Geräten abgeglichen – neue Dateien hochgeladen, gelöschte entfernt. Zusammen höchstens 50 MB je Lizenz.

**Geändert**
- „Server ist die Datenquelle“ ist nur noch wählbar, wenn die Lizenz im Admin **„Server freigeben“** hat. Ohne Freigabe ist das Häkchen gesperrt mit Hinweis; ein bereits gewähltes „Server ist die Datenquelle“ fällt auf das zentrale Backup zurück.

## V3.1 · 19.11.2026
**Neu**
- **Server als Datenquelle:** In „Backup einrichten“ › 02 Zentral lässt sich „Server ist die Datenquelle“ einschalten (Stufe `settings` oder `datenbank`). MUSTER.ritl lädt dann beim Start den Serverstand und schreibt jede Änderung nach wenigen Sekunden zurück – so arbeiten mehrere Geräte mit demselben Stand.
- Jeder Stand am Server hat eine Nummer. Hat ein anderes Gerät inzwischen gespeichert und gibt es auch hier Änderungen, fragt das Tool: „Serverstand übernehmen“ oder „Meinen Stand behalten“.
- Neuere Stände anderer Geräte werden beim Zurückkehren ins Fenster und jede Minute erkannt und ohne eigene Änderungen automatisch geladen.

**Geändert**
- Status im Backup-Dialog und am Backup-Symbol zeigt „Server ist die Datenquelle“ mit Stand-Nummer. Ohne Netz wird gesammelt und beim Wiederverbinden abgeglichen; die 10-Tage-Historie läuft weiter.

## V3.0 · 18.11.2026
**Neu**
- Backup-Stufe **storage** für 01 Lokal: alles aus `datenbank` plus alle hochgeladenen Dateien. Die Dateien stehen mit Inhalt in der Backup-Datei `Backup_MUSTER-ritl.json` und kommen beim Wiederherstellen zurück.
- Dateiablage (RITL-Dateien) als wiederverwendbarer Baustein: hochgeladene Dateien bleiben im Browser (IndexedDB `muster_files`).
- SETUP.ritl › Erweitert › **Dateien**: Beispiel zum Hochladen, Öffnen und Löschen von Dateien.

**Geändert**
- „Backup einrichten“ zeigt bei storage die Anzahl der Dateien und die Größe; zentral bleibt storage gesperrt („nur lokal, zentral folgt später“).

## V2.9 · 18.11.2026
**Neu**
- Offline-Version möglich (Idee MUSTER-06): Im Admin › Versionen › ⬇ Offline wird eine einzige HTML-Datei ohne Lizenzprüfung gebaut – mit Kennzeichnung „Offline-Version für … · erstellt …“ und Ablaufdatum.
- In der Offline-Version entfallen das zentrale Backup (Stufe Server, Abschnitt „03 Zentral“) und der Abruf der Übersetzungen; lokales Backup und OneDrive/SharePoint bleiben.

**Geändert**
- Header RITL-UI 1.3; Farben je Lizenz (Idee MUSTER-05) wirken in MUSTER.ritl.

## V2.8 · 16.11.2026
**Neu**
- Header über den zentralen **RITL-UI 1.0** (wird vom Lizenzserver aktuell gehalten): App-Bild 52 px, Eyebrow, MUSTER.ritl mit Edition, DEV/BETA und Version · Datum; rechts Favoriten · Backup · Neu beginnen · `?` · DE/EN · Hell/Dunkel · An-/Abmelden als runde Chips · Toolbox-Logo · RIEMER Tools.
- „Neu beginnen“ mit Symbol; unter 1100 px zeigen die Knöpfe nur noch Symbole.

**Geändert**
- Hell/Dunkel und der Klick auf DE/EN laufen über RITL-UI (eigener Code dafür entfernt).

## V2.7 · 15.11.2026
**Neu**
- MAP.ritl: **🔒 Fixieren** im Kopf des Panels Map/Matrix (Skill-Regel 22). Fixiert füllen Panelkopf, Filter, Werkzeuge und Map bzw. Matrix das ganze Browserfenster; die Seite scrollt nicht mehr.
  - Map wird nach Breite und Höhe eingepasst, bei Fenstergröße neu; Zoom ist fixiert automatisch frei (Mausrad zoomt zum Mauszeiger, Ziehen verschiebt), beim Lösen wieder wie vorher.
  - Touch: zwei Finger zoomen (Pinch).
  - Esc löst – zuerst werden Auswahl bzw. Werkzeug zurückgesetzt, offene Dialoge haben Vorrang. Zustand bleibt nach Neuladen erhalten.

**Geändert**
- Verschieben auf leerer Fläche erst ab 5 px Bewegung; ein kurzer Klick hebt die Auswahl auf.

## V2.6 · 15.11.2026
**Neu**
- Backup-Knopf im Header zeigt den Zustand als Symbol: Ordner = Lokal (OneDrive/SharePoint), Wolke = Server (zentral). Grau = aus, Grün = aktiv, Orange = Achtung (kein Ordner, Zugriff erneuern, Serverfehler), Wolke durchgestrichen = offline. Tooltip mit Details.
- Offline: zentrales Sichern wartet und läuft automatisch, sobald wieder eine Verbindung besteht; Hinweis im Abschnitt „03 Zentral“.

**Geändert**
- Der grüne Punkt am Backup-Knopf entfällt (ersetzt durch das Symbol).

## V2.5 · 15.11.2026
**Neu**
- Backup-Stufen: **settings** (Farben, Ansichten, Filter, Favoriten, Sprache) und **datenbank** (settings + Map, Matrix, Gewerke, FOKUS). Stufe **storage** (inkl. Dateien) folgt später.
- Zentrales Backup über die RIEMER Toolbox (Supabase, EU): je Lizenz und Tool, ein Stand je Tag und Stufe, Historie 10 Tage, gzip-komprimiert, nur bei Änderung (SHA-256). Kontingent 50 MB je Lizenz. Edge Function `tool-backup`, Tabelle `tool_backups`.
- Modal „Backup einrichten“ beim ersten Laden: Lokal (OneDrive/SharePoint) und Zentral je mit Stufe, zu erwartende komprimierte Größe und Historien-Schätzung. Später über Backup › „Backup einrichten …“.
- Backup-Dialog: Abschnitt **03 Zentral** mit Status, „Jetzt zentral sichern“ und Historie zum Wiederherstellen.

**Geändert**
- Lokales Backup folgt der gewählten Stufe; der Kopf `ritl` trägt `stufe`.
- Wiederherstellen eines settings-Backups übernimmt nur die Einstellungen (inkl. Hell/Dunkel und Sprache), die Daten bleiben unverändert.

## V2.4 · 14.11.2026
**Geändert**
- Backup ist immer **eine** Datei `Backup_MUSTER-ritl.json`, die bei jedem Sichern überschrieben wird (vorher eine neue Datei mit Zeitstempel je Sicherung).
  - Lokal (Chrome/Edge): beim ersten „Backup speichern“ den Speicherort wählen, danach wird die Datei ohne Nachfrage überschrieben; „Anderer Speicherort …“ wechselt die Datei. Andere Browser laden die Datei herunter.
  - OneDrive/SharePoint: „Jetzt im Ordner sichern“ und „automatisch sichern“ überschreiben dieselbe Datei.
  - Ältere Sicherungen mit Zeitstempel im Ordner werden weiter angezeigt und lassen sich wiederherstellen.

## V2.3 · 14.11.2026
**Neu**
- **FOKUS in MAP.ritl** (Idee MAP-01): je Firma, Ansprechpartner oder Projekt eine eigene Mappe für das R-S-Netzwerk (Relationship & Stakeholder).
  - Anlegen über „◎ FOKUS anlegen“ im Auswahl-Popup, im Dialog „◎ FOKUS“ (Knopf im Kopf der Box Map/Matrix) per Auswahlliste oder aus dem aktuellen Filter.
  - Zeigt nur das verknüpfte Umfeld; Startanordnung: Ausgangsobjekt in der Mitte, Umfeld in Ringen nach Abstand im Netz.
  - Verbunden mit der Gesamt-Map: Namen, Rollen, Beziehungen und neue Objekte wirken überall. Anordnung, Startansicht und Filter gehören je Mappe.
  - Hinweisleiste „FOKUS · Name“ mit „Mappen“ und „Zur Gesamt-Map“; Dialog zum Öffnen, Umbenennen und Löschen der Mappen.
  - FOKUS-Mappen sind Teil von Rückgängig/Wiederherstellen und Backup.
- CHANGELOG eingeführt.

**Geändert**
- Anordnungen (Cluster, Kreis, Spalten, Start) wirken im FOKUS nur auf die sichtbaren Objekte; „Als Start merken“ speichert die Startansicht der Mappe.
- Ein Filter-Favorit kehrt vor dem Anwenden zur Gesamt-Map zurück.

## V2.2 · 13.11.2026
**Neu**
- Header-Knopf **Backup** mit Dialog: lokal herunterladen und wiederherstellen (`JJJJMMDD-HHMM_MUSTER-ritl_Backup.json` mit `ritl`-Kopf, Prüfung des Kopfs, Rückfrage vor dem Ersetzen).
- **OneDrive & SharePoint:** synchronisierten Ordner verknüpfen, im Ordner sichern, Backups aus dem Ordner wiederherstellen, „Nach jeder Änderung automatisch sichern“ (eine Datei je Sitzung), Hinweis für Safari/Firefox.
- Header-Knopf **★ Favoriten** mit Dialog: Liste mit Anwenden/Umbenennen/Löschen, Export/Import, Team-Datei `MUSTER-ritl_Favoriten.json` im verknüpften Ordner (teilen und übernehmen).

## V2.1 · 13.11.2026
**Neu**
- Sprache DE/EN: Texte aus der Supabase-Tabelle `translations` (App `muster-ritl`), ohne englischen Text bleibt Deutsch.

**Behoben**
- Teilübersetzungen veränderten Namen von Firmen, Personen und Projekten – Namen sind jetzt geschützt.

## V2.0 · 13.11.2026
**Geändert**
- Umschalter Map/Matrix ganz links im Kopf der Box anstelle des Titels; „Modellbereich“ heißt jetzt „Map“.

## V1.9 · 13.11.2026
**Neu**
- Rolle einer Firma im Projekt als Auswahlliste (Architekt/in, Generalunternehmer, Planer, …), Text nach der Auswahl frei überschreibbar.

## V1.8 · 13.11.2026
**Neu**
- „Wiederherstellen“ neben „Rückgängig“.
- Filter-Favoriten mit automatischen Namen aus dem Filter („×“ gekoppelt, „+“ unabhängig).

## V1.7 · 13.11.2026
**Behoben**
- Umschalten zwischen „Unabhängig“ und „Gekoppelt“ wirkte nicht: unabhängig zeigt jetzt die Vereinigung, gekoppelt die Schnittmenge; aktiver Modus deutlicher, Modus in der Anzeige „zeigt x von y Objekten“.

## V1.6 · 13.11.2026
**Neu**
- Filter wahlweise gekoppelt (Auswahllisten bieten nur noch Passendes an) oder unabhängig.

## V1.5 · 13.11.2026
**Neu**
- Filter nach Firmen, Projekten und Ansprechpartnern; wirkt auf Map und Matrix.

## V1.4 · 13.11.2026
**Geändert**
- Matrix aufgeteilt in „Firmen & Ansprechpartner“ und „Projekte & Gewerke“ (Zuständige je Gewerk, „nicht anwendbar“, Gewerke verwalten).

## V1.3 · 13.11.2026
**Neu**
- Startansicht wählbar und mit „Als Start merken“ speicherbar.
- Ausgewähltes Objekt behält die Hervorhebung wie beim Mauszeiger.
- Umschalter Modellbereich/Matrix; Matrix zeigt die Beziehungen tabellarisch und ist direkt bearbeitbar.

## V1.2 · 13.11.2026
**Neu**
- 4. Ribbon **MAP.ritl**: Modellbereich nach dem Vorbild des MSX-Builders mit Beziehungs- und Stakeholder-Map (Firmen, Ansprechpartner, Projekte, Beziehungsarten, Werkzeuge, Zoom, Anordnungen, SVG-Export).

## V1.1 · 13.11.2026
**Geändert**
- Version und Erscheinungsdatum stehen wie in PPTX.ritl direkt neben dem Titel (vorher in der Eyebrow, die schmal ausgeblendet wird).

## V1.0 · 13.11.2026
**Neu**
- Erste Version in der RIEMER Toolbox: generischer Entwurf nach `/riemer-webapp-design` mit Header nach PDF.ritl, drei Beispiel-Ribbons, auf- und zuklappbaren Bereichen (Ebene 1 Box, Ebene 2 Text), Hell- und Dunkelmodus.
