# CHANGELOG – MESH.ritl (RIEMER Tools)

Kompakter 3D-Viewer und -Editor im Browser für den 3D-Druck · #ritl_mesh
Neueste Version oben. V1.0–V1.8 als Einzeldatei entwickelt (nicht in der Toolbox veröffentlicht).

## V2.9.2 · 15.12.2026 · DEV
**Behoben**
- **Esc im Startdialog löscht keinen Stand mehr (R-32, A-200):** Liegt im Tool noch ein Stand ohne Projektdatei, geht es nach Esc im Startdialog „MESH – Projekt“ damit weiter – als ungespeichertes Projekt („• Neues Projekt“), nichts wird geleert. Nur ein leeres Tool startet ein neues Projekt ohne Rückfrage. **Neu** und **Öffnen …** fragen bei so einem Stand vorher nach.
- Als Stand zählen Modelle, Geometrien, umbenannte oder weitere Modellbereiche, Exportname oder geändertes Druckbett/Material; Kennungen und Zeitstempel nicht.

**Geändert**
- Baustein ritl-doc 1.3 → 1.4.2 (Regel S-35), Projekt-Adapter mit eigener Leer-Prüfung (`istLeer`).

## V2.9.1 · 15.12.2026 · DEV
Inhalt wie V2.9 (Beta) – neue Dev-Version, damit Dev-Lizenzen wieder dev bekommen.

## V2.9 · 15.12.2026 · BETA
Freigabe-Fassung aus DEV V2.8.5 – fasst die DEV-Versionen V2.2 bis V2.8.5 zusammen (Details in den Einträgen darunter).

**Neu**
- **Höhe des Modellbereichs verstellbar:** Unter der 3D-Ansicht sitzt ein Griff. Ziehen mit Maus, Stift oder Finger ändert die Höhe (mindestens 320 px, höchstens Fensterhöhe minus Kopfzeile/Werkzeugleiste), Doppelklick bzw. Doppeltipp setzt auf „Fenster füllen“ zurück, Pfeil ↑/↓ verstellt in 20-px-Schritten. Die Ansicht rendert dabei verzerrungsfrei mit. Die Höhe wird je Gerät gemerkt (Einstellung, Teil des Backups „Einstellungen“); bei kleinerem Fenster gilt automatisch das Maximum. Im 🔒-Modus ist der Griff ausgeblendet.
- **Enter speichert, Esc bricht ab** in allen Dialogen (Grundkörper, Konverter, Parametrisch, Anleitung, Modellbereiche, Favoriten): Enter löst den Hauptknopf aus, Esc schließt ohne Änderung; in Textfeldern mit Zeilenumbruch bleibt Enter ein Umbruch (Strg+Enter speichert). Das erste Feld ist beim Öffnen aktiv (am Handy nicht, damit die Tastatur nicht aufspringt).
- **Projekte als eigene Datei:** Ein Projekt ist jetzt eine Datei, die du selbst speicherst – z. B. „Halter Werkbank.mesh.ritl“. Darin steckt alles: alle Modellbereiche mit Modellen, Lage, Farben, Gruppen, Grundkörpern (inkl. Rundung/Fase), SCAD-Parametern und Exportname, dazu Druckbett, Material und **alle Geometrien**. So kannst du mehrere Projekte parallel führen, weitergeben (Mail, OneDrive, SharePoint) und archivieren.
- **Neu · Öffnen … · Speichern · Speichern unter …** oben im Header, dazu Strg+S, Strg+Umschalt+S und Strg+O. Der Projektname steht im Titel, ein „•“ zeigt ungespeicherte Änderungen.
- **Startbildschirm** beim Öffnen: „Neues Projekt“, „Öffnen …“ und „Zuletzt geöffnet“ (in Chrome/Edge mit einem Klick wieder offen).
- **Zwischenspeicher:** Ungespeicherte Änderungen werden alle 30 Sekunden und beim Verlassen im Browser festgehalten und beim nächsten Start zum Wiederherstellen angeboten. Vor „Neu“ und „Öffnen“ fragt MESH bei ungespeicherten Änderungen nach.
- **Große Projekte:** Ab ca. 150 MB Geometrien erscheint ein Hinweis (Speichern dauert länger, Datei wird groß); ab ca. 300 MB läuft der Zwischenspeicher nur noch alle 5 Minuten. Grund: 3D-Scans haben schnell Millionen Dreiecke, und jede Geometrie liegt beim Speichern zusätzlich im Speicher – am Tablet wird es sonst knapp.
- **Fehlt eine Geometrie** (z. B. aus einer übernommenen Sicherung ohne Stufe storage), bleibt das Modell im Projekt, „01 Modelle“ zeigt einen Hinweis und beim Speichern erscheint eine Warnung – es wird nichts still weggelassen.
- **Teilen-Blatt beim Speichern am Handy und Tablet:** Exporte und „Backup speichern“ öffnen am Touchscreen das Teilen-Blatt („In Dateien sichern“, AirDrop, Mail) – in der Home-Bildschirm-App zeigte iOS Downloads bisher nur als Vorschau. Am Computer bleibt es beim normalen Download; lässt der Browser das Teilen nicht zu, wird ebenfalls normal geladen.
- MESH: das eigene Teilen aus V2.7.20 läuft jetzt über denselben Baustein.
- **Am Handy und Tablet voll bedienbar:** Alles, was am Computer Tasten braucht, hat jetzt einen Knopf in der Ansichtsleiste: **⬚ Fenster** (Fensterauswahl ohne Shift – Knopf antippen, dann Fenster aufziehen) und **⌗ Raster** (Einrasten beim Verschieben/Drehen mit dem Achsen-Werkzeug, wie Shift). Ein Finger dreht, zwei Finger zoomen und schieben.
- **Exportieren über das Teilen-Blatt:** STL, 3MF, PNG und andere Dateien öffnen am Handy/Tablet das Teilen-Blatt („In Dateien sichern“, AirDrop, Mail) – in der Home-Bildschirm-App zeigte iOS Downloads bisher nur als Vorschau.
- **Als App auf dem Home-Bildschirm:** eigenes App-Symbol, Platz für Notch und Home-Leiste; Ziehen nach unten lädt die neueste Version.
- Mehrere Projekte (Modellbereiche): Knopf „Projekt“ in der Werkzeugleiste zeigt das aktive Projekt; Dialog „Projekte“ mit Neu, Öffnen, Aktuelles speichern unter, Duplizieren, Umbenennen, Als Datei speichern (inkl. Geometrien), Projekt-Datei öffnen, Löschen. Jedes Projekt wird automatisch gespeichert, gemeinsame Geometrien liegen nur einmal in der Dateiablage.
- Speicherbedarf im Browser (aktives Projekt, alle Geometrien, localStorage, komprimierte Backup-Größen, Browser-Speicher gesamt) und Speicherbelegung am Server (belegt vom Kontingent, Stände je Stufe); „Dateiablage aufräumen“.
- Mehrere Projekte (Modellbereiche) je Sitzung: Knopf „Projekt“ in der Werkzeugleiste zeigt das aktive Projekt; Dialog „Projekte“ mit Neu, Öffnen, Aktuelles speichern unter, Duplizieren, Umbenennen, Als Datei speichern (inkl. Geometrien), Projekt-Datei öffnen, Löschen. Jedes Projekt wird automatisch gespeichert, gemeinsame Geometrien liegen nur einmal in der Dateiablage.
- Speicherbedarf im Browser: aktives Projekt, alle Geometrien, localStorage, komprimierte Backup-Größen je Stufe, Browser-Speicher gesamt; „Dateiablage aufräumen“.
- Speicherbelegung am Server (zentrales Backup): belegt von 50 MB mit Balken, Stände je Stufe.
- **Spiel beim Einlegen / Eingießen wählbar:** Unter „Spiel mm“ legst du fest, wo das Spiel entsteht: **Öffnung größer** (wie bisher), **Einlage kleiner** (die Öffnung bleibt maßgenau, die Einlage wird rundum um das Spiel verjüngt) oder **je zur Hälfte**. Beispiel: Zylinder Ø 10 mm, Spiel 0,2 mm, „Einlage kleiner“ → Öffnung Ø 10 mm, Einlage Ø 9,6 mm. Der Name der Einlage zeigt das Maß, z. B. „(Einlage −0,20 mm)“. Die Auswahl bleibt gespeichert.
- Konvexe Einlagen (Quader, Zylinder, Kugel, Kegel …) werden in Sekundenbruchteilen verkleinert; Körper mit Einbuchtungen (z. B. Rohr, Text) brauchen je nach Feinheit einige Sekunden.
- **Kanten einzeln runden oder fasen:** „◇ Kanten“ im Objekt-Fenster (Taste **K**) zeigt alle Kanten des gewählten Grundkörpers. Kanten anklicken (mehrere möglich), dann **Rundung**, **Fase** oder **scharf** mit Wert in mm wählen und „Anwenden“. Jede Kante kann einen eigenen Wert haben, z. B. oben gerundet und senkrecht gefast.
- Schnellwahl: **alle · oben · unten · Seiten · keine**. Farben: grün = Rundung, lila = Fase, rot = gewählt.
- Treffen an einer Ecke nur gerundete Kanten mit gleichem Radius zusammen, wird die Ecke kugelförmig ausgerundet.
- Gilt für Quader, Prisma, Pyramide, Keil (jede Kante) sowie Zylinder, Kegel, Rohr und Halbkugel (Kreiskanten oben/unten, beim Rohr innen und außen).
- Die Einstellung je Kante bleibt beim Speichern, in den Favoriten, beim Ändern der Maße und beim Skalieren erhalten. „Rückgängig“ (Strg+Z) nimmt sie zurück. Im Fenster „Grundkörper“ steht dann „Kante: einzeln“.
- **Kanten abrunden oder fasen:** Im Fenster „Grundkörper“ gibt es den neuen Bereich **Kanten**: scharf, abgerundet (Radius r in mm) oder gefast. Das gilt für Quader, Zylinder, Rohr, Halbkugel, Kegel, Pyramide, Prisma und Keil. Kugel und Torus sind schon rund.
- **Unterseite scharf lassen:** Auf Wunsch bleibt die Grundfläche eben und kantig, damit der Körper voll auf dem Druckbett aufliegt. Standardmäßig aus.
- Die Rundung bleibt beim Speichern, in den Favoriten und bei „⚙ Maße“ erhalten und lässt sich jederzeit ändern. Boolesche Operationen (Vereinigen, Abziehen …) übernehmen die gerundeten Kanten.
- **Perspektive oder Orthogonal:** Umschalter in der Ansichtsleiste über dem Modellbereich (Taste **P**). Orthogonal zeigt die Modelle maßstäblich ohne Fluchtpunkt – parallele Kanten bleiben parallel. Drehen, Zoomen, Einpassen, die Ansichten (Iso, Oben, Vorne …), Auswählen per Klick und die Werkzeuge zum Verschieben/Drehen funktionieren in beiden Projektionen. Die Wahl bleibt gespeichert.
- **Einheitliches Backup (ritl-bk 2.0, S-17):** Das Backup kommt jetzt aus dem gemeinsamen Baustein aller RIEMER Tools – gleiche Fenster und Abläufe wie in den anderen Tools.
- **Neue Begriffe:** Datenquelle **A · Lokal**, **B · Ordner**, **C · Server** und Stufe **1 · settings** (Ansicht, Hell/Dunkel, Favoriten), **2 · datenbank** (+ Szene), **3 · storage** (+ alle Geometrien) – kurz z. B. C3.
- **„Backup einrichten“:** zeigt oben, was die Lizenz höchstens erlaubt (z. B. „Lizenz: höchstens C3“) und das Kontingent. Du wählst Datenquelle und Stufe darunter; was über der Lizenz liegt, ist gesperrt („· durch die Lizenz begrenzt“). Die Wahl gilt für MESH.ritl auf allen Geräten, „Vorgabe der Lizenz verwenden“ setzt sie zurück.
- **Datenquelle wechseln** mit Rückfrage – die Szene wird dabei übernommen (in den Ordner geschrieben bzw. mit dem Server abgeglichen).
- **Fenster „Backup“ › 03 Zentral:** Stände der Historie lassen sich mit 🗑 löschen; darunter steht die Belegung „x von y MB“.
- **C3:** Die Geometrien gehen über den Server auf alle Geräte; ein neues Gerät baut die Szene samt Modellen ohne Rückfrage auf.
- **Backup-Stufe je Lizenz:** Die Stufe (settings, datenbank oder storage) legt der Anbieter im Lizenz-Admin fest. Sie gilt auf allen Geräten und in allen RIEMER Tools – das Backup muss nicht mehr auf jedem Gerät eingerichtet werden. Mit storage werden bei „Server ist die Datenquelle“ auch die Geometrien auf jedem Gerät abgeglichen.
  - Lokal (01) gilt die Stufe der Lizenz (bei A mindestens datenbank). Zentral (02): bei B die Stufe der Lizenz (mindestens datenbank), bei A settings, ohne Server-Freigabe höchstens datenbank.
  - Zentrales Sichern ist mit Lizenz immer eingeschaltet. Nur „automatisch im verknüpften Ordner sichern“ bleibt je Gerät (der Ordner muss auf jedem Gerät verknüpft werden).
- „Backup einrichten“ öffnet sich mit Lizenz nicht mehr von selbst (nur bei A, solange kein Ordner verknüpft ist) und zeigt oben die Stufe der Lizenz; die Auswahl ist gesperrt („durch die Lizenz festgelegt“). Auch die Stufe im Backup-Dialog unter 01 Lokal ist dann fest.
- **Server als Datenquelle (RITL-Sync):** In „Backup einrichten“ › 02 Zentral lässt sich „Server ist die Datenquelle“ einschalten (Stufe `settings`, `datenbank` oder `storage`). MESH.ritl lädt dann beim Start den Serverstand und schreibt jede Änderung nach wenigen Sekunden zurück – so arbeiten mehrere Geräte mit derselben Szene. Ein neuerer Stand wird übernommen und die Ansicht neu geladen.
- Jeder Stand am Server hat eine Nummer. Hat ein anderes Gerät inzwischen gespeichert und gibt es auch hier Änderungen, fragt das Tool: „Serverstand übernehmen“ oder „Meinen Stand behalten“. Neuere Stände anderer Geräte werden beim Zurückkehren ins Fenster und jede Minute erkannt und ohne eigene Änderungen automatisch geladen.
- **storage über den Server:** Mit „Server ist die Datenquelle“ werden die Geometrien der Modelle (Dateiablage) einzeln am Server abgelegt und auf allen Geräten abgeglichen – zusammen höchstens 50 MB je Lizenz.
- **Datenquelle je Lizenz (Admin):** Welche Variante gilt, legt der Anbieter im Lizenz-Admin fest.
  - **A · Ordner ist die Datenbank (Datenhoheit):** Die Datei `Backup_MESH-ritl.json` im verknüpften OneDrive-/SharePoint-Ordner ist der aktuelle Stand. MESH.ritl lädt sie beim Start, schreibt jede Änderung nach wenigen Sekunden zurück und erkennt Änderungen anderer Geräte (beim Zurückkehren ins Fenster und alle 20 s). Bei gleichzeitigen Änderungen fragt das Tool „Stand im Ordner übernehmen“ oder „Meinen Stand behalten“; Konfliktkopien von OneDrive werden angezeigt. Am Server liegen nur die Einstellungen (settings) samt Ordnername.
  - **B · Server ist die Datenbank:** „Server ist die Datenquelle“ ist automatisch eingeschaltet (Stufe datenbank oder storage) – auf allen Geräten und in jedem Browser.
- „Backup einrichten“ zeigt die Variante der Lizenz und sperrt die Auswahl, die dazu nicht passt.

**Geändert**
- **Härtung der Datei-Bausteine (R-30, A-180):** ritl-doc 1.3 – keine unbehandelte Promise-Rejection mehr, eine abgewiesene Datei (z. B. neueres Dateiformat) wird gemeldet, und der Zwischenspeicher bleibt erhalten, wenn das Wiederherstellen misslingt. ritl-bk 2.16 – Texte im Backup-Dialog werden vollständig maskiert (auch `'`), die Stand-Nummer im Konfliktdialog ebenso. Am Verhalten ändert sich sonst nichts.
- **Bereichsfarben (S-28):** Die Boxen links zeigen ihre Funktion mit einer Farbe (Fläche, Rahmen und Kopf getönt, Titel in der Bereichsfarbe; hell und dunkel). Zuordnung: Zone a (Blau): Übersicht – 01 Modelle, 04 Info · Zone b (Laubgrün): Arbeiten – 02 Bearbeiten · Zone c (Bernstein): Ausgabe – 03 Export für Slicer · Zone d (Violett): Einstellungen – 05 Darstellung. Die fixierbare 3D-Fläche, Dialoge und Bausteine bleiben ohne Zone.
- Keine Funktionsänderung; R-21/R-22 waren seit V2.8.3 erfüllt, R-23 entfällt (keine Datentabellen).
- **Handy:** Der Modellbereich füllt auch auf schmalen Fenstern das Fenster (statt fester 70 % der Höhe) – mit Griff zum Verstellen.
- **Werkzeugleiste kompakter (≈45 px)** und ohne Bildlaufleiste; bei Platzmangel scrollt sie waagrecht (Shift+Rad, Touchpad, Wischen), eine Verlaufskante zeigt weitere Knöpfe.
- **🔒 Fixieren** kennzeichnet die Fläche als Overlay (Seite dahinter scrollt nicht mit), die 3D-Ansicht als Zoom-Fläche.
- **Scrollen (R-15):** Der Kopfbereich läuft beim Scrollen aus, die Werkzeugleiste (Projekt, Dateien öffnen, Grundkörper, Konverter …) bleibt oben stehen und der Modellbereich klebt direkt darunter. Das Mausrad über der Leiste scrollt nur die Leiste (am Handy waagrecht), nie die Seite; Zoomen im Modellbereich scrollt die Seite nicht. Sonst wie V2.8.1.
- **Backup-Baustein ritl-bk 2.13:** Der Ordner der Firma (Backup im OneDrive-/SharePoint-Ordner) erscheint nur noch als Link „Ordner der Firma öffnen ↗ – diesen Ordner auswählen, das Backup wird direkt dort gespeichert“. Beim Verknüpfen wird der Ordnername nicht mehr geprüft und es kommt keine Warnung „vorgesehen ist …“ mehr. Sonst wie V2.8.0 (Projekte als Datei, Backup nur Einstellungen).
- **Warum die Umstellung:** Bisher lag alles nur im Browser – an ein Gerät gebunden, begrenzt durch den Browser-Speicher und ohne Weitergabe. Jetzt gehört das Projekt dir als Datei; Kamera, Zoom, gesperrte Ansicht, Anzeige (Raster, Achsen, Kanten), Favoriten und eigene Schriften bleiben Einstellungen des Geräts.
- **„Projekte“ heißen jetzt „Modellbereiche“:** Der Knopf „Bereich“ links in der Werkzeugleiste wechselt zwischen den Modellbereichen **innerhalb** eines Projekts (neu, duplizieren, umbenennen, als .json weitergeben, aus .json einfügen, löschen). Projekt-Dateien (.json) bis V2.7 lassen sich dort als Modellbereich einfügen.
- **Druckbett und Material** gehören zum Projekt – ein neues Projekt startet mit 250 × 250 und PLA.
- **Backup** sichert nur noch die Einstellungen des Geräts (Ansicht, Hell/Dunkel, Favoriten, Spiel beim Einlegen) – lokal, im Ordner und mit Lizenz zentral. Die Projekte sind die Dateien selbst und liegen nie am Server.
- Bausteine: ritl-doc 1.1, RITL-UI 1.6, ritl-bk 2.12.
- **Backup intern vereinfacht:** Kommen bei C3 neue Modelle vom Server, wird die Szene aufgebaut, sobald auch die Geometrien geladen sind – jetzt über den gemeinsamen Backup-Baustein. Für Nutzer ändert sich nichts.
- Eingabefelder am Handy in 16 px – iOS zoomt beim Antippen nicht mehr hinein.
- Fenster (Grundkörper, Anleitung, Backup …) erscheinen am Handy als Blatt von unten über die volle Breite, Formulare einspaltig, große Knöpfe.
- Kleine Symbol-Knöpfe (auf-/zuklappen, zurücksetzen) haben am Touchscreen eine größere Trefferfläche; Kanten lassen sich mit dem Finger leichter treffen.
- Hinweise im Modellbereich und Meldungen nennen am Touchscreen Tippen/Finger statt Shift/Strg/Mausrad.
- Am iPhone/iPad lassen sich Favoriten- und Projekt-Dateien (.json) und Schriften wieder auswählen (iOS hatte sie ausgegraut).
- SCAD-Duplikate behalten ihre Parameter; die Dateiablage räumt automatisch auf; ritl-bk 2.9 (ungenutzte Server-Dateien werden zuerst gelöscht).
- Backup-Baustein ritl-bk 2.8.
- **Gruppieren** (Strg+G) und Gruppe lösen; Alt+Klick wählt ein einzelnes Mitglied; Gruppen werden gespeichert und sind im Verlauf.
- Importierte Modelle landen mittig auf dem Druckbett, andere Objekte bleiben stehen; nach dem Drehen kommt nur die Auswahl auf Z = 0.
- **Zurück/Vor** (Strg+Z / Strg+Y) für alle Aktionen der Sitzung, bis 200 Schritte.
- Eigene Schriften (OTF/TTF/WOFF) im Konverter laden – im Browser gespeichert und im Backup.
- Entfernen lässt sich rückgängig machen; **Fensterauswahl** mit Shift (links→rechts: ganz im Fenster, rechts→links: berührt); Ausrichten zueinander mit Zentrieren XY/XYZ.
- Kanten runden/fasen auch bei importierten Objekten – über zwei ebene Flächen (gerade Kanten, außen und innen).
- Pfeiltasten verschieben in X/Y/Z; Auflösung (Schrittweite) rechts unten im Modellbereich.
- SCAD: Parameter-Änderungen rückgängig (↶ Zurück, Strg+Z).
- SCAD: Parametersets je Objekt, Regler im Modellbereich; linker Bereich scrollt; Höhe des Modellbereichs ziehbar.
- Global/Objekt für alle Funktionen; Ghost in „01 Modelle“; Symbole Ausrichten/Kombinieren größer; SCAD-Modellbereich mit Ghost des Originals.
- Backup (ritl-bk) sichert alle Projekte; Stände ohne Projekte (bis V2.7.6) ersetzen nur die Szene des aktiven Projekts. Die bisherige Szene wird beim ersten Start zu „Projekt 1“.
- „Neu beginnen“ leert nur das aktive Projekt.
- Backup-Stufen datenbank/storage sichern alle Projekte; ältere Backups (eine Szene) werden als „Projekt 1“ übernommen. Die Szene aus V2.1 wird beim ersten Start zu „Projekt 1“.
- **Scrollen nur dort, wo die Maus ist:** Das Mausrad scrollt immer nur den Bereich unter der Maus – Fenster (Modal), Objekt-Fenster, Textfelder, Listen. Ist der Bereich am Ende, läuft das Scrollen nicht in die Seite oder einen anderen Bereich weiter.
- Im Modellbereich und in der Ansichtsleiste darüber zoomt das Mausrad bzw. tut nichts – die Seite bewegt sich nicht mehr mit, auch nicht bei gesperrter Ansicht.
- Ist ein Fenster offen, bewegt sich der Hintergrund nie, auch nicht mit der Maus neben dem Fenster.
- Außerhalb dieser Bereiche (z. B. über den Boxen links) scrollt die Seite wie gewohnt.
- Am Handy wird das Objekt-Fenster ausgeblendet, solange Kanten gewählt werden, damit der Körper frei sichtbar ist.
- **Rundungen und Fasen bleiben beim Skalieren gleich:** Wird ein Grundkörper mit abgerundeten oder gefasten Kanten skaliert (Prozent, Maßfelder X/Y/Z oder Werkzeug „Skalieren“), passt MESH seine Maße an und baut ihn neu – der Radius bzw. die Fase bleibt unverändert. Die neuen Maße stehen danach auch unter „⚙ Maße“. „Rückgängig“ stellt den alten Stand wieder her.
- Zylinder, Kegel, Rohr, Prisma und Pyramide lassen sich so nur mit gleichem Faktor in X und Y skalieren, die Halbkugel nur proportional. Sonst wird wie bisher verzerrt und ein Hinweis erscheint.
- Mit Lizenz gilt die Vorgabe sofort, ohne dass sich „Backup einrichten“ öffnet (nur bei B ohne verknüpften Ordner).
- ★ Favoriten teilen im Ordner nutzt den Ordner aus dem Backup (02 OneDrive & SharePoint) wie bisher.
- Backups bis V2.6 (auch mit Geometrien) und reine Szenen-Dateien lassen sich weiter wiederherstellen; „automatisch im Ordner sichern“ bleibt eingeschaltet.
- Von der Lizenz festgelegte Häkchen und Stufen (Datenquelle A und B) tragen den Hinweis „durch die Lizenz festgelegt“ – die Sperre ist gewollt.
- Gesperrte storage-Zeile unter 02 Zentral: „nur mit ‚Server ist die Datenquelle‘ (Freigabe im Admin)“; Hinweis bei fehlender Freigabe: „Freigabe im Admin“ statt „beim Anbieter anfragen“.
- In der Admin-Vorschau steht „Admin-Vorschau – zentrale Funktionen hier nicht verfügbar“; dort wird nichts mehr zentral gesichert.
- Nach „Stand aus dem Ordner übernehmen“, „Serverstand übernehmen“ und „Backup wiederherstellen“ lädt MESH.ritl die Seite nicht mehr neu, sondern baut die Szene direkt neu auf. Favoriten und Hell/Dunkel gelten sofort.
- Ein neues Gerät ohne eigene Modelle übernimmt den Stand aus dem Ordner bzw. vom Server ohne Rückfrage.
- „Server ist die Datenquelle“ ist nur wählbar, wenn die Lizenz im Admin dafür freigegeben ist; sonst ist das Häkchen gesperrt mit Hinweis.
- Status im Backup-Dialog und am Backup-Symbol zeigt die Datenquelle mit Stand-Nummer. Ohne Netz wird gesammelt und beim Wiederverbinden abgeglichen; die 10-Tage-Historie läuft weiter.
- Bei Variante A ersetzt der Ordner-Abgleich das bisherige „automatisch im Ordner sichern“ (kein doppeltes Schreiben derselben Datei).
- Variante A funktioniert nur in Chrome oder Edge am Computer. In Safari, Firefox und auf iPhone/iPad erklärt das Tool das im Backup-Dialog.

**Behoben**
- **Eigene Schriften** des Konverters sind jetzt im Backup (Stufe storage) – bisher fehlten sie trotz Hinweis.
- Die Einstellung „Spiel bei ⧉ Einlegen“ gehört zu den Einstellungen im Backup.
- **Dateien über den Server auf iPhone, iPad und Mac (Safari):** Eigene Schriften wurden bisher nur als Verweis auf die Originaldatei im Browser abgelegt. Safari schickte sie dann leer an den Server, und das Backup meldete „Datei „…“ konnte nicht hochgeladen werden“. Jetzt wird der Inhalt selbst gespeichert und mit Inhalt hochgeladen. Bereits abgelegte Dateien werden beim ersten Start einmalig umgestellt.
- Eine Datei, die auf dem Gerät nicht mehr lesbar ist, bricht den Abgleich nicht mehr ab – sie wird mit Hinweis übersprungen.
- Kanten abrunden/fasen (Grundkörper und ◇ Kanten) sowie alle Funktionen aus V2.7.1–V2.7.6 wieder vorhanden: die Projekt-Funktion aus dem parallelen Stand „V2.2 · 20.11.2026“ ist jetzt auf V2.7.6 aufgebaut.
- Ist ein Fenster offen (z. B. Backup, Anleitung, Grundkörper), scrollt die Seite dahinter nicht mehr mit, wenn man im Fenster scrollt.
- Ein neues Gerät mit Datenquelle C oder B fragt nicht mehr fälschlich „Neuerer Stand am Server/im Ordner“.
- Datenquelle B (Server ist die Datenbank): storage ist unter 02 Zentral immer wählbar, auch wenn die Prüfung am Server gerade nicht klappt, und springt nach „Übernehmen“ nicht mehr auf datenbank zurück.
- Direkt nach einer Übernahme konnten beim Neuladen die gerade gespeicherten Daten fehlen (Szene, Favoriten, Ordnerstand) – das Gerät stand dann leer da und fragte erneut. Da nicht mehr neu geladen wird, tritt das nicht mehr auf; fehlen die Daten im Browser doch einmal, holt MESH.ritl sie still aus dem Ordner bzw. vom Server zurück.
- Datenquelle A: Ändert ein Gerät nur Einstellungen, während ein anderes Gerät die Ordner-Datei neu geschrieben hat, holt es den neueren Stand, statt fälschlich ‚Neuerer Stand im Ordner‘ zu fragen.
- Datenquelle A (Ordner ist die Datenbank): Ändert ein anderes Gerät nur Einstellungen (z. B. Hell/Dunkel, Sprache, Ansicht, Favoriten), fragt MESH.ritl nicht mehr fälschlich „Neuerer Stand im Ordner“ und lädt nicht unnötig neu. Für den Ordner zählt nur noch die Szene samt Dateien; die Einstellungen gleicht der Server ab.
- Gibt es gleichzeitig eine Abfrage für den Ordner und eine für den Server, kommen sie nacheinander; nach „Meinen Stand behalten“ gleicht MESH.ritl den Server neu ab, statt eine veraltete Abfrage zu zeigen.
- „Ordner verknüpfen“ in „Backup einrichten“: Der Abgleich startet erst mit „Übernehmen“, die Abfrage schiebt sich nicht mehr über das offene Fenster.
- Ausgeblendete Häkchen in den Backup-Dialogen werden wirklich ausgeblendet.

**Entfernt**
- „Neu beginnen“ im Header – ersetzt durch **Neu** (neues Projekt). Einen Modellbereich leerst du mit „Alle entfernen“.
- Automatisches Speichern im Browser-Speicher und „Dateiablage aufräumen“ (der Arbeitsstand liegt im Projekt bzw. im Zwischenspeicher).

## V2.8.5 · 14.12.2026 · DEV
**Geändert**
- **Härtung der Datei-Bausteine (R-30, A-180):** ritl-doc 1.3 – keine unbehandelte Promise-Rejection mehr, eine abgewiesene Datei (z. B. neueres Dateiformat) wird gemeldet, und der Zwischenspeicher bleibt erhalten, wenn das Wiederherstellen misslingt. ritl-bk 2.16 – Texte im Backup-Dialog werden vollständig maskiert (auch `'`), die Stand-Nummer im Konfliktdialog ebenso. Am Verhalten ändert sich sonst nichts.

## V2.8.4 · 28.11.2026 · DEV
**Geändert**
- **Bereichsfarben (S-28):** Die Boxen links zeigen ihre Funktion mit einer Farbe (Fläche, Rahmen und Kopf getönt, Titel in der Bereichsfarbe; hell und dunkel). Zuordnung: Zone a (Blau): Übersicht – 01 Modelle, 04 Info · Zone b (Laubgrün): Arbeiten – 02 Bearbeiten · Zone c (Bernstein): Ausgabe – 03 Export für Slicer · Zone d (Violett): Einstellungen – 05 Darstellung. Die fixierbare 3D-Fläche, Dialoge und Bausteine bleiben ohne Zone.
- Keine Funktionsänderung; R-21/R-22 waren seit V2.8.3 erfüllt, R-23 entfällt (keine Datentabellen).

## V2.8.3 · 27.11.2026 · DEV
**Neu**
- **Höhe des Modellbereichs verstellbar:** Unter der 3D-Ansicht sitzt ein Griff. Ziehen mit Maus, Stift oder Finger ändert die Höhe (mindestens 320 px, höchstens Fensterhöhe minus Kopfzeile/Werkzeugleiste), Doppelklick bzw. Doppeltipp setzt auf „Fenster füllen“ zurück, Pfeil ↑/↓ verstellt in 20-px-Schritten. Die Ansicht rendert dabei verzerrungsfrei mit. Die Höhe wird je Gerät gemerkt (Einstellung, Teil des Backups „Einstellungen“); bei kleinerem Fenster gilt automatisch das Maximum. Im 🔒-Modus ist der Griff ausgeblendet.
- **Enter speichert, Esc bricht ab** in allen Dialogen (Grundkörper, Konverter, Parametrisch, Anleitung, Modellbereiche, Favoriten): Enter löst den Hauptknopf aus, Esc schließt ohne Änderung; in Textfeldern mit Zeilenumbruch bleibt Enter ein Umbruch (Strg+Enter speichert). Das erste Feld ist beim Öffnen aktiv (am Handy nicht, damit die Tastatur nicht aufspringt).

**Geändert**
- **Handy:** Der Modellbereich füllt auch auf schmalen Fenstern das Fenster (statt fester 70 % der Höhe) – mit Griff zum Verstellen.
- **Werkzeugleiste kompakter (≈45 px)** und ohne Bildlaufleiste; bei Platzmangel scrollt sie waagrecht (Shift+Rad, Touchpad, Wischen), eine Verlaufskante zeigt weitere Knöpfe.
- **🔒 Fixieren** kennzeichnet die Fläche als Overlay (Seite dahinter scrollt nicht mit), die 3D-Ansicht als Zoom-Fläche.
## V2.8.2 · 26.11.2026 · DEV
**Geändert**
- **Scrollen (R-15):** Der Kopfbereich läuft beim Scrollen aus, die Werkzeugleiste (Projekt, Dateien öffnen, Grundkörper, Konverter …) bleibt oben stehen und der Modellbereich klebt direkt darunter. Das Mausrad über der Leiste scrollt nur die Leiste (am Handy waagrecht), nie die Seite; Zoomen im Modellbereich scrollt die Seite nicht. Sonst wie V2.8.1.

## V2.8.1 · 25.11.2026 · DEV
**Geändert**
- **Backup-Baustein ritl-bk 2.13:** Der Ordner der Firma (Backup im OneDrive-/SharePoint-Ordner) erscheint nur noch als Link „Ordner der Firma öffnen ↗ – diesen Ordner auswählen, das Backup wird direkt dort gespeichert“. Beim Verknüpfen wird der Ordnername nicht mehr geprüft und es kommt keine Warnung „vorgesehen ist …“ mehr. Sonst wie V2.8.0 (Projekte als Datei, Backup nur Einstellungen).

## V2.8.0 · 25.11.2026 · DEV
**Neu**
- **Projekte als eigene Datei:** Ein Projekt ist jetzt eine Datei, die du selbst speicherst – z. B. „Halter Werkbank.mesh.ritl“. Darin steckt alles: alle Modellbereiche mit Modellen, Lage, Farben, Gruppen, Grundkörpern (inkl. Rundung/Fase), SCAD-Parametern und Exportname, dazu Druckbett, Material und **alle Geometrien**. So kannst du mehrere Projekte parallel führen, weitergeben (Mail, OneDrive, SharePoint) und archivieren.
- **Neu · Öffnen … · Speichern · Speichern unter …** oben im Header, dazu Strg+S, Strg+Umschalt+S und Strg+O. Der Projektname steht im Titel, ein „•“ zeigt ungespeicherte Änderungen.
- **Startbildschirm** beim Öffnen: „Neues Projekt“, „Öffnen …“ und „Zuletzt geöffnet“ (in Chrome/Edge mit einem Klick wieder offen).
- **Zwischenspeicher:** Ungespeicherte Änderungen werden alle 30 Sekunden und beim Verlassen im Browser festgehalten und beim nächsten Start zum Wiederherstellen angeboten. Vor „Neu“ und „Öffnen“ fragt MESH bei ungespeicherten Änderungen nach.
- **Große Projekte:** Ab ca. 150 MB Geometrien erscheint ein Hinweis (Speichern dauert länger, Datei wird groß); ab ca. 300 MB läuft der Zwischenspeicher nur noch alle 5 Minuten. Grund: 3D-Scans haben schnell Millionen Dreiecke, und jede Geometrie liegt beim Speichern zusätzlich im Speicher – am Tablet wird es sonst knapp.
- **Fehlt eine Geometrie** (z. B. aus einer übernommenen Sicherung ohne Stufe storage), bleibt das Modell im Projekt, „01 Modelle“ zeigt einen Hinweis und beim Speichern erscheint eine Warnung – es wird nichts still weggelassen.

**Geändert**
- **Warum die Umstellung:** Bisher lag alles nur im Browser – an ein Gerät gebunden, begrenzt durch den Browser-Speicher und ohne Weitergabe. Jetzt gehört das Projekt dir als Datei; Kamera, Zoom, gesperrte Ansicht, Anzeige (Raster, Achsen, Kanten), Favoriten und eigene Schriften bleiben Einstellungen des Geräts.
- **„Projekte“ heißen jetzt „Modellbereiche“:** Der Knopf „Bereich“ links in der Werkzeugleiste wechselt zwischen den Modellbereichen **innerhalb** eines Projekts (neu, duplizieren, umbenennen, als .json weitergeben, aus .json einfügen, löschen). Projekt-Dateien (.json) bis V2.7 lassen sich dort als Modellbereich einfügen.
- **Druckbett und Material** gehören zum Projekt – ein neues Projekt startet mit 250 × 250 und PLA.
- **Backup** sichert nur noch die Einstellungen des Geräts (Ansicht, Hell/Dunkel, Favoriten, Spiel beim Einlegen) – lokal, im Ordner und mit Lizenz zentral. Die Projekte sind die Dateien selbst und liegen nie am Server.
- Bausteine: ritl-doc 1.1, RITL-UI 1.6, ritl-bk 2.12.

**Entfernt**
- „Neu beginnen“ im Header – ersetzt durch **Neu** (neues Projekt). Einen Modellbereich leerst du mit „Alle entfernen“.
- Automatisches Speichern im Browser-Speicher und „Dateiablage aufräumen“ (der Arbeitsstand liegt im Projekt bzw. im Zwischenspeicher).

**Übernahme bisheriger Daten**
- Beim ersten Start fragt MESH, ob der bisherige Stand als **„MESH – übernommen.mesh.ritl“** gespeichert werden soll: alle bisherigen Projekte als Modellbereiche mit ihren Geometrien aus diesem Browser – bzw. aus der Ordner-Sicherung *Backup_MESH-ritl.json*, wenn dort mehr Geometrien liegen. Jederzeit auch über „Backup“ › „Bisherigen Stand übernehmen“. **Gelöscht wird nichts** – die alten Daten bleiben im Browser.
- **Hinweis:** Stände, die **nur am Server** lagen (zentrales Backup, Stufe datenbank/storage), werden beim Umstieg nicht automatisch angeboten. Bitte vorher in einer Fassung bis V2.7 als Backup-Datei herunterladen bzw. in einen Browser holen. Dazu steht ein Hinweis in der Hilfe („Bisherige Daten“).

## V2.7.23 · 23.11.2026 · DEV
**Behoben**
- **Eigene Schriften** des Konverters sind jetzt im Backup (Stufe storage) – bisher fehlten sie trotz Hinweis.
- Die Einstellung „Spiel bei ⧉ Einlegen“ gehört zu den Einstellungen im Backup.

## V2.7.22 · 22.11.2026 · DEV
**Geändert**
- **Backup intern vereinfacht:** Kommen bei C3 neue Modelle vom Server, wird die Szene aufgebaut, sobald auch die Geometrien geladen sind – jetzt über den gemeinsamen Backup-Baustein. Für Nutzer ändert sich nichts.

## V2.7.21 · 22.11.2026 · DEV
**Neu**
- **Teilen-Blatt beim Speichern am Handy und Tablet:** Exporte und „Backup speichern“ öffnen am Touchscreen das Teilen-Blatt („In Dateien sichern“, AirDrop, Mail) – in der Home-Bildschirm-App zeigte iOS Downloads bisher nur als Vorschau. Am Computer bleibt es beim normalen Download; lässt der Browser das Teilen nicht zu, wird ebenfalls normal geladen.
- MESH: das eigene Teilen aus V2.7.20 läuft jetzt über denselben Baustein.

## V2.7.20 · 22.11.2026 · DEV
**Neu**
- **Am Handy und Tablet voll bedienbar:** Alles, was am Computer Tasten braucht, hat jetzt einen Knopf in der Ansichtsleiste: **⬚ Fenster** (Fensterauswahl ohne Shift – Knopf antippen, dann Fenster aufziehen) und **⌗ Raster** (Einrasten beim Verschieben/Drehen mit dem Achsen-Werkzeug, wie Shift). Ein Finger dreht, zwei Finger zoomen und schieben.
- **Exportieren über das Teilen-Blatt:** STL, 3MF, PNG und andere Dateien öffnen am Handy/Tablet das Teilen-Blatt („In Dateien sichern“, AirDrop, Mail) – in der Home-Bildschirm-App zeigte iOS Downloads bisher nur als Vorschau.
- **Als App auf dem Home-Bildschirm:** eigenes App-Symbol, Platz für Notch und Home-Leiste; Ziehen nach unten lädt die neueste Version.

**Geändert**
- Eingabefelder am Handy in 16 px – iOS zoomt beim Antippen nicht mehr hinein.
- Fenster (Grundkörper, Anleitung, Backup …) erscheinen am Handy als Blatt von unten über die volle Breite, Formulare einspaltig, große Knöpfe.
- Kleine Symbol-Knöpfe (auf-/zuklappen, zurücksetzen) haben am Touchscreen eine größere Trefferfläche; Kanten lassen sich mit dem Finger leichter treffen.
- Hinweise im Modellbereich und Meldungen nennen am Touchscreen Tippen/Finger statt Shift/Strg/Mausrad.
- Am iPhone/iPad lassen sich Favoriten- und Projekt-Dateien (.json) und Schriften wieder auswählen (iOS hatte sie ausgegraut).

## V2.7.19 · 22.11.2026 · DEV
_nachgetragen aus den Versionshinweisen_
- SCAD-Duplikate behalten ihre Parameter; die Dateiablage räumt automatisch auf; ritl-bk 2.9 (ungenutzte Server-Dateien werden zuerst gelöscht).

## V2.7.18 · 21.11.2026 · DEV
**Behoben**
- **Dateien über den Server auf iPhone, iPad und Mac (Safari):** Eigene Schriften wurden bisher nur als Verweis auf die Originaldatei im Browser abgelegt. Safari schickte sie dann leer an den Server, und das Backup meldete „Datei „…“ konnte nicht hochgeladen werden“. Jetzt wird der Inhalt selbst gespeichert und mit Inhalt hochgeladen. Bereits abgelegte Dateien werden beim ersten Start einmalig umgestellt.
- Eine Datei, die auf dem Gerät nicht mehr lesbar ist, bricht den Abgleich nicht mehr ab – sie wird mit Hinweis übersprungen.

**Geändert**
- Backup-Baustein ritl-bk 2.8.

## V2.7.17 · 21.11.2026 · DEV
_nachgetragen aus den Versionshinweisen_
- **Gruppieren** (Strg+G) und Gruppe lösen; Alt+Klick wählt ein einzelnes Mitglied; Gruppen werden gespeichert und sind im Verlauf.

## V2.7.16 · 21.11.2026 · DEV
_nachgetragen aus den Versionshinweisen_
- Importierte Modelle landen mittig auf dem Druckbett, andere Objekte bleiben stehen; nach dem Drehen kommt nur die Auswahl auf Z = 0.

## V2.7.15 · 21.11.2026 · DEV
_nachgetragen aus den Versionshinweisen_
- **Zurück/Vor** (Strg+Z / Strg+Y) für alle Aktionen der Sitzung, bis 200 Schritte.

## V2.7.14 · 21.11.2026 · DEV
_nachgetragen aus den Versionshinweisen_
- Eigene Schriften (OTF/TTF/WOFF) im Konverter laden – im Browser gespeichert und im Backup.

## V2.7.13 · 21.11.2026 · DEV
_nachgetragen aus den Versionshinweisen_
- Entfernen lässt sich rückgängig machen; **Fensterauswahl** mit Shift (links→rechts: ganz im Fenster, rechts→links: berührt); Ausrichten zueinander mit Zentrieren XY/XYZ.

## V2.7.12 · 21.11.2026 · DEV
_nachgetragen aus den Versionshinweisen_
- Kanten runden/fasen auch bei importierten Objekten – über zwei ebene Flächen (gerade Kanten, außen und innen).

## V2.7.11 · 21.11.2026 · DEV
_nachgetragen aus den Versionshinweisen_
- Pfeiltasten verschieben in X/Y/Z; Auflösung (Schrittweite) rechts unten im Modellbereich.

## V2.7.10 · 21.11.2026 · DEV
_nachgetragen aus den Versionshinweisen_
- SCAD: Parameter-Änderungen rückgängig (↶ Zurück, Strg+Z).

## V2.7.9 · 21.11.2026 · DEV
_nachgetragen aus den Versionshinweisen_
- SCAD: Parametersets je Objekt, Regler im Modellbereich; linker Bereich scrollt; Höhe des Modellbereichs ziehbar.

## V2.7.8 · 21.11.2026 · DEV
_nachgetragen aus den Versionshinweisen_
- Global/Objekt für alle Funktionen; Ghost in „01 Modelle“; Symbole Ausrichten/Kombinieren größer; SCAD-Modellbereich mit Ghost des Originals.

## V2.7.7 · 20.11.2026 · DEV
**Neu**
- Mehrere Projekte (Modellbereiche): Knopf „Projekt“ in der Werkzeugleiste zeigt das aktive Projekt; Dialog „Projekte“ mit Neu, Öffnen, Aktuelles speichern unter, Duplizieren, Umbenennen, Als Datei speichern (inkl. Geometrien), Projekt-Datei öffnen, Löschen. Jedes Projekt wird automatisch gespeichert, gemeinsame Geometrien liegen nur einmal in der Dateiablage.
- Speicherbedarf im Browser (aktives Projekt, alle Geometrien, localStorage, komprimierte Backup-Größen, Browser-Speicher gesamt) und Speicherbelegung am Server (belegt vom Kontingent, Stände je Stufe); „Dateiablage aufräumen“.

**Geändert**
- Backup (ritl-bk) sichert alle Projekte; Stände ohne Projekte (bis V2.7.6) ersetzen nur die Szene des aktiven Projekts. Die bisherige Szene wird beim ersten Start zu „Projekt 1“.
- „Neu beginnen“ leert nur das aktive Projekt.

**Behoben**
- Kanten abrunden/fasen (Grundkörper und ◇ Kanten) sowie alle Funktionen aus V2.7.1–V2.7.6 wieder vorhanden: die Projekt-Funktion aus dem parallelen Stand „V2.2 · 20.11.2026“ ist jetzt auf V2.7.6 aufgebaut.

## V2.2 · 20.11.2026 · DEV
**Neu**
- Mehrere Projekte (Modellbereiche) je Sitzung: Knopf „Projekt“ in der Werkzeugleiste zeigt das aktive Projekt; Dialog „Projekte“ mit Neu, Öffnen, Aktuelles speichern unter, Duplizieren, Umbenennen, Als Datei speichern (inkl. Geometrien), Projekt-Datei öffnen, Löschen. Jedes Projekt wird automatisch gespeichert, gemeinsame Geometrien liegen nur einmal in der Dateiablage.
- Speicherbedarf im Browser: aktives Projekt, alle Geometrien, localStorage, komprimierte Backup-Größen je Stufe, Browser-Speicher gesamt; „Dateiablage aufräumen“.
- Speicherbelegung am Server (zentrales Backup): belegt von 50 MB mit Balken, Stände je Stufe.

**Geändert**
- Backup-Stufen datenbank/storage sichern alle Projekte; ältere Backups (eine Szene) werden als „Projekt 1“ übernommen. Die Szene aus V2.1 wird beim ersten Start zu „Projekt 1“.
- „Neu beginnen“ leert nur das aktive Projekt.

## V2.7.6 · 20.11.2026 · DEV
**Geändert**
- **Scrollen nur dort, wo die Maus ist:** Das Mausrad scrollt immer nur den Bereich unter der Maus – Fenster (Modal), Objekt-Fenster, Textfelder, Listen. Ist der Bereich am Ende, läuft das Scrollen nicht in die Seite oder einen anderen Bereich weiter.
- Im Modellbereich und in der Ansichtsleiste darüber zoomt das Mausrad bzw. tut nichts – die Seite bewegt sich nicht mehr mit, auch nicht bei gesperrter Ansicht.
- Ist ein Fenster offen, bewegt sich der Hintergrund nie, auch nicht mit der Maus neben dem Fenster.
- Außerhalb dieser Bereiche (z. B. über den Boxen links) scrollt die Seite wie gewohnt.

## V2.7.5 · 20.11.2026 · DEV
**Neu**
- **Spiel beim Einlegen / Eingießen wählbar:** Unter „Spiel mm“ legst du fest, wo das Spiel entsteht: **Öffnung größer** (wie bisher), **Einlage kleiner** (die Öffnung bleibt maßgenau, die Einlage wird rundum um das Spiel verjüngt) oder **je zur Hälfte**. Beispiel: Zylinder Ø 10 mm, Spiel 0,2 mm, „Einlage kleiner“ → Öffnung Ø 10 mm, Einlage Ø 9,6 mm. Der Name der Einlage zeigt das Maß, z. B. „(Einlage −0,20 mm)“. Die Auswahl bleibt gespeichert.
- Konvexe Einlagen (Quader, Zylinder, Kugel, Kegel …) werden in Sekundenbruchteilen verkleinert; Körper mit Einbuchtungen (z. B. Rohr, Text) brauchen je nach Feinheit einige Sekunden.

## V2.7.4 · 20.11.2026 · DEV
**Neu**
- **Kanten einzeln runden oder fasen:** „◇ Kanten“ im Objekt-Fenster (Taste **K**) zeigt alle Kanten des gewählten Grundkörpers. Kanten anklicken (mehrere möglich), dann **Rundung**, **Fase** oder **scharf** mit Wert in mm wählen und „Anwenden“. Jede Kante kann einen eigenen Wert haben, z. B. oben gerundet und senkrecht gefast.
- Schnellwahl: **alle · oben · unten · Seiten · keine**. Farben: grün = Rundung, lila = Fase, rot = gewählt.
- Treffen an einer Ecke nur gerundete Kanten mit gleichem Radius zusammen, wird die Ecke kugelförmig ausgerundet.
- Gilt für Quader, Prisma, Pyramide, Keil (jede Kante) sowie Zylinder, Kegel, Rohr und Halbkugel (Kreiskanten oben/unten, beim Rohr innen und außen).
- Die Einstellung je Kante bleibt beim Speichern, in den Favoriten, beim Ändern der Maße und beim Skalieren erhalten. „Rückgängig“ (Strg+Z) nimmt sie zurück. Im Fenster „Grundkörper“ steht dann „Kante: einzeln“.

**Geändert**
- Am Handy wird das Objekt-Fenster ausgeblendet, solange Kanten gewählt werden, damit der Körper frei sichtbar ist.

## V2.7.3 · 20.11.2026 · DEV
**Geändert**
- **Rundungen und Fasen bleiben beim Skalieren gleich:** Wird ein Grundkörper mit abgerundeten oder gefasten Kanten skaliert (Prozent, Maßfelder X/Y/Z oder Werkzeug „Skalieren“), passt MESH seine Maße an und baut ihn neu – der Radius bzw. die Fase bleibt unverändert. Die neuen Maße stehen danach auch unter „⚙ Maße“. „Rückgängig“ stellt den alten Stand wieder her.
- Zylinder, Kegel, Rohr, Prisma und Pyramide lassen sich so nur mit gleichem Faktor in X und Y skalieren, die Halbkugel nur proportional. Sonst wird wie bisher verzerrt und ein Hinweis erscheint.

## V2.7.2 · 20.11.2026 · DEV
**Neu**
- **Kanten abrunden oder fasen:** Im Fenster „Grundkörper“ gibt es den neuen Bereich **Kanten**: scharf, abgerundet (Radius r in mm) oder gefast. Das gilt für Quader, Zylinder, Rohr, Halbkugel, Kegel, Pyramide, Prisma und Keil. Kugel und Torus sind schon rund.
- **Unterseite scharf lassen:** Auf Wunsch bleibt die Grundfläche eben und kantig, damit der Körper voll auf dem Druckbett aufliegt. Standardmäßig aus.
- Die Rundung bleibt beim Speichern, in den Favoriten und bei „⚙ Maße“ erhalten und lässt sich jederzeit ändern. Boolesche Operationen (Vereinigen, Abziehen …) übernehmen die gerundeten Kanten.

**Hinweis**
- Ist der Radius zu groß für die Maße, wird er auf den größten möglichen Wert begrenzt (Anzeige im Fenster). Breite, Tiefe und Höhe bleiben gleich; nur spitze Ecken (Kegel, Pyramide, Keil) werden durch das Runden etwas niedriger.

## V2.7.1 · 20.11.2026 · DEV
**Neu**
- **Perspektive oder Orthogonal:** Umschalter in der Ansichtsleiste über dem Modellbereich (Taste **P**). Orthogonal zeigt die Modelle maßstäblich ohne Fluchtpunkt – parallele Kanten bleiben parallel. Drehen, Zoomen, Einpassen, die Ansichten (Iso, Oben, Vorne …), Auswählen per Klick und die Werkzeuge zum Verschieben/Drehen funktionieren in beiden Projektionen. Die Wahl bleibt gespeichert.

**Behoben**
- Ist ein Fenster offen (z. B. Backup, Anleitung, Grundkörper), scrollt die Seite dahinter nicht mehr mit, wenn man im Fenster scrollt.

## V2.7 · 19.11.2026 · DEV
**Neu**
- **Einheitliches Backup (ritl-bk 2.0, S-17):** Das Backup kommt jetzt aus dem gemeinsamen Baustein aller RIEMER Tools – gleiche Fenster und Abläufe wie in den anderen Tools.
- **Neue Begriffe:** Datenquelle **A · Lokal**, **B · Ordner**, **C · Server** und Stufe **1 · settings** (Ansicht, Hell/Dunkel, Favoriten), **2 · datenbank** (+ Szene), **3 · storage** (+ alle Geometrien) – kurz z. B. C3.
- **„Backup einrichten“:** zeigt oben, was die Lizenz höchstens erlaubt (z. B. „Lizenz: höchstens C3“) und das Kontingent. Du wählst Datenquelle und Stufe darunter; was über der Lizenz liegt, ist gesperrt („· durch die Lizenz begrenzt“). Die Wahl gilt für MESH.ritl auf allen Geräten, „Vorgabe der Lizenz verwenden“ setzt sie zurück.
- **Datenquelle wechseln** mit Rückfrage – die Szene wird dabei übernommen (in den Ordner geschrieben bzw. mit dem Server abgeglichen).
- **Fenster „Backup“ › 03 Zentral:** Stände der Historie lassen sich mit 🗑 löschen; darunter steht die Belegung „x von y MB“.
- **C3:** Die Geometrien gehen über den Server auf alle Geräte; ein neues Gerät baut die Szene samt Modellen ohne Rückfrage auf.

**Geändert**
- Mit Lizenz gilt die Vorgabe sofort, ohne dass sich „Backup einrichten“ öffnet (nur bei B ohne verknüpften Ordner).
- ★ Favoriten teilen im Ordner nutzt den Ordner aus dem Backup (02 OneDrive & SharePoint) wie bisher.
- Backups bis V2.6 (auch mit Geometrien) und reine Szenen-Dateien lassen sich weiter wiederherstellen; „automatisch im Ordner sichern“ bleibt eingeschaltet.

**Behoben**
- Ein neues Gerät mit Datenquelle C oder B fragt nicht mehr fälschlich „Neuerer Stand am Server/im Ordner“.

## V2.6 · 19.11.2026 · DEV
**Neu**
- **Backup-Stufe je Lizenz:** Die Stufe (settings, datenbank oder storage) legt der Anbieter im Lizenz-Admin fest. Sie gilt auf allen Geräten und in allen RIEMER Tools – das Backup muss nicht mehr auf jedem Gerät eingerichtet werden. Mit storage werden bei „Server ist die Datenquelle“ auch die Geometrien auf jedem Gerät abgeglichen.
  - Lokal (01) gilt die Stufe der Lizenz (bei A mindestens datenbank). Zentral (02): bei B die Stufe der Lizenz (mindestens datenbank), bei A settings, ohne Server-Freigabe höchstens datenbank.
  - Zentrales Sichern ist mit Lizenz immer eingeschaltet. Nur „automatisch im verknüpften Ordner sichern“ bleibt je Gerät (der Ordner muss auf jedem Gerät verknüpft werden).
- „Backup einrichten“ öffnet sich mit Lizenz nicht mehr von selbst (nur bei A, solange kein Ordner verknüpft ist) und zeigt oben die Stufe der Lizenz; die Auswahl ist gesperrt („durch die Lizenz festgelegt“). Auch die Stufe im Backup-Dialog unter 01 Lokal ist dann fest.

**Geändert**
- Von der Lizenz festgelegte Häkchen und Stufen (Datenquelle A und B) tragen den Hinweis „durch die Lizenz festgelegt“ – die Sperre ist gewollt.
- Gesperrte storage-Zeile unter 02 Zentral: „nur mit ‚Server ist die Datenquelle‘ (Freigabe im Admin)“; Hinweis bei fehlender Freigabe: „Freigabe im Admin“ statt „beim Anbieter anfragen“.
- In der Admin-Vorschau steht „Admin-Vorschau – zentrale Funktionen hier nicht verfügbar“; dort wird nichts mehr zentral gesichert.

**Behoben**
- Datenquelle B (Server ist die Datenbank): storage ist unter 02 Zentral immer wählbar, auch wenn die Prüfung am Server gerade nicht klappt, und springt nach „Übernehmen“ nicht mehr auf datenbank zurück.

## V2.5 · 19.11.2026 · DEV
**Geändert**
- Nach „Stand aus dem Ordner übernehmen“, „Serverstand übernehmen“ und „Backup wiederherstellen“ lädt MESH.ritl die Seite nicht mehr neu, sondern baut die Szene direkt neu auf. Favoriten und Hell/Dunkel gelten sofort.
- Ein neues Gerät ohne eigene Modelle übernimmt den Stand aus dem Ordner bzw. vom Server ohne Rückfrage.

**Behoben**
- Direkt nach einer Übernahme konnten beim Neuladen die gerade gespeicherten Daten fehlen (Szene, Favoriten, Ordnerstand) – das Gerät stand dann leer da und fragte erneut. Da nicht mehr neu geladen wird, tritt das nicht mehr auf; fehlen die Daten im Browser doch einmal, holt MESH.ritl sie still aus dem Ordner bzw. vom Server zurück.

## V2.4 · 19.11.2026 · DEV
**Behoben**
- Datenquelle A: Ändert ein Gerät nur Einstellungen, während ein anderes Gerät die Ordner-Datei neu geschrieben hat, holt es den neueren Stand, statt fälschlich ‚Neuerer Stand im Ordner‘ zu fragen.

## V2.3 · 19.11.2026 · DEV
**Behoben**
- Datenquelle A (Ordner ist die Datenbank): Ändert ein anderes Gerät nur Einstellungen (z. B. Hell/Dunkel, Sprache, Ansicht, Favoriten), fragt MESH.ritl nicht mehr fälschlich „Neuerer Stand im Ordner“ und lädt nicht unnötig neu. Für den Ordner zählt nur noch die Szene samt Dateien; die Einstellungen gleicht der Server ab.
- Gibt es gleichzeitig eine Abfrage für den Ordner und eine für den Server, kommen sie nacheinander; nach „Meinen Stand behalten“ gleicht MESH.ritl den Server neu ab, statt eine veraltete Abfrage zu zeigen.
- „Ordner verknüpfen“ in „Backup einrichten“: Der Abgleich startet erst mit „Übernehmen“, die Abfrage schiebt sich nicht mehr über das offene Fenster.

## V2.2 · 19.11.2026 · DEV
**Neu**
- **Server als Datenquelle (RITL-Sync):** In „Backup einrichten“ › 02 Zentral lässt sich „Server ist die Datenquelle“ einschalten (Stufe `settings`, `datenbank` oder `storage`). MESH.ritl lädt dann beim Start den Serverstand und schreibt jede Änderung nach wenigen Sekunden zurück – so arbeiten mehrere Geräte mit derselben Szene. Ein neuerer Stand wird übernommen und die Ansicht neu geladen.
- Jeder Stand am Server hat eine Nummer. Hat ein anderes Gerät inzwischen gespeichert und gibt es auch hier Änderungen, fragt das Tool: „Serverstand übernehmen“ oder „Meinen Stand behalten“. Neuere Stände anderer Geräte werden beim Zurückkehren ins Fenster und jede Minute erkannt und ohne eigene Änderungen automatisch geladen.
- **storage über den Server:** Mit „Server ist die Datenquelle“ werden die Geometrien der Modelle (Dateiablage) einzeln am Server abgelegt und auf allen Geräten abgeglichen – zusammen höchstens 50 MB je Lizenz.
- **Datenquelle je Lizenz (Admin):** Welche Variante gilt, legt der Anbieter im Lizenz-Admin fest.
  - **A · Ordner ist die Datenbank (Datenhoheit):** Die Datei `Backup_MESH-ritl.json` im verknüpften OneDrive-/SharePoint-Ordner ist der aktuelle Stand. MESH.ritl lädt sie beim Start, schreibt jede Änderung nach wenigen Sekunden zurück und erkennt Änderungen anderer Geräte (beim Zurückkehren ins Fenster und alle 20 s). Bei gleichzeitigen Änderungen fragt das Tool „Stand im Ordner übernehmen“ oder „Meinen Stand behalten“; Konfliktkopien von OneDrive werden angezeigt. Am Server liegen nur die Einstellungen (settings) samt Ordnername.
  - **B · Server ist die Datenbank:** „Server ist die Datenquelle“ ist automatisch eingeschaltet (Stufe datenbank oder storage) – auf allen Geräten und in jedem Browser.
- „Backup einrichten“ zeigt die Variante der Lizenz und sperrt die Auswahl, die dazu nicht passt.

**Geändert**
- „Server ist die Datenquelle“ ist nur wählbar, wenn die Lizenz im Admin dafür freigegeben ist; sonst ist das Häkchen gesperrt mit Hinweis.
- Status im Backup-Dialog und am Backup-Symbol zeigt die Datenquelle mit Stand-Nummer. Ohne Netz wird gesammelt und beim Wiederverbinden abgeglichen; die 10-Tage-Historie läuft weiter.
- Bei Variante A ersetzt der Ordner-Abgleich das bisherige „automatisch im Ordner sichern“ (kein doppeltes Schreiben derselben Datei).
- Variante A funktioniert nur in Chrome oder Edge am Computer. In Safari, Firefox und auf iPhone/iPad erklärt das Tool das im Backup-Dialog.

**Behoben**
- Ausgeblendete Häkchen in den Backup-Dialogen werden wirklich ausgeblendet.

## V2.1 · 19.11.2026
**Neu**
- Ansicht sperren: „🔓 Ansicht“ in der Ansichtsleiste bzw. Taste V – Kamera fest (kein Drehen, Zoomen, Einpassen, Ansichtswürfel), Objekte bleiben wähl- und bearbeitbar; die gesperrte Ansicht bleibt nach dem Neuladen.
- Szene wird automatisch im Browser gespeichert (Modelle, Lage, Farben, Grundkörper, SCAD-Parameter) und beim Öffnen wiederhergestellt; Geometrien in der Dateiablage RITLF (IndexedDB `mesh_files`).
- Backup-Stufen nach RIEMER-Webapp-Design: settings · datenbank · storage. Backup-Dialog mit 01 Lokal (eine Datei `Backup_MESH-ritl.json`, wird überschrieben), 02 OneDrive & SharePoint (verknüpfter Ordner, automatisch sichern), 03 Zentral (tool-backup, Historie 10 Tage, storage gesperrt). Modal „Backup einrichten“ beim ersten Start mit komprimierten Größen.
- ★ Favoriten: Grundkörper-Vorlagen (Form, Maße, Farbe) speichern und einfügen; Export/Import und Team-Datei `MESH-ritl_Favoriten.json` im OneDrive-Ordner.

**Geändert**
- Header nach Regeln: nur ★ Favoriten (mit Zähler), Backup (mit Backup-Symbol Ordner/Wolke), Neu beginnen. „Datei öffnen“ und „Konverter“ nur noch in der Werkzeugleiste.
- „Neu beginnen“ leert Szene und gespeicherte Geometrien; Einstellungen und Favoriten bleiben.

## V2.0 · 19.11.2026
**Neu**
- Grundkörper erstellen: Quader, Zylinder, Rohr, Kugel, Halbkugel, Kegel, Pyramide, Prisma, Torus, Keil – Maße in mm, nachträglich über „⚙ Maße“ änderbar.

**Geändert**
- Objekte lassen sich erst nach dem Auswählen verschieben; Klick ins Leere hebt die Auswahl auf.
- Ansichtsknöpfe durch den Ansichtswürfel ersetzt (Tasten 1–5 bleiben).

## V1.9 · 19.11.2026
**Neu**
- Abmessungen wahlweise proportional oder einzeln: Schalter „🔗 proportional / einzeln“ im Objekt-Fenster (gekoppelt mit Box 02).
- Achsen-Werkzeug „⤢ Skalieren“ (R) mit Griffen je Achse; Klick auf einen Griff öffnet die Eingabe des Zielmaßes in mm (Schnellwerte 50/90/110/200 %).

## V1.8 · 19.11.2026
**Neu**
- „⇥ Auf Ebene schieben“ und „⊡ Fläche an Fläche“: Fläche am Objekt und Zielfläche an einem anderen Objekt anklicken.
- Ausrichten (links/rechts, vorne/hinten, unten/oben, Mitte X/Y/Z) und Verteilen in X/Y/Z, Bezug Auswahl oder Basis-Objekt.
- Ansichtswürfel unten links (Flächen, Kanten, Ecken anklickbar).

## V1.7 · 19.11.2026
**Neu**
- Achsen-Werkzeug zum Verschieben (W) und Drehen (E) mit Maßeingabe per Klick auf Pfeil/Ring, Umschalter Global/Objekt-Koordinaten (L), Einrasten mit Shift.

## V1.6 · 19.11.2026
**Neu**
- Kombinieren mit Manifold: Vereinigen, Abziehen, Schnittmenge, Einlegen/Eingießen (mit Spiel), konvexe Hülle, an Höhe teilen, in Einzelteile trennen – mit Rückgängig.

## V1.5 · 19.11.2026
**Neu**
- Objekte auf dem Druckbett ziehen (auch mehrere gemeinsam).
- ↺ Zurücksetzen an allen Bereichen mit änderbaren Werten (Objekte auf Ladezustand, Einstellungen, Konverter, SCAD-Parameter und -Code).

## V1.4 · 18.11.2026
**Neu**
- Parametrische OpenSCAD-Dateien: Customizer-Parameter, Code bearbeiten, Rendern im Browser, `.scad` speichern, Vorlagen „Box mit Deckel“ und „Rohr-Clip“.

**Behoben**
- SVG/PNG/WEBP ließen sich in Safari nicht einlesen (SVG wird jetzt selbst gezeichnet, Bilder über createImageBitmap, Fehler werden angezeigt).

## V1.3 · 18.11.2026
**Neu**
- Mehrfachauswahl (Shift/Strg+Klick, „⊕ Mehrfach“, Strg+A).
- Konverter: Bild/SVG/Text → 3D als Logo (Inlay/Erhaben/Flach mit Platte), Relief oder Lithophane.

## V1.2 · 18.11.2026
**Neu**
- Kontext-Fenster in der 3D-Ansicht bei Objektauswahl.

## V1.1 · 18.11.2026
**Neu**
- Bearbeiten (Position, Größe, Drehen, Spiegeln, Fläche aufs Bett, Duplizieren, Rückgängig) und Export für den Slicer (3MF mit Farben, STL je Teil, STL zusammengeführt).

**Behoben**
- STL-Dateien ließen sich über „klicken zum Auswählen“ nicht öffnen.

## V1.0 · 18.11.2026
**Neu**
- Erste Version: STL, 3MF, OBJ, PLY, GLB/GLTF anzeigen, Teile-Liste, Info, Druckbett, Schnitt in Z, PNG, Hell/Dunkel.
