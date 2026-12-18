# CHANGELOG – AGENDA.ritl (RIEMER Tools)

Meetings planen (TIMING.ritl) und Präsentationen aus Abschnitten zusammenstellen (DECK.ritl) · #ritl_agenda
Bis V3.8.11 hieß das Tool **PPTX.ritl** (Tool-ID `pptx-ritl`).
Neueste Version oben. Ältere Versionen siehe Admin › Tools › Versionen (Tabelle `tool_versions`); dieser CHANGELOG beginnt mit V2.9.

## V3.10.5 · 18.12.2026 · DEV
**Geändert**
- **Hinweis bei fehlenden Quellen (Zielgruppen-Präsentationen):** Öffnest du eine erzeugte PPTX ohne mitgenommene Quell-Präsentationen, zeigt DECK › 03 Ausgabe bei jeder betroffenen Auswahl „⚠ n Folien in der PPTX · Quellen fehlen – Abschnitte ins Storyboard nehmen oder Quellen nachladen“, statt nur „0 Folien“. Der Hinweis verschwindet, sobald Folien der Auswahl im Storyboard stehen oder die Quellen nachgeladen sind.

## V3.10.4 · 18.12.2026 · DEV
**Neu**
- **Folie „Präsentationen“ (optional):** Unter „Zielgruppen-Präsentationen“ legt „Eigene Folie mit allen Start-Links“ eine Folie im Stil des Inhaltsverzeichnisses an. Sie listet alle Auswahlen untereinander mit Name und Beschreibung, und ein Klick startet die Auswahl und kehrt danach zu dieser Folie zurück. Titel und Platz sind wählbar: nach dem Deckblatt, nach dem Inhaltsverzeichnis (Standard) oder am Ende. Die Folie bekommt einen eigenen PowerPoint-Abschnitt.
- **Beschreibung je Zielgruppen-Präsentation:** neues Feld, wird mit dem Projekt gespeichert.

**Geändert**
- **Hinweise in DECK › 03 Ausgabe als (i):** Die Erklärungen je Teilbereich (Inhaltsverzeichnis, Design der Quellfolien, Tool-Daten in der PPTX, Zielgruppen-Präsentationen) stehen nicht mehr dauerhaft im Bereich. Sie stehen hinter einem (i) neben der Überschrift und erscheinen beim Darüberfahren mit der Maus, beim Antippen und beim Fokus mit der Tastatur.
- **Inhalt- und Haus-Symbol standardmäßig unten rechts** (bisher oben rechts). Bestehende Projekte behalten ihre gespeicherte Position.

## V3.10.3 · 17.12.2026 · DEV
**Neu**
- **Zielgruppen-Präsentationen aus einer PPTX übernehmen:** Lädst du eine PowerPoint-Datei, die schon benutzerdefinierte Bildschirmpräsentationen enthält, übernimmt DECK sie samt ihren Folien in „Zielgruppen-Präsentationen“. Das gilt auch beim Einlesen bzw. Ziehen in die Bibliothek und beim Öffnen einer vom Tool erzeugten PPTX. Gleichnamige Auswahlen werden um die Folien ergänzt. Deckblatt und Inhaltsverzeichnis zählen dazu, wenn die Auswahl mit der ersten Folie der Datei beginnt.

**Behoben**
- **Gespeicherte Zielgruppen-Präsentationen beim Wiederöffnen einer erzeugten PPTX:** Ohne mitgenommene Quell-Präsentationen erschienen sie mit 0 Folien. Jetzt zeigen sie auf die Folien der geöffneten PPTX.

## V3.10.2 · 17.12.2026 · DEV
**Neu**
- **Zielgruppen-Präsentationen (DECK › 03 Ausgabe):** Mit „+ Präsentation“ legst du benannte Folienauswahlen an (z. B. „Kurzfassung Vorstand“). Über „Folien …“ wählst du per Klick, welche Folien der erzeugten PPTX dazugehören (Deckblatt, Inhaltsverzeichnis, Datenfolien und Inhaltsfolien; Abschnitts-Agenden gehören zum Inhaltsverzeichnis). Die Auswahlen landen in der PPTX als PowerPoint-*Benutzerdefinierte Bildschirmpräsentation* (Bildschirmpräsentation › Benutzerdefinierte Bildschirmpräsentation) und werden im Projekt (`.agenda.ritl`) gespeichert.
- **Start-Link auf Folien:** Je Auswahl optional eine Schaltfläche „► Name“ auf dem Deckblatt oder im Inhaltsverzeichnis, die in der Bildschirmpräsentation genau diese Auswahl startet – wahlweise mit Rückkehr zur Ausgangsfolie.
- Hinweis: volle Unterstützung nur in PowerPoint für Windows und Mac; PowerPoint im Web, Keynote und Google Slides zeigen Auswahlen bzw. Start-Links nicht oder nur eingeschränkt.

## V3.10.1 · 15.12.2026 · DEV
**Geändert**
- Dev-Folgeversion nach der Freigabe-Fassung V3.10 (Stabil): Inhalt wie V3.10, nur Versionsnummer – Ausgangspunkt für die weitere Entwicklung.

## V3.10 · 15.12.2026 · STABLE
Freigabe-Fassung aus DEV V3.9.7 – fasst die DEV-Versionen V3.9.1 bis V3.9.7 seit Beta V3.9 zusammen (Details in den Einträgen darunter).

**Neu**
- **Abschnitts-Agenda (DECK › 03 Ausgabe, Standard aus):** Auf Wunsch steht vor jedem Abschnitt der Präsentation dieselbe Agenda wie in der Übersicht – der aktuelle Abschnitt ist in der Akzentfarbe markiert (Fläche, Randstrich, fett), die übrigen Einträge sind grau gedämpft. Alle Einträge bleiben verlinkt; sie springen auf die Abschnitts-Agenda des jeweiligen Abschnitts. Gilt im Storyboard (Vorschau, Seitenzahlen) und in der erzeugten PPTX (Bildschirmpräsentation). Mit der Agenda aus TIMING.ritl genauso (eine Abschnitts-Agenda je Agendapunkt).
- **Haus-Symbol auf der Abschnitts-Agenda (Standard aus):** kleines quadratisches Symbol, springt zur Agenda-Übersicht. Position wie das Inhalt-Symbol.

**Geändert**
- **Inhalt-Symbol springt zur Abschnitts-Agenda des eigenen Abschnitts:** Ist die Abschnitts-Agenda eingeschaltet, führt das Symbol mit den 4 Balken auf jeder Inhaltsfolie zur Agenda-Folie *dieses* Abschnitts (QuickInfo „Abschnitts-Agenda“). Bei mehreren Abschnitten unter einem Agendapunkt aus TIMING.ritl gilt die Agenda-Folie des Agendapunkts. Ohne Abschnitts-Agenda (und für Abschnitte ohne Agendapunkt) geht es wie bisher zur Übersicht. Das Haus-Symbol springt weiter zur Agenda-Übersicht.
- **Baustein ritl-doc 1.4.2** (Nachprüfung A-198): sicherere Leer-Erkennung für Tools ohne `istLeer()`. AGENDA hat `istLeer()` – Verhalten unverändert.
- **Baustein ritl-doc 1.4.1** (Nacharbeit A-198): Ist AGENDA leer, setzt Esc bzw. „Neues Projekt“ wieder alle Standardwerte. Geänderte Ausgabe-Einstellungen gelten jetzt als vorhandener Stand – Neu/Öffnen fragen vorher nach, Esc behält sie.
- **Inhalt- und Haus-Symbol kleiner und näher an der Ecke:** beide Symbole auf 75 % der bisherigen Kantenlänge, Abstand zum Folienrand eine halbe Symbolbreite – für alle vier Positionen (oben/unten, links/rechts).
- **Abschnitts-Agenda besser lesbar:** Die gedämpften Nummernkacheln sind dunkelgrau (weiße Schrift mit Kontrast ≥ 4,5:1 statt ≈ 1,8:1).
- Baustein ritl-doc 1.4 eingebaut; AGENDA meldet „leer“ genau (keine PPTX, TIMING ohne Punkte/Teilnehmer/Teams/Räume, Standard-Titel – das Datum zählt nicht).
- **Inhalt-Knopf auf jeder Folie:** statt „← Inhalt“ ein kleines quadratisches Symbol mit vier waagrechten Balken, der zweite kräftiger. Ohne Text; Alternativtext und QuickInfo „Inhalt“. Die Symbole sind PowerPoint-Formen (vektoriell, druck- und exporttauglich).

**Behoben**
- **Esc im Startdialog „AGENDA.ritl – Projekt“ löscht den Stand nicht mehr** (A-198): Lag noch ein TIMING-Stand im Browser (z. B. nach „Verwerfen“ beim Start), wurde er mit Esc ohne Rückfrage geleert. Jetzt geht es mit diesem Stand weiter (als ungespeichertes Projekt); „Neues Projekt“ und „Öffnen …“ fragen vorher nach. Neuer Knopf „Mit diesem Stand weiterarbeiten“.

## V3.9.7 · 15.12.2026 · DEV

**Geändert**
- **Inhalt-Symbol springt zur Abschnitts-Agenda des eigenen Abschnitts:** Ist die Abschnitts-Agenda eingeschaltet, führt das Symbol mit den 4 Balken auf jeder Inhaltsfolie zur Agenda-Folie *dieses* Abschnitts (QuickInfo „Abschnitts-Agenda“). Bei mehreren Abschnitten unter einem Agendapunkt aus TIMING.ritl gilt die Agenda-Folie des Agendapunkts. Ohne Abschnitts-Agenda (und für Abschnitte ohne Agendapunkt) geht es wie bisher zur Übersicht. Das Haus-Symbol springt weiter zur Agenda-Übersicht.

## V3.9.6 · 15.12.2026 · DEV

**Geändert**
- **Baustein ritl-doc 1.4.2** (Nachprüfung A-198): sicherere Leer-Erkennung für Tools ohne `istLeer()`. AGENDA hat `istLeer()` – Verhalten unverändert.

## V3.9.5 · 15.12.2026 · DEV

**Geändert**
- **Baustein ritl-doc 1.4.1** (Nacharbeit A-198): Ist AGENDA leer, setzt Esc bzw. „Neues Projekt“ wieder alle Standardwerte. Geänderte Ausgabe-Einstellungen gelten jetzt als vorhandener Stand – Neu/Öffnen fragen vorher nach, Esc behält sie.

## V3.9.4 · 15.12.2026 · DEV

**Geändert**
- **Inhalt- und Haus-Symbol kleiner und näher an der Ecke:** beide Symbole auf 75 % der bisherigen Kantenlänge, Abstand zum Folienrand eine halbe Symbolbreite – für alle vier Positionen (oben/unten, links/rechts).
- **Abschnitts-Agenda besser lesbar:** Die gedämpften Nummernkacheln sind dunkelgrau (weiße Schrift mit Kontrast ≥ 4,5:1 statt ≈ 1,8:1).

## V3.9.3 · 15.12.2026 · DEV

**Behoben**
- **Esc im Startdialog „AGENDA.ritl – Projekt“ löscht den Stand nicht mehr** (A-198): Lag noch ein TIMING-Stand im Browser (z. B. nach „Verwerfen“ beim Start), wurde er mit Esc ohne Rückfrage geleert. Jetzt geht es mit diesem Stand weiter (als ungespeichertes Projekt); „Neues Projekt“ und „Öffnen …“ fragen vorher nach. Neuer Knopf „Mit diesem Stand weiterarbeiten“.

**Geändert**
- Baustein ritl-doc 1.4 eingebaut; AGENDA meldet „leer“ genau (keine PPTX, TIMING ohne Punkte/Teilnehmer/Teams/Räume, Standard-Titel – das Datum zählt nicht).

## V3.9.2 · 15.12.2026 · DEV

**Neu**
- **Abschnitts-Agenda (DECK › 03 Ausgabe, Standard aus):** Auf Wunsch steht vor jedem Abschnitt der Präsentation dieselbe Agenda wie in der Übersicht – der aktuelle Abschnitt ist in der Akzentfarbe markiert (Fläche, Randstrich, fett), die übrigen Einträge sind grau gedämpft. Alle Einträge bleiben verlinkt; sie springen auf die Abschnitts-Agenda des jeweiligen Abschnitts. Gilt im Storyboard (Vorschau, Seitenzahlen) und in der erzeugten PPTX (Bildschirmpräsentation). Mit der Agenda aus TIMING.ritl genauso (eine Abschnitts-Agenda je Agendapunkt).
- **Haus-Symbol auf der Abschnitts-Agenda (Standard aus):** kleines quadratisches Symbol, springt zur Agenda-Übersicht. Position wie das Inhalt-Symbol.

**Geändert**
- **Inhalt-Knopf auf jeder Folie:** statt „← Inhalt“ ein kleines quadratisches Symbol mit vier waagrechten Balken, der zweite kräftiger. Ohne Text; Alternativtext und QuickInfo „Inhalt“. Die Symbole sind PowerPoint-Formen (vektoriell, druck- und exporttauglich).

**Kompatibilität**
- Neue Einstellungen `secToc`/`secHome` mit Standard „aus“ – bestehende Projekte, Backups und Auswahl-Dateien erzeugen dieselbe Präsentation wie bisher (bis auf das neue Inhalt-Symbol).

## V3.9.1 · 15.12.2026 · DEV

**Geändert**
- Dev-Folgeversion nach der Freigabe-Fassung V3.9 (Beta): Inhalt wie V3.9, nur Versionsnummer – Ausgangspunkt für die weitere Entwicklung.

## V3.9 · 15.12.2026 · BETA
Freigabe-Fassung aus DEV V3.8.15 – fasst die DEV-Versionen V3.0 bis V3.8.15 seit Stabil V2.9 zusammen (Details in den Einträgen darunter).

**Neu**
- **Tool-Daten in der PPTX (I-062, Pilot):** Die in DECK › 03 Ausgabe (bzw. über den Header-Export „Präsentation“) erzeugte PowerPoint trägt das Projekt mit – dasselbe wie in der `.pptx.ritl` (TIMING: Meeting, Teilnehmer, Teams, Räume, Agenda; DECK: Storyboard, Startfolie, Ausgabe-Optionen), gepackt (gzip) als customXml-Teil mit Tool-ID, Version und Zeitstempel. Ohne Quell-Präsentationen, die Datei wird dadurch nur wenige KB größer.
- **Datenfolien Teilnehmer/Räume:** Direkt nach der Deckfolie folgen Folien „Teilnehmer“ (Name, Team, Rolle / Firma, E-Mail) und „Räume“ (Raum, Kapazität, E-Mail) als echte PowerPoint-Tabellen, bei vielen Zeilen über mehrere Folien verteilt (eigener PowerPoint-Abschnitt „Teilnehmer & Räume“). Reihenfolge: Deckfolie → Datenfolien → Inhaltsverzeichnis/Agenda → Abschnitte.
- **PPTX wieder im Tool öffnen:** „Öffnen …“ (Header, Strg+O) nimmt neben `.pptx.ritl` auch `.pptx` an; ebenso Ziehen auf das Tool und DECK › 01 Bibliothek. Enthält die PPTX Tool-Daten, kommt die Rückfrage „Projekt aus dieser PPTX übernehmen?“ mit Überblick und Liste der Änderungen. „Projekt übernehmen“ lädt das Projekt (die PPTX selbst steht als Quelle in der Bibliothek, fehlende Quell-Präsentationen erscheinen wie gewohnt zum Nachladen), „Nur Folien einlesen“ = bisheriges Verhalten. Eine PPTX ohne Tool-Daten wird wie bisher als Folien geladen.
- **Datenfolien sind die Datenbasis:** In PowerPoint geänderte, ergänzte oder gelöschte Zeilen übernimmt das Tool beim Öffnen. Fehlt eine Datenfolie, wurden Spalten umbenannt oder Zellen verbunden, gibt es einen Hinweis und es gelten die eingebetteten Daten.
- **Schalter in DECK › 03 Ausgabe** (werden mit dem Projekt gespeichert): „Tool-Daten einbetten“ (an), „Datenfolien Teilnehmer/Räume“ (an), „Quell-Präsentationen mitnehmen“ (aus) – mit Hinweis, dass personenbezogene Daten mit der Datei weitergegeben werden.
- **TIMING: Agenda als HTML im Kalendereintrag (I-056):** Die ICS-Datei enthält je Termin zusätzlich `X-ALT-DESC;FMTTYPE=text/html` mit einer Agenda-Tabelle (Uhrzeit von–bis, Thema, Verantwortlich, Raum; Pausen grau; Tages-Überschrift bei mehrtägigen Meetings; ohne Notizen und Beteiligte). Outlook (Desktop) zeigt die Tabelle, Google/Apple und andere zeigen weiter den bisherigen Text (`DESCRIPTION`, unverändert). Kein Schalter. Nur einfache Tabelle mit Inline-Styles (Outlook-tauglich), alle Texte maskiert, Zeilen nach RFC 5545 gefaltet.
- **Mehrtägige Meetings in TIMING.ritl (I-047):** Ein Meeting kann über mehrere, frei wählbare Tage laufen (z. B. Di + Do). Über „+ Tag“ im Bereich Meeting legst du Tage an – je Tag Datum, Beginn und Soll-Ende. Jeder Agendapunkt gehört zu einem Tag; Teilnehmer, Teams und Räume bleiben gemeinsam, die Teilnehmer wie bisher je Agendapunkt.
- **Reiter je Tag** über der Agenda (mit Punktezahl, Zeitraum und Warnzeichen bei Überschreitung des Soll-Endes). Punkte wechseln den Tag über das Tag-Menü im Punkt oder per Ziehen auf einen Reiter.
- **Zeitleiste, Konflikte, Statistik je Tag:** Zeitleiste und Konflikt-Hinweise gelten je Tag (Punkte an verschiedenen Tagen konkurrieren nie). Rechts zeigt eine Tage-Übersicht Zeitraum, Dauer und Abweichung zum Soll je Tag samt Gesamtsumme; Zeitanteile und Einsatz je Teilnehmer lassen sich für „Dieser Tag“ oder „Alle Tage“ auswerten.
- **Live-Modus springt auf heute:** Gibt es einen Tag mit dem heutigen Datum (und Punkten), startet der Live-Modus diesen Tag und wechselt den Reiter; sonst läuft der gewählte Reiter. Beim Öffnen springt die Ansicht ebenfalls auf den heutigen Tag.
- **Exporte mit Tagesüberschriften:** Text und Agenda (.html) gliedern nach Tagen („Tag 1 · Di 02.12.2026 · 09:00–17:00 Uhr“), die Tabelle (.csv) und der XLSX/PPTX-Export erhalten die Spalten „Tag“/„Datum“, die Kalenderdatei (.ics) enthält **einen Termin je Tag** („… – Tag 2/3“, mit der Tagesagenda in der Beschreibung).
- **Export XLSX/PPTX (S-27, ritl-export 1.0.1):** Header-Knopf „Export“ öffnet den Auswahl-Dialog → eine XLSX (Blatt je Tabelle + Export-Info) und eine PPTX. Tabellen: TIMING Agenda, Teilnehmer, Räume · DECK Matrix Abschnitte × Dateien, Storyboard. Kleine XLSX/PPTX-Knöpfe an den Panels bzw. in „Teilnehmer/Räume verwalten“. Die bisherige Präsentation (Startfolie, Inhaltsverzeichnis, Abschnitte) bleibt unverändert und steht im Dialog als „eigene Datei“. Die Auswahl im Dialog wird mit den Einstellungen gesichert.
- **Bereichsfarben (S-28):** Zone a (Blau): Bibliothek, Meeting & Teilnehmer · Zone b (Laubgrün): Storyboard, Agenda · Zone c (Bernstein): Ausgabe, Überblick & Export (samt Kennzahlen) · Zone d (Violett): derzeit nicht verwendet.
- **Enter/Esc in Dialogen (S-25):** ein zentraler Tasten-Handler. Esc schließt immer genau eine Ebene; Enter löst den Hauptknopf aus (Favoriten: „Aktuellen Stand speichern“; Verwalten-Dialoge schließen mit Enter, Strg+Enter im Einfügefeld ebenso); Info-Dialoge (Anleitung, Startfolie) schließen mit Enter. Umbenennen in den Favoriten (Enter/Esc) und der Live-Modus (Esc beendet) behalten ihr Verhalten.
- **DE/EN-Umschalter funktioniert:** Der Knopf im Header schaltet die Oberfläche jetzt um. Texte kommen aus der Übersetzungstabelle (gemeinsame Texte plus PPTX); noch nicht übersetzte Texte bleiben Deutsch. Namen und eigene Eingaben werden nie übersetzt.
- **TIMING – E-Mail-Adresse je Raum:** Räume werden per E-Mail gebucht – jetzt gibt es dafür ein Feld beim Raum (Seitenleiste und „Räume verwalten“, auch per Einfügen mit Spalte „E-Mail“). Ungültige Adressen werden rot markiert und im Export nicht verwendet. Die Adresse steht im Überblick (als Link), in der Agenda (.html, als mailto-Link), im Text, in den Tabellen (.csv) und im Kalender (.ics, als Raum-Teilnehmer, damit der Raum direkt mit eingeladen wird). Sie gehört zur Projektdatei; ältere Dateien ohne E-Mail öffnen wie bisher.
- **Live-Modus – Töne:** 3 Minuten vor Ende des Punkts ein weicher Ton, 1 Minute vorher zwei aufsteigende Töne (Web Audio, nichts wird geladen). Ein/Aus mit „Ton 3 und 1 min vor Ende“ (im Live-Fenster und in der Seitenleiste, wird gemerkt). Der Ton wird beim Klick auf „Live-Modus starten“ freigeschaltet.
- **Live-Modus – Schlummern:** Ab 3 Minuten vor Ende erscheint „⏰ Schlummern +2 min“ (auch Taste S). Der Punkt wird um 2 Minuten verlängert, alle Folgezeiten verschieben sich; die Hinweistöne gelten danach relativ zum neuen Ende.
- **03 Überblick & Export:** „Zeitanteile“ und „Räume“ lassen sich auf- und zuklappen (Tastatur, Zustand wird gemerkt).
- **Projekte als eigene Datei:** Ein Meeting bzw. eine Präsentation ist jetzt ein Projekt, das du als Datei speicherst – z. B. „Jour fixe KW 48.pptx.ritl“. Darin stecken **beide Reiter**: TIMING.ritl (Meeting, Datum, Ort, Teilnehmer, Teams, Räume, Agenda mit Verantwortlichen und den zugeordneten Folien) und DECK.ritl (Startfolie, Abschnitte, eigene Trennstellen, Folienauswahl, Inhaltsverzeichnis- und Ausgabe-Optionen) – samt allen geladenen PPTX-Dateien. So kannst du mehrere Meetings parallel führen, weitergeben und archivieren.
- **Neu · Öffnen … · Speichern · Speichern unter …** oben im Header, dazu Strg+S, Strg+Umschalt+S und Strg+O. Der Projektname steht im Titel, ein „•“ zeigt ungespeicherte Änderungen. Als Name schlägt PPTX.ritl den Meeting-Titel vor.
- **Startbildschirm** beim Öffnen: „Neues Projekt“, „Öffnen …“ und „Zuletzt geöffnet“ (in Chrome/Edge mit einem Klick wieder offen).
- **Nichts geht verloren:** Ungespeicherte Änderungen werden laufend zwischengespeichert und beim nächsten Start zum Wiederherstellen angeboten. Vor Neu, Öffnen und Schließen kommt eine Warnung, wenn noch nicht gespeichert ist.
- **Bisherigen Stand übernehmen:** Beim ersten Start bietet PPTX.ritl an, den bisherigen Stand als „PPTX – übernommen.pptx.ritl“ zu speichern – aus dem Browser (TIMING, geladene PPTX), aus der zuletzt offenen Projekt-JSON oder aus der Ordner-Sicherung. Auch später über Backup › „Bisherigen Stand übernehmen …“. Die alten Dateien bleiben unverändert.
- Chrome/Edge speichern direkt in die geöffnete Datei; Safari, Firefox, iPhone und iPad speichern als Download mit gleichem Namen.
- **Komplett-Paket im Fenster „Backup“:** Abschnitt „04 Komplett-Paket (.zip)“ mit „Komplett-Paket speichern“ und „Komplett-Paket laden …“. Unter 03 Ausgabe bleibt der Knopf wie bisher.
- **Module im Link (Regel S-21):** Jedes Modul hat einen eigenen Link mit `#name` (#deck, #timing). Ein Link oder Lesezeichen öffnet direkt dieses Modul, Neu laden bleibt im Modul, „Zurück“/„Vor“ im Browser wechseln zwischen den zuletzt geöffneten Modulen.
- Bisher stand `#deck`/`#timing` schon in der Adresse, aber ohne Verlaufsschritt – „Zurück“ verließ das Tool.
- **Teilen-Blatt beim Speichern am Handy und Tablet:** Exporte und „Backup speichern“ öffnen am Touchscreen das Teilen-Blatt („In Dateien sichern“, AirDrop, Mail) – in der Home-Bildschirm-App zeigte iOS Downloads bisher nur als Vorschau. Am Computer bleibt es beim normalen Download; lässt der Browser das Teilen nicht zu, wird ebenfalls normal geladen.
- **Einheitliches Backup (ritl-bk 2.0, S-17):** Das Backup kommt jetzt aus dem gemeinsamen Baustein aller RIEMER Tools – gleiche Fenster „Backup“ und „Backup einrichten“ wie in MUSTER.ritl.
- **Neue Begriffe:** Datenquelle **A · Lokal**, **B · Ordner**, **C · Server** und Stufe **1 · settings**, **2 · datenbank**, **3 · storage** (kurz z. B. C3).
- **„Backup einrichten“:** zeigt oben, was die Lizenz höchstens erlaubt (z. B. „Lizenz: höchstens C3“) und das Kontingent. Du wählst Datenquelle und Stufe darunter; was über der Lizenz liegt, ist gesperrt („· durch die Lizenz begrenzt“). Die Wahl gilt für PPTX.ritl auf allen Geräten.
- **Stufe 3 · storage = alle geladenen PPTX-Originale:** bei A und B als Dateien in der Backup-Datei, bei **C3 über den Server** – ein zweites Gerät lädt die Originale und die Zusammenstellung automatisch.
- **Fenster „Backup“ › 03 Zentral:** Stände der Historie lassen sich mit 🗑 löschen; darunter steht die Belegung „x von y MB“.
- **Backup-Stufe je Lizenz:** Die Stufe (settings, datenbank oder storage) legt der Anbieter im Lizenz-Admin fest. Sie gilt auf allen Geräten und in allen RIEMER Tools – das Backup muss nicht mehr auf jedem Gerät eingerichtet werden.
  - Lokal (01) gilt die Stufe der Lizenz (bei A mindestens datenbank); bei storage kommen die PPTX-Originale wie bisher als Komplett-Paket in die Backup-Datei.
  - Zentral (02): bei A settings, sonst datenbank bzw. settings. Die PPTX-Originale gehen nie an den Server – storage gilt zentral wie datenbank.
  - Zentrales Sichern ist mit Lizenz immer eingeschaltet. Nur „Automatisch im Ordner sichern“ bleibt je Gerät (der Ordner muss auf jedem Gerät verknüpft werden).
- „Backup einrichten“ öffnet sich mit Lizenz nicht mehr von selbst (nur bei A, solange kein Ordner verknüpft ist) und zeigt oben die Stufe der Lizenz; die Auswahl ist gesperrt („durch die Lizenz festgelegt“).
- **Server als Datenquelle (RITL-Sync):** In „Backup einrichten“ › 02 Zentral lässt sich „Server ist die Datenquelle“ einschalten (Stufe `settings` oder `datenbank`). PPTX.ritl lädt dann beim Start den Serverstand und schreibt jede Änderung nach wenigen Sekunden zurück – so arbeiten mehrere Geräte mit derselben Zusammenstellung und Agenda. Die PPTX-Originale (Stufe `storage`, Komplett-Paket) bleiben lokal bzw. im Ordner.
- Jeder Stand am Server hat eine Nummer. Hat ein anderes Gerät inzwischen gespeichert und gibt es auch hier Änderungen, fragt das Tool: „Serverstand übernehmen“ oder „Meinen Stand behalten“. Neuere Stände anderer Geräte werden beim Zurückkehren ins Fenster und jede Minute erkannt und ohne eigene Änderungen automatisch geladen.
- **Datenquelle je Lizenz (Admin):** Welche Variante gilt, legt der Anbieter im Lizenz-Admin fest.
  - **A · Ordner ist die Datenbank (Datenhoheit):** Die Datei `Backup_PPTX-ritl.json` im verknüpften OneDrive-/SharePoint-Ordner ist der aktuelle Stand (Stufe `datenbank` oder `storage` inkl. PPTX-Originale). PPTX.ritl lädt sie beim Start, schreibt jede Änderung nach wenigen Sekunden zurück und erkennt Änderungen anderer Geräte (beim Zurückkehren ins Fenster und alle 20 s). Bei gleichzeitigen Änderungen fragt das Tool „Stand im Ordner übernehmen“ oder „Meinen Stand behalten“; Konfliktkopien von OneDrive werden angezeigt. Am Server liegen nur die Einstellungen (settings) samt Ordnername.
  - **B · Server ist die Datenbank:** „Server ist die Datenquelle“ ist automatisch eingeschaltet (Stufe datenbank) – auf allen Geräten und in jedem Browser.
- „Backup einrichten“ zeigt die Variante der Lizenz und sperrt die Auswahl, die dazu nicht passt; der Ordner lässt sich dort direkt verknüpfen.
- **Logo im Browser-Tab:** Das App-Bild von PPTX.ritl erscheint als Symbol im Browser-Tab (wie auf der Anmeldeseite).

**Geändert**
- **Härtung der Datei-Bausteine (R-30, A-180):** ritl-doc 1.3 – keine unbehandelte Promise-Rejection mehr, eine abgewiesene Datei (z. B. neueres Dateiformat) wird gemeldet, und der Zwischenspeicher bleibt erhalten, wenn das Wiederherstellen misslingt. ritl-bk 2.16 – Texte im Backup-Dialog werden vollständig maskiert (auch `'`), die Stand-Nummer im Konfliktdialog ebenso. Am Verhalten ändert sich sonst nichts.
- **RITL-UI 1.9 (A-161, Regel S-29):** Header am Handy einzeilig (≤ 620 px, „⋯“-Bottom-Sheet für alle weiteren Aktionen, Tippziele ≥ 44 px); in der Home-Bildschirm-App Zurück-Chip beim Modulwechsel (TIMING ⇄ DECK), Statusleiste `black-translucent` mit dunklem Streifen und klebender Reiterleiste unter der Uhrzeit.
- **Ziehen-zum-Aktualisieren** in der Home-Bildschirm-App (deutliches Ziehen ab ca. 110 px, nur in der App; im Browser-Tab bleibt das Verhalten des Browsers).
- Kopf-Angaben für die App: `apple-mobile-web-app-*`, `theme-color`, `color-scheme`.
- **Lizenz nach der Umbenennung:** Wer sich über myTOOLBOX angemeldet hat, merkt nichts. Wer sich direkt in PPTX.ritl angemeldet hatte, gibt den Lizenzschlüssel in AGENDA.ritl einmal neu ein.
- Komplett-Paket: Der Hinweis im LIESMICH nennt AGENDA.ritl.
- Intern: Der Modul-Link (#timing/#deck) beobachtet nur noch den Reiterbereich statt der ganzen Seite.
- **PPTX.ritl heißt jetzt AGENDA.ritl (I-063):** Ein Tool wie bisher – TIMING.ritl und DECK.ritl, Funktionen unverändert. Neuer Name in Header, Titel, Hilfe, Fußzeile, Exporten und Dateinamen (z. B. `Backup_AGENDA-ritl.json`, `Backup_AGENDA-ritl.zip`), neue Adresse `…/agenda.ritl/`; die alte Adresse `…/pptx.ritl/` leitet weiter (auch mit `#timing`/`#deck`).
- **Projektdateien heißen jetzt `<Name>.agenda.ritl`.** Ältere `.pptx.ritl` öffnen weiter (Öffnen, Ziehen, „Zuletzt geöffnet“) und werden beim nächsten Speichern als `.agenda.ritl` angelegt. PowerPoint-Dateien mit eingebetteten Tool-Daten aus PPTX.ritl werden weiter erkannt.
- **„Öffnen …“ auch im Startbild:** Die Schaltfläche „Öffnen …“ auf dem Startbildschirm (ohne offenes Projekt) nimmt jetzt ebenfalls `.pptx` mit Tool-Daten an – wie Header, Strg+O, Ziehen und Bibliothek.
- **Reihenfolge beim Öffnen:** Zuerst kommt die Frage nach nicht gespeicherten Änderungen, dann der Dateidialog (wie bei `.pptx.ritl`). Die Frage erscheint nur einmal.
- Eine gewählte PPTX wird nur einmal gelesen.
- Die erzeugte PPTX enthält keine Ordner-Einträge mehr im ZIP (können das Öffnen über SharePoint/PowerPoint Web stören).
- Mit nur einem Tag sieht TIMING.ritl und sein Export unverändert aus (keine Reiter, keine zusätzlichen Spalten).
- DECK.ritl: Agenda als Inhaltsverzeichnis bei mehreren Tagen mit Untertitel „Titel · Zeitraum · n Tage“ und Wochentag/Datum vor den Uhrzeiten.
- „Leeren“, „Reihenfolge wie DECK“ und Agenda-Favoriten (speichern/laden) wirken auf den gewählten Tag.
- **Ribbon (S-26):** Reiterleiste ≈ 45 px hoch (vorher 66 px) und ohne Bildlaufleiste; bei schmalen Fenstern zeigt eine Verlaufskante weitere Reiter an; Fokus-Ring an den Reitern.
- Bausteine aktualisiert: RITL-UI 1.7, ritl-bk 2.14, ritl-doc 1.2 (Seite hinter einem offenen Dialog scrollt nicht mehr).
- „Ergänzen“ in „Teilnehmer/Räume verwalten“ ist kein Hauptknopf mehr (Enter im Suchfeld löst keinen Import aus).
- **Kalender (.ics):** Alle Räume werden als Ressource (`RESOURCES`) in den Termin geschrieben – auch Räume ohne E-Mail-Adresse. Räume mit E-Mail bleiben zusätzlich als Raum-Teilnehmer enthalten.
- **Englisch:** Neue Texte aus V3.8.1 (Live-Töne, Schlummern, Raum-E-Mail, Überblick) sind ins Englische übersetzt.
- **Live-Modus:** Beim Schließen des Live-Fensters wird die Tonausgabe angehalten (spart Akku am Handy).
- **Handy/Tablet:** Der Schalter „Ton 3 und 1 min vor Ende“ hat eine größere Fläche (mind. 44 px) und Schrift (14 px) und lässt sich besser antippen.
- Hinweistext unter „Export“ und das Komplett-Paket (LIESMICH) auf den Stand ab V3.8 gebracht: Die Agenda gehört zur Projektdatei `<Name>.pptx.ritl` und wird im Browser nur zwischengespeichert; das Backup sichert nur die Einstellungen.
- **Warum die Umstellung:** Bisher lag immer genau ein Stand im Browser und im Backup – ein zweites Meeting überschrieb das erste. Jetzt ist jedes Meeting eine eigene Datei, wie ein Word- oder PowerPoint-Dokument.
- **Neu** beginnt mit leerer Agenda, ohne Folien und mit den Standard-Optionen (Inhaltsverzeichnis, Farbe, Nummern …) – nichts wird vom vorherigen Projekt geerbt.
- **Backup** sichert nur noch die Einstellungen (Theme, Ansicht, Filter, Favoriten) und die Liste „Zuletzt geöffnet“. Die Projekte selbst liegen nur auf deinem Gerät bzw. in deinem Ordner – nie am Server. Inhaltsverzeichnis- und Ausgabe-Optionen gehören jetzt zum Projekt.
- Hilfe um „Projekt als Datei“ ergänzt.
- **Scrollen (R-15):** Der Kopfbereich läuft beim Scrollen aus dem Bild, die Reiterleiste (Ribbon) bleibt oben stehen. Das Mausrad wirkt nur dort, wo die Maus steht: Über der Reiterleiste schiebt es nur die Leiste seitlich, nie die Seite; in Listen und Dialogen läuft es nicht in die Seite durch.
- Anleitung (?) an die Reiter-Reihenfolge angepasst: TIMING.ritl (Reiter 1, Start) steht vor DECK.ritl (Reiter 2), dazu ein Hinweis auf die Links #timing und #deck.
- **TIMING.ritl ist jetzt der erste Reiter und öffnet beim Start**, DECK.ritl folgt als zweiter. Ein Link mit #deck öffnet weiterhin direkt DECK.ritl; das zuletzt genutzte Modul aus dem Backup stellt den Start nicht mehr um.
- Backup intern vereinfacht (gemeinsamer Baustein ritl-bk übernimmt den Abgleich beim Start und das Ausblenden des Zeitstempels) – Verhalten unverändert: Beim Start wird der Stand still aus dem Ordner bzw. vom Server übernommen, reines Neuzeichnen erzeugt keinen neuen Stand.
- Backup: alle Datenquellen gleichzeitig aktiv, jede in ihrer Stufe (ritl-bk 2.7)
- Mit Lizenz gilt die Vorgabe sofort, ohne dass sich „Backup einrichten“ öffnet (nur bei B ohne verknüpften Ordner).
- Bei B und C übernimmt PPTX.ritl beim Start den Stand still aus dem Ordner bzw. vom Server – der leere Browser überschreibt ihn nicht mehr.
- Das **Komplett-Paket (.zip)** mit allen Originalen speicherst du jetzt unter 03 Ausgabe („Komplett-Paket (.zip)“); Laden wie bisher per Ziehen auf die Seite.
- **Projekt …** öffnet jetzt ein eigenes Fenster (bisher Teil des Fensters „Backup“). Projektdateien speichern bei Stufe storage die PPTX-Originale als Dateien; ältere Projektdateien lassen sich weiter öffnen.
- Von der Lizenz festgelegte Häkchen und Stufen (auch bei Datenquelle A und B) tragen den Hinweis „durch die Lizenz festgelegt“ – die Sperre ist gewollt.
- storage unter 02 Zentral: „nur lokal (Komplett-Paket), nicht über den Server“ statt „zentral folgt später“.
- Hinweis „Server als Datenquelle nicht freigegeben“: „Freigabe im Admin (Datenquelle ‚Server‘)“ statt „bitte beim Anbieter anfragen“.
- In der Admin-Vorschau steht „Admin-Vorschau – zentrale Funktionen hier nicht verfügbar“ (Backup einrichten, Backup-Dialog, Tooltip am Backup-Knopf).
- Schriften (Inter, JetBrains Mono) kommen jetzt von der RIEMER Toolbox selbst statt von Google Fonts. Beim Öffnen von PPTX.ritl gehen keine Anfragen mehr an Google; Aussehen unverändert.
- „Server ist die Datenquelle“ ist nur wählbar, wenn die Lizenz im Admin dafür freigegeben ist; sonst ist das Häkchen gesperrt mit Hinweis.
- Status im Backup-Dialog und am Backup-Symbol zeigt die Datenquelle mit Stand-Nummer. Ohne Netz wird gesammelt und beim Wiederverbinden abgeglichen; die 10-Tage-Historie läuft weiter.
- Ein neues Gerät ohne eigene Daten übernimmt den Stand vom Server bzw. aus dem Ordner ohne Rückfrage.
- Variante A funktioniert nur in Chrome oder Edge am Computer. In Safari, Firefox und auf iPhone/iPad erklärt das Tool das im Backup-Dialog.
- Offline-Version: kein Serverzugriff, der Abschnitt „Zentral“ entfällt.
- „Verantwortlich“ je Agenda-Punkt ist jetzt eine Mehrfachauswahl (▾): mehrere Teams und Personen frei kombinierbar; Team-Chip wählt das ganze Team, Häkchen einzelne Personen.
- Volle Teams erscheinen kompakt mit Teamnamen – in der Agenda, im Live-Modus, in DECK.ritl, im Inhaltsverzeichnis und in allen Exporten; „Einsatz je Teilnehmer“ zählt jede verantwortliche Person.
- Ältere Stände (eine verantwortliche Person) werden automatisch übernommen.
- JSON-Datei als Projekt öffnen (auch jedes Backup mit PPTX.ritl-Kopf) oder die aktuelle Arbeit „Als Projekt speichern“ – danach wird jede Änderung direkt in diese Datei geschrieben (Datenbank oder Storage inkl. PPTX).
- Projekt-Anzeige in der Modulleiste mit Name und Speicherzeit; Backup-Dialog mit neuem Abschnitt 01 Projekt, Projekten im verknüpften OneDrive-/SharePoint-Ordner und zuletzt geöffneten Projekten.
- Abgleich mehrerer Geräte: wurde die Datei extern geändert (OneDrive), lädt PPTX.ritl den neuen Stand automatisch; bei Änderungen auf beiden Seiten wählt man „Stand aus der Datei laden“ oder „Meinen Stand speichern“.
- „Neu beginnen“ schließt ein offenes Projekt vorher – die Datei wird nie mit einem leeren Stand überschrieben.
- Ohne Chrome/Edge am Computer: Projekt laden und als Download speichern.
- Neue Ebene **Teams** in der Teilnehmerverwaltung: Teams anlegen, umbenennen, auflösen; jede Person optional einem Team zugeordnet.
- Seitenleiste gruppiert Teilnehmer nach Team (auf-/zuklappbar), „Ohne Team“ als eigene Gruppe; Team-Auswahl je Person und beim Anlegen.
- Agenda-Punkte: Team-Chips wählen ein ganzes Team mit einem Klick (voll / teilweise / aus), ▾ klappt die Mitglieder zur Einzelauswahl auf; Teams und Einzelpersonen frei kombinierbar.
- Verwalten-Dialog: Spalte Team, Team-Gruppenzeilen, „+ Team“; Listen-Import (Excel/CSV) erkennt die Spalte Team/Gruppe/Abteilung/Bereich/Gewerk.
- Text- und HTML-Export, Tabelle (.csv) und Konflikt-Hinweise zeigen volle Teams kompakt mit Teamnamen.
- Teams sind Teil von Backup, Restore und Agenda-Favoriten.

**Behoben**
- **PPTX mit Tool-Daten öffnen – Größengrenze wirkt jetzt wirklich:** Eingebettete Daten und Datenfolien werden beim Entpacken mitgezählt und bei Überschreiten der Grenze sofort abgebrochen (Meldung „eingebettete Daten zu groß“). Bisher galt nur die Größenangabe im ZIP, und die lässt sich fälschen.
- **Beschädigte PPTX:** Ein unlesbarer Teil (z. B. eine beschädigte Folie) bricht das Öffnen nicht mehr ab. Er wird übersprungen, das eingebettete Projekt lässt sich trotzdem übernehmen.
- **Datenfolien ohne Inhaltsverzeichnis:** Das Folienlayout der Datenfolien hängt nicht mehr am Inhaltsverzeichnis. Fehlt das gewählte Layout, nimmt das Tool ein anderes Layout der Startfolie (keine leeren Verweise, keine Reparatur-Meldung in PowerPoint).
- **Schutz beim Lesen fremder PPTX:** Eingebettete Daten werden nur bis zu einer Obergrenze entpackt (gzip mit Zähler, Größe der Teile wird vorher geprüft). Zu große Daten werden mit Hinweis übersprungen, statt den Browser einzufrieren.
- Verweise mit absolutem Pfad in der PPTX werden beim Lesen der Datenfolien richtig aufgelöst.
- **Export-Dialog gestylt:** Der Gesamt-Export-Dialog (Header-Knopf „Export“) erschien ohne Stil (Browser-Standardrahmen, kein abgedunkelter Hintergrund). Ursache: PPTX.ritl hatte keine allgemeine `dialog`-Gestaltung, der Baustein ritl-export bringt nur das Innenlayout mit. Jetzt eigene Host-Regeln für `dialog.ritl-rexp` (Rahmen, Rundung, Kopf/Inhalt/Fuß, abgedunkelter `::backdrop`), hell/dunkel, Desktop und Handy. Der Block ritl-export ist unverändert.
- **Kalender (.ics):** Namen von Räumen und Teilnehmern mit `:` `;` `,` (z. B. „Raum 1; OG, Nord: A“) brachen den Eintrag. Der Name steht jetzt nach RFC 5545 in Anführungszeichen (`"` im Namen wird entfernt); lange Zeilen werden nach Oktetten (max. 75) statt nach Zeichen gefaltet – Umlaute werden nicht mehr zerschnitten.
- **„Backup einrichten“ öffnet sich nicht mehr bei jedem Laden:** Das Fenster erscheint höchstens einmal je Gerät von selbst. Jedes Schließen – auch mit ✕ oder Esc – gilt als gesehen. Über Backup › „Backup einrichten …“ bleibt es jederzeit erreichbar.
- Am Handy und Tablet haben die Eingabefelder in TIMING.ritl und in den Dialogen 16 px Schrift – iOS zoomt beim Antippen nicht mehr hinein.
- **TIMING verlor seine Daten:** Nach jedem Neuladen startete TIMING leer (Meeting, Teilnehmer, Räume, Agenda) und überschrieb die gespeicherten Daten bei der nächsten Änderung. Ursache war ein Fehler beim Sortieren der gespeicherten Teilnehmer. Jetzt bleibt TIMING erhalten – auch im Backup.
- Ein neuer Start bzw. ein neues Gerät fragt bei B oder C nicht mehr fälschlich „Neuerer Stand am Server/im Ordner“.
- Alte Backup-Dateien (auch mit Komplett-Paket), Auswahl-Sicherungen und die bisherige Ordner-Verknüpfung funktionieren weiter.
- Ist beim Start ein Projekt geöffnet und der Browser leer, lädt PPTX.ritl das Projekt, statt die Projektdatei mit einem Stand ohne Dateien zu überschreiben.
- Datenquelle A: Ändert ein Gerät nur Einstellungen, während ein anderes Gerät die Ordner-Datei neu geschrieben hat, holt es den neueren Stand, statt fälschlich ‚Neuerer Stand im Ordner‘ zu fragen.
- Datenquelle A (Ordner ist die Datenbank): Ändert ein anderes Gerät nur Einstellungen (z. B. Hell/Dunkel, Ausgabe-Optionen, Favoriten), fragt PPTX.ritl nicht mehr fälschlich „Neuerer Stand im Ordner“. Für den Ordner zählen nur noch die Arbeitsdaten; die Einstellungen gleicht der Server ab. Beim Übernehmen aus dem Ordner bleiben die eigenen Einstellungen erhalten.
- Gibt es gleichzeitig eine Abfrage für den Ordner und eine für den Server, kommt zuerst die für den Ordner; danach gleicht das Tool mit dem Server neu ab, statt eine veraltete Server-Abfrage zu zeigen.

**Entfernt**
- **„Projekt …“ in der Reiterleiste** (JSON-Datei, die bei jeder Änderung überschrieben wurde, seit V3.1) – ersetzt durch Speichern/Speichern unter. Bestehende Projekt-JSONs lassen sich übernehmen (siehe oben).

## V3.8.15 · 14.12.2026 · DEV
**Geändert**
- **Härtung der Datei-Bausteine (R-30, A-180):** ritl-doc 1.3 – keine unbehandelte Promise-Rejection mehr, eine abgewiesene Datei (z. B. neueres Dateiformat) wird gemeldet, und der Zwischenspeicher bleibt erhalten, wenn das Wiederherstellen misslingt. ritl-bk 2.16 – Texte im Backup-Dialog werden vollständig maskiert (auch `'`), die Stand-Nummer im Konfliktdialog ebenso. Am Verhalten ändert sich sonst nichts.

## V3.8.14 · 11.12.2026 · DEV
**Geändert**
- **RITL-UI 1.9 (A-161, Regel S-29):** Header am Handy einzeilig (≤ 620 px, „⋯“-Bottom-Sheet für alle weiteren Aktionen, Tippziele ≥ 44 px); in der Home-Bildschirm-App Zurück-Chip beim Modulwechsel (TIMING ⇄ DECK), Statusleiste `black-translucent` mit dunklem Streifen und klebender Reiterleiste unter der Uhrzeit.
- **Ziehen-zum-Aktualisieren** in der Home-Bildschirm-App (deutliches Ziehen ab ca. 110 px, nur in der App; im Browser-Tab bleibt das Verhalten des Browsers).
- Kopf-Angaben für die App: `apple-mobile-web-app-*`, `theme-color`, `color-scheme`.

## V3.8.13 · 10.12.2026 · DEV
**Behoben**
- **PPTX mit Tool-Daten öffnen – Größengrenze wirkt jetzt wirklich:** Eingebettete Daten und Datenfolien werden beim Entpacken mitgezählt und bei Überschreiten der Grenze sofort abgebrochen (Meldung „eingebettete Daten zu groß“). Bisher galt nur die Größenangabe im ZIP, und die lässt sich fälschen.
- **Beschädigte PPTX:** Ein unlesbarer Teil (z. B. eine beschädigte Folie) bricht das Öffnen nicht mehr ab. Er wird übersprungen, das eingebettete Projekt lässt sich trotzdem übernehmen.

**Geändert**
- **Lizenz nach der Umbenennung:** Wer sich über myTOOLBOX angemeldet hat, merkt nichts. Wer sich direkt in PPTX.ritl angemeldet hatte, gibt den Lizenzschlüssel in AGENDA.ritl einmal neu ein.
- Komplett-Paket: Der Hinweis im LIESMICH nennt AGENDA.ritl.
- Intern: Der Modul-Link (#timing/#deck) beobachtet nur noch den Reiterbereich statt der ganzen Seite.

## V3.8.12 · 10.12.2026 · DEV
**Geändert**
- **PPTX.ritl heißt jetzt AGENDA.ritl (I-063):** Ein Tool wie bisher – TIMING.ritl und DECK.ritl, Funktionen unverändert. Neuer Name in Header, Titel, Hilfe, Fußzeile, Exporten und Dateinamen (z. B. `Backup_AGENDA-ritl.json`, `Backup_AGENDA-ritl.zip`), neue Adresse `…/agenda.ritl/`; die alte Adresse `…/pptx.ritl/` leitet weiter (auch mit `#timing`/`#deck`).
- **Projektdateien heißen jetzt `<Name>.agenda.ritl`.** Ältere `.pptx.ritl` öffnen weiter (Öffnen, Ziehen, „Zuletzt geöffnet“) und werden beim nächsten Speichern als `.agenda.ritl` angelegt. PowerPoint-Dateien mit eingebetteten Tool-Daten aus PPTX.ritl werden weiter erkannt.

**Kompatibilität**
- Einstellungen, Favoriten, „Zuletzt geöffnet“, Zwischenspeicher und die Auswahl im Export-Dialog werden beim ersten Start übernommen – nichts geht verloren. Das Backup liest weiter `Backup_PPTX-ritl.json` im verknüpften Ordner und Sicherungen von PPTX.ritl.
- Neue Tool-ID `agenda-ritl` am Lizenzserver; Lizenzen, zentrale Backups und Favoriten von `pptx-ritl` werden übernommen.

## V3.8.11 · 10.12.2026 · DEV
**Geändert**
- **„Öffnen …“ auch im Startbild:** Die Schaltfläche „Öffnen …“ auf dem Startbildschirm (ohne offenes Projekt) nimmt jetzt ebenfalls `.pptx` mit Tool-Daten an – wie Header, Strg+O, Ziehen und Bibliothek.
- **Reihenfolge beim Öffnen:** Zuerst kommt die Frage nach nicht gespeicherten Änderungen, dann der Dateidialog (wie bei `.pptx.ritl`). Die Frage erscheint nur einmal.
- Eine gewählte PPTX wird nur einmal gelesen.

**Behoben**
- **Datenfolien ohne Inhaltsverzeichnis:** Das Folienlayout der Datenfolien hängt nicht mehr am Inhaltsverzeichnis. Fehlt das gewählte Layout, nimmt das Tool ein anderes Layout der Startfolie (keine leeren Verweise, keine Reparatur-Meldung in PowerPoint).
- **Schutz beim Lesen fremder PPTX:** Eingebettete Daten werden nur bis zu einer Obergrenze entpackt (gzip mit Zähler, Größe der Teile wird vorher geprüft). Zu große Daten werden mit Hinweis übersprungen, statt den Browser einzufrieren.
- Verweise mit absolutem Pfad in der PPTX werden beim Lesen der Datenfolien richtig aufgelöst.

## V3.8.10 · 10.12.2026 · DEV
**Neu**
- **Tool-Daten in der PPTX (I-062, Pilot):** Die in DECK › 03 Ausgabe (bzw. über den Header-Export „Präsentation“) erzeugte PowerPoint trägt das Projekt mit – dasselbe wie in der `.pptx.ritl` (TIMING: Meeting, Teilnehmer, Teams, Räume, Agenda; DECK: Storyboard, Startfolie, Ausgabe-Optionen), gepackt (gzip) als customXml-Teil mit Tool-ID, Version und Zeitstempel. Ohne Quell-Präsentationen, die Datei wird dadurch nur wenige KB größer.
- **Datenfolien Teilnehmer/Räume:** Direkt nach der Deckfolie folgen Folien „Teilnehmer“ (Name, Team, Rolle / Firma, E-Mail) und „Räume“ (Raum, Kapazität, E-Mail) als echte PowerPoint-Tabellen, bei vielen Zeilen über mehrere Folien verteilt (eigener PowerPoint-Abschnitt „Teilnehmer & Räume“). Reihenfolge: Deckfolie → Datenfolien → Inhaltsverzeichnis/Agenda → Abschnitte.
- **PPTX wieder im Tool öffnen:** „Öffnen …“ (Header, Strg+O) nimmt neben `.pptx.ritl` auch `.pptx` an; ebenso Ziehen auf das Tool und DECK › 01 Bibliothek. Enthält die PPTX Tool-Daten, kommt die Rückfrage „Projekt aus dieser PPTX übernehmen?“ mit Überblick und Liste der Änderungen. „Projekt übernehmen“ lädt das Projekt (die PPTX selbst steht als Quelle in der Bibliothek, fehlende Quell-Präsentationen erscheinen wie gewohnt zum Nachladen), „Nur Folien einlesen“ = bisheriges Verhalten. Eine PPTX ohne Tool-Daten wird wie bisher als Folien geladen.
- **Datenfolien sind die Datenbasis:** In PowerPoint geänderte, ergänzte oder gelöschte Zeilen übernimmt das Tool beim Öffnen. Fehlt eine Datenfolie, wurden Spalten umbenannt oder Zellen verbunden, gibt es einen Hinweis und es gelten die eingebetteten Daten.
- **Schalter in DECK › 03 Ausgabe** (werden mit dem Projekt gespeichert): „Tool-Daten einbetten“ (an), „Datenfolien Teilnehmer/Räume“ (an), „Quell-Präsentationen mitnehmen“ (aus) – mit Hinweis, dass personenbezogene Daten mit der Datei weitergegeben werden.

**Geändert**
- Die erzeugte PPTX enthält keine Ordner-Einträge mehr im ZIP (können das Öffnen über SharePoint/PowerPoint Web stören).

**Kompatibilität**
- „Speichern“ bleibt `.pptx.ritl`. Ältere Projekte bekommen die neuen Schalter mit den Standardwerten. Bitte in PowerPoint (Desktop und Web/SharePoint) prüfen: Datei öffnet ohne Reparatur, nach Bearbeiten und Speichern bleiben die Tool-Daten erhalten.

## V3.8.9 · 03.12.2026 · DEV
**Neu**
- **TIMING: Agenda als HTML im Kalendereintrag (I-056):** Die ICS-Datei enthält je Termin zusätzlich `X-ALT-DESC;FMTTYPE=text/html` mit einer Agenda-Tabelle (Uhrzeit von–bis, Thema, Verantwortlich, Raum; Pausen grau; Tages-Überschrift bei mehrtägigen Meetings; ohne Notizen und Beteiligte). Outlook (Desktop) zeigt die Tabelle, Google/Apple und andere zeigen weiter den bisherigen Text (`DESCRIPTION`, unverändert). Kein Schalter. Nur einfache Tabelle mit Inline-Styles (Outlook-tauglich), alle Texte maskiert, Zeilen nach RFC 5545 gefaltet.

## V3.8.8 · 02.12.2026 · DEV
**Neu**
- **Mehrtägige Meetings in TIMING.ritl (I-047):** Ein Meeting kann über mehrere, frei wählbare Tage laufen (z. B. Di + Do). Über „+ Tag“ im Bereich Meeting legst du Tage an – je Tag Datum, Beginn und Soll-Ende. Jeder Agendapunkt gehört zu einem Tag; Teilnehmer, Teams und Räume bleiben gemeinsam, die Teilnehmer wie bisher je Agendapunkt.
- **Reiter je Tag** über der Agenda (mit Punktezahl, Zeitraum und Warnzeichen bei Überschreitung des Soll-Endes). Punkte wechseln den Tag über das Tag-Menü im Punkt oder per Ziehen auf einen Reiter.
- **Zeitleiste, Konflikte, Statistik je Tag:** Zeitleiste und Konflikt-Hinweise gelten je Tag (Punkte an verschiedenen Tagen konkurrieren nie). Rechts zeigt eine Tage-Übersicht Zeitraum, Dauer und Abweichung zum Soll je Tag samt Gesamtsumme; Zeitanteile und Einsatz je Teilnehmer lassen sich für „Dieser Tag“ oder „Alle Tage“ auswerten.
- **Live-Modus springt auf heute:** Gibt es einen Tag mit dem heutigen Datum (und Punkten), startet der Live-Modus diesen Tag und wechselt den Reiter; sonst läuft der gewählte Reiter. Beim Öffnen springt die Ansicht ebenfalls auf den heutigen Tag.
- **Exporte mit Tagesüberschriften:** Text und Agenda (.html) gliedern nach Tagen („Tag 1 · Di 02.12.2026 · 09:00–17:00 Uhr“), die Tabelle (.csv) und der XLSX/PPTX-Export erhalten die Spalten „Tag“/„Datum“, die Kalenderdatei (.ics) enthält **einen Termin je Tag** („… – Tag 2/3“, mit der Tagesagenda in der Beschreibung).

**Geändert**
- Mit nur einem Tag sieht TIMING.ritl und sein Export unverändert aus (keine Reiter, keine zusätzlichen Spalten).
- DECK.ritl: Agenda als Inhaltsverzeichnis bei mehreren Tagen mit Untertitel „Titel · Zeitraum · n Tage“ und Wochentag/Datum vor den Uhrzeiten.
- „Leeren“, „Reihenfolge wie DECK“ und Agenda-Favoriten (speichern/laden) wirken auf den gewählten Tag.

**Kompatibilität**
- Alte eintägige Meetings, Projektdateien (.pptx.ritl) und Backups laden unverändert und werden zu einem Tag. Datum, Beginn und Soll-Ende des ersten Tags bleiben zusätzlich in den bisherigen Feldern gespeichert.

## V3.8.7 · 01.12.2026 · DEV
**Behoben**
- **Export-Dialog gestylt:** Der Gesamt-Export-Dialog (Header-Knopf „Export“) erschien ohne Stil (Browser-Standardrahmen, kein abgedunkelter Hintergrund). Ursache: PPTX.ritl hatte keine allgemeine `dialog`-Gestaltung, der Baustein ritl-export bringt nur das Innenlayout mit. Jetzt eigene Host-Regeln für `dialog.ritl-rexp` (Rahmen, Rundung, Kopf/Inhalt/Fuß, abgedunkelter `::backdrop`), hell/dunkel, Desktop und Handy. Der Block ritl-export ist unverändert.

## V3.8.6 · 27.11.2026 · DEV
**Neu**
- **Export XLSX/PPTX (S-27, ritl-export 1.0.1):** Header-Knopf „Export“ öffnet den Auswahl-Dialog → eine XLSX (Blatt je Tabelle + Export-Info) und eine PPTX. Tabellen: TIMING Agenda, Teilnehmer, Räume · DECK Matrix Abschnitte × Dateien, Storyboard. Kleine XLSX/PPTX-Knöpfe an den Panels bzw. in „Teilnehmer/Räume verwalten“. Die bisherige Präsentation (Startfolie, Inhaltsverzeichnis, Abschnitte) bleibt unverändert und steht im Dialog als „eigene Datei“. Die Auswahl im Dialog wird mit den Einstellungen gesichert.
- **Bereichsfarben (S-28):** Zone a (Blau): Bibliothek, Meeting & Teilnehmer · Zone b (Laubgrün): Storyboard, Agenda · Zone c (Bernstein): Ausgabe, Überblick & Export (samt Kennzahlen) · Zone d (Violett): derzeit nicht verwendet.
- **Enter/Esc in Dialogen (S-25):** ein zentraler Tasten-Handler. Esc schließt immer genau eine Ebene; Enter löst den Hauptknopf aus (Favoriten: „Aktuellen Stand speichern“; Verwalten-Dialoge schließen mit Enter, Strg+Enter im Einfügefeld ebenso); Info-Dialoge (Anleitung, Startfolie) schließen mit Enter. Umbenennen in den Favoriten (Enter/Esc) und der Live-Modus (Esc beendet) behalten ihr Verhalten.

**Geändert**
- **Ribbon (S-26):** Reiterleiste ≈ 45 px hoch (vorher 66 px) und ohne Bildlaufleiste; bei schmalen Fenstern zeigt eine Verlaufskante weitere Reiter an; Fokus-Ring an den Reitern.
- Bausteine aktualisiert: RITL-UI 1.7, ritl-bk 2.14, ritl-doc 1.2 (Seite hinter einem offenen Dialog scrollt nicht mehr).
- „Ergänzen“ in „Teilnehmer/Räume verwalten“ ist kein Hauptknopf mehr (Enter im Suchfeld löst keinen Import aus).

## V3.8.5 · 26.11.2026 · DEV
**Neu**
- **DE/EN-Umschalter funktioniert:** Der Knopf im Header schaltet die Oberfläche jetzt um. Texte kommen aus der Übersetzungstabelle (gemeinsame Texte plus PPTX); noch nicht übersetzte Texte bleiben Deutsch. Namen und eigene Eingaben werden nie übersetzt.

## V3.8.4 · 26.11.2026 · DEV
**Geändert**
- **Kalender (.ics):** Alle Räume werden als Ressource (`RESOURCES`) in den Termin geschrieben – auch Räume ohne E-Mail-Adresse. Räume mit E-Mail bleiben zusätzlich als Raum-Teilnehmer enthalten.
- **Englisch:** Neue Texte aus V3.8.1 (Live-Töne, Schlummern, Raum-E-Mail, Überblick) sind ins Englische übersetzt.

## V3.8.3 · 26.11.2026 · DEV
**Geändert**
- **Live-Modus:** Beim Schließen des Live-Fensters wird die Tonausgabe angehalten (spart Akku am Handy).
- **Handy/Tablet:** Der Schalter „Ton 3 und 1 min vor Ende“ hat eine größere Fläche (mind. 44 px) und Schrift (14 px) und lässt sich besser antippen.

## V3.8.2 · 26.11.2026 · DEV
**Behoben**
- **Kalender (.ics):** Namen von Räumen und Teilnehmern mit `:` `;` `,` (z. B. „Raum 1; OG, Nord: A“) brachen den Eintrag. Der Name steht jetzt nach RFC 5545 in Anführungszeichen (`"` im Namen wird entfernt); lange Zeilen werden nach Oktetten (max. 75) statt nach Zeichen gefaltet – Umlaute werden nicht mehr zerschnitten.

## V3.8.1 · 25.11.2026 · DEV
**Neu**
- **TIMING – E-Mail-Adresse je Raum:** Räume werden per E-Mail gebucht – jetzt gibt es dafür ein Feld beim Raum (Seitenleiste und „Räume verwalten“, auch per Einfügen mit Spalte „E-Mail“). Ungültige Adressen werden rot markiert und im Export nicht verwendet. Die Adresse steht im Überblick (als Link), in der Agenda (.html, als mailto-Link), im Text, in den Tabellen (.csv) und im Kalender (.ics, als Raum-Teilnehmer, damit der Raum direkt mit eingeladen wird). Sie gehört zur Projektdatei; ältere Dateien ohne E-Mail öffnen wie bisher.
- **Live-Modus – Töne:** 3 Minuten vor Ende des Punkts ein weicher Ton, 1 Minute vorher zwei aufsteigende Töne (Web Audio, nichts wird geladen). Ein/Aus mit „Ton 3 und 1 min vor Ende“ (im Live-Fenster und in der Seitenleiste, wird gemerkt). Der Ton wird beim Klick auf „Live-Modus starten“ freigeschaltet.
- **Live-Modus – Schlummern:** Ab 3 Minuten vor Ende erscheint „⏰ Schlummern +2 min“ (auch Taste S). Der Punkt wird um 2 Minuten verlängert, alle Folgezeiten verschieben sich; die Hinweistöne gelten danach relativ zum neuen Ende.
- **03 Überblick & Export:** „Zeitanteile“ und „Räume“ lassen sich auf- und zuklappen (Tastatur, Zustand wird gemerkt).

**Geändert**
- Hinweistext unter „Export“ und das Komplett-Paket (LIESMICH) auf den Stand ab V3.8 gebracht: Die Agenda gehört zur Projektdatei `<Name>.pptx.ritl` und wird im Browser nur zwischengespeichert; das Backup sichert nur die Einstellungen.

## V3.8.0 · 25.11.2026 · DEV
**Neu**
- **Projekte als eigene Datei:** Ein Meeting bzw. eine Präsentation ist jetzt ein Projekt, das du als Datei speicherst – z. B. „Jour fixe KW 48.pptx.ritl“. Darin stecken **beide Reiter**: TIMING.ritl (Meeting, Datum, Ort, Teilnehmer, Teams, Räume, Agenda mit Verantwortlichen und den zugeordneten Folien) und DECK.ritl (Startfolie, Abschnitte, eigene Trennstellen, Folienauswahl, Inhaltsverzeichnis- und Ausgabe-Optionen) – samt allen geladenen PPTX-Dateien. So kannst du mehrere Meetings parallel führen, weitergeben und archivieren.
- **Neu · Öffnen … · Speichern · Speichern unter …** oben im Header, dazu Strg+S, Strg+Umschalt+S und Strg+O. Der Projektname steht im Titel, ein „•“ zeigt ungespeicherte Änderungen. Als Name schlägt PPTX.ritl den Meeting-Titel vor.
- **Startbildschirm** beim Öffnen: „Neues Projekt“, „Öffnen …“ und „Zuletzt geöffnet“ (in Chrome/Edge mit einem Klick wieder offen).
- **Nichts geht verloren:** Ungespeicherte Änderungen werden laufend zwischengespeichert und beim nächsten Start zum Wiederherstellen angeboten. Vor Neu, Öffnen und Schließen kommt eine Warnung, wenn noch nicht gespeichert ist.
- **Bisherigen Stand übernehmen:** Beim ersten Start bietet PPTX.ritl an, den bisherigen Stand als „PPTX – übernommen.pptx.ritl“ zu speichern – aus dem Browser (TIMING, geladene PPTX), aus der zuletzt offenen Projekt-JSON oder aus der Ordner-Sicherung. Auch später über Backup › „Bisherigen Stand übernehmen …“. Die alten Dateien bleiben unverändert.
- Chrome/Edge speichern direkt in die geöffnete Datei; Safari, Firefox, iPhone und iPad speichern als Download mit gleichem Namen.

**Geändert**
- **Warum die Umstellung:** Bisher lag immer genau ein Stand im Browser und im Backup – ein zweites Meeting überschrieb das erste. Jetzt ist jedes Meeting eine eigene Datei, wie ein Word- oder PowerPoint-Dokument.
- **Neu** beginnt mit leerer Agenda, ohne Folien und mit den Standard-Optionen (Inhaltsverzeichnis, Farbe, Nummern …) – nichts wird vom vorherigen Projekt geerbt.
- **Backup** sichert nur noch die Einstellungen (Theme, Ansicht, Filter, Favoriten) und die Liste „Zuletzt geöffnet“. Die Projekte selbst liegen nur auf deinem Gerät bzw. in deinem Ordner – nie am Server. Inhaltsverzeichnis- und Ausgabe-Optionen gehören jetzt zum Projekt.
- Hilfe um „Projekt als Datei“ ergänzt.

**Entfernt**
- **„Projekt …“ in der Reiterleiste** (JSON-Datei, die bei jeder Änderung überschrieben wurde, seit V3.1) – ersetzt durch Speichern/Speichern unter. Bestehende Projekt-JSONs lassen sich übernehmen (siehe oben).

**Hinweis**
- Stände, die **nur am Server** lagen (frühere Backup-Stufen Datenbank/Storage), werden beim Umstieg nicht automatisch übernommen. Bitte vorher in einer Fassung bis V3.7 im Fenster „Backup“ als Backup-Datei herunterladen. Dazu steht ein Hinweis in der Hilfe („Projekt als Datei“).

## V3.7.8 · 25.11.2026 · DEV
**Geändert**
- **Scrollen (R-15):** Der Kopfbereich läuft beim Scrollen aus dem Bild, die Reiterleiste (Ribbon) bleibt oben stehen. Das Mausrad wirkt nur dort, wo die Maus steht: Über der Reiterleiste schiebt es nur die Leiste seitlich, nie die Seite; in Listen und Dialogen läuft es nicht in die Seite durch.

## V3.7.7 · 25.11.2026 · DEV
**Behoben**
- **„Backup einrichten“ öffnet sich nicht mehr bei jedem Laden:** Das Fenster erscheint höchstens einmal je Gerät von selbst. Jedes Schließen – auch mit ✕ oder Esc – gilt als gesehen. Über Backup › „Backup einrichten …“ bleibt es jederzeit erreichbar.

**Geändert**
- Anleitung (?) an die Reiter-Reihenfolge angepasst: TIMING.ritl (Reiter 1, Start) steht vor DECK.ritl (Reiter 2), dazu ein Hinweis auf die Links #timing und #deck.

## V3.7.6 · 25.11.2026 · DEV
**Geändert**
- **TIMING.ritl ist jetzt der erste Reiter und öffnet beim Start**, DECK.ritl folgt als zweiter. Ein Link mit #deck öffnet weiterhin direkt DECK.ritl; das zuletzt genutzte Modul aus dem Backup stellt den Start nicht mehr um.

**Behoben**
- Am Handy und Tablet haben die Eingabefelder in TIMING.ritl und in den Dialogen 16 px Schrift – iOS zoomt beim Antippen nicht mehr hinein.

## V3.7.5 · 23.11.2026 · DEV
**Behoben**
- **TIMING verlor seine Daten:** Nach jedem Neuladen startete TIMING leer (Meeting, Teilnehmer, Räume, Agenda) und überschrieb die gespeicherten Daten bei der nächsten Änderung. Ursache war ein Fehler beim Sortieren der gespeicherten Teilnehmer. Jetzt bleibt TIMING erhalten – auch im Backup.

## V3.7.4 · 22.11.2026 · DEV
**Neu**
- **Komplett-Paket im Fenster „Backup“:** Abschnitt „04 Komplett-Paket (.zip)“ mit „Komplett-Paket speichern“ und „Komplett-Paket laden …“. Unter 03 Ausgabe bleibt der Knopf wie bisher.

**Geändert**
- Backup intern vereinfacht (gemeinsamer Baustein ritl-bk übernimmt den Abgleich beim Start und das Ausblenden des Zeitstempels) – Verhalten unverändert: Beim Start wird der Stand still aus dem Ordner bzw. vom Server übernommen, reines Neuzeichnen erzeugt keinen neuen Stand.

## V3.7.3 · 22.11.2026 · DEV
**Neu**
- **Module im Link (Regel S-21):** Jedes Modul hat einen eigenen Link mit `#name` (#deck, #timing). Ein Link oder Lesezeichen öffnet direkt dieses Modul, Neu laden bleibt im Modul, „Zurück“/„Vor“ im Browser wechseln zwischen den zuletzt geöffneten Modulen.
- Bisher stand `#deck`/`#timing` schon in der Adresse, aber ohne Verlaufsschritt – „Zurück“ verließ das Tool.

## V3.7.2 · 22.11.2026 · DEV
**Neu**
- **Teilen-Blatt beim Speichern am Handy und Tablet:** Exporte und „Backup speichern“ öffnen am Touchscreen das Teilen-Blatt („In Dateien sichern“, AirDrop, Mail) – in der Home-Bildschirm-App zeigte iOS Downloads bisher nur als Vorschau. Am Computer bleibt es beim normalen Download; lässt der Browser das Teilen nicht zu, wird ebenfalls normal geladen.

## V3.7.1 · 20.11.2026 · DEV
**Geändert**
- Backup: alle Datenquellen gleichzeitig aktiv, jede in ihrer Stufe (ritl-bk 2.7)

## V3.7 · 19.11.2026 · DEV
**Neu**
- **Einheitliches Backup (ritl-bk 2.0, S-17):** Das Backup kommt jetzt aus dem gemeinsamen Baustein aller RIEMER Tools – gleiche Fenster „Backup“ und „Backup einrichten“ wie in MUSTER.ritl.
- **Neue Begriffe:** Datenquelle **A · Lokal**, **B · Ordner**, **C · Server** und Stufe **1 · settings**, **2 · datenbank**, **3 · storage** (kurz z. B. C3).
- **„Backup einrichten“:** zeigt oben, was die Lizenz höchstens erlaubt (z. B. „Lizenz: höchstens C3“) und das Kontingent. Du wählst Datenquelle und Stufe darunter; was über der Lizenz liegt, ist gesperrt („· durch die Lizenz begrenzt“). Die Wahl gilt für PPTX.ritl auf allen Geräten.
- **Stufe 3 · storage = alle geladenen PPTX-Originale:** bei A und B als Dateien in der Backup-Datei, bei **C3 über den Server** – ein zweites Gerät lädt die Originale und die Zusammenstellung automatisch.
- **Fenster „Backup“ › 03 Zentral:** Stände der Historie lassen sich mit 🗑 löschen; darunter steht die Belegung „x von y MB“.

**Geändert**
- Mit Lizenz gilt die Vorgabe sofort, ohne dass sich „Backup einrichten“ öffnet (nur bei B ohne verknüpften Ordner).
- Bei B und C übernimmt PPTX.ritl beim Start den Stand still aus dem Ordner bzw. vom Server – der leere Browser überschreibt ihn nicht mehr.
- Das **Komplett-Paket (.zip)** mit allen Originalen speicherst du jetzt unter 03 Ausgabe („Komplett-Paket (.zip)“); Laden wie bisher per Ziehen auf die Seite.
- **Projekt …** öffnet jetzt ein eigenes Fenster (bisher Teil des Fensters „Backup“). Projektdateien speichern bei Stufe storage die PPTX-Originale als Dateien; ältere Projektdateien lassen sich weiter öffnen.

**Behoben**
- Ein neuer Start bzw. ein neues Gerät fragt bei B oder C nicht mehr fälschlich „Neuerer Stand am Server/im Ordner“.
- Alte Backup-Dateien (auch mit Komplett-Paket), Auswahl-Sicherungen und die bisherige Ordner-Verknüpfung funktionieren weiter.
- Ist beim Start ein Projekt geöffnet und der Browser leer, lädt PPTX.ritl das Projekt, statt die Projektdatei mit einem Stand ohne Dateien zu überschreiben.

## V3.6 · 19.11.2026 · DEV
**Neu**
- **Backup-Stufe je Lizenz:** Die Stufe (settings, datenbank oder storage) legt der Anbieter im Lizenz-Admin fest. Sie gilt auf allen Geräten und in allen RIEMER Tools – das Backup muss nicht mehr auf jedem Gerät eingerichtet werden.
  - Lokal (01) gilt die Stufe der Lizenz (bei A mindestens datenbank); bei storage kommen die PPTX-Originale wie bisher als Komplett-Paket in die Backup-Datei.
  - Zentral (02): bei A settings, sonst datenbank bzw. settings. Die PPTX-Originale gehen nie an den Server – storage gilt zentral wie datenbank.
  - Zentrales Sichern ist mit Lizenz immer eingeschaltet. Nur „Automatisch im Ordner sichern“ bleibt je Gerät (der Ordner muss auf jedem Gerät verknüpft werden).
- „Backup einrichten“ öffnet sich mit Lizenz nicht mehr von selbst (nur bei A, solange kein Ordner verknüpft ist) und zeigt oben die Stufe der Lizenz; die Auswahl ist gesperrt („durch die Lizenz festgelegt“).

**Geändert**
- Von der Lizenz festgelegte Häkchen und Stufen (auch bei Datenquelle A und B) tragen den Hinweis „durch die Lizenz festgelegt“ – die Sperre ist gewollt.
- storage unter 02 Zentral: „nur lokal (Komplett-Paket), nicht über den Server“ statt „zentral folgt später“.
- Hinweis „Server als Datenquelle nicht freigegeben“: „Freigabe im Admin (Datenquelle ‚Server‘)“ statt „bitte beim Anbieter anfragen“.
- In der Admin-Vorschau steht „Admin-Vorschau – zentrale Funktionen hier nicht verfügbar“ (Backup einrichten, Backup-Dialog, Tooltip am Backup-Knopf).

## V3.5 · 19.11.2026 · DEV
**Behoben**
- Datenquelle A: Ändert ein Gerät nur Einstellungen, während ein anderes Gerät die Ordner-Datei neu geschrieben hat, holt es den neueren Stand, statt fälschlich ‚Neuerer Stand im Ordner‘ zu fragen.

## V3.4 · 19.11.2026 · DEV
**Behoben**
- Datenquelle A (Ordner ist die Datenbank): Ändert ein anderes Gerät nur Einstellungen (z. B. Hell/Dunkel, Ausgabe-Optionen, Favoriten), fragt PPTX.ritl nicht mehr fälschlich „Neuerer Stand im Ordner“. Für den Ordner zählen nur noch die Arbeitsdaten; die Einstellungen gleicht der Server ab. Beim Übernehmen aus dem Ordner bleiben die eigenen Einstellungen erhalten.
- Gibt es gleichzeitig eine Abfrage für den Ordner und eine für den Server, kommt zuerst die für den Ordner; danach gleicht das Tool mit dem Server neu ab, statt eine veraltete Server-Abfrage zu zeigen.

## V3.3 · 19.11.2026 · DEV
**Geändert**
- Schriften (Inter, JetBrains Mono) kommen jetzt von der RIEMER Toolbox selbst statt von Google Fonts. Beim Öffnen von PPTX.ritl gehen keine Anfragen mehr an Google; Aussehen unverändert.

## V3.2 · 19.11.2026 · DEV
**Neu**
- **Server als Datenquelle (RITL-Sync):** In „Backup einrichten“ › 02 Zentral lässt sich „Server ist die Datenquelle“ einschalten (Stufe `settings` oder `datenbank`). PPTX.ritl lädt dann beim Start den Serverstand und schreibt jede Änderung nach wenigen Sekunden zurück – so arbeiten mehrere Geräte mit derselben Zusammenstellung und Agenda. Die PPTX-Originale (Stufe `storage`, Komplett-Paket) bleiben lokal bzw. im Ordner.
- Jeder Stand am Server hat eine Nummer. Hat ein anderes Gerät inzwischen gespeichert und gibt es auch hier Änderungen, fragt das Tool: „Serverstand übernehmen“ oder „Meinen Stand behalten“. Neuere Stände anderer Geräte werden beim Zurückkehren ins Fenster und jede Minute erkannt und ohne eigene Änderungen automatisch geladen.
- **Datenquelle je Lizenz (Admin):** Welche Variante gilt, legt der Anbieter im Lizenz-Admin fest.
  - **A · Ordner ist die Datenbank (Datenhoheit):** Die Datei `Backup_PPTX-ritl.json` im verknüpften OneDrive-/SharePoint-Ordner ist der aktuelle Stand (Stufe `datenbank` oder `storage` inkl. PPTX-Originale). PPTX.ritl lädt sie beim Start, schreibt jede Änderung nach wenigen Sekunden zurück und erkennt Änderungen anderer Geräte (beim Zurückkehren ins Fenster und alle 20 s). Bei gleichzeitigen Änderungen fragt das Tool „Stand im Ordner übernehmen“ oder „Meinen Stand behalten“; Konfliktkopien von OneDrive werden angezeigt. Am Server liegen nur die Einstellungen (settings) samt Ordnername.
  - **B · Server ist die Datenbank:** „Server ist die Datenquelle“ ist automatisch eingeschaltet (Stufe datenbank) – auf allen Geräten und in jedem Browser.
- „Backup einrichten“ zeigt die Variante der Lizenz und sperrt die Auswahl, die dazu nicht passt; der Ordner lässt sich dort direkt verknüpfen.
- **Logo im Browser-Tab:** Das App-Bild von PPTX.ritl erscheint als Symbol im Browser-Tab (wie auf der Anmeldeseite).

**Geändert**
- „Server ist die Datenquelle“ ist nur wählbar, wenn die Lizenz im Admin dafür freigegeben ist; sonst ist das Häkchen gesperrt mit Hinweis.
- Status im Backup-Dialog und am Backup-Symbol zeigt die Datenquelle mit Stand-Nummer. Ohne Netz wird gesammelt und beim Wiederverbinden abgeglichen; die 10-Tage-Historie läuft weiter.
- Ein neues Gerät ohne eigene Daten übernimmt den Stand vom Server bzw. aus dem Ordner ohne Rückfrage.
- Variante A funktioniert nur in Chrome oder Edge am Computer. In Safari, Firefox und auf iPhone/iPad erklärt das Tool das im Backup-Dialog.
- Offline-Version: kein Serverzugriff, der Abschnitt „Zentral“ entfällt.

## V3.1 · 18.11.2026 · DEV

**TIMING.ritl – Verantwortlich mehrfach**
- „Verantwortlich“ je Agenda-Punkt ist jetzt eine Mehrfachauswahl (▾): mehrere Teams und Personen frei kombinierbar; Team-Chip wählt das ganze Team, Häkchen einzelne Personen.
- Volle Teams erscheinen kompakt mit Teamnamen – in der Agenda, im Live-Modus, in DECK.ritl, im Inhaltsverzeichnis und in allen Exporten; „Einsatz je Teilnehmer“ zählt jede verantwortliche Person.
- Ältere Stände (eine verantwortliche Person) werden automatisch übernommen.

**Projekte (neu, parallel zu den Backup-Stufen)**
- JSON-Datei als Projekt öffnen (auch jedes Backup mit PPTX.ritl-Kopf) oder die aktuelle Arbeit „Als Projekt speichern“ – danach wird jede Änderung direkt in diese Datei geschrieben (Datenbank oder Storage inkl. PPTX).
- Projekt-Anzeige in der Modulleiste mit Name und Speicherzeit; Backup-Dialog mit neuem Abschnitt 01 Projekt, Projekten im verknüpften OneDrive-/SharePoint-Ordner und zuletzt geöffneten Projekten.
- Abgleich mehrerer Geräte: wurde die Datei extern geändert (OneDrive), lädt PPTX.ritl den neuen Stand automatisch; bei Änderungen auf beiden Seiten wählt man „Stand aus der Datei laden“ oder „Meinen Stand speichern“.
- „Neu beginnen“ schließt ein offenes Projekt vorher – die Datei wird nie mit einem leeren Stand überschrieben.
- Ohne Chrome/Edge am Computer: Projekt laden und als Download speichern.

**Allgemein**
- Automatische Sicherungen reagieren jetzt auf jede Eingabe; Vergleich der Stände ohne Zeitstempel (weniger unnötige Schreibvorgänge).

## V3.0 · 18.11.2026 · DEV

**TIMING.ritl – Teams (Gruppen) für Teilnehmer**
- Neue Ebene **Teams** in der Teilnehmerverwaltung: Teams anlegen, umbenennen, auflösen; jede Person optional einem Team zugeordnet.
- Seitenleiste gruppiert Teilnehmer nach Team (auf-/zuklappbar), „Ohne Team“ als eigene Gruppe; Team-Auswahl je Person und beim Anlegen.
- Agenda-Punkte: Team-Chips wählen ein ganzes Team mit einem Klick (voll / teilweise / aus), ▾ klappt die Mitglieder zur Einzelauswahl auf; Teams und Einzelpersonen frei kombinierbar.
- Verwalten-Dialog: Spalte Team, Team-Gruppenzeilen, „+ Team“; Listen-Import (Excel/CSV) erkennt die Spalte Team/Gruppe/Abteilung/Bereich/Gewerk.
- Text- und HTML-Export, Tabelle (.csv) und Konflikt-Hinweise zeigen volle Teams kompakt mit Teamnamen.
- Teams sind Teil von Backup, Restore und Agenda-Favoriten.

**Allgemein**
- Kopf auf RITL-UI-Version V3.0 · 18.11.2026 aktualisiert.

## V2.9 · 18.11.2026 · DEV
**Neu**
- Backup-Stufe **storage** für 01 Lokal: Einstellungen, Arbeitsdaten **und alle PPTX-Originale** in der einen Datei `Backup_PPTX-ritl.json` (Originale als Komplett-Paket eingebettet). Wiederherstellen lädt die Präsentationen wieder.

**Geändert**
- „Backup einrichten“: storage lokal wählbar (mit Größe), zentral gesperrt („nur lokal, zentral folgt später“).

## V2.8 · 16.11.2026
**Geändert**
- Header auf den zentralen Header RITL-UI umgestellt.
