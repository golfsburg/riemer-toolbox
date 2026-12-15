# CHANGELOG – KPI.ritl (RIEMER Tools)

Zielmanagement: Ziele je Rolle, Mitarbeiter mit individuellen Zielwerten, Bonus/Merit, Jahresverlauf und Dashboard für Teamleiter · #ritl_kpi
Neueste Version oben.

## V1.2.1 · 15.12.2026 · DEV
**Geändert**
- Dev-Folgeversion nach der Beta V1.2: gleicher Stand wie V1.2, nur Versionsnummer. Weitere Entwicklung ab hier.

## V1.2 · 15.12.2026 · BETA
Freigabe-Fassung aus DEV V1.1.15 – fasst die DEV-Versionen V1.0.0 bis V1.1.15 zusammen (Details in den Einträgen darunter).

**Neu**
- **Dashboard „Je Mitarbeiter · alle Ziele“** (I-058 ③, neue Box 05 im DASHBOARD): eine Person wählen (Filter Jahr, Teamleiter und Rolle gelten). Je Ziel ein **Balken mit der Erreichung in %** des eigenen Ziels (100 % = Strong; Marke = eigenes Outstanding; qualitative Ziele: Ist 1 = 100 %, 2 = 200 %), Farbe = Rating, daneben Ist / Ziel und Gewicht.
- **Gewichtete Gesamtbewertung**: Σ Gewicht × Punkte / Σ Gewicht mit Limited 0 · Strong 1 · Outstanding 2 (Ziele ohne Ist zählen als Limited), dazu **gewichtete Ø Erreichung** (Ziele mit Ist, ohne qualitative), Anzahl Strong/Outstanding und Summe der Gewichte.
- **Kleiner Monatsverlauf je Ziel** (nebeneinander, Linie mit Ziel- und Outstanding-Linie).
- **Export** am Panel und im Gesamt-Export: **XLSX** (je Ziel Gewicht, Ist, indiv. Ziel/Outstanding, Erreichung, Rating, Punkte, Monatswerte, Zeile „Gesamt (gewichtet)“) und **PPTX** (Balken als Folienformen mit Gesamtbewertung im Untertitel, kleine Verläufe je Ziel, 9 je Folie).
- Abgeschlossene Zieljahre: beide Dashboard-Ansichten lesbar, Export erlaubt.
- **Dashboard „Je Ziel · alle Mitarbeiter“** (I-058 ②, neue Box 04 im DASHBOARD): ein Ziel wählen (gleichnamige Ziele mehrerer Rollen zusammen; es gelten die Filter Jahr, Teamleiter und Rolle). Je Person ein **Balken mit dem Ist** (letzter Monat) gegen das **eigene Ziel** (gestrichelte Marke, aus der Aufteilung bzw. dem Rollenziel) und **Outstanding** (punktierte Marke), Farbe = Rating (Outstanding/Strong/Limited), daneben Ist, Erreichung in % und Zielwert. Sortiert nach Erreichung.
- **Summenziele (€, Anzahl):** zusätzlich je Rolle **Σ Team gegen das Rollenziel** (Σ Ist der Personen mit Wert, Σ der individuellen Ziele, Hinweis „nur Personen im Filter“, wenn der Teamleiter-Filter einen Teil der Rolle zeigt).
- **Monatsverlauf je Mitarbeiter** als Linien (Erreichung in % des eigenen Ziels, qualitative Ziele mit Wert 0–2): höchstens **8 Personen farbig** (beste Erreichung), alle weiteren **grau** im Hintergrund. „Hervorheben im Verlauf“ oder ein Klick auf einen Namen in der Legende zeigt eine Person allein.
- **Rollenziel auf Mitarbeiter aufteilen** (I-058 ①, Knopf „Aufteilen …“ an jedem Rollenziel, nicht bei qualitativen Zielen): Vorschau je Person mit **Indiv. Ziel** und **Outstanding**, „Übernehmen“ schreibt die Werte in die individuellen Zielwerte.
- **Zielart:** **Summenziel** (Vorgabe bei € und Anzahl) – die Summe der Mitarbeiter soll das Rollenziel ergeben; **Einzelziel** (z. B. %, Quoten) – jede Person bekommt ihren eigenen Wert.
- **Verteilung:** **nach Anteil** (Vorgabe; beim Summenziel aus der **FTE in STAFF.ritl** vorbelegt, sonst 100 %), **gleich verteilt** oder **von Hand**. Outstanding wird mit demselben Anteil verteilt; beim Summenziel wird so gerundet, dass die Summe genau stimmt (€ ganze Euro, Anzahl eine Nachkommastelle).
- **Summenprüfung** an der Zielkarte: Zielart, Art der Aufteilung, Σ Mitarbeiter und **Abweichung** zum Rollenziel (Anzeige, keine Sperre – Übernehmen ist auch mit Abweichung möglich).
- **Von Hand gesetzte Werte** (in der Vorschau oder in MITARBEITER) sind markiert („von Hand“, sonst „aufgeteilt“) und bleiben beim Neu-Aufteilen fest; beim Summenziel wird nur der Rest verteilt. ↺ rechnet einen Wert wieder.
- **Rollenziel geändert** → Rückfrage „Aufteilung neu rechnen?“ und Hinweis „Rollenziel geändert – neu aufteilen?“ mit Knopf an der Zielkarte.
- Ausgeschiedene Mitarbeiter werden nicht verteilt und zählen nicht in der Summe. Abgeschlossene Jahre: kein Aufteilen.
- **Neues Jahr aus Vorjahr anlegen** (I-057 ②, Zieljahr-Dialog): „Inhalt“ = **Kopie aus** einem bestehenden Jahr (Vorschlag: das letzte Jahr davor) oder **Startvorlage** (Basis 2026). Die Kopie ist eine tiefe Kopie mit Rollen, Zielen (gleiche Ziel-ID wie im Vorjahr), Gewichten und Schwellen – Änderungen wirken nicht auf das Vorjahr.
- **Referenzwert automatisch** aus dem Vorjahres-Ist: je Ziel der Ist-Wert des Quelljahrs wie in ROLLENZIELE (je Person der letzte Monat mit Eintrag, Ø der Personen; ohne Personenwerte der Ist-Wert der Rolle; ganz ohne Ist bleibt der Referenzwert und die Meldung nennt die Zahl). Ist-Wert der Rolle und alte Rollen-Monatswerte starten im neuen Jahr leer.
- **„Zielwert prüfen“**: Alle Ziele des neuen Jahres sind markiert (Badge in der Zielkarte, Hinweis mit Zahl über den Zielen, Zahl in der Jahresliste), bis sie mit **„Bestätigen“**, „Alle bestätigen“ oder Speichern im Ziel-Dialog bestätigt sind.
- **Mitarbeiter übernehmen** (Häkchen, Standard an): Vor-/Nachname, Rolle, Teamleiter, Stammdaten und **gleiche Personen-ID** – ohne ausgeschiedene und **ohne Ist-Werte**; **individuelle Zielwerte nur auf Wunsch** (eigenes Häkchen).
- **Status je Jahr: Planung · aktiv · abgeschlossen** – Auswahl im Zieljahr-Dialog, Anzeige in der Jahresliste, im Header (Schloss bei „abgeschlossen“) und in der Ribbon-Zeile. Ein neues Jahr startet in **Planung**.
- **Abgeschlossen = nur lesbar in allen Ansichten und Dialogen**: Rollen und Ziele (Dialoge „ansehen“, Felder gesperrt, kein Speichern/Löschen, kein „+ Ziel“/„+ Rolle“, kein Ist-Wert der Rolle, kein „Bestätigen“), Mitarbeiter, individuelle Zielwerte, Ist-Werte (Heute, Werte …, Import), „Aus STAFF übernehmen“, alte Rollenwerte entfernen, **Jahr löschen**. Hinweisleiste oben mit **„Entsperren …“** (Rückfrage); Abschließen fragt ebenfalls nach.
- **Sicherung vor dem Namens-Split:** Wer von einer Fassung vor V1.1.3 kommt, bekommt den Bestand vor dem Aufteilen der Namen automatisch gesichert – im Backup-Dialog unter **„Stand vor V1.1.3“** (herunterladen oder wiederherstellen). Wer V1.1.3/V1.1.4 schon geöffnet hat, hat die Namen bereits aufgeteilt; dort hilft nur ein älteres Backup.
- Mitarbeiter-Stammdaten: Felder **VB-Nummer** und **Rolle Zusatz** (z. B. Region, Schwerpunkt) in „Mitarbeiter anlegen/bearbeiten“, in der Mitarbeiterkarte angezeigt.
- Austausch mit STAFF.ritl: „Aus STAFF übernehmen“ gleicht VB-Nummer und Rolle Zusatz ab, wenn STAFF einen Wert hat (leere STAFF-Felder löschen in KPI nichts); STAFF übernimmt umgekehrt die KPI-Werte per Klick.
- Import Ist-Werte: Spalte **VB-Nummer** ordnet Personen zu (nach MA-ID, vor dem Namen).
- **Vorname und Nachname** getrennt wie in STAFF.ritl (Dialog „Mitarbeiter anlegen/bearbeiten“, Liste nach Nachname sortiert, auch Filter „Mitarbeiter“ und „Werte heute“). Bestehende Namen werden beim Start automatisch aufgeteilt – je Zieljahr, Personen-ID unverändert: „Nachname, Vorname“ wird erkannt, sonst wie STAFF am letzten Leerzeichen (letztes Wort = Nachname). **Mehrteilige Nachnamen** (z. B. „van der Berg“) landen dabei teils im Vornamen – bitte in „Mitarbeiter bearbeiten“ prüfen. Sicherung des Stands davor ab V1.1.5.
- **Rolle in „Mitarbeiter bearbeiten“ änderbar** (Rollen des gewählten Zieljahrs): Die Person zieht in die neue Rolle desselben Jahres. Individuelle Zielwerte bleiben nur für Ziele mit gleicher ID – sonst Rückfrage. Ist-Einträge bleiben vollständig gespeichert; Einträge zu Zielen außerhalb der Rolle zeigt die Mitarbeiterkarte als Hinweis, der Export „Alle Ist-Einträge“ führt sie mit „(frühere Rolle)“.
- **Rolle als Stammdatum, Abgleich mit STAFF.ritl:** STAFF-Feld „Rolle“ = KPI-Rollenbezeichnung (oder Kürzel). „Aus STAFF übernehmen …“ zeigt bei verknüpften Personen eine abweichende STAFF-Rolle mit Häkchen „Rolle aus STAFF übernehmen“ (ohne Häkchen ändert sich nichts); neue Personen bekommen die passende KPI-Rolle vorgewählt. Gibt es den STAFF-Rollentext in KPI nicht, erscheint nur ein Hinweis.
- Backup: Abschnitt **„Stand vor V1.1.1“** – der V1.1.0-Bestand (Mitarbeiter jahresübergreifend) lässt sich herunterladen oder wiederherstellen.
- Hinweis, wenn der Stand vor der Umstellung wegen vollem Speicher nicht gesichert werden konnte.
- Mitarbeiter: Kennzeichen **„Ausgeschieden“** je Zieljahr (Badge in der Liste).
- **Mehrere Zieljahre im selben Bestand** (I-057, Schritt 1): Oben im Header steht das Zieljahr (z. B. „2027 ▾“). Ein Klick öffnet die Liste der Jahre – alle Ansichten (Rollenziele, Mitarbeiter, Dashboard, Verlauf, Bonus/Merit, Werte-Dialoge, XLSX-Import und Export) beziehen sich auf das gewählte Jahr. Das gewählte Jahr bleibt beim nächsten Öffnen erhalten.
- **„Jahr hinzufügen“**: legt ein Jahr mit der Startvorlage (Rollen und Ziele, Basis 2026) an und ordnet auf Wunsch die Mitarbeiter mit Rolle und Teamleiter aus dem gewählten Jahr zu – so lässt sich z. B. 2026 nachträglich mit Ist-Werten füllen („Werte …“ oder „Ist-Werte importieren …“). „Jahr … löschen“ entfernt ein Jahr (nur wenn mehr als eines besteht). Kopieren aus dem Vorjahr, Referenzwert aus dem Vorjahres-Ist und Status je Jahr folgen in einem weiteren Schritt.
- Backup: Abschnitt **„Stand vor V1.1 (ein Zieljahr)“** – der Bestand vor der Umstellung wird beim ersten Start automatisch gesichert und lässt sich herunterladen oder wiederherstellen.
- MITARBEITER › **„Ist-Werte importieren …“**: Nachträge aus einer Excel-Datei (XLSX) – je Zeile Mitarbeiter, Ziel, Datum / Monat (JJJJ-MM-TT, TT.MM.JJJJ oder JJJJ-MM für einen Monatswert, auch Excel-Datumszellen) und Wert (Komma oder Punkt). **Vorschau** vor dem Übernehmen: neu, ersetzt (gleicher Tag/Monat, mit altem Wert), unverändert, ohne Wert und nicht zugeordnet mit Grund (Mitarbeiter nicht gefunden, Name mehrdeutig, Ziel nicht in der Rolle, Datum oder Wert nicht lesbar, doppelte Zeile). Erst „Übernehmen“ speichert; je Monat gilt weiter der letzte Eintrag. Im Dialog „Backup …“ zum Sichern vorher.
- Zuordnung über MA-ID bzw. Name (ohne Rücksicht auf Groß-/Kleinschreibung, Leerzeichen und Akzente; bei gleichnamigen Personen über die Spalte Rolle) und Ziel-ID bzw. Zieltitel.
- **„Vorlage herunterladen“**: XLSX mit einer Zeile je Mitarbeiter und Ziel (aktueller Monat des Zieljahrs, Wert leer).
- Ist-Werte je **Mitarbeiter und Ziel als Werte-Reihe**: Einträge als **Tageswert** (Datum) oder direkt als **Monatswert**. **Monatswert = immer der letzte Eintrag im Monat** (für alle Einheiten, keine Summe, kein Mittelwert); ein Monatswert zählt als Wert zum Monatsende.
- **Ist-Wert des Mitarbeiters = Wert des letzten Monats** mit Eintrag (nicht YTD); Rating gegen individuelles Ziel/Outstanding wie bisher.
- **„+ Werte heute“** (DASHBOARD, MITARBEITER, VERLAUF – am Handy als Blatt): Datum oder Monat wählen, nach Teamleiter und Rolle eingrenzen, je Mitarbeiter und Ziel den Wert eintippen, speichern.
- MITARBEITER: Feld **„Ist heute“** je Ziel (Eintrag mit heutigem Datum), Anzeige des aktuellen Ist-Werts mit Monat, Knopf **„Werte …“** mit Monatsraster des Zieljahrs und allen Einträgen (hinzufügen, löschen).
- DASHBOARD: Filter **Ziel** (zusätzlich zu Teamleiter, Rolle, Mitarbeiter) und Box **„Monatsverlauf“**: Balken Ø Zielerreichung je Monat, Linie Anteil Strong/Outstanding, Tabelle Monat × Person (ein Ziel gewählt: Werte in der Einheit, sonst Ø Erreichung) mit Summenzeile.
- Export (S-27): Monatsverlauf als Diagramm (PPTX), „Monatsverlauf · Ø je Monat“, „Monat × Person“ und „Alle Ist-Einträge“ als Tabellen (XLSX/PPTX).
- MITARBEITER › „Aus STAFF übernehmen …“: liest den Personalstand von STAFF.ritl im selben Browser. Personen suchen, nach Team filtern und auswählen; je Person **Rolle** (aktuelle Rolle in KPI) und **Teamleiter** ergänzen – Teamleiter vorbelegt aus STAFF „Berichtet an“ (sonst Teamleitung). Team und E-Mail kommen mit; „Rolle für neue Auswahl“ füllt die Rolle für mehrere Personen vor.
- Gleichnamige, von Hand angelegte Mitarbeiter werden verknüpft statt doppelt angelegt.
- Erneutes Übernehmen gleicht Name, Team, E-Mail und den Teamleiter-Vorschlag der verknüpften Mitarbeiter ab; von Hand geänderte Teamleiter, Ziele und individuelle Werte bleiben.
- Hinweis „nicht mehr in STAFF“ bei Mitarbeitern, die es in STAFF nicht mehr gibt (löschen nur von Hand); Kennzeichen „STAFF“ bei verknüpften Mitarbeitern.
- Mitarbeiter-Dialog: neue Felder Team und E-Mail (optional).
- Home-Bildschirm-App: deutlich nach unten ziehen lädt neu (Hinweis-Pille „Zum Aktualisieren ziehen“ / „Loslassen zum Aktualisieren“).
- Module als Ribbon: **DASHBOARD** (Filter Teamleiter · Rolle · Mitarbeiter, Kennzahlen, Tabelle Zielerreichung), **ROLLENZIELE** (alle Ziele der Rolle), **MITARBEITER** (individuelles Ziel, Outstanding und Ist-Wert je Ziel – leer gilt der Rollenwert), **BONUS**, **MERIT** (myContribution), **VERLAUF** (12 Monatswerte je Ziel, Balken mit Ziellinie) und **VORLAGEN** (Zielarten, „Für Rolle verwenden“).
- Startvorlage (Engineering, Basis 2026): alle 13 Zielarten und 10 Rollen mit Gewichtung des Prototyps.
- Ziel-Dialog mit Bereich, Vorlage, Dimension, KPI, Gewichtung, Einheit, Referenz, Zielwert (Strong 1.0), Outstanding (2.0), Ist-Wert, Bewertungsrichtung (höher/niedriger/qualitativ), Datenquelle (Text + Link), Verantwortlich, Zieldefinition und Maßnahmen.
- Bewertung Limited / Strong / Outstanding wie im Prototyp; Kachel „Gewichtung Rolle“ zeigt, ob die Summe 100 % ergibt.
- RIEMER-Design: Header RITL-UI 1.8, Hell/Dunkel, DE/EN, Bereichsfarben (a Übersicht/Rolle · b Ziele und Mitarbeiter · c Auswertung · d Vorlagen), klappbare Boxen mit „Alle auf/zu“, Dialoge mit Enter = Speichern und Esc = Abbrechen.
- Module im Link (`#dashboard`, `#rollenziele`, `#mitarbeiter`, `#bonus`, `#merit`, `#verlauf`, `#vorlagen`), Zurück im Browser bzw. in der App.
- Handy und Home-Bildschirm-App: Tab-Leiste unten (4 Module + „Mehr“), Fenster als Bottom-Sheet, eigenes App-Symbol, Fußzeile scrollt am Handy mit.
- Backup (ritl-bk) in drei Stufen: Datei `Backup_KPI-ritl.json`, OneDrive-/SharePoint-Ordner; Server-Abgleich standardmäßig aus (personenbezogene Daten). Daten-Export des Prototyps (`*_Daten.json`) lässt sich als Backup wiederherstellen.
- Export XLSX/PPTX (ritl-export): Zielerreichung (Dashboard), Rollen und Ziele aller Rollen, Jahresverlauf der Rolle.
- Startfehler: Der Prototyp brach beim Start ab (Knopf `#addEmployeeTop` fehlte) und zeigte weder Rollen noch Ziele.
- Zieljahr wählbar und „Ziele ins neue Jahr übernehmen“, Vorlagen und Rollen-Vorlagen editierbar, Gewichtungsprüfung mit Hinweis, Gesamtbewertung je Mitarbeiter.
- XLSX-Auswertung je Mitarbeiter und PDF/Druck der Zielvereinbarung.

**Geändert**
- Zielübersicht, Teamsumme: „x von n MA mit Ist“ steht jetzt in einem eigenen Textelement – damit greift die EN-Übersetzung („x of n employees with actual“).
- **Dashboard je Mitarbeiter:** „Ø Erreichung (gewichtet)“ zeigt „–“, wenn die Summe der Gewichte der Ziele mit Ist 0 ist (statt still ungewichtet zu rechnen).
- **Dashboard je Ziel, Summenziel:** Die Teamsumme zählt nur aktive Mitarbeiter (Ausgeschiedene sind aus n, Σ Ist und Σ indiv. Ziele raus); „nur Personen im Filter (n/alle)“ stimmt damit. Fehlen Ist-Werte, steht „x von n MA mit Ist“.
- Limited-Balken und Legende kontrastreicher (neues Token `--limited`, hell und dunkel).
- Verläufe: Tippen auf einen Punkt zeigt den Wert als Hinweis (auch auf Touch).
- Übersetzungen: neue Texte als EN-Vorlage (nicht eingespielt).
- Die Auswahl in „Je Ziel“/„Je Mitarbeiter“ wird nur beim Ändern gespeichert (Anzeigen allein ändert den gespeicherten Zustand nicht).
- Hilfe: Abschnitt „Dashboard je Mitarbeiter“. Übersetzungen: neue Texte als EN-Vorlage (nicht eingespielt).
- Aufteilen-Dialog: Knopf heißt jetzt **„Aufteilung übernehmen“** (eindeutig – „Übernehmen“ wurde im Englischen als „Import“ übersetzt, A-140).
- **€-Ziele werden auf Cent genau aufgeteilt** (2 Nachkommastellen statt ganzer Euro); €-Beträge mit Cent werden mit Cent angezeigt. Bei Rollenzielen mit Cent entsteht so keine Scheinabweichung mehr (A-140).
- **Individuelle Werte aus der Zeit vor V1.1.11** (ohne Markierung „aufgeteilt“/„von Hand“) gelten beim Aufteilen einmalig wie Handwerte: Sie bleiben fest, sind in der Vorschau als **„bisheriger Wert“** markiert, und **↺** ersetzt sie durch den berechneten Wert (A-140).
- Hilfe: Abschnitt „Dashboard je Ziel“.
- Neues Jahr aus Vorjahr: ohne „Individuelle Zielwerte mitnehmen“ wird auch die Aufteilung nicht übernommen (Zielart bleibt).
- Backup sichert Zielart, Aufteilung und Markierungen mit (Backup-Rundlauf geprüft).
- Übersetzungen: neue Texte als EN-Vorlage ergänzt (nicht eingespielt).
- VB-Nummer (Peter, 03.12.2026): Die Nummer eines **ausgeschiedenen** Mitarbeiters darf neu vergeben werden – Ausgeschiedene zählen bei der Eindeutigkeit nicht mehr mit (Dialog, „Aus STAFF übernehmen“). Ihre Nummer bleibt bei ihnen gespeichert. Ordnet der Ist-Werte-Import über eine VB-Nummer zu, die ein Ausgeschiedener und ein aktiver Mitarbeiter haben, gilt der aktive.
- VB-Nummer: Bestehende ungültige Nummern (z. B. „VB-1001“ aus der alten Excel-Vorlage) zeigt die Mitarbeiterkarte als Badge **„VB-Nr. ungültig“**. Speichern blockiert nur noch, wenn das Feld VB-Nummer selbst geändert wurde – andere Änderungen an der Person bleiben möglich.
- Aufgefüllt wird **nur im XLSX-Import** und nur bei einer Zahlenzelle mit 3 Stellen (601 → 0601, Hinweis „VB-Nummer aufgefüllt“ in der Importzeile). 1- und 2-stellige Werte sind ungültig. Beim Lesen von STAFF wird nicht mehr aufgefüllt (keine Dauer-Abweichung „0601“ ↔ „601“).
- „Aus STAFF übernehmen“: Eine VB-Nummer, die im Zieljahr schon eine andere Person hat, wird nicht übernommen, gezählt und gemeldet.
- **VB-Nummer = genau 4 Ziffern** (z. B. 9601, Peter 03.12.2026): Feld mit Zifferntastatur, höchstens 4 Zeichen; Speichern prüft das Format und lehnt eine im Zieljahr schon vergebene Nummer ab. Leer bleibt erlaubt.
- „Aus STAFF übernehmen“ übernimmt nur gültige VB-Nummern; aus Excel kommende Zahlen ohne führende Null werden ergänzt (601 → 0601). Der Ist-Werte-Import findet Personen auch über so eine Zahl.
- Bereits gespeicherte Nummern in anderem Format bleiben stehen und müssen beim nächsten Speichern korrigiert werden.
- Die Regel aus V1.1.5/V1.1.6 „nur das neueste Zieljahr ist bearbeitbar“ ist durch den Status ersetzt: offene Jahre (Planung, aktiv) sind bearbeitbar – auch ältere –, abgeschlossene nicht. **Umstieg:** Jahre ohne Status bekommen „aktiv“ (neuestes Jahr) bzw. „abgeschlossen“ (ältere Jahre) – es bleibt also zunächst alles wie in V1.1.6.
- Import Ist-Werte: „Jahr abgeschlossen – nicht übernommen“ gilt jetzt für Zeilen mit Datum in einem **abgeschlossenen** Jahr (statt „älter als das neueste“).
- **STAFF-Abgleich unverändert:** STAFF.ritl gleicht Rolle, Rolle Zusatz und VB-Nummer weiter nur mit dem **neuesten KPI-Zieljahr** ab (auch wenn es in Planung ist) – so kennt STAFF immer die aktuellste Zuordnung; in KPI lässt sich „Aus STAFF übernehmen“ in jedem offenen Jahr nutzen.
- Zieljahr-Dialog: „Jahr hinzufügen“ heißt jetzt „Jahr anlegen“, Vorschlag ist das Jahr nach dem neuesten.
- Backup sichert Status und Markierungen mit (Backup-Rundlauf mit zwei Jahren geprüft).
- **Ältere Zieljahre sind nur lesbar** (Peters Regel „nur das neueste Jahr ist bearbeitbar“): „Mitarbeiter ansehen“ statt „bearbeiten“ (alle Felder gesperrt, kein Speichern), kein „+ Mitarbeiter“, kein Löschen, keine individuellen Zielwerte und kein „Ist heute“ in den Karten, kein „Werte heute“, kein Eintragen oder Löschen unter „Werte …“, kein Ist-Werte-Import – jeweils mit Hinweis.
- Import Ist-Werte: Zeilen mit Datum in einem älteren Zieljahr melden „Jahr abgeschlossen – nicht übernommen“; eine doppelt vergebene VB-Nummer meldet „VB-Nummer mehrdeutig“.
- Übersetzungen: neue Meldungen als EN-Vorlage ergänzt.
- **Nur das neueste Zieljahr ist bearbeitbar** für Rollenwechsel und Abgleich (Peter, 03.12.2026): In älteren Zieljahren sind „Rolle“ in „Mitarbeiter bearbeiten“ und „Aus STAFF übernehmen“ (Rolle, Name, Team, E-Mail, VB-Nummer, Rolle Zusatz) gesperrt, mit Hinweis. Verglichen wird damit immer gegen das neueste Jahr. Ältere Jahre gelten als abgeschlossen, bis A-135 einen Status je Jahr bringt.
- **Rollenwechsel:** Hinweis im Dialog und Rückfrage vor dem Speichern nennen jetzt jeden individuellen Zielwert, der wegfällt (Ziel, indiv. Ziel, Outstanding), und sagen, dass die Ist-Einträge der bisherigen Ziele gespeichert bleiben, in diesem Zieljahr aber nicht mehr zählen. Gilt auch für den Wechsel über „Aus STAFF übernehmen“.
- Übersetzungen: Meldungen als ganze Sätze (mit Zahlen als Platzhalter) statt zusammengesetzter Teilstücke; EN-Vorlage neu abgeglichen.
- Exporte: Spalte VB-Nummer (Zielerreichung, Monat × Person, Ist-Einträge, Import-Vorlage), Rolle Zusatz bei Zielerreichung und Monat × Person.
- Exporte (Zielerreichung, Monat × Person, Ist-Einträge, Import-Vorlage): Spalten **Nachname** und **Vorname** statt „Mitarbeiter“.
- Import Ist-Werte: liest Spalten Nachname + Vorname; eine Spalte „Mitarbeiter“/„Name“ („Vorname Nachname“ oder „Nachname, Vorname“) geht weiter.
- „Aus STAFF übernehmen“ gleicht Vor- und Nachname getrennt ab. **Namen gehen nur von STAFF nach KPI** – STAFF bleibt dafür führend (Peter, 03.12.2026).
- Übersetzungen: neue Texte als EN-Vorlage vorbereitet.
- Wiederherstellen eines Backups (auch „Stand vor V1.1“) warnt jetzt klar: ersetzt **alle** Zieljahre.
- Mitarbeiter anlegen: Gibt es eine gleichnamige Person in einem anderen Jahr, fragt KPI nach, ob es dieselbe Person ist (gleiche ID) – sonst wird eine neue Person angelegt.
- **Mitarbeiter gelten je Jahr** (Entscheidung Peter, 03.12.2026): Jedes Zieljahr hat seine eigene Mitarbeiterliste mit Rolle, Teamleiter, individuellen Zielwerten und den Ist-Einträgen des Jahres. Personalveränderungen in einem Jahr wirken nicht auf andere (z. B. abgeschlossene) Jahre. Dieselbe Person behält in allen Jahren ihre ID; wird sie in einem weiteren Jahr mit gleichem Namen bzw. gleicher STAFF-Verknüpfung angelegt, wird die ID übernommen (ohne Ist-Einträge).
- Ist-Einträge liegen direkt im Jahr – ein Jahr ist damit in sich geschlossen.
- „Jahr hinzufügen“: Die Übernahme der Mitarbeiter (Rolle und Teamleiter, ohne Ist-Werte und ohne Ausgeschiedene) ist jetzt standardmäßig aus – das neue Jahr startet leer mit der Startvorlage.
- „Jahr löschen“ entfernt das Jahr mit seinen Mitarbeitern und Ist-Einträgen; andere Jahre bleiben unverändert.
- Datenmodell: Rollen, Ziele, Gewichte und Schwellen gelten je Jahr; Mitarbeiter und ihre datierten Ist-Einträge gelten jahresübergreifend (ein Eintrag gehört über sein Datum zum Jahr); Rolle, Teamleiter und individuelle Zielwerte je Mitarbeiter gelten je Jahr. Der bisherige Bestand wird beim ersten Start verlustfrei zum Jahr 2027 (bzw. dem bisherigen Zieljahr).
- Mitarbeiter löschen entfernt die Person nur aus dem gewählten Jahr, wenn sie auch in einem anderen Jahr geführt wird; eine Person mit gleichem Namen bzw. gleicher STAFF-Verknüpfung aus einem anderen Jahr wird beim Anlegen wiederverwendet (Ist-Einträge bleiben).
- XLSX-Import: Zeilen mit Datum in einem anderen angelegten Jahr werden mit Hinweis „gehört zum Zieljahr …“ nicht übernommen – dort importieren.
- Backup-Format 2 (alle Jahre); ältere KPI-Versionen melden „Sicherung ist neuer als diese App“ statt Daten falsch zu lesen. Backups bis V1.0.11 lassen sich weiter wiederherstellen.
- VERLAUF: „Alte Rollenwerte entfernen …“ ist immer sichtbar und bei Zielen ohne Altwerte ausgegraut (Entscheidung Peter, 03.12.2026).
- VERLAUF: Hinweis, wenn der Ist-Wert von Mitarbeitern aus einem Eintrag vor dem Zieljahr stammt (z. B. beim Umstieg übernommen) – er zählt als Ist, erscheint aber nicht im Jahresverlauf. MITARBEITER zeigt dazu „(vor Zieljahr …)“.
- Englische Texte für alle Neuerungen seit V1.0.5 (Übersetzungen eingespielt).
- Dashboard „Monatsverlauf“: Der Zielname in der Erklärzeile wird nicht mehr mitübersetzt (Vorbereitung der englischen Texte).
- Export „Alle Ist-Einträge“ ist zugleich das Importformat: Datum / Monat als JJJJ-MM-TT bzw. JJJJ-MM, zusätzlich Spalten MA-ID und Ziel-ID – exportieren, in Excel ergänzen, wieder importieren.
- „Alte Rollenwerte entfernen …“ (VERLAUF) öffnet einen eigenen Dialog mit Knopf **„Backup …“** (öffnet das Backup, danach geht es im Dialog weiter); erst „Entfernen“ löscht die Altwerte des Ziels. Die Altwerte selbst bleiben wie bisher als „Rolle (alt)“ sichtbar (Entscheidung Peter, 03.12.2026).
- Qualitative Ziele (0–1–2) zählen nicht mehr in den Ø Zielerreichung, nur im Rating und im Anteil Strong/Outstanding. Die Anleitung erklärt das.
- Ø Zielerreichung im Dashboard wird nur über Zeilen mit Ist-Wert gebildet.
- „Werte …“ markiert je Monat den Eintrag, der gilt („gilt für Mmm JJJJ“), spätere Tageswerte unter einem Monatswert als „überholt“.
- **VERLAUF** je Rolle wird aus den Mitarbeitern **berechnet** (je Monat Ø aller Personen mit Eintrag, Anzahl und Ø Erreichung) und nicht mehr bei der Rolle gepflegt. Ist-Wert und Rating eines Rollenziels kommen aus den Mitarbeitern (Ø ihrer Ist-Werte), solange noch keine Mitarbeiterwerte erfasst sind gilt weiter der bei der Rolle gepflegte Ist-Wert.
- Umstieg: der bisherige Ist-Wert je Mitarbeiter und Ziel wird beim ersten Öffnen ein Eintrag mit dem Datum des Umstiegs – kein Wert geht verloren. Bisherige Monatswerte der Rolle bleiben als **„Rolle (alt)“** sichtbar (grau, nur in Monaten ohne Mitarbeiterwerte) und im Export; „Alte Rollenwerte entfernen …“ löscht sie je Ziel.
- Dashboard-Filter in vier Spalten (Handy: zwei).
- Header am Handy in einer Zeile (RITL-UI 1.9): Name und Version links, Toolbox-Kachel und „⋯“ rechts. „⋯“ öffnet ein Blatt mit Export, Backup, Anleitung, Sprache, Hell/Dunkel, Anmelden und Kontakt.
- Ohne STAFF-Daten im Browser erklärt der Dialog, dass Mitarbeiter wie bisher mit „+ Mitarbeiter“ angelegt werden.
- Am Handy bleibt der Header fest oben; die Seite federt beim Überscrollen nicht mehr nach.

**Behoben**
- Team ohne jedes Ist zeigte die Bewertung „Limited“ (farbig) statt „–“.
- Reaktivieren (Häkchen „Ausgeschieden“ entfernt): Ist die gespeicherte VB-Nummer inzwischen an eine aktive Person vergeben, meldet KPI das und speichert nicht – statt die Nummer still doppelt zu vergeben.
- Umstellung von V1.1.0: Personen ohne Rollenzuordnung gingen samt Ist-Einträgen verloren – sie kommen jetzt mit allen Einträgen in die Rolle „Ohne Rolle (aus V1.1.0)“ des letzten Zieljahrs (Hinweis beim Start).
- Übersetzungen: alle neuen Texte (auch Rückfragen und Meldungen) als EN-Vorlage vorbereitet.
- Ungültige Kalenderdaten (z. B. 30.02. oder 31.04.) werden beim Import und bei der Eingabe als „Datum/Monat nicht lesbar“ abgewiesen; solche Einträge aus älteren Ständen fallen beim Laden weg. Schaltjahre (29.02.2028) bleiben gültig.
- ROLLENZIELE, BONUS, MERIT: Fortschrittsbalken und Ø Zielerreichung der Rolle beachten die Bewertungsrichtung (bei „Niedriger ist besser“ wächst der Balken mit besserem, also kleinerem Wert). Qualitative Ziele zählen nicht mehr im Ø Zielerreichung der Rolle (Kachel jetzt „Ist / Ziel, ohne qualitative“).
- Zielerreichung beachtet die Bewertungsrichtung: bei „Niedriger ist besser“ gilt Ziel / Wert (Wert 0 = 200 %). Balkenfarbe im Monatsverlauf, Ø Erreichung und Anteil Strong/Outstanding passen damit zusammen.
- Ohne Ist-Eintrag gilt ein Ziel nicht mehr als erfüllt (vorher war „Niedriger ist besser“ ohne Wert fälschlich Outstanding).
- Neu angelegte Mitarbeiter werden vollständig gespeichert – nach dem Neuladen bzw. Wiederherstellen eines Backups gilt der Stand nicht mehr fälschlich als „geändert“ (kein unnötiger Konfliktdialog beim Abgleich mit dem Ordner).
- Einheit eines Ziels wird beim Wiederherstellen eines Backups bzw. Imports auf die erlaubten Werte begrenzt und sicher angezeigt.

## V1.1.15 · 04.12.2026 · DEV
**Geändert**
- Zielübersicht, Teamsumme: „x von n MA mit Ist“ steht jetzt in einem eigenen Textelement – damit greift die EN-Übersetzung („x of n employees with actual“).

**Behoben**
- Team ohne jedes Ist zeigte die Bewertung „Limited“ (farbig) statt „–“.

## V1.1.14 · 04.12.2026 · DEV
**Geändert**
- **Dashboard je Mitarbeiter:** „Ø Erreichung (gewichtet)“ zeigt „–“, wenn die Summe der Gewichte der Ziele mit Ist 0 ist (statt still ungewichtet zu rechnen).
- **Dashboard je Ziel, Summenziel:** Die Teamsumme zählt nur aktive Mitarbeiter (Ausgeschiedene sind aus n, Σ Ist und Σ indiv. Ziele raus); „nur Personen im Filter (n/alle)“ stimmt damit. Fehlen Ist-Werte, steht „x von n MA mit Ist“.
- Limited-Balken und Legende kontrastreicher (neues Token `--limited`, hell und dunkel).
- Verläufe: Tippen auf einen Punkt zeigt den Wert als Hinweis (auch auf Touch).
- Übersetzungen: neue Texte als EN-Vorlage (nicht eingespielt).

## V1.1.13 · 04.12.2026 · DEV
**Neu**
- **Dashboard „Je Mitarbeiter · alle Ziele“** (I-058 ③, neue Box 05 im DASHBOARD): eine Person wählen (Filter Jahr, Teamleiter und Rolle gelten). Je Ziel ein **Balken mit der Erreichung in %** des eigenen Ziels (100 % = Strong; Marke = eigenes Outstanding; qualitative Ziele: Ist 1 = 100 %, 2 = 200 %), Farbe = Rating, daneben Ist / Ziel und Gewicht.
- **Gewichtete Gesamtbewertung**: Σ Gewicht × Punkte / Σ Gewicht mit Limited 0 · Strong 1 · Outstanding 2 (Ziele ohne Ist zählen als Limited), dazu **gewichtete Ø Erreichung** (Ziele mit Ist, ohne qualitative), Anzahl Strong/Outstanding und Summe der Gewichte.
- **Kleiner Monatsverlauf je Ziel** (nebeneinander, Linie mit Ziel- und Outstanding-Linie).
- **Export** am Panel und im Gesamt-Export: **XLSX** (je Ziel Gewicht, Ist, indiv. Ziel/Outstanding, Erreichung, Rating, Punkte, Monatswerte, Zeile „Gesamt (gewichtet)“) und **PPTX** (Balken als Folienformen mit Gesamtbewertung im Untertitel, kleine Verläufe je Ziel, 9 je Folie).
- Abgeschlossene Zieljahre: beide Dashboard-Ansichten lesbar, Export erlaubt.

**Geändert**
- Die Auswahl in „Je Ziel“/„Je Mitarbeiter“ wird nur beim Ändern gespeichert (Anzeigen allein ändert den gespeicherten Zustand nicht).
- Hilfe: Abschnitt „Dashboard je Mitarbeiter“. Übersetzungen: neue Texte als EN-Vorlage (nicht eingespielt).

## V1.1.12 · 04.12.2026 · DEV
**Neu**
- **Dashboard „Je Ziel · alle Mitarbeiter“** (I-058 ②, neue Box 04 im DASHBOARD): ein Ziel wählen (gleichnamige Ziele mehrerer Rollen zusammen; es gelten die Filter Jahr, Teamleiter und Rolle). Je Person ein **Balken mit dem Ist** (letzter Monat) gegen das **eigene Ziel** (gestrichelte Marke, aus der Aufteilung bzw. dem Rollenziel) und **Outstanding** (punktierte Marke), Farbe = Rating (Outstanding/Strong/Limited), daneben Ist, Erreichung in % und Zielwert. Sortiert nach Erreichung.
- **Summenziele (€, Anzahl):** zusätzlich je Rolle **Σ Team gegen das Rollenziel** (Σ Ist der Personen mit Wert, Σ der individuellen Ziele, Hinweis „nur Personen im Filter“, wenn der Teamleiter-Filter einen Teil der Rolle zeigt).
- **Monatsverlauf je Mitarbeiter** als Linien (Erreichung in % des eigenen Ziels, qualitative Ziele mit Wert 0–2): höchstens **8 Personen farbig** (beste Erreichung), alle weiteren **grau** im Hintergrund. „Hervorheben im Verlauf“ oder ein Klick auf einen Namen in der Legende zeigt eine Person allein.
- **Export** am Panel und im Gesamt-Export: **XLSX** (je Person Ist, indiv. Ziel und Outstanding, Erreichung, Rating, Monatswerte; Zeilen „Σ Team“) und **PPTX** (Balken als Folienformen, je Folie bis 16 Personen; Teamsumme; Verlauf als Bild mit Legende).

**Geändert**
- Aufteilen-Dialog: Knopf heißt jetzt **„Aufteilung übernehmen“** (eindeutig – „Übernehmen“ wurde im Englischen als „Import“ übersetzt, A-140).
- **€-Ziele werden auf Cent genau aufgeteilt** (2 Nachkommastellen statt ganzer Euro); €-Beträge mit Cent werden mit Cent angezeigt. Bei Rollenzielen mit Cent entsteht so keine Scheinabweichung mehr (A-140).
- **Individuelle Werte aus der Zeit vor V1.1.11** (ohne Markierung „aufgeteilt“/„von Hand“) gelten beim Aufteilen einmalig wie Handwerte: Sie bleiben fest, sind in der Vorschau als **„bisheriger Wert“** markiert, und **↺** ersetzt sie durch den berechneten Wert (A-140).
- Hilfe: Abschnitt „Dashboard je Ziel“.

## V1.1.11 · 03.12.2026 · DEV
**Neu**
- **Rollenziel auf Mitarbeiter aufteilen** (I-058 ①, Knopf „Aufteilen …“ an jedem Rollenziel, nicht bei qualitativen Zielen): Vorschau je Person mit **Indiv. Ziel** und **Outstanding**, „Übernehmen“ schreibt die Werte in die individuellen Zielwerte.
- **Zielart:** **Summenziel** (Vorgabe bei € und Anzahl) – die Summe der Mitarbeiter soll das Rollenziel ergeben; **Einzelziel** (z. B. %, Quoten) – jede Person bekommt ihren eigenen Wert.
- **Verteilung:** **nach Anteil** (Vorgabe; beim Summenziel aus der **FTE in STAFF.ritl** vorbelegt, sonst 100 %), **gleich verteilt** oder **von Hand**. Outstanding wird mit demselben Anteil verteilt; beim Summenziel wird so gerundet, dass die Summe genau stimmt (€ ganze Euro, Anzahl eine Nachkommastelle).
- **Summenprüfung** an der Zielkarte: Zielart, Art der Aufteilung, Σ Mitarbeiter und **Abweichung** zum Rollenziel (Anzeige, keine Sperre – Übernehmen ist auch mit Abweichung möglich).
- **Von Hand gesetzte Werte** (in der Vorschau oder in MITARBEITER) sind markiert („von Hand“, sonst „aufgeteilt“) und bleiben beim Neu-Aufteilen fest; beim Summenziel wird nur der Rest verteilt. ↺ rechnet einen Wert wieder.
- **Rollenziel geändert** → Rückfrage „Aufteilung neu rechnen?“ und Hinweis „Rollenziel geändert – neu aufteilen?“ mit Knopf an der Zielkarte.
- Ausgeschiedene Mitarbeiter werden nicht verteilt und zählen nicht in der Summe. Abgeschlossene Jahre: kein Aufteilen.

**Geändert**
- Neues Jahr aus Vorjahr: ohne „Individuelle Zielwerte mitnehmen“ wird auch die Aufteilung nicht übernommen (Zielart bleibt).
- Backup sichert Zielart, Aufteilung und Markierungen mit (Backup-Rundlauf geprüft).
- Übersetzungen: neue Texte als EN-Vorlage ergänzt (nicht eingespielt).

**Behoben**
- Reaktivieren (Häkchen „Ausgeschieden“ entfernt): Ist die gespeicherte VB-Nummer inzwischen an eine aktive Person vergeben, meldet KPI das und speichert nicht – statt die Nummer still doppelt zu vergeben.

## V1.1.10 · 03.12.2026 · DEV
**Geändert**
- VB-Nummer (Peter, 03.12.2026): Die Nummer eines **ausgeschiedenen** Mitarbeiters darf neu vergeben werden – Ausgeschiedene zählen bei der Eindeutigkeit nicht mehr mit (Dialog, „Aus STAFF übernehmen“). Ihre Nummer bleibt bei ihnen gespeichert. Ordnet der Ist-Werte-Import über eine VB-Nummer zu, die ein Ausgeschiedener und ein aktiver Mitarbeiter haben, gilt der aktive.

## V1.1.9 · 03.12.2026 · DEV
**Geändert**
- VB-Nummer: Bestehende ungültige Nummern (z. B. „VB-1001“ aus der alten Excel-Vorlage) zeigt die Mitarbeiterkarte als Badge **„VB-Nr. ungültig“**. Speichern blockiert nur noch, wenn das Feld VB-Nummer selbst geändert wurde – andere Änderungen an der Person bleiben möglich.
- Aufgefüllt wird **nur im XLSX-Import** und nur bei einer Zahlenzelle mit 3 Stellen (601 → 0601, Hinweis „VB-Nummer aufgefüllt“ in der Importzeile). 1- und 2-stellige Werte sind ungültig. Beim Lesen von STAFF wird nicht mehr aufgefüllt (keine Dauer-Abweichung „0601“ ↔ „601“).
- „Aus STAFF übernehmen“: Eine VB-Nummer, die im Zieljahr schon eine andere Person hat, wird nicht übernommen, gezählt und gemeldet.

## V1.1.8 · 03.12.2026 · DEV
**Geändert**
- **VB-Nummer = genau 4 Ziffern** (z. B. 9601, Peter 03.12.2026): Feld mit Zifferntastatur, höchstens 4 Zeichen; Speichern prüft das Format und lehnt eine im Zieljahr schon vergebene Nummer ab. Leer bleibt erlaubt.
- „Aus STAFF übernehmen“ übernimmt nur gültige VB-Nummern; aus Excel kommende Zahlen ohne führende Null werden ergänzt (601 → 0601). Der Ist-Werte-Import findet Personen auch über so eine Zahl.
- Bereits gespeicherte Nummern in anderem Format bleiben stehen und müssen beim nächsten Speichern korrigiert werden.

## V1.1.7 · 03.12.2026 · DEV
**Neu**
- **Neues Jahr aus Vorjahr anlegen** (I-057 ②, Zieljahr-Dialog): „Inhalt“ = **Kopie aus** einem bestehenden Jahr (Vorschlag: das letzte Jahr davor) oder **Startvorlage** (Basis 2026). Die Kopie ist eine tiefe Kopie mit Rollen, Zielen (gleiche Ziel-ID wie im Vorjahr), Gewichten und Schwellen – Änderungen wirken nicht auf das Vorjahr.
- **Referenzwert automatisch** aus dem Vorjahres-Ist: je Ziel der Ist-Wert des Quelljahrs wie in ROLLENZIELE (je Person der letzte Monat mit Eintrag, Ø der Personen; ohne Personenwerte der Ist-Wert der Rolle; ganz ohne Ist bleibt der Referenzwert und die Meldung nennt die Zahl). Ist-Wert der Rolle und alte Rollen-Monatswerte starten im neuen Jahr leer.
- **„Zielwert prüfen“**: Alle Ziele des neuen Jahres sind markiert (Badge in der Zielkarte, Hinweis mit Zahl über den Zielen, Zahl in der Jahresliste), bis sie mit **„Bestätigen“**, „Alle bestätigen“ oder Speichern im Ziel-Dialog bestätigt sind.
- **Mitarbeiter übernehmen** (Häkchen, Standard an): Vor-/Nachname, Rolle, Teamleiter, Stammdaten und **gleiche Personen-ID** – ohne ausgeschiedene und **ohne Ist-Werte**; **individuelle Zielwerte nur auf Wunsch** (eigenes Häkchen).
- **Status je Jahr: Planung · aktiv · abgeschlossen** – Auswahl im Zieljahr-Dialog, Anzeige in der Jahresliste, im Header (Schloss bei „abgeschlossen“) und in der Ribbon-Zeile. Ein neues Jahr startet in **Planung**.
- **Abgeschlossen = nur lesbar in allen Ansichten und Dialogen**: Rollen und Ziele (Dialoge „ansehen“, Felder gesperrt, kein Speichern/Löschen, kein „+ Ziel“/„+ Rolle“, kein Ist-Wert der Rolle, kein „Bestätigen“), Mitarbeiter, individuelle Zielwerte, Ist-Werte (Heute, Werte …, Import), „Aus STAFF übernehmen“, alte Rollenwerte entfernen, **Jahr löschen**. Hinweisleiste oben mit **„Entsperren …“** (Rückfrage); Abschließen fragt ebenfalls nach.

**Geändert**
- Die Regel aus V1.1.5/V1.1.6 „nur das neueste Zieljahr ist bearbeitbar“ ist durch den Status ersetzt: offene Jahre (Planung, aktiv) sind bearbeitbar – auch ältere –, abgeschlossene nicht. **Umstieg:** Jahre ohne Status bekommen „aktiv“ (neuestes Jahr) bzw. „abgeschlossen“ (ältere Jahre) – es bleibt also zunächst alles wie in V1.1.6.
- Import Ist-Werte: „Jahr abgeschlossen – nicht übernommen“ gilt jetzt für Zeilen mit Datum in einem **abgeschlossenen** Jahr (statt „älter als das neueste“).
- **STAFF-Abgleich unverändert:** STAFF.ritl gleicht Rolle, Rolle Zusatz und VB-Nummer weiter nur mit dem **neuesten KPI-Zieljahr** ab (auch wenn es in Planung ist) – so kennt STAFF immer die aktuellste Zuordnung; in KPI lässt sich „Aus STAFF übernehmen“ in jedem offenen Jahr nutzen.
- Zieljahr-Dialog: „Jahr hinzufügen“ heißt jetzt „Jahr anlegen“, Vorschlag ist das Jahr nach dem neuesten.
- Backup sichert Status und Markierungen mit (Backup-Rundlauf mit zwei Jahren geprüft).
- Übersetzungen: neue Texte als EN-Vorlage ergänzt (nicht eingespielt).

## V1.1.6 · 03.12.2026 · DEV
**Geändert**
- **Ältere Zieljahre sind nur lesbar** (Peters Regel „nur das neueste Jahr ist bearbeitbar“): „Mitarbeiter ansehen“ statt „bearbeiten“ (alle Felder gesperrt, kein Speichern), kein „+ Mitarbeiter“, kein Löschen, keine individuellen Zielwerte und kein „Ist heute“ in den Karten, kein „Werte heute“, kein Eintragen oder Löschen unter „Werte …“, kein Ist-Werte-Import – jeweils mit Hinweis.
- Import Ist-Werte: Zeilen mit Datum in einem älteren Zieljahr melden „Jahr abgeschlossen – nicht übernommen“; eine doppelt vergebene VB-Nummer meldet „VB-Nummer mehrdeutig“.
- Übersetzungen: neue Meldungen als EN-Vorlage ergänzt.

## V1.1.5 · 03.12.2026 · DEV
**Geändert**
- **Nur das neueste Zieljahr ist bearbeitbar** für Rollenwechsel und Abgleich (Peter, 03.12.2026): In älteren Zieljahren sind „Rolle“ in „Mitarbeiter bearbeiten“ und „Aus STAFF übernehmen“ (Rolle, Name, Team, E-Mail, VB-Nummer, Rolle Zusatz) gesperrt, mit Hinweis. Verglichen wird damit immer gegen das neueste Jahr. Ältere Jahre gelten als abgeschlossen, bis A-135 einen Status je Jahr bringt.
- **Rollenwechsel:** Hinweis im Dialog und Rückfrage vor dem Speichern nennen jetzt jeden individuellen Zielwert, der wegfällt (Ziel, indiv. Ziel, Outstanding), und sagen, dass die Ist-Einträge der bisherigen Ziele gespeichert bleiben, in diesem Zieljahr aber nicht mehr zählen. Gilt auch für den Wechsel über „Aus STAFF übernehmen“.
- Übersetzungen: Meldungen als ganze Sätze (mit Zahlen als Platzhalter) statt zusammengesetzter Teilstücke; EN-Vorlage neu abgeglichen.

**Neu**
- **Sicherung vor dem Namens-Split:** Wer von einer Fassung vor V1.1.3 kommt, bekommt den Bestand vor dem Aufteilen der Namen automatisch gesichert – im Backup-Dialog unter **„Stand vor V1.1.3“** (herunterladen oder wiederherstellen). Wer V1.1.3/V1.1.4 schon geöffnet hat, hat die Namen bereits aufgeteilt; dort hilft nur ein älteres Backup.

## V1.1.4 · 03.12.2026 · DEV
**Neu**
- Mitarbeiter-Stammdaten: Felder **VB-Nummer** und **Rolle Zusatz** (z. B. Region, Schwerpunkt) in „Mitarbeiter anlegen/bearbeiten“, in der Mitarbeiterkarte angezeigt.
- Austausch mit STAFF.ritl: „Aus STAFF übernehmen“ gleicht VB-Nummer und Rolle Zusatz ab, wenn STAFF einen Wert hat (leere STAFF-Felder löschen in KPI nichts); STAFF übernimmt umgekehrt die KPI-Werte per Klick.
- Import Ist-Werte: Spalte **VB-Nummer** ordnet Personen zu (nach MA-ID, vor dem Namen).

**Geändert**
- Exporte: Spalte VB-Nummer (Zielerreichung, Monat × Person, Ist-Einträge, Import-Vorlage), Rolle Zusatz bei Zielerreichung und Monat × Person.

## V1.1.3 · 03.12.2026 · DEV
**Neu**
- **Vorname und Nachname** getrennt wie in STAFF.ritl (Dialog „Mitarbeiter anlegen/bearbeiten“, Liste nach Nachname sortiert, auch Filter „Mitarbeiter“ und „Werte heute“). Bestehende Namen werden beim Start automatisch aufgeteilt – je Zieljahr, Personen-ID unverändert: „Nachname, Vorname“ wird erkannt, sonst wie STAFF am letzten Leerzeichen (letztes Wort = Nachname). **Mehrteilige Nachnamen** (z. B. „van der Berg“) landen dabei teils im Vornamen – bitte in „Mitarbeiter bearbeiten“ prüfen. Sicherung des Stands davor ab V1.1.5.
- **Rolle in „Mitarbeiter bearbeiten“ änderbar** (Rollen des gewählten Zieljahrs): Die Person zieht in die neue Rolle desselben Jahres. Individuelle Zielwerte bleiben nur für Ziele mit gleicher ID – sonst Rückfrage. Ist-Einträge bleiben vollständig gespeichert; Einträge zu Zielen außerhalb der Rolle zeigt die Mitarbeiterkarte als Hinweis, der Export „Alle Ist-Einträge“ führt sie mit „(frühere Rolle)“.
- **Rolle als Stammdatum, Abgleich mit STAFF.ritl:** STAFF-Feld „Rolle“ = KPI-Rollenbezeichnung (oder Kürzel). „Aus STAFF übernehmen …“ zeigt bei verknüpften Personen eine abweichende STAFF-Rolle mit Häkchen „Rolle aus STAFF übernehmen“ (ohne Häkchen ändert sich nichts); neue Personen bekommen die passende KPI-Rolle vorgewählt. Gibt es den STAFF-Rollentext in KPI nicht, erscheint nur ein Hinweis.

**Geändert**
- Exporte (Zielerreichung, Monat × Person, Ist-Einträge, Import-Vorlage): Spalten **Nachname** und **Vorname** statt „Mitarbeiter“.
- Import Ist-Werte: liest Spalten Nachname + Vorname; eine Spalte „Mitarbeiter“/„Name“ („Vorname Nachname“ oder „Nachname, Vorname“) geht weiter.
- „Aus STAFF übernehmen“ gleicht Vor- und Nachname getrennt ab. **Namen gehen nur von STAFF nach KPI** – STAFF bleibt dafür führend (Peter, 03.12.2026).
- Übersetzungen: neue Texte als EN-Vorlage vorbereitet.

## V1.1.2 · 03.12.2026 · DEV
**Behoben**
- Umstellung von V1.1.0: Personen ohne Rollenzuordnung gingen samt Ist-Einträgen verloren – sie kommen jetzt mit allen Einträgen in die Rolle „Ohne Rolle (aus V1.1.0)“ des letzten Zieljahrs (Hinweis beim Start).
- Übersetzungen: alle neuen Texte (auch Rückfragen und Meldungen) als EN-Vorlage vorbereitet.

**Neu**
- Backup: Abschnitt **„Stand vor V1.1.1“** – der V1.1.0-Bestand (Mitarbeiter jahresübergreifend) lässt sich herunterladen oder wiederherstellen.
- Hinweis, wenn der Stand vor der Umstellung wegen vollem Speicher nicht gesichert werden konnte.

**Geändert**
- Wiederherstellen eines Backups (auch „Stand vor V1.1“) warnt jetzt klar: ersetzt **alle** Zieljahre.
- Mitarbeiter anlegen: Gibt es eine gleichnamige Person in einem anderen Jahr, fragt KPI nach, ob es dieselbe Person ist (gleiche ID) – sonst wird eine neue Person angelegt.

## V1.1.1 · 03.12.2026 · DEV
**Geändert**
- **Mitarbeiter gelten je Jahr** (Entscheidung Peter, 03.12.2026): Jedes Zieljahr hat seine eigene Mitarbeiterliste mit Rolle, Teamleiter, individuellen Zielwerten und den Ist-Einträgen des Jahres. Personalveränderungen in einem Jahr wirken nicht auf andere (z. B. abgeschlossene) Jahre. Dieselbe Person behält in allen Jahren ihre ID; wird sie in einem weiteren Jahr mit gleichem Namen bzw. gleicher STAFF-Verknüpfung angelegt, wird die ID übernommen (ohne Ist-Einträge).
- Ist-Einträge liegen direkt im Jahr – ein Jahr ist damit in sich geschlossen.
- „Jahr hinzufügen“: Die Übernahme der Mitarbeiter (Rolle und Teamleiter, ohne Ist-Werte und ohne Ausgeschiedene) ist jetzt standardmäßig aus – das neue Jahr startet leer mit der Startvorlage.
- „Jahr löschen“ entfernt das Jahr mit seinen Mitarbeitern und Ist-Einträgen; andere Jahre bleiben unverändert.

**Neu**
- Mitarbeiter: Kennzeichen **„Ausgeschieden“** je Zieljahr (Badge in der Liste).

**Migration**
- Bestände von V1.1.0 (DEV) werden auf Mitarbeiter je Jahr umgestellt: Ist-Einträge kommen in das Jahr ihres Datums (bzw. in das Jahr der Person, in dem es das Ziel gibt) – verlustfrei; der Stand vorher wird zusätzlich gesichert. Bestände bis V1.0.11 werden wie in V1.1.0 zum bisherigen Zieljahr (2027).

## V1.1.0 · 03.12.2026 · DEV
**Neu**
- **Mehrere Zieljahre im selben Bestand** (I-057, Schritt 1): Oben im Header steht das Zieljahr (z. B. „2027 ▾“). Ein Klick öffnet die Liste der Jahre – alle Ansichten (Rollenziele, Mitarbeiter, Dashboard, Verlauf, Bonus/Merit, Werte-Dialoge, XLSX-Import und Export) beziehen sich auf das gewählte Jahr. Das gewählte Jahr bleibt beim nächsten Öffnen erhalten.
- **„Jahr hinzufügen“**: legt ein Jahr mit der Startvorlage (Rollen und Ziele, Basis 2026) an und ordnet auf Wunsch die Mitarbeiter mit Rolle und Teamleiter aus dem gewählten Jahr zu – so lässt sich z. B. 2026 nachträglich mit Ist-Werten füllen („Werte …“ oder „Ist-Werte importieren …“). „Jahr … löschen“ entfernt ein Jahr (nur wenn mehr als eines besteht). Kopieren aus dem Vorjahr, Referenzwert aus dem Vorjahres-Ist und Status je Jahr folgen in einem weiteren Schritt.
- Backup: Abschnitt **„Stand vor V1.1 (ein Zieljahr)“** – der Bestand vor der Umstellung wird beim ersten Start automatisch gesichert und lässt sich herunterladen oder wiederherstellen.

**Geändert**
- Datenmodell: Rollen, Ziele, Gewichte und Schwellen gelten je Jahr; Mitarbeiter und ihre datierten Ist-Einträge gelten jahresübergreifend (ein Eintrag gehört über sein Datum zum Jahr); Rolle, Teamleiter und individuelle Zielwerte je Mitarbeiter gelten je Jahr. Der bisherige Bestand wird beim ersten Start verlustfrei zum Jahr 2027 (bzw. dem bisherigen Zieljahr).
- Mitarbeiter löschen entfernt die Person nur aus dem gewählten Jahr, wenn sie auch in einem anderen Jahr geführt wird; eine Person mit gleichem Namen bzw. gleicher STAFF-Verknüpfung aus einem anderen Jahr wird beim Anlegen wiederverwendet (Ist-Einträge bleiben).
- XLSX-Import: Zeilen mit Datum in einem anderen angelegten Jahr werden mit Hinweis „gehört zum Zieljahr …“ nicht übernommen – dort importieren.
- Backup-Format 2 (alle Jahre); ältere KPI-Versionen melden „Sicherung ist neuer als diese App“ statt Daten falsch zu lesen. Backups bis V1.0.11 lassen sich weiter wiederherstellen.

## V1.0.11 · 03.12.2026 · DEV
**Geändert**
- VERLAUF: „Alte Rollenwerte entfernen …“ ist immer sichtbar und bei Zielen ohne Altwerte ausgegraut (Entscheidung Peter, 03.12.2026).
- VERLAUF: Hinweis, wenn der Ist-Wert von Mitarbeitern aus einem Eintrag vor dem Zieljahr stammt (z. B. beim Umstieg übernommen) – er zählt als Ist, erscheint aber nicht im Jahresverlauf. MITARBEITER zeigt dazu „(vor Zieljahr …)“.
- Englische Texte für alle Neuerungen seit V1.0.5 (Übersetzungen eingespielt).

## V1.0.10 · 03.12.2026 · DEV
**Behoben**
- Ungültige Kalenderdaten (z. B. 30.02. oder 31.04.) werden beim Import und bei der Eingabe als „Datum/Monat nicht lesbar“ abgewiesen; solche Einträge aus älteren Ständen fallen beim Laden weg. Schaltjahre (29.02.2028) bleiben gültig.

**Geändert**
- Dashboard „Monatsverlauf“: Der Zielname in der Erklärzeile wird nicht mehr mitübersetzt (Vorbereitung der englischen Texte).

## V1.0.9 · 03.12.2026 · DEV
**Neu**
- MITARBEITER › **„Ist-Werte importieren …“**: Nachträge aus einer Excel-Datei (XLSX) – je Zeile Mitarbeiter, Ziel, Datum / Monat (JJJJ-MM-TT, TT.MM.JJJJ oder JJJJ-MM für einen Monatswert, auch Excel-Datumszellen) und Wert (Komma oder Punkt). **Vorschau** vor dem Übernehmen: neu, ersetzt (gleicher Tag/Monat, mit altem Wert), unverändert, ohne Wert und nicht zugeordnet mit Grund (Mitarbeiter nicht gefunden, Name mehrdeutig, Ziel nicht in der Rolle, Datum oder Wert nicht lesbar, doppelte Zeile). Erst „Übernehmen“ speichert; je Monat gilt weiter der letzte Eintrag. Im Dialog „Backup …“ zum Sichern vorher.
- Zuordnung über MA-ID bzw. Name (ohne Rücksicht auf Groß-/Kleinschreibung, Leerzeichen und Akzente; bei gleichnamigen Personen über die Spalte Rolle) und Ziel-ID bzw. Zieltitel.
- **„Vorlage herunterladen“**: XLSX mit einer Zeile je Mitarbeiter und Ziel (aktueller Monat des Zieljahrs, Wert leer).

**Geändert**
- Export „Alle Ist-Einträge“ ist zugleich das Importformat: Datum / Monat als JJJJ-MM-TT bzw. JJJJ-MM, zusätzlich Spalten MA-ID und Ziel-ID – exportieren, in Excel ergänzen, wieder importieren.

## V1.0.8 · 03.12.2026 · DEV
**Geändert**
- „Alte Rollenwerte entfernen …“ (VERLAUF) öffnet einen eigenen Dialog mit Knopf **„Backup …“** (öffnet das Backup, danach geht es im Dialog weiter); erst „Entfernen“ löscht die Altwerte des Ziels. Die Altwerte selbst bleiben wie bisher als „Rolle (alt)“ sichtbar (Entscheidung Peter, 03.12.2026).

## V1.0.7 · 03.12.2026 · DEV
**Behoben**
- ROLLENZIELE, BONUS, MERIT: Fortschrittsbalken und Ø Zielerreichung der Rolle beachten die Bewertungsrichtung (bei „Niedriger ist besser“ wächst der Balken mit besserem, also kleinerem Wert). Qualitative Ziele zählen nicht mehr im Ø Zielerreichung der Rolle (Kachel jetzt „Ist / Ziel, ohne qualitative“).

## V1.0.6 · 03.12.2026 · DEV
Nachbesserung nach der Prüfung von V1.0.5 (A-128).

**Behoben**
- Zielerreichung beachtet die Bewertungsrichtung: bei „Niedriger ist besser“ gilt Ziel / Wert (Wert 0 = 200 %). Balkenfarbe im Monatsverlauf, Ø Erreichung und Anteil Strong/Outstanding passen damit zusammen.
- Ohne Ist-Eintrag gilt ein Ziel nicht mehr als erfüllt (vorher war „Niedriger ist besser“ ohne Wert fälschlich Outstanding).

**Geändert**
- Qualitative Ziele (0–1–2) zählen nicht mehr in den Ø Zielerreichung, nur im Rating und im Anteil Strong/Outstanding. Die Anleitung erklärt das.
- Ø Zielerreichung im Dashboard wird nur über Zeilen mit Ist-Wert gebildet.
- „Werte …“ markiert je Monat den Eintrag, der gilt („gilt für Mmm JJJJ“), spätere Tageswerte unter einem Monatswert als „überholt“.

## V1.0.5 · 03.12.2026 · DEV
Zielerreichung je Mitarbeiter pro Monat/Tag und Monatsverlauf im Dashboard (Idee I-055, A-128). Alles lokal, kein Server.

**Neu**
- Ist-Werte je **Mitarbeiter und Ziel als Werte-Reihe**: Einträge als **Tageswert** (Datum) oder direkt als **Monatswert**. **Monatswert = immer der letzte Eintrag im Monat** (für alle Einheiten, keine Summe, kein Mittelwert); ein Monatswert zählt als Wert zum Monatsende.
- **Ist-Wert des Mitarbeiters = Wert des letzten Monats** mit Eintrag (nicht YTD); Rating gegen individuelles Ziel/Outstanding wie bisher.
- **„+ Werte heute“** (DASHBOARD, MITARBEITER, VERLAUF – am Handy als Blatt): Datum oder Monat wählen, nach Teamleiter und Rolle eingrenzen, je Mitarbeiter und Ziel den Wert eintippen, speichern.
- MITARBEITER: Feld **„Ist heute“** je Ziel (Eintrag mit heutigem Datum), Anzeige des aktuellen Ist-Werts mit Monat, Knopf **„Werte …“** mit Monatsraster des Zieljahrs und allen Einträgen (hinzufügen, löschen).
- DASHBOARD: Filter **Ziel** (zusätzlich zu Teamleiter, Rolle, Mitarbeiter) und Box **„Monatsverlauf“**: Balken Ø Zielerreichung je Monat, Linie Anteil Strong/Outstanding, Tabelle Monat × Person (ein Ziel gewählt: Werte in der Einheit, sonst Ø Erreichung) mit Summenzeile.
- Export (S-27): Monatsverlauf als Diagramm (PPTX), „Monatsverlauf · Ø je Monat“, „Monat × Person“ und „Alle Ist-Einträge“ als Tabellen (XLSX/PPTX).

**Geändert**
- **VERLAUF** je Rolle wird aus den Mitarbeitern **berechnet** (je Monat Ø aller Personen mit Eintrag, Anzahl und Ø Erreichung) und nicht mehr bei der Rolle gepflegt. Ist-Wert und Rating eines Rollenziels kommen aus den Mitarbeitern (Ø ihrer Ist-Werte), solange noch keine Mitarbeiterwerte erfasst sind gilt weiter der bei der Rolle gepflegte Ist-Wert.
- Umstieg: der bisherige Ist-Wert je Mitarbeiter und Ziel wird beim ersten Öffnen ein Eintrag mit dem Datum des Umstiegs – kein Wert geht verloren. Bisherige Monatswerte der Rolle bleiben als **„Rolle (alt)“** sichtbar (grau, nur in Monaten ohne Mitarbeiterwerte) und im Export; „Alte Rollenwerte entfernen …“ löscht sie je Ziel.
- Dashboard-Filter in vier Spalten (Handy: zwei).

## V1.0.4 · 03.12.2026 · DEV
**Behoben**
- Neu angelegte Mitarbeiter werden vollständig gespeichert – nach dem Neuladen bzw. Wiederherstellen eines Backups gilt der Stand nicht mehr fälschlich als „geändert“ (kein unnötiger Konfliktdialog beim Abgleich mit dem Ordner).

## V1.0.3 · 03.12.2026 · DEV
**Geändert**
- Header am Handy in einer Zeile (RITL-UI 1.9): Name und Version links, Toolbox-Kachel und „⋯“ rechts. „⋯“ öffnet ein Blatt mit Export, Backup, Anleitung, Sprache, Hell/Dunkel, Anmelden und Kontakt.

## V1.0.2 · 03.12.2026 · DEV
Gemeinsamer Personalstand mit STAFF.ritl (Idee I-053, Schnitt ①, A-120). STAFF bleibt führend, KPI liest nur – alles lokal, kein Server.

**Neu**
- MITARBEITER › „Aus STAFF übernehmen …“: liest den Personalstand von STAFF.ritl im selben Browser. Personen suchen, nach Team filtern und auswählen; je Person **Rolle** (aktuelle Rolle in KPI) und **Teamleiter** ergänzen – Teamleiter vorbelegt aus STAFF „Berichtet an“ (sonst Teamleitung). Team und E-Mail kommen mit; „Rolle für neue Auswahl“ füllt die Rolle für mehrere Personen vor.
- Gleichnamige, von Hand angelegte Mitarbeiter werden verknüpft statt doppelt angelegt.
- Erneutes Übernehmen gleicht Name, Team, E-Mail und den Teamleiter-Vorschlag der verknüpften Mitarbeiter ab; von Hand geänderte Teamleiter, Ziele und individuelle Werte bleiben.
- Hinweis „nicht mehr in STAFF“ bei Mitarbeitern, die es in STAFF nicht mehr gibt (löschen nur von Hand); Kennzeichen „STAFF“ bei verknüpften Mitarbeitern.
- Mitarbeiter-Dialog: neue Felder Team und E-Mail (optional).

**Geändert**
- Ohne STAFF-Daten im Browser erklärt der Dialog, dass Mitarbeiter wie bisher mit „+ Mitarbeiter“ angelegt werden.

## V1.0.1 · 03.12.2026 · DEV
Nachbesserung nach der Abnahme (A-118), Stand MUSTER.ritl V3.10.13 mobil.

**Neu**
- Home-Bildschirm-App: deutlich nach unten ziehen lädt neu (Hinweis-Pille „Zum Aktualisieren ziehen“ / „Loslassen zum Aktualisieren“).

**Geändert**
- Am Handy bleibt der Header fest oben; die Seite federt beim Überscrollen nicht mehr nach.

**Behoben**
- Einheit eines Ziels wird beim Wiederherstellen eines Backups bzw. Imports auf die erlaubten Werte begrenzt und sicher angezeigt.

## V1.0.0 · 02.12.2026 · DEV
Neues Tool aus Peters Prototyp „Engineering Ziele 2027 V1.0“ (Idee I-051, Schnitt ①), aufgebaut nach MUSTER.ritl.

**Neu**
- Module als Ribbon: **DASHBOARD** (Filter Teamleiter · Rolle · Mitarbeiter, Kennzahlen, Tabelle Zielerreichung), **ROLLENZIELE** (alle Ziele der Rolle), **MITARBEITER** (individuelles Ziel, Outstanding und Ist-Wert je Ziel – leer gilt der Rollenwert), **BONUS**, **MERIT** (myContribution), **VERLAUF** (12 Monatswerte je Ziel, Balken mit Ziellinie) und **VORLAGEN** (Zielarten, „Für Rolle verwenden“).
- Startvorlage (Engineering, Basis 2026): alle 13 Zielarten und 10 Rollen mit Gewichtung des Prototyps.
- Ziel-Dialog mit Bereich, Vorlage, Dimension, KPI, Gewichtung, Einheit, Referenz, Zielwert (Strong 1.0), Outstanding (2.0), Ist-Wert, Bewertungsrichtung (höher/niedriger/qualitativ), Datenquelle (Text + Link), Verantwortlich, Zieldefinition und Maßnahmen.
- Bewertung Limited / Strong / Outstanding wie im Prototyp; Kachel „Gewichtung Rolle“ zeigt, ob die Summe 100 % ergibt.
- RIEMER-Design: Header RITL-UI 1.8, Hell/Dunkel, DE/EN, Bereichsfarben (a Übersicht/Rolle · b Ziele und Mitarbeiter · c Auswertung · d Vorlagen), klappbare Boxen mit „Alle auf/zu“, Dialoge mit Enter = Speichern und Esc = Abbrechen.
- Module im Link (`#dashboard`, `#rollenziele`, `#mitarbeiter`, `#bonus`, `#merit`, `#verlauf`, `#vorlagen`), Zurück im Browser bzw. in der App.
- Handy und Home-Bildschirm-App: Tab-Leiste unten (4 Module + „Mehr“), Fenster als Bottom-Sheet, eigenes App-Symbol, Fußzeile scrollt am Handy mit.
- Backup (ritl-bk) in drei Stufen: Datei `Backup_KPI-ritl.json`, OneDrive-/SharePoint-Ordner; Server-Abgleich standardmäßig aus (personenbezogene Daten). Daten-Export des Prototyps (`*_Daten.json`) lässt sich als Backup wiederherstellen.
- Export XLSX/PPTX (ritl-export): Zielerreichung (Dashboard), Rollen und Ziele aller Rollen, Jahresverlauf der Rolle.

**Behoben (gegenüber dem Prototyp)**
- Startfehler: Der Prototyp brach beim Start ab (Knopf `#addEmployeeTop` fehlte) und zeigte weder Rollen noch Ziele.

**Noch nicht enthalten (Schritt ② und ③)**
- Zieljahr wählbar und „Ziele ins neue Jahr übernehmen“, Vorlagen und Rollen-Vorlagen editierbar, Gewichtungsprüfung mit Hinweis, Gesamtbewertung je Mitarbeiter.
- XLSX-Auswertung je Mitarbeiter und PDF/Druck der Zielvereinbarung.
