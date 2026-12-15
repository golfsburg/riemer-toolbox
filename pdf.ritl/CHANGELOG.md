# CHANGELOG – PDF.ritl (RIEMER Tools)

PDF-Dokumente aus Lesezeichen-Abschnitten und Einzelseiten zusammenstellen – mit verlinktem Inhaltsverzeichnis · #ritl_pdf
Neueste Version oben. Versionen ≤ V1.3 nachträglich rekonstruiert (aus `tool_versions` und Entwicklungsverlauf).

## V2.5.1 · 15.12.2026 · DEV
**Geändert**
- Dev-Folgeversion nach der Freigabe-Fassung V2.5 (Stabil): Inhalt wie V2.5, nur Versionsnummer – Ausgangspunkt für die weitere Entwicklung.

## V2.5 · 15.12.2026 · STABLE
Freigabe-Fassung aus DEV V2.4.6 – fasst die DEV-Versionen V2.4.1 bis V2.4.6 seit Stabil V2.4 zusammen (Details in den Einträgen darunter).

**Neu**
- **Link-Merkliste (A-213):** PDF.ritl merkt sich in diesem Browser jeden erfolgreich geladenen Online-Link mit Dateiname, Größe, Seitenzahl und Datum (höchstens 200 Einträge, Schlüssel `ritl-pdf-links`). Auch Links aus geöffneten Projekten und über „Link hinterlegen …“ kommen hinein.
- Beim Öffnen eines Projekts ohne gespeicherten Link ordnet PDF.ritl den Link über Dateiname (und Größe) bzw. Größe aus der Merkliste zu – die Datei steht dann gleich unter „**Online-PDFs nachladen (n)**“ mit dem Hinweis „Link aus der Merkliste“, ohne Eintippen. „Link angeben …“ und „Link hinterlegen …“ schlagen passende Merklisten-Einträge vor.
- Ansehen und leeren unter 03 Ausgabe › Projektdatei › „Link-Merkliste (n)“. Die Merkliste gehört zu den Einstellungen und wird mit dem **Backup** (Stufe Einstellungen) gesichert und beim Wiederherstellen zusammengeführt – so kennt auch ein zweites Gerät die Links.
- Hilfe ergänzt.
- **Projektdatei: Quelldateien mitspeichern oder nur Verweise (A-213):** Unter 03 Ausgabe › Projektdatei wählst du, ob die Quell-PDFs in der `.pdf.ritl`-Datei stecken (Standard wie bisher, mit Anzeige der Größe) oder **nur Verweise** gespeichert werden – Dateiname und, bei Online-PDFs, der Link. Beim Öffnen ohne eingebettete Datei werden Online-PDFs automatisch über ihren Link neu geladen; lokale Dateien sucht PDF.ritl im verbundenen Ordner, sonst steht „Auswahl wartet auf … Datei(en)“ mit „Dateien nachladen“ – danach ist die Zusammenstellung vollständig wiederhergestellt. Der Link eines Online-PDFs wird jetzt auch beim Mitspeichern im Projekt vermerkt.
- **Storyboard:** Jedes Abschnitts-Inhaltsverzeichnis erscheint als eigene Karte mit Vorschaubild vor seinem Abschnitt (wie in AGENDA.ritl), mit Seitenzahl.
- **Online-PDFs über Link (A-213):** In der Bibliothek „Online-PDF über Link …“ – je Zeile ein Link; auch mit Strg+V einfügen (außerhalb von Feldern) oder einen Link auf das Tool ziehen. Jedes PDF wird direkt vom Browser geladen und wie eine geöffnete Datei übernommen (auch in der Projektdatei). Tracking-Anhänge wie `_gl`, `_ga`, `_gcl_au`, `_fplc`, `utm_…`, `gclid`, `fbclid` werden entfernt, `http` wird zu `https`. Fortschritt in MB und ein klarer Fehler je Link (nicht erreichbar bzw. Server erlaubt keinen direkten Abruf, kein PDF, Webseite statt PDF, zu groß über 300 MB, doppelt oder schon geladen). Nichts läuft über RIEMER-Server.
- **Inhaltsverzeichnis vor jedem Abschnitt (wie die Abschnitts-Agenda in AGENDA.ritl):** Neuer Schalter unter 03 Ausgabe › Inhaltsverzeichnis. Jeder Abschnitt beginnt mit einer Übersichtsseite: Nummer-Symbol, Abschnittstitel, „Abschnitt n von N · x Seiten“ und klickbare Einträge mit Seitenzahl – die Unterpunkte (Lesezeichen unterhalb der Abschnittsebene) bzw., wenn es keine gibt, jede Seite des Abschnitts. Lange Listen gehen auf mehrere Seiten.
- Navigation dazu: Das Inhalt-Symbol (Balken) auf jeder Seite führt zum Inhaltsverzeichnis des eigenen Abschnitts, das Haus-Symbol auf der Übersichtsseite zurück zum Inhaltsverzeichnis. Einträge des Inhaltsverzeichnisses und die Lesezeichen springen auf die Übersichtsseite des Abschnitts.
- Storyboard zählt die Übersichtsseiten mit und zeigt je Abschnitt eine Vorschau („≡ Übersicht“). Hell und dunkel.

**Geändert**
- **Online-PDFs beim Öffnen per Klick nachladen (A-213):** Ein Projekt, das mit „nur Verweise“ gespeichert wurde, lädt Online-PDFs nicht mehr still im Hintergrund. In der Bibliothek steht unter „Auswahl wartet auf … Datei(en)“ jedes fehlende Online-PDF als Link-Eintrag (Klick lädt dieses eine) und der Knopf **„Online-PDFs nachladen (n)“** (lädt alle). Es öffnet sich der Link-Dialog mit Fortschritt in MB und Fehler je Link; die Dateien bekommen wieder ihren gespeicherten Namen, die Zusammenstellung wird danach automatisch wiederhergestellt. Lokale Dateien sind als „lokal“ markiert und kommen wie bisher über den verbundenen Ordner bzw. „Dateien nachladen“.
- Hinweise unter 03 Ausgabe › Projektdatei, Meldung beim Öffnen und Hilfe angepasst.
- **Abschnitts-Agenda wie in AGENDA.ritl DECK (A-213):** Der Schalter heißt jetzt „Abschnitts-Agenda vor jedem Abschnitt“. Vor jedem Abschnitt steht das Inhaltsverzeichnis mit **allen** Abschnitten, der jetzt folgende ist farbig hervorgehoben (Fläche und Randstrich in der Akzentfarbe), die übrigen sind gedämpft (graue Nummer, normale Schrift). Alle Einträge sind verlinkt und springen auf die Abschnitts-Agenda des jeweiligen Abschnitts. Bei vielen Abschnitten erscheint – wie in DECK – die Seite des Inhaltsverzeichnisses, auf der der Abschnitt steht. Die Liste der Unterpunkte bzw. Seiten je Abschnitt (V2.4.1/V2.4.2) entfällt.
- Symbole wie in DECK: Balken-Symbol auf jeder Seite → Abschnitts-Agenda des eigenen Abschnitts, Haus auf der Abschnitts-Agenda → Inhaltsverzeichnis.
- Storyboard-Karten zeigen die Abschnitts-Agenda; Seitenzahlen im Inhaltsverzeichnis-Vorschaubild berücksichtigen die Zwischenseiten. Hilfe angepasst.
- Hilfe zur Projektdatei ergänzt.
- Hilfe um Online-PDFs und Abschnitts-Inhaltsverzeichnisse ergänzt.

**Behoben**
- **Online-PDFs wurden beim Öffnen als „lokal“ gezeigt (A-213):** Den Link eines Online-PDFs speichert PDF.ritl erst ab V2.4.2 im Projekt. Wurden die Online-PDFs mit V2.4.1 geladen und gespeichert und das Projekt danach auf „nur Verweise“ umgestellt, fehlte der Link – beim Öffnen gab es dann keinen Nachlade-Knopf.
- **Retten beim Öffnen:** Jede fehlende Datei ohne gespeicherten Link hat jetzt „**Link angeben …**“. Der Link-Dialog öffnet sich für genau diese Datei; die Datei wird geladen, bekommt ihren gespeicherten Namen und die Auswahl wird wiederhergestellt. Bei Hilti-Namen wie `5967075-original.pdf` ist der Link als Vorschlag eingetragen (`https://assets.hilti.com/api/public/content/5967075-original`, bitte prüfen).
- **Vorbeugen:** Unter 03 Ausgabe › Projektdatei listet „nur Verweise“ alle geladenen PDFs **ohne Link** mit „**Link hinterlegen …**“. Der Link wird geprüft (die Datei am Link muss gleich groß sein) und dann mit dem Projekt gespeichert, ohne das PDF doppelt zu laden.
- Geprüft: Der Link bleibt erhalten beim Speichern und Öffnen (ritl-doc), beim Umbenennen, beim Mitspeichern und späteren Umstellen auf „nur Verweise“ und in der minifizierten Fassung.
- **Abschnitts-Inhaltsverzeichnis – Symbole fehlten:** Haus-Symbol (→ Inhaltsverzeichnis) und Balken-Symbol (→ Inhaltsverzeichnis des Abschnitts) hingen am Schalter „◀ Inhalt-Knopf auf jeder Seite“; war er aus, fehlten sie. Jetzt gehören die Symbole fest zum Abschnitts-Inhaltsverzeichnis; unter „Seiten“ steht dazu eine Erklärung, die Position bleibt wählbar.
- Hinweis bei fehlenden Dateien nennt jetzt die Dateinamen und den Weg „Dateien nachladen“.

## V2.4.6 · 15.12.2026 · DEV
**Neu**
- **Link-Merkliste (A-213):** PDF.ritl merkt sich in diesem Browser jeden erfolgreich geladenen Online-Link mit Dateiname, Größe, Seitenzahl und Datum (höchstens 200 Einträge, Schlüssel `ritl-pdf-links`). Auch Links aus geöffneten Projekten und über „Link hinterlegen …“ kommen hinein.
- Beim Öffnen eines Projekts ohne gespeicherten Link ordnet PDF.ritl den Link über Dateiname (und Größe) bzw. Größe aus der Merkliste zu – die Datei steht dann gleich unter „**Online-PDFs nachladen (n)**“ mit dem Hinweis „Link aus der Merkliste“, ohne Eintippen. „Link angeben …“ und „Link hinterlegen …“ schlagen passende Merklisten-Einträge vor.
- Ansehen und leeren unter 03 Ausgabe › Projektdatei › „Link-Merkliste (n)“. Die Merkliste gehört zu den Einstellungen und wird mit dem **Backup** (Stufe Einstellungen) gesichert und beim Wiederherstellen zusammengeführt – so kennt auch ein zweites Gerät die Links.
- Hilfe ergänzt.

## V2.4.5 · 15.12.2026 · DEV
**Behoben**
- **Online-PDFs wurden beim Öffnen als „lokal“ gezeigt (A-213):** Den Link eines Online-PDFs speichert PDF.ritl erst ab V2.4.2 im Projekt. Wurden die Online-PDFs mit V2.4.1 geladen und gespeichert und das Projekt danach auf „nur Verweise“ umgestellt, fehlte der Link – beim Öffnen gab es dann keinen Nachlade-Knopf.
- **Retten beim Öffnen:** Jede fehlende Datei ohne gespeicherten Link hat jetzt „**Link angeben …**“. Der Link-Dialog öffnet sich für genau diese Datei; die Datei wird geladen, bekommt ihren gespeicherten Namen und die Auswahl wird wiederhergestellt. Bei Hilti-Namen wie `5967075-original.pdf` ist der Link als Vorschlag eingetragen (`https://assets.hilti.com/api/public/content/5967075-original`, bitte prüfen).
- **Vorbeugen:** Unter 03 Ausgabe › Projektdatei listet „nur Verweise“ alle geladenen PDFs **ohne Link** mit „**Link hinterlegen …**“. Der Link wird geprüft (die Datei am Link muss gleich groß sein) und dann mit dem Projekt gespeichert, ohne das PDF doppelt zu laden.
- Geprüft: Der Link bleibt erhalten beim Speichern und Öffnen (ritl-doc), beim Umbenennen, beim Mitspeichern und späteren Umstellen auf „nur Verweise“ und in der minifizierten Fassung.

## V2.4.4 · 15.12.2026 · DEV
**Geändert**
- **Online-PDFs beim Öffnen per Klick nachladen (A-213):** Ein Projekt, das mit „nur Verweise“ gespeichert wurde, lädt Online-PDFs nicht mehr still im Hintergrund. In der Bibliothek steht unter „Auswahl wartet auf … Datei(en)“ jedes fehlende Online-PDF als Link-Eintrag (Klick lädt dieses eine) und der Knopf **„Online-PDFs nachladen (n)“** (lädt alle). Es öffnet sich der Link-Dialog mit Fortschritt in MB und Fehler je Link; die Dateien bekommen wieder ihren gespeicherten Namen, die Zusammenstellung wird danach automatisch wiederhergestellt. Lokale Dateien sind als „lokal“ markiert und kommen wie bisher über den verbundenen Ordner bzw. „Dateien nachladen“.
- Hinweise unter 03 Ausgabe › Projektdatei, Meldung beim Öffnen und Hilfe angepasst.

## V2.4.3 · 15.12.2026 · DEV
**Geändert**
- **Abschnitts-Agenda wie in AGENDA.ritl DECK (A-213):** Der Schalter heißt jetzt „Abschnitts-Agenda vor jedem Abschnitt“. Vor jedem Abschnitt steht das Inhaltsverzeichnis mit **allen** Abschnitten, der jetzt folgende ist farbig hervorgehoben (Fläche und Randstrich in der Akzentfarbe), die übrigen sind gedämpft (graue Nummer, normale Schrift). Alle Einträge sind verlinkt und springen auf die Abschnitts-Agenda des jeweiligen Abschnitts. Bei vielen Abschnitten erscheint – wie in DECK – die Seite des Inhaltsverzeichnisses, auf der der Abschnitt steht. Die Liste der Unterpunkte bzw. Seiten je Abschnitt (V2.4.1/V2.4.2) entfällt.
- Symbole wie in DECK: Balken-Symbol auf jeder Seite → Abschnitts-Agenda des eigenen Abschnitts, Haus auf der Abschnitts-Agenda → Inhaltsverzeichnis.
- Storyboard-Karten zeigen die Abschnitts-Agenda; Seitenzahlen im Inhaltsverzeichnis-Vorschaubild berücksichtigen die Zwischenseiten. Hilfe angepasst.

## V2.4.2 · 15.12.2026 · DEV
**Neu**
- **Projektdatei: Quelldateien mitspeichern oder nur Verweise (A-213):** Unter 03 Ausgabe › Projektdatei wählst du, ob die Quell-PDFs in der `.pdf.ritl`-Datei stecken (Standard wie bisher, mit Anzeige der Größe) oder **nur Verweise** gespeichert werden – Dateiname und, bei Online-PDFs, der Link. Beim Öffnen ohne eingebettete Datei werden Online-PDFs automatisch über ihren Link neu geladen; lokale Dateien sucht PDF.ritl im verbundenen Ordner, sonst steht „Auswahl wartet auf … Datei(en)“ mit „Dateien nachladen“ – danach ist die Zusammenstellung vollständig wiederhergestellt. Der Link eines Online-PDFs wird jetzt auch beim Mitspeichern im Projekt vermerkt.
- **Storyboard:** Jedes Abschnitts-Inhaltsverzeichnis erscheint als eigene Karte mit Vorschaubild vor seinem Abschnitt (wie in AGENDA.ritl), mit Seitenzahl.

**Behoben**
- **Abschnitts-Inhaltsverzeichnis – Symbole fehlten:** Haus-Symbol (→ Inhaltsverzeichnis) und Balken-Symbol (→ Inhaltsverzeichnis des Abschnitts) hingen am Schalter „◀ Inhalt-Knopf auf jeder Seite“; war er aus, fehlten sie. Jetzt gehören die Symbole fest zum Abschnitts-Inhaltsverzeichnis; unter „Seiten“ steht dazu eine Erklärung, die Position bleibt wählbar.
- Hinweis bei fehlenden Dateien nennt jetzt die Dateinamen und den Weg „Dateien nachladen“.

**Geändert**
- Hilfe zur Projektdatei ergänzt.

## V2.4.1 · 15.12.2026 · DEV
**Neu**
- **Online-PDFs über Link (A-213):** In der Bibliothek „Online-PDF über Link …“ – je Zeile ein Link; auch mit Strg+V einfügen (außerhalb von Feldern) oder einen Link auf das Tool ziehen. Jedes PDF wird direkt vom Browser geladen und wie eine geöffnete Datei übernommen (auch in der Projektdatei). Tracking-Anhänge wie `_gl`, `_ga`, `_gcl_au`, `_fplc`, `utm_…`, `gclid`, `fbclid` werden entfernt, `http` wird zu `https`. Fortschritt in MB und ein klarer Fehler je Link (nicht erreichbar bzw. Server erlaubt keinen direkten Abruf, kein PDF, Webseite statt PDF, zu groß über 300 MB, doppelt oder schon geladen). Nichts läuft über RIEMER-Server.
- **Inhaltsverzeichnis vor jedem Abschnitt (wie die Abschnitts-Agenda in AGENDA.ritl):** Neuer Schalter unter 03 Ausgabe › Inhaltsverzeichnis. Jeder Abschnitt beginnt mit einer Übersichtsseite: Nummer-Symbol, Abschnittstitel, „Abschnitt n von N · x Seiten“ und klickbare Einträge mit Seitenzahl – die Unterpunkte (Lesezeichen unterhalb der Abschnittsebene) bzw., wenn es keine gibt, jede Seite des Abschnitts. Lange Listen gehen auf mehrere Seiten.
- Navigation dazu: Das Inhalt-Symbol (Balken) auf jeder Seite führt zum Inhaltsverzeichnis des eigenen Abschnitts, das Haus-Symbol auf der Übersichtsseite zurück zum Inhaltsverzeichnis. Einträge des Inhaltsverzeichnisses und die Lesezeichen springen auf die Übersichtsseite des Abschnitts.
- Storyboard zählt die Übersichtsseiten mit und zeigt je Abschnitt eine Vorschau („≡ Übersicht“). Hell und dunkel.

**Geändert**
- Hilfe um Online-PDFs und Abschnitts-Inhaltsverzeichnisse ergänzt.

## V2.4 · 15.12.2026 · BETA
Freigabe-Fassung aus DEV V2.3.2 – fasst die DEV-Versionen V2.3.1 bis V2.3.2 seit Beta V2.3 zusammen (Details in den Einträgen darunter).

**Geändert**
- Baustein ritl-doc 1.3 → 1.4.2 (Regel S-35), Projekt-Adapter mit eigener Leer-Prüfung (`istLeer`).
- **Härtung der Datei-Bausteine (R-30, A-180):** ritl-doc 1.3 – keine unbehandelte Promise-Rejection mehr, eine abgewiesene Datei (z. B. neueres Dateiformat) wird gemeldet, und der Zwischenspeicher bleibt erhalten, wenn das Wiederherstellen misslingt. ritl-bk 2.16 – Texte im Backup-Dialog werden vollständig maskiert (auch `'`), die Stand-Nummer im Konfliktdialog ebenso. Am Verhalten ändert sich sonst nichts.
- Baut auf V2.2.2 (DEV) auf und enthält damit alle Neuerungen seit der Beta V2.3 (= V2.1.3): Export XLSX/PPTX, Enter/Esc in Dialogen, kompaktes Ribbon, Bereichsfarben.

**Behoben**
- **Esc im Startdialog löscht keinen Stand mehr (R-32, A-200):** Liegt im Tool noch ein Stand ohne Projektdatei, geht es nach Esc im Startdialog „PDF – Projekt“ damit weiter – als ungespeichertes Projekt („• Neues Projekt“), nichts wird geleert. Nur ein leeres Tool startet ein neues Projekt ohne Rückfrage. **Neu** und **Öffnen …** fragen bei so einem Stand vorher nach.
- Als Stand zählen PDFs, Abschnitte, Startfolie, Planvergleich, Deckblatt-Werte oder geänderte Ausgabe-Optionen; Kennungen und Zeitstempel nicht.

## V2.3.2 · 15.12.2026 · DEV
**Behoben**
- **Esc im Startdialog löscht keinen Stand mehr (R-32, A-200):** Liegt im Tool noch ein Stand ohne Projektdatei, geht es nach Esc im Startdialog „PDF – Projekt“ damit weiter – als ungespeichertes Projekt („• Neues Projekt“), nichts wird geleert. Nur ein leeres Tool startet ein neues Projekt ohne Rückfrage. **Neu** und **Öffnen …** fragen bei so einem Stand vorher nach.
- Als Stand zählen PDFs, Abschnitte, Startfolie, Planvergleich, Deckblatt-Werte oder geänderte Ausgabe-Optionen; Kennungen und Zeitstempel nicht.

**Geändert**
- Baustein ritl-doc 1.3 → 1.4.2 (Regel S-35), Projekt-Adapter mit eigener Leer-Prüfung (`istLeer`).

## V2.3.1 · 14.12.2026 · DEV
**Geändert**
- **Härtung der Datei-Bausteine (R-30, A-180):** ritl-doc 1.3 – keine unbehandelte Promise-Rejection mehr, eine abgewiesene Datei (z. B. neueres Dateiformat) wird gemeldet, und der Zwischenspeicher bleibt erhalten, wenn das Wiederherstellen misslingt. ritl-bk 2.16 – Texte im Backup-Dialog werden vollständig maskiert (auch `'`), die Stand-Nummer im Konfliktdialog ebenso. Am Verhalten ändert sich sonst nichts.
- Baut auf V2.2.2 (DEV) auf und enthält damit alle Neuerungen seit der Beta V2.3 (= V2.1.3): Export XLSX/PPTX, Enter/Esc in Dialogen, kompaktes Ribbon, Bereichsfarben.

## V2.3 · 02.12.2026 · BETA
**Geändert**
- Freigabe-Fassung, entspricht V2.1.3 (DEV) – nur umbenannt, Inhalt unverändert. (V2.2 war als V2.2.0 schon vergeben.)

## V2.2.2 · 27.11.2026 · DEV
**Neu**
- **Export (S-27, R-23):** Neuer Knopf **Export** im Header (öffnet den Gesamt-Export mit Auswahl, die Auswahl bleibt erhalten und steckt im Backup). Tabellen als **XLSX und PPTX**: Bibliothek (Dateien und Abschnitte), Storyboard, Planstände und Planseiten (Zuordnung und Deckung je Version). Die **Vergleichsansicht** (aktueller Ausschnitt) lässt sich als PPTX-Folie exportieren. Je Box ein kleiner XLSX/PPTX-Knopf im Kopf. Zahlen sind nie `NaN` oder `null`. Baustein ritl-export 1.0.1 (JSZip 3.10.1 war schon eingebettet).
- **Bereichsfarben (S-28, R-24):** Jede Box trägt die Farbe ihrer Funktion, hell und dunkel mit ausreichendem Kontrast.

**Geändert**
- **Bereichsfarben – Zuordnung:** Zone a (Blau): Übersicht · Bibliothek (DECK), Versionen (COMPARE) · Zone b (Laubgrün): Arbeiten · Storyboard (DECK), Planseiten (COMPARE) · Zone c (Bernstein): Auswertung/Ausgabe · Ausgabe (DECK), Vergleichsansicht (COMPARE) · Zone d (Violett): Einstellungen (COMPARE).
- **Enter/Esc in Dialogen (S-25, R-21):** Ein zentraler Handler regelt alle Dialoge: Esc schließt genau eine Ebene, Enter löst den Hauptknopf aus (Favoriten: „Aktuellen Stand speichern“, Deckblatt-Vorlage: „Speichern & verwenden“, Ausrichten & Maske: „Fertig“), Info-Dialoge (Anleitung, Vorschau, Auswahl) schließen mit Enter. Beim Öffnen steht der Fokus im Dialog. Umbenennen eines Favoriten: Enter übernimmt, Esc bricht ab.
- **Ribbon (S-26, R-22):** Das Modul-Ribbon ist jetzt nur noch ca. 45 px hoch und zeigt nie eine Bildlaufleiste (Verlaufskante bei Überlauf, sichtbarer Fokus-Ring, mobil mindestens 40 px je Reiter).
- Bausteine aktualisiert: RITL-UI 1.7, ritl-bk 2.14, ritl-export 1.0.1.

## V2.2.1 · 25.11.2026 · DEV
**Behoben**
- **Neu:** Ein neues Projekt startet jetzt mit den Standard-Ausgabe-Optionen (Titel, Farbe, Seitenstempel …) und erbt sie nicht mehr vom vorherigen Projekt. Der Filter bleibt erhalten.
- **„•“ direkt nach dem Öffnen:** Ein Projekt mit Deckblatt galt nach dem Öffnen auf einem Gerät ohne die Deckblatt-Vorlage sofort als geändert. Jetzt wird erst nach dem vollständigen Laden des Deckblatts verglichen.

**Hinweis**
- Stände, die nur am Server lagen (frühere Backup-Stufen datenbank/storage), werden beim Umstieg nicht automatisch als Projekt angeboten. Bitte vorher in einer Fassung bis V2.1 als Backup-Datei herunterladen. Dazu Hinweis in der Hilfe („Projekt als Datei“).

## V2.2.0 · 25.11.2026 · DEV
**Neu**
- **Projekte als eigene Datei:** Eine Zusammenstellung ist jetzt ein Projekt, das du als Datei speicherst – z. B. „Angebot Muster.pdf.ritl“. Darin steckt alles: Deckblatt, Abschnitte, eigene Trennstellen, Seitenauswahl, Reihenfolge, Ausgabe-Optionen, der Planvergleich und alle geladenen PDFs. So kannst du mehrere Projekte parallel führen, weitergeben und archivieren.
- **Neu · Öffnen … · Speichern · Speichern unter …** oben im Header, dazu Strg+S, Strg+Umschalt+S und Strg+O. Der Projektname steht im Titel, ein „•“ zeigt ungespeicherte Änderungen.
- **Startbildschirm** beim Öffnen: „Neues Projekt“, „Öffnen …“ und „Zuletzt geöffnet“ (in Chrome/Edge mit einem Klick wieder offen).
- **Nichts geht verloren:** Ungespeicherte Änderungen werden laufend zwischengespeichert und beim nächsten Start zum Wiederherstellen angeboten. Vor Neu, Öffnen und Schließen kommt eine Warnung, wenn noch nicht gespeichert ist.
- **Bisherigen Stand übernehmen:** Liegt noch eine Zusammenstellung aus der bisherigen Fassung vor (im Tool bzw. in der Ordner-Sicherung), bietet PDF.ritl an, sie als „PDF – übernommen.pdf.ritl“ zu speichern – auch später über Backup › „Bisherigen Stand übernehmen …“.
- Chrome/Edge speichern direkt in die geöffnete Datei; Safari, Firefox, iPhone und iPad speichern als Download mit gleichem Namen.

**Geändert**
- **Backup** sichert nur noch die Einstellungen (Theme, Ansichten, Filter, Favoriten, Vergleichs-Einstellungen) und die Liste „Zuletzt geöffnet“. Die Projekte selbst liegen nur auf deinem Gerät bzw. in deinem Ordner – nie am Server. Inhaltsverzeichnis- und Ausgabe-Optionen gehören jetzt zum Projekt.
- Hilfe um „Projekt als Datei“ ergänzt.

## V2.1.8 · 25.11.2026 · DEV
**Geändert**
- **Scrollen (R-15):** Der Header läuft beim Scrollen aus dem Bild, das Modul-Ribbon bleibt oben stehen. Das Mausrad über dem Ribbon schiebt nur die Leiste waagrecht und scrollt nie die Seite; innere Scrollbereiche und Dialoge reichen das Rad nicht an die Seite weiter.

## V2.1.7 · 23.11.2026 · DEV
**Behoben**
- **Vergleich:** Die Optionen des Planvergleichs (Auflösung, Schwelle …) gingen bei Backups der Stufe datenbank/storage verloren. Jetzt werden sie gesichert; ältere Backups werden weiter gelesen.

## V2.1.6 · 23.11.2026 · DEV
**Neu**
- **Planvergleich (COMPARE.ritl) im Backup – alle Stufen:**
  - *Einstellungen (Stufe 1):* Auflösung, Toleranz, Schwellwert, Mindestgröße, Linienverdickung, Grau, Rechtecke, Rand.
  - *Datenbank (Stufe 2):* Versionen mit Reihenfolge, Namen, Farben, Sichtbarkeit und Masken, Seitenzuordnung, Namen der Planseiten sowie alle Ausrichtungen (automatisch und 2 Punkte). Fehlen die PDFs, zeigt der Reiter, welche Planstände zu laden sind – danach wird der Stand automatisch übernommen.
  - *Storage (Stufe 3):* zusätzlich die Planstände selbst (lokal, im Ordner und über den Server).
- Jede Änderung im Vergleich löst das automatische Backup aus.

## V2.1.5 · 23.11.2026 · DEV
**Behoben**
- **„Backup einrichten“ öffnet sich nicht mehr bei jedem Laden:** Das Fenster erscheint von selbst höchstens einmal je Gerät – auch nach Lizenzprüfung oder Neuladen nicht mehr. Jedes Schließen (✕, Esc, „Später“, „Übernehmen“) gilt als erledigt. Über Backup › „Backup einrichten …“ ist es jederzeit erreichbar.

## V2.1.4 · 23.11.2026 · DEV
**Neu**
- **Reiter COMPARE.ritl – Vergleich (grafischer Planvergleich):** mehrere Planstände als PDF laden (Drag & Drop oder Dateiauswahl); Reihenfolge = Versionsstand, per Ziehen änderbar, Versionsnamen und Farben editierbar (Standard V1 Rot, V2 Blau, V3 Grün, weitere frei wählbar).
- **Seitenzuordnung automatisch** (nach Textähnlichkeit, sonst nach Reihenfolge), je Planseite manuell änderbar; Rendern in einheitlicher Auflösung 100/150/200/300 dpi.
- **Automatische Ausrichtung** anhand des Planinhalts – Maßstab, Verschiebung und kleine Drehung, auch wenn sich Format und Layout ändern; Deckung je Version wird angezeigt.
- **Ausrichten & Maske:** Ausrichtung über je 2 Referenzpunkte (z. B. Achsenschnittpunkte) mit optionalem Nachjustieren, Prüfansicht „Überlagerung“; Schriftfeld und weitere Flächen je Version ausblenden (an der nächsten Blattecke verankert, auf alle Versionen übertragbar), Planrahmen über „Rand ausblenden“.
- **Pixelvergleich:** gleiche Inhalte grau, Abweichungen je Version in ihrer Farbe; Regler für Toleranz, Schwellwert, Mindestgröße und Linienverdickung.
- **Ansicht:** Zoom/Verschieben, „Fixieren“ auf das ganze Fenster, Versionen in der Legende ein-/ausblendbar, Änderungsbereiche als nummerierte Rechtecke (Klick zoomt hin).
- **Export:** neues PDF mit einer Seite je Planseite inkl. Legende und Versionsinfo im Kopf, zusätzlich PNG je Seite. Alles läuft lokal im Browser.

**Geändert**
- Module als Ribbon: **DECK.ritl** (Zusammenstellen, wie bisher) und **COMPARE.ritl**; das Modul steht im Link (#deck, #compare).
- Backup Stufe settings enthält zusätzlich die Vergleichs-Einstellungen.

## V2.1.3 · 22.11.2026 · DEV
**Neu**
- **Komplett-Paket im Fenster „Backup“:** Abschnitt „04 Komplett-Paket (.zip)“ mit „Komplett-Paket speichern“ und „Komplett-Paket laden …“. Unter 03 Ausgabe bleibt der Knopf wie bisher.

**Geändert**
- Backup intern vereinfacht (gemeinsamer Baustein ritl-bk übernimmt den Abgleich beim Start und das Ausblenden des Zeitstempels) – Verhalten unverändert: Beim Start wird der Stand still aus dem Ordner bzw. vom Server übernommen, reines Neuzeichnen erzeugt keinen neuen Stand.

## V2.1.2 · 22.11.2026 · DEV
**Neu**
- **Teilen-Blatt beim Speichern am Handy und Tablet:** Exporte und „Backup speichern“ öffnen am Touchscreen das Teilen-Blatt („In Dateien sichern“, AirDrop, Mail) – in der Home-Bildschirm-App zeigte iOS Downloads bisher nur als Vorschau. Am Computer bleibt es beim normalen Download; lässt der Browser das Teilen nicht zu, wird ebenfalls normal geladen.

## V2.1.1 · 20.11.2026 · DEV
**Geändert**
- Backup: alle Datenquellen gleichzeitig aktiv, jede in ihrer Stufe (ritl-bk 2.7)

## V2.1 · 19.11.2026 · DEV
**Neu**
- **Einheitliches Backup (ritl-bk 2.0, S-17):** Das Backup kommt jetzt aus dem gemeinsamen Baustein aller RIEMER Tools – gleiche Fenster „Backup“ und „Backup einrichten“ wie in MUSTER.ritl.
- **Neue Begriffe:** Datenquelle **A · Lokal**, **B · Ordner**, **C · Server** und Stufe **1 · settings**, **2 · datenbank**, **3 · storage** (kurz z. B. C3).
- **„Backup einrichten“:** zeigt oben, was die Lizenz höchstens erlaubt (z. B. „Lizenz: höchstens C3“) und das Kontingent. Du wählst Datenquelle und Stufe darunter; was über der Lizenz liegt, ist gesperrt („· durch die Lizenz begrenzt“). Die Wahl gilt für PDF.ritl auf allen Geräten.
- **Stufe 3 · storage = alle geladenen PDF-Originale:** bei A und B als Dateien in der Backup-Datei, bei **C3 über den Server** – ein zweites Gerät lädt die Originale und die Zusammenstellung automatisch.
- **Fenster „Backup“ › 03 Zentral:** Stände der Historie lassen sich mit 🗑 löschen; darunter steht die Belegung „x von y MB“.

**Geändert**
- Mit Lizenz gilt die Vorgabe sofort, ohne dass sich „Backup einrichten“ öffnet (nur bei B ohne verknüpften Ordner).
- Bei B und C übernimmt PDF.ritl beim Start den Stand still aus dem Ordner bzw. vom Server – der leere Browser überschreibt ihn nicht mehr.
- Das **Komplett-Paket (.zip)** mit allen Originalen speicherst du jetzt unter 03 Ausgabe („Komplett-Paket (.zip)“); Laden wie bisher per Ziehen auf die Seite.

**Behoben**
- Ein neuer Start bzw. ein neues Gerät fragt bei B oder C nicht mehr fälschlich „Neuerer Stand am Server/im Ordner“.
- Alte Backup-Dateien (auch mit Komplett-Paket), Auswahl-Sicherungen und die bisherige Ordner-Verknüpfung funktionieren weiter.

## V2.0 · 19.11.2026 · DEV
**Neu**
- **Backup-Stufe je Lizenz:** Die Stufe (settings, datenbank oder storage) legt der Anbieter im Lizenz-Admin fest. Sie gilt auf allen Geräten und in allen RIEMER Tools – das Backup muss nicht mehr auf jedem Gerät eingerichtet werden.
  - Lokal (01) gilt die Stufe der Lizenz (bei A mindestens datenbank); bei storage kommen die PDF-Originale wie bisher als Komplett-Paket in die Backup-Datei.
  - Zentral (02): bei A settings, sonst datenbank bzw. settings. Die PDF-Originale gehen nie an den Server – storage gilt zentral wie datenbank.
  - Zentrales Sichern ist mit Lizenz immer eingeschaltet. Nur „Automatisch im Ordner sichern“ bleibt je Gerät (der Ordner muss auf jedem Gerät verknüpft werden).
- „Backup einrichten“ öffnet sich mit Lizenz nicht mehr von selbst (nur bei A, solange kein Ordner verknüpft ist) und zeigt oben die Stufe der Lizenz; die Auswahl ist gesperrt („durch die Lizenz festgelegt“).

**Geändert**
- Von der Lizenz festgelegte Häkchen und Stufen (auch bei Datenquelle A und B) tragen den Hinweis „durch die Lizenz festgelegt“ – die Sperre ist gewollt.
- Hinweis „Server als Datenquelle nicht freigegeben“: „Freigabe im Admin (Datenquelle ‚Server‘)“ statt „bitte beim Anbieter anfragen“.
- In der Admin-Vorschau steht „Admin-Vorschau – zentrale Funktionen hier nicht verfügbar“ (Backup einrichten, Backup-Dialog, Tooltip am Backup-Knopf).

## V1.9 · 19.11.2026 · DEV
**Behoben**
- Datenquelle A: Ändert ein Gerät nur Einstellungen, während ein anderes Gerät die Ordner-Datei neu geschrieben hat, holt es den neueren Stand, statt fälschlich ‚Neuerer Stand im Ordner‘ zu fragen.

## V1.8 · 19.11.2026 · DEV
**Behoben**
- Datenquelle A (Ordner ist die Datenbank): Ändert ein anderes Gerät nur Einstellungen (z. B. Hell/Dunkel, Inhaltsverzeichnis-/Ausgabe-Optionen, Favoriten), fragt PDF.ritl nicht mehr fälschlich „Neuerer Stand im Ordner“. Für den Ordner zählen nur noch die Arbeitsdaten; die Einstellungen gleicht der Server ab. Beim Übernehmen aus dem Ordner bleiben die eigenen Einstellungen erhalten.
- Gibt es gleichzeitig eine Abfrage für den Ordner und eine für den Server, kommt zuerst die für den Ordner; danach gleicht das Tool mit dem Server neu ab, statt eine veraltete Server-Abfrage zu zeigen.
- „Ordner verknüpfen“ in „Backup einrichten“: Der Abgleich startet erst mit „Übernehmen“, die Abfrage schiebt sich nicht mehr über das offene Fenster.

## V1.7 · 19.11.2026 · DEV
**Geändert**
- Schriften (Inter, JetBrains Mono) kommen jetzt von der RIEMER Toolbox selbst statt von Google Fonts. Beim Öffnen von PDF.ritl gehen keine Anfragen mehr an Google; Aussehen unverändert.

## V1.6 · 19.11.2026 · DEV
**Neu**
- **Server als Datenquelle (RITL-Sync):** In „Backup einrichten“ › 02 Zentral lässt sich „Server ist die Datenquelle“ einschalten (Stufe `settings` oder `datenbank`). PDF.ritl lädt dann beim Start den Serverstand und schreibt jede Änderung nach wenigen Sekunden zurück – so arbeiten mehrere Geräte mit derselben Zusammenstellung. Die PDF-Originale bleiben im Ordner bzw. im Komplett-Paket.
- Jeder Stand am Server hat eine Nummer. Hat ein anderes Gerät inzwischen gespeichert und gibt es auch hier Änderungen, fragt das Tool: „Serverstand übernehmen“ oder „Meinen Stand behalten“. Neuere Stände anderer Geräte werden beim Zurückkehren ins Fenster und jede Minute erkannt und ohne eigene Änderungen automatisch geladen.
- **Datenquelle je Lizenz (Admin):** Welche Variante gilt, legt der Anbieter im Lizenz-Admin fest.
  - **A · Ordner ist die Datenbank (Datenhoheit):** Die Datei `Backup_PDF-ritl.json` im verknüpften OneDrive-/SharePoint-Ordner ist der aktuelle Stand (Stufe datenbank oder storage mit allen PDF-Originalen). PDF.ritl lädt sie beim Start, schreibt jede Änderung nach wenigen Sekunden zurück und erkennt Änderungen anderer Geräte (beim Zurückkehren ins Fenster und alle 20 s). Bei gleichzeitigen Änderungen fragt das Tool „Stand im Ordner übernehmen“ oder „Meinen Stand behalten“; Konfliktkopien von OneDrive werden angezeigt. Am Server liegen nur die Einstellungen (settings) samt Ordnername.
  - **B · Server ist die Datenbank:** „Server ist die Datenquelle“ ist automatisch eingeschaltet (Stufe datenbank) – auf allen Geräten und in jedem Browser.
- „Backup einrichten“ zeigt die Variante der Lizenz, sperrt die Auswahl, die dazu nicht passt, und hat jetzt selbst „Ordner verknüpfen …“.
- App-Bild als Logo im Browser-Tab (Favicon).

**Geändert**
- „Server ist die Datenquelle“ ist nur wählbar, wenn die Lizenz im Admin dafür freigegeben ist; sonst ist das Häkchen gesperrt mit Hinweis.
- Status im Backup-Dialog und am Backup-Symbol zeigt die Datenquelle mit Stand-Nummer. Ohne Netz wird gesammelt und beim Wiederverbinden abgeglichen; die 10-Tage-Historie läuft weiter.
- Variante A funktioniert nur in Chrome oder Edge am Computer. In Safari, Firefox und auf iPhone/iPad erklärt das Tool das in „Backup einrichten“ und im Backup-Dialog.
- Offline-Version: kein Serverzugriff (auch keine Lizenz-Favoriten), der Abschnitt „Zentral“ entfällt.

**Behoben**
- Wiederherstellen eines Backups der Stufe storage übernimmt auch die eigenen Deckblatt-Vorlagen.

## V1.5 · 18.11.2026 · DEV
**Neu**
- Backup-Stufe **storage** für 01 Lokal: Einstellungen, Arbeitsdaten **und alle PDF-Originale** in der einen Datei `Backup_PDF-ritl.json` (Originale als Komplett-Paket eingebettet). Wiederherstellen lädt die PDFs wieder.

**Geändert**
- „Backup einrichten“: storage lokal wählbar (mit Größe), zentral gesperrt („nur lokal, zentral folgt später“).

## V1.4 · 16.11.2026 · DEV
**Geändert**
- Header auf den zentralen Header RITL-UI 1.1 umgestellt (Vorbild MUSTER.ritl V2.8): App-Bild, Eyebrow, `PDF.ritl` mit Edition und Version · Datum, Arbeitsschritte in der Mitte, rechts kompakte Chips (Favoriten, Backup mit Statussymbol, Neu beginnen · Anleitung · Hell/Dunkel · An-/Abmelden), Toolbox-Logo und Schriftzug „RIEMER Tools“.
- Header bleibt beim Scrollen oben stehen; künftige Header-Änderungen kommen zentral über den Lizenzserver.

**Entfernt**
- Eigener Code für Hell/Dunkel im Tool (macht jetzt RITL-UI).

## V1.3 · 15.11.2026
**Neu**
- Backup-Stufen `settings` und `datenbank`; Modal „Backup einrichten“ beim ersten Start mit komprimierter Größe je Stufe.
- Backup-Dialog mit 01 Lokal (eine Datei `Backup_PDF-ritl.json`, wird überschrieben; Komplett-Paket `Backup_PDF-ritl.zip` inkl. PDFs), 02 OneDrive & SharePoint (Ordner verknüpfen, automatisch sichern) und 03 Zentral (RIEMER Toolbox, Historie 10 Tage).
- Backup-Symbol (Ordner/Wolke) am Backup-Knopf.
- Deckblatt-Vorlagen aus dem Browser sind Teil der Stufe `datenbank`.

## V1.2 · 12.11.2026
**Behoben**
- Seite passt sich der Fensterbreite an (keine Überbreite zwischen 1200 und 1650 px); Header wird bei schmalen Fenstern stufenweise kompakter.

## V1.1 · 12.11.2026
**Neu**
- Deckblatt-Vorlagen: Hintergrundseite (PDF, PNG, JPG oder Seite aus der Bibliothek) mit Textfeldern Thema, Titel, Stand, Anmerkungen; Editor mit Ziehen/Größe, Schrift, Farbe, Ausrichtung und Abdeckflächen (Pipette); Ablage im Browser oder in der Lizenz, Export/Import als .json.

## V1.0 · 12.11.2026
**Neu**
- Erste Version, abgeleitet aus PPTX.ritl › DECK.ritl: PDFs laden, Abschnitte aus Lesezeichen (Ebene wählbar) und eigene Trennstellen (✂ teilen, ⤒ zusammenführen, ✎ umbenennen).
- Abschnitte und Einzelseiten wählen, Storyboard ordnen, Deckblatt, verlinktes Inhaltsverzeichnis (auch auf Vorlagenseite), Lesezeichen je Abschnitt, „◀ Inhalt“-Knopf, Seitenzahlen.
- Favoriten pro Lizenz, Ordner verbinden, Backup als .json/.zip.
