# CHANGELOG – STAFF.ritl (RIEMER Tools)

Personalplanung & Teamstruktur · #ritl_staff · Tool-Typ Datenbank

## V1.1.1 · 15.12.2026 · DEV

**Geändert**
- Dev-Folgeversion nach der Freigabe-Fassung V1.1 (Beta): Inhalt wie V1.1, nur Versionsnummer – Ausgangspunkt für die weitere Entwicklung.

## V1.1 · 15.12.2026 · BETA
Freigabe-Fassung aus DEV V1.0.19 – fasst die DEV-Versionen V1.0.0 bis V1.0.19 zusammen (Details in den Einträgen darunter).

**Neu**
- Warnung bei **Reaktivierung**: Wird bei einer ausgetretenen Person das Austrittsdatum geleert oder in die Zukunft gesetzt und hat ihre VB-Nummer inzwischen eine aktive Person, fragt STAFF vor dem Speichern nach („Trotzdem speichern? Die Nummer ist dann doppelt …“).
- Personen: Felder **Rolle Zusatz** (z. B. Region, Schwerpunkt) und **VB-Nummer** im Personendialog; PEOPLE zeigt Spalte VB-Nr. und den Zusatz bei der Rolle; Suche findet beide.
- Excel-Datensatz Personen (Export, Vorlage, Import) und PEOPLE-Export mit Spalten „Rolle Zusatz“ und „VB-Nummer“.
- **Rolle mit KPI.ritl abgleichen:** Wird KPI.ritl im selben Browser gepflegt, liest STAFF die dort verknüpften Mitarbeiter (nur lesen, KPI bleibt unverändert). Bezugsjahr: laufendes Jahr, wenn die Person dort in KPI steht, sonst das jüngste Zieljahr (ab V1.0.14: immer das neueste Zieljahr).
  - PEOPLE: Statuszeile „KPI.ritl: … verknüpft · … mit anderer Rolle“ und Badge „KPI: …“ in der Spalte Rolle; „Rollen abgleichen …“ übernimmt die KPI-Rollenbezeichnung für angehakte Personen.
  - „Person bearbeiten“: KPI-Rolle mit „übernehmen“; das Feld Rolle schlägt die KPI-Rollen vor.
- Anleitung: Abschnitt „Rolle und KPI.ritl“.
- **Bereichsfarben (R-24, S-28):** Tokens `--zone-a..d` (hell/dunkel), Boxen und Kennzahl-Kacheln mit `data-zone`. Zuordnung: Zone a (Blau): Übersicht – Teamstruktur, Kennzahlen · Zone b (Laubgrün): Arbeiten/Eingabe – Verschiebungen, Besetzungs-Board, Personen, Teams & Gruppen · Zone c (Bernstein): Planung/Auswertung – Zeitplan 12 Monate, Soll/Ist je Team · Zone d (Violett): Einstellungen/Sonstiges – Datenbasis, E-Mail & Sortierung.
- **Enter/Esc zentral (R-21, S-25):** ein Handler nach Vorlage MUSTER V3.10.5 ersetzt den eigenen Dialog-Handler. Enter = Hauptknopf nur bei Fokus im Dialog, Esc schließt genau eine Ebene (Popup → Dialog → 🔒), Fokus kehrt zurück, Abbrechen und Esc laufen über dasselbe `cancel`.
- **Ribbon kompakt (R-22, S-26):** Reiterleiste ≈ 45 px ohne Bildlaufleiste, Verlaufskante bei weiteren Reitern, sichtbarer Fokus-Ring; mobile Tab-Leiste unverändert.
- **Scrollen nach Ebenen (R-20):** Fixierte Organigramm-Arbeitsfläche (🔒) trägt `data-ritl-overlay` (nur solange fixiert), Zeichenfläche `data-ritl-zoom`: Rad zoomt nur im 🔒-Modus, sonst scrollt die Seite. RITL-UI 1.7 / ritl-bk 2.14.
- Zeitplan-Export verteilt viele Ereignisse auf weitere Folien statt Zeilen zu stauchen; Organigramm-Export nennt Teams in einem „Übergeordnet“-Kreis mit Hinweis.
- EN-Texte für Export-Folien und Rückfragen ergänzt.
- **Dialoge:** In allen Dialogen gilt zentral **Enter = Speichern** (Hauptknopf), **Esc = Abbrechen** ohne Änderung; Enter in mehrzeiligen Feldern bleibt Zeilenumbruch, in Auswahllisten und Feldern mit Vorschlägen nativ; keine Doppelspeicherung; Fokus nach dem Öffnen im ersten Feld (Desktop). Gilt auch für den Export-Dialog.
- E-Mail-Vorgabe: Sonderzeichen (Ø, Æ, Ł, Þ, ð) werden abgebildet, Warnung bei doppelter E-Mail-Adresse; Namensänderung im Import bildet die E-Mail neu, solange sie nicht manuell gesetzt wurde.
- Team → Gruppe: Rückfrage, wenn Soll FTE, Leitung oder Bereich verloren gehen; Meldung, wenn eine Gruppe kein übergeordnetes Team hat.
- **Export-Pilot (XLSX und PPTX).** Jede Tabelle (ORG Liste, MOVE Verschiebungen, JOBS Offene Stellen und Soll/Ist, PEOPLE Personen, Teams & Gruppen, Dotted Lines, Datenbasis) als **XLSX** (eigener Schreiber auf JSZip, kein SheetJS) und als **PPTX** (Tabelle auf Folien, bei vielen Zeilen auf mehrere verteilt, Kopfzeile wiederholt). Jede Darstellung als **PPTX**: Teamkarten, Organigramm (als Formen/Vektor, in PowerPoint bearbeitbar), MOVE-Zeitplan 12 Monate, JOBS-Board, Soll/Ist-Übersicht. 16:9 in RIEMER-Farben, Fußzeile mit Tool, Version, Stand, Stichtag/Filter und Quelle.
- **Gesamt-Export** (Header › Export): Dialog mit Häkchenliste je Bereich (ORG, MOVE, JOBS, PEOPLE) und je Format. XLSX = alle gewählten Tabellen in **einer** Datei, je Blatt (plus Blatt „Export-Info“); PPTX = alle gewählten Tabellen und Darstellungen in **einer** Präsentation mit Titelfolie und Inhaltsverzeichnis. Stichtag und Filter gelten und stehen auf der Titelfolie. Auswahl wird gemerkt (Einstellungen, im Backup). Dateinamen `JJJJMMDD-HHMM-STAFF-ritl_Gesamt.xlsx/.pptx` bzw. `_<Bereich>`.
- Kleine Export-Knöpfe XLSX/PPTX an jedem Panel für den Einzelexport.
- Teamtyp (Team/Gruppe) sowie Vorname/Nachname sind in allen Tabellen enthalten; Gruppen erscheinen im Organigramm als Unterzeile im Team, in den Teamkarten als Unterbereich.
- Der Export liegt als eigener Block (`staff-export`) mit kleiner API (`RITLEXP`) im Tool – Vorbereitung für einen späteren Baustein.
- **Teamtyp Team / Gruppe.** Eine *Gruppe* ist eine thematische Einteilung **innerhalb** eines übergeordneten Teams (Pflicht, keine Gruppe auf oberster Ebene; das übergeordnete Team ist ein Team). Gruppen haben **keine eigene Soll-FTE und keine eigene Leitung** (Felder im Dialog ausgeblendet, beim Excel-Import ignoriert – mit Hinweis in der Vorschau). Ihre Mitglieder zählen zugleich im übergeordneten Team (Ist-FTE und Σ, jede Person genau einmal); die Gruppe selbst zeigt nur ihre Summe zur Info. In Teamkarten und Organigramm erscheint sie als dezenter, gestrichelter Unterbereich im Team (Person auf die Gruppe ziehen = Move in die Gruppe). JOBS Soll/Ist nur für Teams; Stellen können einer Gruppe zugeordnet werden und zählen zum Team. Altdaten sind „Team“. Excel: neue Spalte „Typ“ (Team/Gruppe) im Blatt Teams nach den TIMING-Spalten.
- **Vorname und Nachname** (zwei Felder). „Name“ bleibt als Anzeigename „Vorname Nachname“ (Austausch mit PPTX.ritl › TIMING, Spalte name unverändert zuerst); neue Excel-Spalten „Vorname“, „Nachname“ danach. Ältere Namen und Importe nur mit „Name“ werden am letzten Leerzeichen getrennt (Nachname = letztes Wort), Hinweis in der Import-Vorschau bzw. beim Start. Vorname/Nachname im Import haben Vorrang. Sortierung nach Nachname, Vorname (Option „Vorname zuerst“), Suche über beide.
- **E-Mail-Vorgabe:** Einstellung „E-Mail-Syntax“ (PEOPLE › E-Mail & Sortierung, im Backup/settings), z. B. `{vorname}.{nachname}@firma.at`; Platzhalter `{vorname}`, `{nachname}`, `{v}`, `{n}`; klein, ä→ae ö→oe ü→ue ß→ss, Akzente und Leerzeichen entfallen, Bindestrich bleibt; Format wird geprüft. Die E-Mail wird beim Anlegen/Ändern der Namen vorgeschlagen, solange sie nicht manuell geändert wurde (Merker emailManuell je Person); „Vorgabe übernehmen“ je Person und „Für alle ohne manuelle E-Mail neu setzen“ (mit Bestätigung). Import: leere E-Mail → Vorgabe. Bestehende E-Mails gelten als manuell.
- **DEMO:** Gruppe „Außendienst Ost“ in Vertrieb Ost, Personen mit Vor-/Nachname, E-Mail-Syntax gesetzt.
- **Team-Dialog: „Das Team hat eine Teamleitung“ (ja/nein).** Bei „nein“ entfällt die Leitungsauswahl; Organigramm zeigt „ohne Teamleitung“ statt „Leitung offen“. Bei „ja“ ohne Auswahl bleibt „Leitung offen“. Excel-Import mit Leitung setzt das Team wieder auf „ja“.
- **FTE-Regel mit/ohne Teamleitung:** *Team* = alle aktiven Mitglieder; ist die Teamleitung selbst Mitglied, zählt sie mit. Ist sie **teamfremd** (nicht Mitglied), zählt sie in diesem Team nicht und wird nur als „Leitung: Name“ angezeigt. *Übergeordnetes Team* (Σ über alle Unterteams) = alle FTE **inklusive aller Teamleitungen**, jede Person genau einmal. Gilt in den Teamkarten und im Organigramm (auch am Stichtag), in JOBS.ritl (Soll/Ist je Team) und in der Anleitung. Regel als kleine Tabelle mit DEMO-Beispiel in der Anleitung (?) und unter „Soll / Ist je Team“.
- **Teamleitung darf teamfremd sein:** Die Auswahl im Team-Dialog bietet alle Personen an (gruppiert: „Im Team“ / „Andere Personen“); der Excel-Import (Blatt Teams, Spalte Leitung) akzeptiert jede vorhandene Person. „Berichtet an“ automatisch (leer) bleibt: Mitglieder berichten an die Teamleitung, die Leitung selbst an die Leitung des übergeordneten Teams.
- **Organigramm:** teamfremde Leitung erscheint (gestrichelt, „teamfremd“) beim Team, ohne dort als Mitglied zu zählen; eine Leitungslinie führt vom Team zur Person in ihrem eigenen Team.
- Übernahme aus dem Mockup STAFF.ritl V0.1.1 als eigenes Tool (Kategorie Office, Ordner `staff-manager/`).
- **ORG.ritl:** Teamkarten mit Soll/Ist-FTE, Leitung und offenen Stellen; Stichtag-Regler 0–12 Monate (mit geplanten Moves, Ein- und Austritten); Ansichten Teams · Organigramm · Liste; Person auf ein anderes Team ziehen = Move planen.
- **MOVE.ritl:** Zeitplan über 12 Monate und Liste; Status geplant → bestätigt → umgesetzt.
- **JOBS.ritl:** Kanban Offen · Ausgeschrieben · Interviews · Besetzt, Soll/Ist je Team; Besetzt mit Kandidat:in legt die Person an.
- **PEOPLE.ritl:** Personen, Teams und Datenbasis; „Berichtet an“ (leer = automatisch Teamleitung bzw. Leitung des übergeordneten Teams).
- **Excel:** Teams, Personen, Dotted Lines, Moves, Offene Stellen – je einzeln oder alle in einer Datei: Export, Vorlage (Beispielzeile, Pflichtspalten *, Datum TT.MM.JJJJ, Auswahllisten, Blatt „Hinweise“) und Import mit Vorschau (neu/aktualisiert/Fehler, „ergänzen & aktualisieren“ oder „ersetzen“). Eigener XLSX-Leser/-Schreiber auf JSZip 3.10.1 (kein SheetJS).
- **Austausch mit PPTX.ritl › TIMING nur manuell über Excel:** Personen (ID, Name, Rolle, E-Mail, Team, Farbe) und Teams (ID, Name, Farbe) mit denselben Feldern zuerst, danach die Planungsfelder.
- Eigener Datenbestand im Browser; Demo-Daten nur auf Wunsch („Demo laden“), solange noch nichts angelegt ist; „Alle Daten löschen“.
- Favoriten für Ansichten (Modul, Ansicht, Stichtag, Filter) – lokal, als Datei und im OneDrive-/SharePoint-Ordner.
- Standard der RIEMER Tools: Header RITL-UI 1.6, Backup ritl-bk 2.13 (`Backup_STAFF-ritl.json`, Stufen settings/datenbank/storage), DE/EN, Offline-Version, Module im Link (`#org`, `#move`, `#jobs`, `#people`), mobil mit Tab-Leiste unten und Bottom-Sheets, Ziehen nach unten lädt neu (Home-Bildschirm-App), App-Bild.
- Kein Zugriff mehr auf den Speicher von PPTX.ritl („ritl-timing“); Schalter „Mit PPTX.ritl verbinden“ entfernt.
- Kennzeichen „MOCKUP“ und „Demo neu laden“ entfernt.
- Dotted Lines zwischen Teams derselben Ebene laufen als Bogen über den Karten; Linien zwischen Ebenen durch die Lücken neben den Karten – nicht mehr quer über Namen.

**Geändert**
- VB-Nummer (Peter, 03.12.2026): Die Nummer einer **ausgetretenen** Person (Austritt vor heute) darf neu vergeben werden – sie zählt bei der Eindeutigkeit nicht mehr mit (Personendialog, Excel-Import). Ihre Nummer bleibt bei ihr gespeichert.
- **Bezugsjahr KPI:** das neueste KPI-Zieljahr, dessen Status nicht „Planung“ ist (KPI ab V1.1.7: Status je Jahr); gibt es keins, das neueste. Ein gerade angelegtes Planungsjahr ohne übernommene Mitarbeiter macht so nicht alle Personen zu „nicht in KPI“. Hilfetext angepasst.
- VB-Nummer: Ungültige Nummern im Bestand zeigt PEOPLE als Badge **„VB-Nr. ungültig“**; der Personendialog blockiert nur, wenn das Feld VB-Nummer geändert wurde.
- Excel-Import Personen: aufgefüllt wird nur eine Zahlenzelle mit 3 Stellen (601 → 0601, Hinweis je Zeile); 1- und 2-stellige oder sonst ungültige Werte werden mit Hinweis nicht übernommen; schon vergebene Nummern werden nicht übernommen und im Protokoll gezählt. Eine leere Zelle lässt die vorhandene Nummer stehen (Hilfe und Spaltenhinweis sagen das).
- Beim Lesen von KPI wird nicht aufgefüllt.
- **VB-Nummer = genau 4 Ziffern** (z. B. 9601, Peter 03.12.2026): Personendialog prüft beim Speichern Format und Eindeutigkeit; Zifferntastatur, höchstens 4 Zeichen. Leer bleibt erlaubt.
- Excel-Import Personen: Zahlen ohne führende Null werden ergänzt (601 → 0601); ungültige VB-Nummern werden nicht übernommen und im Import-Protokoll gezählt. Vorlage mit Beispiel 9601.
- Abgleich mit KPI berücksichtigt nur gültige VB-Nummern.
- Abgleich mit KPI nur noch gegen das **neueste KPI-Zieljahr insgesamt**. Personen, die dort fehlen (nur in älteren, abgeschlossenen Jahren), zählen nicht als verknüpft; der Personendialog zeigt „Nicht in KPI.ritl <Jahr> – kein Abgleich“, ohne Abweichung und ohne Übernehmen.
- Hinweis: Der Excel-Import Personen leert keine Felder – leere Zellen für Rolle, Rolle Zusatz und VB-Nummer lassen den vorhandenen Wert stehen (bewusst so belassen).
- Bezugsjahr für den Abgleich ist jetzt immer das **neueste Zieljahr**, in dem die Person in KPI steht (vorher bevorzugt das laufende Kalenderjahr) – passend zur Regel, dass in KPI nur das neueste Jahr bearbeitbar ist.
- Namen gehen weiter nur von STAFF nach KPI; STAFF bleibt dafür führend (Peter, 03.12.2026).
- Übersetzungen: Statuszeile, Abgleich-Dialog und Personendialog als ganze Textstücke; EN-Vorlage neu abgeglichen.
- Abgleich mit KPI.ritl umfasst jetzt Rolle, Rolle Zusatz und VB-Nummer: Statuszeile und Knopf „Mit KPI abgleichen …“, Badge „KPI: …“ nennt das abweichende Feld; der Personendialog übernimmt alle drei Werte mit „übernehmen“. Nur KPI-Felder mit Wert zählen als Abweichung.
- **Export auf ritl-export 1.0.1 (R-23, S-27):** Baustein byte-gleich getauscht (JSZip vor dem Block, Klassen `.ritl-expb`/`.ritl-rexp`); `#expBtn` mit `data-ritl-export="gesamt"`. Organigramm, Teamkarten, Zeitplan, Board und Soll/Ist bleiben als PPTX erhalten. Hilfstabellen in Dialogen (Import, Stichtag-Vorschau) sind vom Export ausgenommen.
- Backup: gemerkte Export-Auswahl zählt nicht als Änderung (`ohneSha`).
- **Export über den gemeinsamen Baustein ritl-export 1.0:** Der bisherige Export-Block von STAFF ist jetzt der Baustein für alle Tools (byte-gleich eingebettet). Tabellen, Darstellungen, Dateinamen und Folien bleiben gleich; XLSX schreibt der Baustein selbst.
- Export am Handy öffnet das Teilen-Blatt direkt aus dem Baustein.
- Info-Dialog (Anleitung) schließt mit Enter; erstes Feld jedes Dialogs hat den Fokus (auch Favoriten); Abbrechen-Knöpfe über `data-close`.
- Zeitplan-Folie nennt den MOVE-Filter (Status/Suche) in der Unterzeile.
- Exporte „Teams & Gruppen“, „Soll / Ist“ und „Personen“ (Team/Gruppe) verwenden den gewählten Stichtag; Zeitplan-Folie folgt dem MOVE-Filter.
- Import: E-Mail wird bei Namensänderung auch neu gebildet, wenn die alte Adresse der Vorgabe entsprach.
- E-Mail-Vorgabe wandelt zusätzlich ħ, ı, ĸ um.
- Eigene Dialoge setzen den Fokus über eine Funktion statt über einen `showModal`-Prototyp-Ersatz.
- Englische Texte für Gruppe, Typ, Vor-/Nachname, E-Mail-Syntax und Export liegen als `translations_en.tsv/.sql` vor (Einspielen nach Freigabe).
- **Ist-FTE nach der FTE-Regel auch in der Liste und in den Excel-Exporten:** PEOPLE › Teams zeigt Typ, Mitglieder, Ist FTE und Σ Ist FTE; der Teams-Export enthält „Ist FTE“ und „Σ Ist FTE“ (beim Import ignoriert) – gleiche Rechnung wie Karten, Organigramm und JOBS.
- Anleitung: teamfremde Leitung berichtet an die Leitung **ihres eigenen** Teams (unverändertes Verhalten, jetzt beschrieben); Abschnitte „Team oder Gruppe“ und „Name und E-Mail“.
- Kreisprüfung berücksichtigt teamfremde Leitungen: Leitungen, die einen Berichtskreis ergäben, sind im Team-Dialog gesperrt, werden beim Speichern verworfen und beim Excel-Import als Fehler gemeldet (die bisherige Leitung bleibt).

**Behoben**
- „Mit KPI abgleichen …“ übernahm die VB-Nummer aus KPI ohne Eindeutigkeitsprüfung. Jetzt wird eine Nummer, die schon eine aktive Person hat, übersprungen und gemeldet („… VB-Nummer ist schon vergeben – nicht übernommen.“); die übrigen Felder der Person werden trotzdem abgeglichen.
- Abgleich mit KPI: Steht hier das KPI-**Kürzel** (z. B. „FE“) oder „FE · Field Engineer“, gilt die Rolle jetzt als gleich – vorher blieb das Badge „KPI: …“ stehen und „Übernehmen“ hätte das Kürzel überschrieben.
- Export-Dialog: Enter ohne Fokus auf einem Knopf löst keinen Export mehr aus (vorher still PPTX); gehaltenes Enter erzeugt keine zweite Datei.
- EN: Hinweis im Zeitplan-Export „(gilt für Moves, nicht für Ein-/Austritte)“ und die Texte in den Export-Dateien (Inhalt, Teil n von m, Zeilen, Quelle) werden übersetzt; EN-Texte vorbereitet, noch nicht eingespielt.
- Enter auf Checkbox (z. B. „Das Team hat eine Teamleitung“) löst kein Speichern mehr aus.
- Organigramm-Export: Kreis-Hinweis liegt nicht mehr auf der Fußzeile (beide Hinweise in einer Zeile).
- Enter auf einer Checkbox im Export-Dialog löst nicht mehr „Speichern“ aus; Texte im Export-Block werden maskiert.
- **Teamleitung als Mitglied einer Gruppe des eigenen Teams** gilt nicht mehr als „teamfremd“: Karten, Organigramm, Liste und JOBS zeigen sie als Mitglied der Gruppe („Leitung · in Gruppe X“), Zahlen und Texte stimmen.
- Sortierung umschalten speichert den Bestand nicht mehr unnötig.
- **Scrollen im Organigramm:** Mit dem Mausrad über „01 Teamstruktur“ lässt sich die Seite wieder scrollen. Der Bereich scrollt zuerst selbst; ist er am Anfang bzw. Ende (oder nichts zu scrollen), wandert das Scrollen an die Seite weiter.
- **„Berichtet an“ ohne Kreise:** Die Kette (ausdrücklich gesetzt oder automatisch über Teamleitung bzw. übergeordnetes Team) wird bis zur Person verfolgt. Im Personen-Dialog werden Personen, die einen Kreis ergäben (A → B → A), nicht mehr zur Auswahl angeboten; beim Speichern wird ein Kreis verworfen („auf automatisch gesetzt“). Beim Excel-Import erscheint die betroffene Zeile als Fehler im Protokoll und wird nicht übernommen. Altdaten mit Kreis lassen Organigramm und Liste weiter laden (begrenzte Kettenprüfung).
- **XLSX-Leser begrenzt:** Zusätzlich zur 20-MB-Grenze für die Datei werden vor dem Lesen die Anzahl der Zip-Einträge (max. 200) und die entpackte Größe (je Eintrag 50 MB, gesamt 200 MB) geprüft; bei Überschreitung kommt eine verständliche Meldung.

**Entfernt**
- `wheel`-Handler am Ribbon und `overscroll-behavior:contain` auf Ribbon, Tabellen, Kanban, Zeitleiste.

## V1.0.19 · 03.12.2026 · DEV

### Behoben
- „Mit KPI abgleichen …“ übernahm die VB-Nummer aus KPI ohne Eindeutigkeitsprüfung. Jetzt wird eine Nummer, die schon eine aktive Person hat, übersprungen und gemeldet („… VB-Nummer ist schon vergeben – nicht übernommen.“); die übrigen Felder der Person werden trotzdem abgeglichen.

### Neu
- Warnung bei **Reaktivierung**: Wird bei einer ausgetretenen Person das Austrittsdatum geleert oder in die Zukunft gesetzt und hat ihre VB-Nummer inzwischen eine aktive Person, fragt STAFF vor dem Speichern nach („Trotzdem speichern? Die Nummer ist dann doppelt …“).

## V1.0.18 · 03.12.2026 · DEV

### Geändert
- VB-Nummer (Peter, 03.12.2026): Die Nummer einer **ausgetretenen** Person (Austritt vor heute) darf neu vergeben werden – sie zählt bei der Eindeutigkeit nicht mehr mit (Personendialog, Excel-Import). Ihre Nummer bleibt bei ihr gespeichert.

## V1.0.17 · 03.12.2026 · DEV

### Geändert
- **Bezugsjahr KPI:** das neueste KPI-Zieljahr, dessen Status nicht „Planung“ ist (KPI ab V1.1.7: Status je Jahr); gibt es keins, das neueste. Ein gerade angelegtes Planungsjahr ohne übernommene Mitarbeiter macht so nicht alle Personen zu „nicht in KPI“. Hilfetext angepasst.
- VB-Nummer: Ungültige Nummern im Bestand zeigt PEOPLE als Badge **„VB-Nr. ungültig“**; der Personendialog blockiert nur, wenn das Feld VB-Nummer geändert wurde.
- Excel-Import Personen: aufgefüllt wird nur eine Zahlenzelle mit 3 Stellen (601 → 0601, Hinweis je Zeile); 1- und 2-stellige oder sonst ungültige Werte werden mit Hinweis nicht übernommen; schon vergebene Nummern werden nicht übernommen und im Protokoll gezählt. Eine leere Zelle lässt die vorhandene Nummer stehen (Hilfe und Spaltenhinweis sagen das).
- Beim Lesen von KPI wird nicht aufgefüllt.

## V1.0.16 · 03.12.2026 · DEV

### Geändert
- **VB-Nummer = genau 4 Ziffern** (z. B. 9601, Peter 03.12.2026): Personendialog prüft beim Speichern Format und Eindeutigkeit; Zifferntastatur, höchstens 4 Zeichen. Leer bleibt erlaubt.
- Excel-Import Personen: Zahlen ohne führende Null werden ergänzt (601 → 0601); ungültige VB-Nummern werden nicht übernommen und im Import-Protokoll gezählt. Vorlage mit Beispiel 9601.
- Abgleich mit KPI berücksichtigt nur gültige VB-Nummern.

## V1.0.15 · 03.12.2026 · DEV

### Geändert
- Abgleich mit KPI nur noch gegen das **neueste KPI-Zieljahr insgesamt**. Personen, die dort fehlen (nur in älteren, abgeschlossenen Jahren), zählen nicht als verknüpft; der Personendialog zeigt „Nicht in KPI.ritl <Jahr> – kein Abgleich“, ohne Abweichung und ohne Übernehmen.
- Hinweis: Der Excel-Import Personen leert keine Felder – leere Zellen für Rolle, Rolle Zusatz und VB-Nummer lassen den vorhandenen Wert stehen (bewusst so belassen).

## V1.0.14 · 03.12.2026 · DEV

### Behoben
- Abgleich mit KPI: Steht hier das KPI-**Kürzel** (z. B. „FE“) oder „FE · Field Engineer“, gilt die Rolle jetzt als gleich – vorher blieb das Badge „KPI: …“ stehen und „Übernehmen“ hätte das Kürzel überschrieben.

### Geändert
- Bezugsjahr für den Abgleich ist jetzt immer das **neueste Zieljahr**, in dem die Person in KPI steht (vorher bevorzugt das laufende Kalenderjahr) – passend zur Regel, dass in KPI nur das neueste Jahr bearbeitbar ist.
- Namen gehen weiter nur von STAFF nach KPI; STAFF bleibt dafür führend (Peter, 03.12.2026).
- Übersetzungen: Statuszeile, Abgleich-Dialog und Personendialog als ganze Textstücke; EN-Vorlage neu abgeglichen.

## V1.0.13 · 03.12.2026 · DEV

### Neu
- Personen: Felder **Rolle Zusatz** (z. B. Region, Schwerpunkt) und **VB-Nummer** im Personendialog; PEOPLE zeigt Spalte VB-Nr. und den Zusatz bei der Rolle; Suche findet beide.
- Excel-Datensatz Personen (Export, Vorlage, Import) und PEOPLE-Export mit Spalten „Rolle Zusatz“ und „VB-Nummer“.

### Geändert
- Abgleich mit KPI.ritl umfasst jetzt Rolle, Rolle Zusatz und VB-Nummer: Statuszeile und Knopf „Mit KPI abgleichen …“, Badge „KPI: …“ nennt das abweichende Feld; der Personendialog übernimmt alle drei Werte mit „übernehmen“. Nur KPI-Felder mit Wert zählen als Abweichung.

## V1.0.12 · 03.12.2026 · DEV

### Neu
- **Rolle mit KPI.ritl abgleichen:** Wird KPI.ritl im selben Browser gepflegt, liest STAFF die dort verknüpften Mitarbeiter (nur lesen, KPI bleibt unverändert). Bezugsjahr: laufendes Jahr, wenn die Person dort in KPI steht, sonst das jüngste Zieljahr (ab V1.0.14: immer das neueste Zieljahr).
  - PEOPLE: Statuszeile „KPI.ritl: … verknüpft · … mit anderer Rolle“ und Badge „KPI: …“ in der Spalte Rolle; „Rollen abgleichen …“ übernimmt die KPI-Rollenbezeichnung für angehakte Personen.
  - „Person bearbeiten“: KPI-Rolle mit „übernehmen“; das Feld Rolle schlägt die KPI-Rollen vor.
- Anleitung: Abschnitt „Rolle und KPI.ritl“.

## V1.0.11 · 27.11.2026 · DEV

### Neu
- **Bereichsfarben (R-24, S-28):** Tokens `--zone-a..d` (hell/dunkel), Boxen und Kennzahl-Kacheln mit `data-zone`. Zuordnung: Zone a (Blau): Übersicht – Teamstruktur, Kennzahlen · Zone b (Laubgrün): Arbeiten/Eingabe – Verschiebungen, Besetzungs-Board, Personen, Teams & Gruppen · Zone c (Bernstein): Planung/Auswertung – Zeitplan 12 Monate, Soll/Ist je Team · Zone d (Violett): Einstellungen/Sonstiges – Datenbasis, E-Mail & Sortierung.

### Geändert
- **Export auf ritl-export 1.0.1 (R-23, S-27):** Baustein byte-gleich getauscht (JSZip vor dem Block, Klassen `.ritl-expb`/`.ritl-rexp`); `#expBtn` mit `data-ritl-export="gesamt"`. Organigramm, Teamkarten, Zeitplan, Board und Soll/Ist bleiben als PPTX erhalten. Hilfstabellen in Dialogen (Import, Stichtag-Vorschau) sind vom Export ausgenommen.
- Backup: gemerkte Export-Auswahl zählt nicht als Änderung (`ohneSha`).

## V1.0.10 · 27.11.2026 · DEV

### Geändert
- **Export über den gemeinsamen Baustein ritl-export 1.0:** Der bisherige Export-Block von STAFF ist jetzt der Baustein für alle Tools (byte-gleich eingebettet). Tabellen, Darstellungen, Dateinamen und Folien bleiben gleich; XLSX schreibt der Baustein selbst.
- Export am Handy öffnet das Teilen-Blatt direkt aus dem Baustein.

### Behoben
- Export-Dialog: Enter ohne Fokus auf einem Knopf löst keinen Export mehr aus (vorher still PPTX); gehaltenes Enter erzeugt keine zweite Datei.
- EN: Hinweis im Zeitplan-Export „(gilt für Moves, nicht für Ein-/Austritte)“ und die Texte in den Export-Dateien (Inhalt, Teil n von m, Zeilen, Quelle) werden übersetzt; EN-Texte vorbereitet, noch nicht eingespielt.

## V1.0.9 · 27.11.2026 · DEV

### Neu
- **Enter/Esc zentral (R-21, S-25):** ein Handler nach Vorlage MUSTER V3.10.5 ersetzt den eigenen Dialog-Handler. Enter = Hauptknopf nur bei Fokus im Dialog, Esc schließt genau eine Ebene (Popup → Dialog → 🔒), Fokus kehrt zurück, Abbrechen und Esc laufen über dasselbe `cancel`.
- **Ribbon kompakt (R-22, S-26):** Reiterleiste ≈ 45 px ohne Bildlaufleiste, Verlaufskante bei weiteren Reitern, sichtbarer Fokus-Ring; mobile Tab-Leiste unverändert.

### Geändert
- Info-Dialog (Anleitung) schließt mit Enter; erstes Feld jedes Dialogs hat den Fokus (auch Favoriten); Abbrechen-Knöpfe über `data-close`.
- Zeitplan-Folie nennt den MOVE-Filter (Status/Suche) in der Unterzeile.

### Behoben
- Enter auf Checkbox (z. B. „Das Team hat eine Teamleitung“) löst kein Speichern mehr aus.
- Organigramm-Export: Kreis-Hinweis liegt nicht mehr auf der Fußzeile (beide Hinweise in einer Zeile).

## V1.0.8 · 26.11.2026 · DEV

### Neu
- **Scrollen nach Ebenen (R-20):** Fixierte Organigramm-Arbeitsfläche (🔒) trägt `data-ritl-overlay` (nur solange fixiert), Zeichenfläche `data-ritl-zoom`: Rad zoomt nur im 🔒-Modus, sonst scrollt die Seite. RITL-UI 1.7 / ritl-bk 2.14.
- Zeitplan-Export verteilt viele Ereignisse auf weitere Folien statt Zeilen zu stauchen; Organigramm-Export nennt Teams in einem „Übergeordnet“-Kreis mit Hinweis.
- EN-Texte für Export-Folien und Rückfragen ergänzt.

### Geändert
- Exporte „Teams & Gruppen“, „Soll / Ist“ und „Personen“ (Team/Gruppe) verwenden den gewählten Stichtag; Zeitplan-Folie folgt dem MOVE-Filter.
- Import: E-Mail wird bei Namensänderung auch neu gebildet, wenn die alte Adresse der Vorgabe entsprach.
- E-Mail-Vorgabe wandelt zusätzlich ħ, ı, ĸ um.
- Eigene Dialoge setzen den Fokus über eine Funktion statt über einen `showModal`-Prototyp-Ersatz.

### Behoben
- Enter auf einer Checkbox im Export-Dialog löst nicht mehr „Speichern“ aus; Texte im Export-Block werden maskiert.

### Entfernt
- `wheel`-Handler am Ribbon und `overscroll-behavior:contain` auf Ribbon, Tabellen, Kanban, Zeitleiste.

## V1.0.7 · 26.11.2026 · DEV

### Neu
- **Dialoge:** In allen Dialogen gilt zentral **Enter = Speichern** (Hauptknopf), **Esc = Abbrechen** ohne Änderung; Enter in mehrzeiligen Feldern bleibt Zeilenumbruch, in Auswahllisten und Feldern mit Vorschlägen nativ; keine Doppelspeicherung; Fokus nach dem Öffnen im ersten Feld (Desktop). Gilt auch für den Export-Dialog.
- E-Mail-Vorgabe: Sonderzeichen (Ø, Æ, Ł, Þ, ð) werden abgebildet, Warnung bei doppelter E-Mail-Adresse; Namensänderung im Import bildet die E-Mail neu, solange sie nicht manuell gesetzt wurde.
- Team → Gruppe: Rückfrage, wenn Soll FTE, Leitung oder Bereich verloren gehen; Meldung, wenn eine Gruppe kein übergeordnetes Team hat.

### Geändert
- Englische Texte für Gruppe, Typ, Vor-/Nachname, E-Mail-Syntax und Export liegen als `translations_en.tsv/.sql` vor (Einspielen nach Freigabe).

### Behoben
- **Teamleitung als Mitglied einer Gruppe des eigenen Teams** gilt nicht mehr als „teamfremd“: Karten, Organigramm, Liste und JOBS zeigen sie als Mitglied der Gruppe („Leitung · in Gruppe X“), Zahlen und Texte stimmen.
- Sortierung umschalten speichert den Bestand nicht mehr unnötig.

## V1.0.6 · 26.11.2026 · DEV

### Neu
- **Export-Pilot (XLSX und PPTX).** Jede Tabelle (ORG Liste, MOVE Verschiebungen, JOBS Offene Stellen und Soll/Ist, PEOPLE Personen, Teams & Gruppen, Dotted Lines, Datenbasis) als **XLSX** (eigener Schreiber auf JSZip, kein SheetJS) und als **PPTX** (Tabelle auf Folien, bei vielen Zeilen auf mehrere verteilt, Kopfzeile wiederholt). Jede Darstellung als **PPTX**: Teamkarten, Organigramm (als Formen/Vektor, in PowerPoint bearbeitbar), MOVE-Zeitplan 12 Monate, JOBS-Board, Soll/Ist-Übersicht. 16:9 in RIEMER-Farben, Fußzeile mit Tool, Version, Stand, Stichtag/Filter und Quelle.
- **Gesamt-Export** (Header › Export): Dialog mit Häkchenliste je Bereich (ORG, MOVE, JOBS, PEOPLE) und je Format. XLSX = alle gewählten Tabellen in **einer** Datei, je Blatt (plus Blatt „Export-Info“); PPTX = alle gewählten Tabellen und Darstellungen in **einer** Präsentation mit Titelfolie und Inhaltsverzeichnis. Stichtag und Filter gelten und stehen auf der Titelfolie. Auswahl wird gemerkt (Einstellungen, im Backup). Dateinamen `JJJJMMDD-HHMM-STAFF-ritl_Gesamt.xlsx/.pptx` bzw. `_<Bereich>`.
- Kleine Export-Knöpfe XLSX/PPTX an jedem Panel für den Einzelexport.
- Teamtyp (Team/Gruppe) sowie Vorname/Nachname sind in allen Tabellen enthalten; Gruppen erscheinen im Organigramm als Unterzeile im Team, in den Teamkarten als Unterbereich.
- Der Export liegt als eigener Block (`staff-export`) mit kleiner API (`RITLEXP`) im Tool – Vorbereitung für einen späteren Baustein.

## V1.0.5 · 26.11.2026 · DEV

### Neu
- **Teamtyp Team / Gruppe.** Eine *Gruppe* ist eine thematische Einteilung **innerhalb** eines übergeordneten Teams (Pflicht, keine Gruppe auf oberster Ebene; das übergeordnete Team ist ein Team). Gruppen haben **keine eigene Soll-FTE und keine eigene Leitung** (Felder im Dialog ausgeblendet, beim Excel-Import ignoriert – mit Hinweis in der Vorschau). Ihre Mitglieder zählen zugleich im übergeordneten Team (Ist-FTE und Σ, jede Person genau einmal); die Gruppe selbst zeigt nur ihre Summe zur Info. In Teamkarten und Organigramm erscheint sie als dezenter, gestrichelter Unterbereich im Team (Person auf die Gruppe ziehen = Move in die Gruppe). JOBS Soll/Ist nur für Teams; Stellen können einer Gruppe zugeordnet werden und zählen zum Team. Altdaten sind „Team“. Excel: neue Spalte „Typ“ (Team/Gruppe) im Blatt Teams nach den TIMING-Spalten.
- **Vorname und Nachname** (zwei Felder). „Name“ bleibt als Anzeigename „Vorname Nachname“ (Austausch mit PPTX.ritl › TIMING, Spalte name unverändert zuerst); neue Excel-Spalten „Vorname“, „Nachname“ danach. Ältere Namen und Importe nur mit „Name“ werden am letzten Leerzeichen getrennt (Nachname = letztes Wort), Hinweis in der Import-Vorschau bzw. beim Start. Vorname/Nachname im Import haben Vorrang. Sortierung nach Nachname, Vorname (Option „Vorname zuerst“), Suche über beide.
- **E-Mail-Vorgabe:** Einstellung „E-Mail-Syntax“ (PEOPLE › E-Mail & Sortierung, im Backup/settings), z. B. `{vorname}.{nachname}@firma.at`; Platzhalter `{vorname}`, `{nachname}`, `{v}`, `{n}`; klein, ä→ae ö→oe ü→ue ß→ss, Akzente und Leerzeichen entfallen, Bindestrich bleibt; Format wird geprüft. Die E-Mail wird beim Anlegen/Ändern der Namen vorgeschlagen, solange sie nicht manuell geändert wurde (Merker emailManuell je Person); „Vorgabe übernehmen“ je Person und „Für alle ohne manuelle E-Mail neu setzen“ (mit Bestätigung). Import: leere E-Mail → Vorgabe. Bestehende E-Mails gelten als manuell.
- **DEMO:** Gruppe „Außendienst Ost“ in Vertrieb Ost, Personen mit Vor-/Nachname, E-Mail-Syntax gesetzt.

### Geändert
- **Ist-FTE nach der FTE-Regel auch in der Liste und in den Excel-Exporten:** PEOPLE › Teams zeigt Typ, Mitglieder, Ist FTE und Σ Ist FTE; der Teams-Export enthält „Ist FTE“ und „Σ Ist FTE“ (beim Import ignoriert) – gleiche Rechnung wie Karten, Organigramm und JOBS.
- Anleitung: teamfremde Leitung berichtet an die Leitung **ihres eigenen** Teams (unverändertes Verhalten, jetzt beschrieben); Abschnitte „Team oder Gruppe“ und „Name und E-Mail“.

## V1.0.4 · 26.11.2026 · DEV

### Neu
- **Team-Dialog: „Das Team hat eine Teamleitung“ (ja/nein).** Bei „nein“ entfällt die Leitungsauswahl; Organigramm zeigt „ohne Teamleitung“ statt „Leitung offen“. Bei „ja“ ohne Auswahl bleibt „Leitung offen“. Excel-Import mit Leitung setzt das Team wieder auf „ja“.

## V1.0.3 · 26.11.2026 · DEV

### Behoben
- **Scrollen im Organigramm:** Mit dem Mausrad über „01 Teamstruktur“ lässt sich die Seite wieder scrollen. Der Bereich scrollt zuerst selbst; ist er am Anfang bzw. Ende (oder nichts zu scrollen), wandert das Scrollen an die Seite weiter.

## V1.0.2 · 26.11.2026 · DEV

### Neu
- **FTE-Regel mit/ohne Teamleitung:** *Team* = alle aktiven Mitglieder; ist die Teamleitung selbst Mitglied, zählt sie mit. Ist sie **teamfremd** (nicht Mitglied), zählt sie in diesem Team nicht und wird nur als „Leitung: Name“ angezeigt. *Übergeordnetes Team* (Σ über alle Unterteams) = alle FTE **inklusive aller Teamleitungen**, jede Person genau einmal. Gilt in den Teamkarten und im Organigramm (auch am Stichtag), in JOBS.ritl (Soll/Ist je Team) und in der Anleitung. Regel als kleine Tabelle mit DEMO-Beispiel in der Anleitung (?) und unter „Soll / Ist je Team“.
- **Teamleitung darf teamfremd sein:** Die Auswahl im Team-Dialog bietet alle Personen an (gruppiert: „Im Team“ / „Andere Personen“); der Excel-Import (Blatt Teams, Spalte Leitung) akzeptiert jede vorhandene Person. „Berichtet an“ automatisch (leer) bleibt: Mitglieder berichten an die Teamleitung, die Leitung selbst an die Leitung des übergeordneten Teams.
- **Organigramm:** teamfremde Leitung erscheint (gestrichelt, „teamfremd“) beim Team, ohne dort als Mitglied zu zählen; eine Leitungslinie führt vom Team zur Person in ihrem eigenen Team.
- **DEMO:** neues Team „Kundensupport“ (unter Vertrieb Ost) mit teamfremder Leitung Lukas Steiner.

### Geändert
- Kreisprüfung berücksichtigt teamfremde Leitungen: Leitungen, die einen Berichtskreis ergäben, sind im Team-Dialog gesperrt, werden beim Speichern verworfen und beim Excel-Import als Fehler gemeldet (die bisherige Leitung bleibt).

## V1.0.1 · 26.11.2026 · DEV

### Behoben
- **„Berichtet an“ ohne Kreise:** Die Kette (ausdrücklich gesetzt oder automatisch über Teamleitung bzw. übergeordnetes Team) wird bis zur Person verfolgt. Im Personen-Dialog werden Personen, die einen Kreis ergäben (A → B → A), nicht mehr zur Auswahl angeboten; beim Speichern wird ein Kreis verworfen („auf automatisch gesetzt“). Beim Excel-Import erscheint die betroffene Zeile als Fehler im Protokoll und wird nicht übernommen. Altdaten mit Kreis lassen Organigramm und Liste weiter laden (begrenzte Kettenprüfung).
- **XLSX-Leser begrenzt:** Zusätzlich zur 20-MB-Grenze für die Datei werden vor dem Lesen die Anzahl der Zip-Einträge (max. 200) und die entpackte Größe (je Eintrag 50 MB, gesamt 200 MB) geprüft; bei Überschreitung kommt eine verständliche Meldung.

## V1.0.0 · 26.11.2026 · DEV

### Neu
- Übernahme aus dem Mockup STAFF.ritl V0.1.1 als eigenes Tool (Kategorie Office, Ordner `staff-manager/`).
- **ORG.ritl:** Teamkarten mit Soll/Ist-FTE, Leitung und offenen Stellen; Stichtag-Regler 0–12 Monate (mit geplanten Moves, Ein- und Austritten); Ansichten Teams · Organigramm · Liste; Person auf ein anderes Team ziehen = Move planen.
- **Organigramm:** Teambaum nach übergeordnetem Team (keine Kreise), Leitung oben, Linien als SVG – Berichtslinien über Teamgrenzen und Dotted Lines zu Team oder Person mit Notiz; Klick hebt hervor, Doppelklick bearbeitet. Große Arbeitsfläche mit **🔒 Fixieren** (Mausrad zoomt zum Mauszeiger, Ziehen verschiebt, Pinch am Touchscreen, Esc löst).
- **MOVE.ritl:** Zeitplan über 12 Monate und Liste; Status geplant → bestätigt → umgesetzt.
- **JOBS.ritl:** Kanban Offen · Ausgeschrieben · Interviews · Besetzt, Soll/Ist je Team; Besetzt mit Kandidat:in legt die Person an.
- **PEOPLE.ritl:** Personen, Teams und Datenbasis; „Berichtet an“ (leer = automatisch Teamleitung bzw. Leitung des übergeordneten Teams).
- **Excel:** Teams, Personen, Dotted Lines, Moves, Offene Stellen – je einzeln oder alle in einer Datei: Export, Vorlage (Beispielzeile, Pflichtspalten *, Datum TT.MM.JJJJ, Auswahllisten, Blatt „Hinweise“) und Import mit Vorschau (neu/aktualisiert/Fehler, „ergänzen & aktualisieren“ oder „ersetzen“). Eigener XLSX-Leser/-Schreiber auf JSZip 3.10.1 (kein SheetJS).
- **Austausch mit PPTX.ritl › TIMING nur manuell über Excel:** Personen (ID, Name, Rolle, E-Mail, Team, Farbe) und Teams (ID, Name, Farbe) mit denselben Feldern zuerst, danach die Planungsfelder.
- Eigener Datenbestand im Browser; Demo-Daten nur auf Wunsch („Demo laden“), solange noch nichts angelegt ist; „Alle Daten löschen“.
- Favoriten für Ansichten (Modul, Ansicht, Stichtag, Filter) – lokal, als Datei und im OneDrive-/SharePoint-Ordner.
- Standard der RIEMER Tools: Header RITL-UI 1.6, Backup ritl-bk 2.13 (`Backup_STAFF-ritl.json`, Stufen settings/datenbank/storage), DE/EN, Offline-Version, Module im Link (`#org`, `#move`, `#jobs`, `#people`), mobil mit Tab-Leiste unten und Bottom-Sheets, Ziehen nach unten lädt neu (Home-Bildschirm-App), App-Bild.

### Geändert (gegenüber dem Mockup)
- Kein Zugriff mehr auf den Speicher von PPTX.ritl („ritl-timing“); Schalter „Mit PPTX.ritl verbinden“ entfernt.
- Kennzeichen „MOCKUP“ und „Demo neu laden“ entfernt.
- Dotted Lines zwischen Teams derselben Ebene laufen als Bogen über den Karten; Linien zwischen Ebenen durch die Lücken neben den Karten – nicht mehr quer über Namen.
