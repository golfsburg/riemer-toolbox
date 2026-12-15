# CHANGELOG – WALK360.ritl (RIEMER Tools)

360°-Rundgang aus Insta360-Fotos mit Pfeil-Navigation · #ritl_walk360
Neueste Version oben.

## V1.0.2 · 15.12.2026 · DEV
**Behoben**
- **Vorhandener Stand wird nicht mehr als leer verworfen (R-32, A-200):** Liegt im Tool noch ein Stand ohne Projektdatei, bietet der Startbereich „WALK360 – Projekt“ „Mit diesem Stand weiterarbeiten“ an; **Neu** und **Öffnen …** fragen bei so einem Stand vorher nach. Nur ein leeres Tool startet ein neues Projekt ohne Rückfrage.
- Als Stand zählen Standpunkte, Fotos, Anhänge, Titel/Ordner, Plan-Ursprung oder geänderte Projekt-Einstellungen; Kennungen und Zeitstempel nicht.

**Geändert**
- Baustein ritl-doc 1.3 → 1.4.2 (Regel S-35), Projekt-Adapter mit eigener Leer-Prüfung (`istLeer`).

## V1.0.1 · 15.12.2026 · DEV
**Geändert**
- Gleicher Stand wie Beta V1.0 – neue Dev-Version, damit Dev-Lizenzen wieder den Kanal dev bekommen.

## V1.0 · 15.12.2026 · BETA
Freigabe-Fassung aus DEV V0.3.5 – fasst die DEV-Versionen V0.1.0 bis V0.3.5 zusammen (Details in den Einträgen darunter).

**Neu**
- **Art je Standpunkt – Übergang oder View Point (A-189):** Jeder Standpunkt hat eine Art. **Übergang** zeigt wie bisher den Kreis mit Pfeil, **View Point** einen Kreis mit Auge. Die Art bestimmt das Symbol aller Pfeile, die auf diesen Standpunkt zeigen – im Rundgang, im geteilten Viewer (HTML-Paket, Ein-Datei-HTML) und im Mini-Plan (View Points gelb). Im Grundriss tragen View Points ein kleines Auge am Punkt.
- **Bezeichnung und Art im Plan bearbeiten:** In PLAN.ritl, Box 02 „Standpunkt im Plan“, lassen sich Bezeichnung und Art (Symbol) direkt ändern; ebenso in RUNDGANG.ritl, Box 02 „Standpunkt“.
- **Info-Hotspots im Bild (Stufe ②):** „ⓘ Infos setzen“ einschalten und ins Bild tippen = neue Info – Art **Text, Foto, PDF oder Link**, mit Titel und Text. Ohne Bearbeiten öffnet ein Tipp auf die Info ihren Inhalt (Foto groß, PDF öffnen/herunterladen, Link in neuem Fenster). Infos lassen sich ändern, verschieben und löschen; „+ Info in Blickrichtung“ setzt eine Info dort, wohin man gerade schaut.
- **Liste aller Info-Hotspots** im Rundgang (Box „Info-Hotspots“): Infos des Standpunkts mit Ansehen/Bearbeiten/Löschen und alle Infos des Rundgangs – antippen = hingehen und öffnen.
- **Anhänge in der Projektdatei:** Fotos (JPG, PNG, WebP bis 30 MB) werden auf 2048 px verkleinert, PDFs bis 15 MB; beides steckt in der `.walk360.ritl`.
- **TEILEN.ritl – neues Modul zum Weitergeben, alles im Browser, nichts wird hochgeladen:**
  - **HTML-Paket (ZIP)** für Webseite, SharePoint, GitHub Pages oder Netlify, per iframe einbettbar: `index.html` + `tour.json` + Bilder 4096 px (Handy) und wahlweise 8192 px (Desktop) + Anhänge. Voll interaktiv mit Pfeilen, Info-Hotspots und Mini-Plan; `index.html#3` öffnet Standpunkt 3.
  - **Ein-Datei-HTML (offline):** eine einzige Datei mit allen Fotos (4096 px) und Anhängen – per Doppelklick am Mac oder Windows-PC öffnen, per USB-Stick oder Mail weitergeben.
  - **360°-Fotos JPG mit XMP:** je Standpunkt ein JPG mit Panorama-Kennung (GPano, Blickrichtung) für Facebook, Google Maps und 360°-Betrachter; GPS und Aufnahmezeit bleiben erhalten bzw. werden ergänzt. Wahlweise aus dem Original in voller Auflösung oder aus der Fassung der Projektdatei. Als ZIP.
  - Der Viewer (Pannellum 2.5.6, MIT-Lizenz, Lizenztext liegt bei) steckt im Export und läuft ohne Internet. Mitgegeben werden nur Fotos, Namen, Pfeile, Infos und die Lage im Grundriss in Metern – keine GPS-Koordinaten, Dateinamen oder Lizenzdaten; die Fotos im HTML-Export sind ohne Bild-Metadaten.
- **PLAN.ritl – neutraler Grundriss aus GPS (Schritt ②):** Die Standpunkte stehen nach GPS auf einem neutralen Raster in Metern mit Maßstab und Nordpfeil. Punkte lassen sich verschieben (Lage von Hand), der Blickkegel je Foto lässt sich am Griff drehen (= Nord dieses Fotos), mit „↔ Übergang ziehen“ entsteht von Punkt zu Punkt ein Pfeil mit Gegenpfeil – die Richtung im Bild kommt aus Plan-Lage und Nord. Linie antippen = Übergang löschen. Zoom per Mausrad, zwei Finger oder +/−, „Einpassen“, „🔒 Fixieren“.
- **Fotos ohne GPS:** stehen in Aufnahmezeit in der Liste „Ohne Lage“ am Rand; antippen und in den Plan tippen setzt den Standpunkt dort.
- **Mini-Plan im Rundgang:** unten links mit Standort und Blickkegel, der beim Umsehen mitdreht; Punkt antippen = dorthin springen.
- **Fotos in der Projektdatei:** Die `.walk360.ritl` enthält je Foto eine verkleinerte Fassung – wählbar 4096 px (Standard, ca. 2 MB je Foto) oder 8192 px (ca. 6 MB). Ein Rundgang lässt sich so allein öffnen und weitergeben. Die Originale bleiben im Bildordner und lassen sich jederzeit neu verbinden (volle Auflösung).
- **Große Projekte:** Hinweis „Großes Projekt“ ab 200 MB; der Zwischenspeicher im Browser läuft ab 300 MB nur noch alle 5 Minuten.
- **Neues Tool WALK360.ritl (Idee I-067, Schnitt 1):** eigene 360°-Fotos zu einem begehbaren Rundgang verbinden – Pfeile im Bild führen zum nächsten Standpunkt, ähnlich wie bei Street View.
- **Projektdatei im Ordner-Modus:** Ein Rundgang ist eine Datei `Name.walk360.ritl` (Neu · Öffnen · Speichern · Speichern unter im Header). Die Fotos bleiben im Bildordner, die Datei speichert nur Dateinamen, Pfeile, Nord-Ausrichtung und Notizen. Beim nächsten Öffnen fragt der Browser nach dem Zugriff auf den Bildordner; ohne Ordner-Zugriff (z. B. iPhone) werden neu gewählte Fotos über den Dateinamen zugeordnet.
- **Import von 360°-Fotos:** Bildordner wählen, Fotos auswählen oder hineinziehen (JPG 2:1, z. B. Insta360 X6 aus Insta360 Studio). Aufnahmezeit, GPS und Blickrichtung (XMP PoseHeading bzw. EXIF GPSImgDirection) werden gelesen; Bilder, die nicht 2:1 sind, werden gemeldet.
- **360°-Viewer:** ziehen = umsehen, Mausrad bzw. zwei Finger = Zoom, Kompass, Vollbild (am iPhone als Vollfenster). Große Bilder (8192 px) werden für die Anzeige verkleinert – „Anzeige-Fassung“ automatisch (Handy 4096 px, Desktop 8192 px) oder fest.
- **Pfeil-Verbindungen:** automatisch aus Zeitfolge und GPS-Nähe (Abstand einstellbar), Richtung aus GPS-Peilung und Nord. Von Hand: „✎ Pfeile bearbeiten“, ins Bild tippen = neuer Pfeil (mit Gegenpfeil), auf einen Pfeil tippen = Ziel ändern, verschieben, löschen. Beim Weitergehen bleibt die Blickrichtung erhalten.
- **Nord-Ausrichtung je Bild:** „Blickrichtung = Norden“ oder Gradzahl eintragen; automatische GPS-Pfeile richten sich danach neu aus.
- **Standpunkt-Liste:** Vorschaubild, Name, Zeit, GPS, Nord, Pfeile, Notiz, Reihenfolge ändern, entfernen, nach Zeit sortieren.
- Viewer: Pannellum 2.5.6 (MIT-Lizenz).

**Geändert**
- **Bezeichnung ist optional:** Bleibt sie leer, wird nur das Symbol gezeigt – ohne Beschriftung im Bild, im Grundriss und im geteilten Rundgang (vorher stand dort der Foto-Dateiname bzw. „Standpunkt n“). Für Bildschirmleser heißt der Punkt dann „Standpunkt n“.
- Projektdatei: neues Feld `art` je Standpunkt. Ältere Projektdateien ohne Art öffnen unverändert, alle Standpunkte gelten dann als Übergang.
- **Härtung der Datei-Bausteine (R-30, A-180):** ritl-doc 1.3 – keine unbehandelte Promise-Rejection mehr, eine abgewiesene Datei (z. B. neueres Dateiformat) wird gemeldet, und der Zwischenspeicher bleibt erhalten, wenn das Wiederherstellen misslingt. ritl-bk 2.16 – Texte im Backup-Dialog werden vollständig maskiert (auch `'`), die Stand-Nummer im Konfliktdialog ebenso. Am Verhalten ändert sich sonst nichts.
- **Eine Meldung statt zwei:** Wird eine Projektdatei aus einer neueren WALK360-Version abgewiesen (Format > 3), erscheint nur noch WALKs eigener Hinweis – ritl-doc 1.3 zeigt ihn nicht ein zweites Mal.
- **„Ausrichtung“ statt „Nord je Foto“:** Norden ist für alle Fotos gleich – gemeint war immer, wohin die Bildmitte eines Fotos zeigt (je nach Drehung der Kamera beim Auslösen). Texte entsprechend klarer: Griff am Blickkegel = „Foto ausrichten (wohin zeigt die Bildmitte?)“, Feld „Ausrichtung des Fotos (Bildmitte, ° von Nord)“, Box „Ausrichtung und Pfeile“; die Anleitung erklärt, wozu die Ausrichtung dient (Pfeile, Blickrichtung, Mini-Plan) und dass der Kompass der Kamera in Gebäuden oft ungenau ist.
- Hinweis, wenn alle Anhänge zusammen die Projektdatei über 200 MB vergrößern.
- Projektdatei Format 3 (Info-Hotspots und Anhänge). Dateien aus V0.1.x und V0.2.x lassen sich weiter öffnen; eine Datei aus einer neueren WALK360-Version wird mit Hinweis abgewiesen, das offene Projekt bleibt erhalten.
- Links in Infos nur mit `https://`, `http://` oder `mailto:` („www.…“ wird zu https); Texte erscheinen immer als reiner Text. Anhänge werden beim Öffnen einer Projektdatei auf Art und Größe geprüft.
- Größenangaben unter 1 MB in KB.
- Automatische Pfeile und „Verbindungen vorschlagen“ nutzen die Plan-Lage (von Hand gesetzt, sonst GPS); verschobene Punkte und gedrehte Blickkegel richten automatische und im Plan gezogene Pfeile neu aus. Von Hand im Bild gesetzte Pfeile bleiben.
- FOTOS.ritl zeigt, wie viele Originale verbunden sind und wie groß die Fotos in der Projektdatei sind.
- Projektdatei Format 2 (Fotos, Plan-Lage, Fotogröße); Dateien aus V0.1.x lassen sich weiter öffnen. Fotos aus der Datei werden beim Öffnen geprüft (nur lesbare JPEGs, die zu einem Standpunkt gehören).
- **Viewer eingebettet:** Pannellum 2.5.6 ist jetzt im Tool enthalten (MIT-Lizenztext im Code) statt von jsDelivr geladen – kein fremder Code aus dem Netz mehr, der 360°-Viewer läuft auch ohne Internet.
- **Englisch:** Alle Texte des Tools, der Bausteine und des Viewers sind auf Englisch umschaltbar (DE/EN im Header).
- **Lizenzhinweis sichtbar:** „Pannellum 2.5.6 © Matthew Petroff, MIT-Lizenz“ in der Fußzeile und in der Anleitung.

**Behoben**
- **Keine zusätzliche TXT-Datei mehr beim Speichern am iPhone/iPad (A-190):** Beim Speichern (Rundgang, HTML-Paket, Backup) öffnet das Teilen-Blatt jetzt nur mit der Datei, ohne Titel – iOS hat den Titel bei „In Dateien sichern“ bisher als eigene `.txt` daneben abgelegt. Datei, Dateiname und Format bleiben gleich (Regel S-34).
- **Teilen ohne versteckte Kameradaten:** Die Fotos im HTML-Paket und im Ein-Datei-HTML werden jetzt immer neu kodiert. So bleiben weder EXIF/GPS/XMP noch Kamera-Anhänge hinter dem Bildende (z. B. Insta360-Trailer mit Gyro- und GPS-Daten) im geteilten Rundgang.
- **Neutrale Namen im Export:** Anhänge heißen im Export neutral (z. B. `001-1.pdf`) statt mit ihrem Original-Dateinamen; Standpunkte ohne eigenen Namen erscheinen als „Standpunkt 1, 2 …“ statt mit dem Foto-Dateinamen.
- Eine Projektdatei aus einer neueren WALK360-Version wird ohne Fehlermeldung in der Konsole abgewiesen; das offene Projekt bleibt.
- Handy: Das Einbettungs-Feld in TEILEN.ritl löst beim Antippen keinen Zoom mehr aus (16 px).
- **Handy: Namensfeld unter der Tastatur:** Beim Eingeben des Dateinamens („Speichern unter …“) und in anderen Fenstern am Handy deckte die Bildschirmtastatur das Eingabefeld ab. Das Fenster rückt jetzt über die Tastatur.
- **Fremde oder beschädigte Projektdateien:** Beim Öffnen einer `.walk360.ritl` werden Felder geprüft und bereinigt (Zeit als Text, GPS nur mit gültiger Breite/Länge, doppelte Standpunkt-IDs ersetzt, Pfeile ohne Ziel oder auf sich selbst verworfen, höchstens 2000 Standpunkte und 20 Pfeile je Standpunkt). Was verworfen wurde, meldet ein Hinweis.
- **Bilddaten nicht lesbar:** Lassen sich Zeit, GPS oder Richtung eines Fotos nicht lesen, meldet das Tool jetzt die betroffenen Dateien, statt still weiterzumachen.

## V0.3.5 · 15.12.2026 · DEV
**Behoben**
- **Keine zusätzliche TXT-Datei mehr beim Speichern am iPhone/iPad (A-190):** Beim Speichern (Rundgang, HTML-Paket, Backup) öffnet das Teilen-Blatt jetzt nur mit der Datei, ohne Titel – iOS hat den Titel bei „In Dateien sichern“ bisher als eigene `.txt` daneben abgelegt. Datei, Dateiname und Format bleiben gleich (Regel S-34).

## V0.3.4 · 15.12.2026 · DEV
**Neu**
- **Art je Standpunkt – Übergang oder View Point (A-189):** Jeder Standpunkt hat eine Art. **Übergang** zeigt wie bisher den Kreis mit Pfeil, **View Point** einen Kreis mit Auge. Die Art bestimmt das Symbol aller Pfeile, die auf diesen Standpunkt zeigen – im Rundgang, im geteilten Viewer (HTML-Paket, Ein-Datei-HTML) und im Mini-Plan (View Points gelb). Im Grundriss tragen View Points ein kleines Auge am Punkt.
- **Bezeichnung und Art im Plan bearbeiten:** In PLAN.ritl, Box 02 „Standpunkt im Plan“, lassen sich Bezeichnung und Art (Symbol) direkt ändern; ebenso in RUNDGANG.ritl, Box 02 „Standpunkt“.

**Geändert**
- **Bezeichnung ist optional:** Bleibt sie leer, wird nur das Symbol gezeigt – ohne Beschriftung im Bild, im Grundriss und im geteilten Rundgang (vorher stand dort der Foto-Dateiname bzw. „Standpunkt n“). Für Bildschirmleser heißt der Punkt dann „Standpunkt n“.
- Projektdatei: neues Feld `art` je Standpunkt. Ältere Projektdateien ohne Art öffnen unverändert, alle Standpunkte gelten dann als Übergang.

## V0.3.3 · 14.12.2026 · DEV
**Geändert**
- **Härtung der Datei-Bausteine (R-30, A-180):** ritl-doc 1.3 – keine unbehandelte Promise-Rejection mehr, eine abgewiesene Datei (z. B. neueres Dateiformat) wird gemeldet, und der Zwischenspeicher bleibt erhalten, wenn das Wiederherstellen misslingt. ritl-bk 2.16 – Texte im Backup-Dialog werden vollständig maskiert (auch `'`), die Stand-Nummer im Konfliktdialog ebenso. Am Verhalten ändert sich sonst nichts.
- **Eine Meldung statt zwei:** Wird eine Projektdatei aus einer neueren WALK360-Version abgewiesen (Format > 3), erscheint nur noch WALKs eigener Hinweis – ritl-doc 1.3 zeigt ihn nicht ein zweites Mal.
## V0.3.2 · 14.12.2026 · DEV
**Geändert**
- **„Ausrichtung“ statt „Nord je Foto“:** Norden ist für alle Fotos gleich – gemeint war immer, wohin die Bildmitte eines Fotos zeigt (je nach Drehung der Kamera beim Auslösen). Texte entsprechend klarer: Griff am Blickkegel = „Foto ausrichten (wohin zeigt die Bildmitte?)“, Feld „Ausrichtung des Fotos (Bildmitte, ° von Nord)“, Box „Ausrichtung und Pfeile“; die Anleitung erklärt, wozu die Ausrichtung dient (Pfeile, Blickrichtung, Mini-Plan) und dass der Kompass der Kamera in Gebäuden oft ungenau ist.

## V0.3.1 · 13.12.2026 · DEV
**Behoben**
- **Teilen ohne versteckte Kameradaten:** Die Fotos im HTML-Paket und im Ein-Datei-HTML werden jetzt immer neu kodiert. So bleiben weder EXIF/GPS/XMP noch Kamera-Anhänge hinter dem Bildende (z. B. Insta360-Trailer mit Gyro- und GPS-Daten) im geteilten Rundgang.
- **Neutrale Namen im Export:** Anhänge heißen im Export neutral (z. B. `001-1.pdf`) statt mit ihrem Original-Dateinamen; Standpunkte ohne eigenen Namen erscheinen als „Standpunkt 1, 2 …“ statt mit dem Foto-Dateinamen.
- Eine Projektdatei aus einer neueren WALK360-Version wird ohne Fehlermeldung in der Konsole abgewiesen; das offene Projekt bleibt.
- Handy: Das Einbettungs-Feld in TEILEN.ritl löst beim Antippen keinen Zoom mehr aus (16 px).

**Geändert**
- Hinweis, wenn alle Anhänge zusammen die Projektdatei über 200 MB vergrößern.

## V0.3.0 · 13.12.2026 · DEV
**Neu**
- **Info-Hotspots im Bild (Stufe ②):** „ⓘ Infos setzen“ einschalten und ins Bild tippen = neue Info – Art **Text, Foto, PDF oder Link**, mit Titel und Text. Ohne Bearbeiten öffnet ein Tipp auf die Info ihren Inhalt (Foto groß, PDF öffnen/herunterladen, Link in neuem Fenster). Infos lassen sich ändern, verschieben und löschen; „+ Info in Blickrichtung“ setzt eine Info dort, wohin man gerade schaut.
- **Liste aller Info-Hotspots** im Rundgang (Box „Info-Hotspots“): Infos des Standpunkts mit Ansehen/Bearbeiten/Löschen und alle Infos des Rundgangs – antippen = hingehen und öffnen.
- **Anhänge in der Projektdatei:** Fotos (JPG, PNG, WebP bis 30 MB) werden auf 2048 px verkleinert, PDFs bis 15 MB; beides steckt in der `.walk360.ritl`.
- **TEILEN.ritl – neues Modul zum Weitergeben, alles im Browser, nichts wird hochgeladen:**
  - **HTML-Paket (ZIP)** für Webseite, SharePoint, GitHub Pages oder Netlify, per iframe einbettbar: `index.html` + `tour.json` + Bilder 4096 px (Handy) und wahlweise 8192 px (Desktop) + Anhänge. Voll interaktiv mit Pfeilen, Info-Hotspots und Mini-Plan; `index.html#3` öffnet Standpunkt 3.
  - **Ein-Datei-HTML (offline):** eine einzige Datei mit allen Fotos (4096 px) und Anhängen – per Doppelklick am Mac oder Windows-PC öffnen, per USB-Stick oder Mail weitergeben.
  - **360°-Fotos JPG mit XMP:** je Standpunkt ein JPG mit Panorama-Kennung (GPano, Blickrichtung) für Facebook, Google Maps und 360°-Betrachter; GPS und Aufnahmezeit bleiben erhalten bzw. werden ergänzt. Wahlweise aus dem Original in voller Auflösung oder aus der Fassung der Projektdatei. Als ZIP.
  - Der Viewer (Pannellum 2.5.6, MIT-Lizenz, Lizenztext liegt bei) steckt im Export und läuft ohne Internet. Mitgegeben werden nur Fotos, Namen, Pfeile, Infos und die Lage im Grundriss in Metern – keine GPS-Koordinaten, Dateinamen oder Lizenzdaten; die Fotos im HTML-Export sind ohne Bild-Metadaten.

**Geändert**
- Projektdatei Format 3 (Info-Hotspots und Anhänge). Dateien aus V0.1.x und V0.2.x lassen sich weiter öffnen; eine Datei aus einer neueren WALK360-Version wird mit Hinweis abgewiesen, das offene Projekt bleibt erhalten.
- Links in Infos nur mit `https://`, `http://` oder `mailto:` („www.…“ wird zu https); Texte erscheinen immer als reiner Text. Anhänge werden beim Öffnen einer Projektdatei auf Art und Größe geprüft.
- Größenangaben unter 1 MB in KB.

## V0.2.0 · 13.12.2026 · DEV
**Neu**
- **PLAN.ritl – neutraler Grundriss aus GPS (Schritt ②):** Die Standpunkte stehen nach GPS auf einem neutralen Raster in Metern mit Maßstab und Nordpfeil. Punkte lassen sich verschieben (Lage von Hand), der Blickkegel je Foto lässt sich am Griff drehen (= Nord dieses Fotos), mit „↔ Übergang ziehen“ entsteht von Punkt zu Punkt ein Pfeil mit Gegenpfeil – die Richtung im Bild kommt aus Plan-Lage und Nord. Linie antippen = Übergang löschen. Zoom per Mausrad, zwei Finger oder +/−, „Einpassen“, „🔒 Fixieren“.
- **Fotos ohne GPS:** stehen in Aufnahmezeit in der Liste „Ohne Lage“ am Rand; antippen und in den Plan tippen setzt den Standpunkt dort.
- **Mini-Plan im Rundgang:** unten links mit Standort und Blickkegel, der beim Umsehen mitdreht; Punkt antippen = dorthin springen.
- **Fotos in der Projektdatei:** Die `.walk360.ritl` enthält je Foto eine verkleinerte Fassung – wählbar 4096 px (Standard, ca. 2 MB je Foto) oder 8192 px (ca. 6 MB). Ein Rundgang lässt sich so allein öffnen und weitergeben. Die Originale bleiben im Bildordner und lassen sich jederzeit neu verbinden (volle Auflösung).
- **Große Projekte:** Hinweis „Großes Projekt“ ab 200 MB; der Zwischenspeicher im Browser läuft ab 300 MB nur noch alle 5 Minuten.

**Geändert**
- Automatische Pfeile und „Verbindungen vorschlagen“ nutzen die Plan-Lage (von Hand gesetzt, sonst GPS); verschobene Punkte und gedrehte Blickkegel richten automatische und im Plan gezogene Pfeile neu aus. Von Hand im Bild gesetzte Pfeile bleiben.
- FOTOS.ritl zeigt, wie viele Originale verbunden sind und wie groß die Fotos in der Projektdatei sind.
- Projektdatei Format 2 (Fotos, Plan-Lage, Fotogröße); Dateien aus V0.1.x lassen sich weiter öffnen. Fotos aus der Datei werden beim Öffnen geprüft (nur lesbare JPEGs, die zu einem Standpunkt gehören).

**Behoben**
- **Handy: Namensfeld unter der Tastatur:** Beim Eingeben des Dateinamens („Speichern unter …“) und in anderen Fenstern am Handy deckte die Bildschirmtastatur das Eingabefeld ab. Das Fenster rückt jetzt über die Tastatur.

## V0.1.1 · 13.12.2026 · DEV
**Geändert**
- **Viewer eingebettet:** Pannellum 2.5.6 ist jetzt im Tool enthalten (MIT-Lizenztext im Code) statt von jsDelivr geladen – kein fremder Code aus dem Netz mehr, der 360°-Viewer läuft auch ohne Internet.
- **Englisch:** Alle Texte des Tools, der Bausteine und des Viewers sind auf Englisch umschaltbar (DE/EN im Header).
- **Lizenzhinweis sichtbar:** „Pannellum 2.5.6 © Matthew Petroff, MIT-Lizenz“ in der Fußzeile und in der Anleitung.

**Behoben**
- **Fremde oder beschädigte Projektdateien:** Beim Öffnen einer `.walk360.ritl` werden Felder geprüft und bereinigt (Zeit als Text, GPS nur mit gültiger Breite/Länge, doppelte Standpunkt-IDs ersetzt, Pfeile ohne Ziel oder auf sich selbst verworfen, höchstens 2000 Standpunkte und 20 Pfeile je Standpunkt). Was verworfen wurde, meldet ein Hinweis.
- **Bilddaten nicht lesbar:** Lassen sich Zeit, GPS oder Richtung eines Fotos nicht lesen, meldet das Tool jetzt die betroffenen Dateien, statt still weiterzumachen.

## V0.1.0 · 13.12.2026 · DEV
**Neu**
- **Neues Tool WALK360.ritl (Idee I-067, Schnitt 1):** eigene 360°-Fotos zu einem begehbaren Rundgang verbinden – Pfeile im Bild führen zum nächsten Standpunkt, ähnlich wie bei Street View.
- **Projektdatei im Ordner-Modus:** Ein Rundgang ist eine Datei `Name.walk360.ritl` (Neu · Öffnen · Speichern · Speichern unter im Header). Die Fotos bleiben im Bildordner, die Datei speichert nur Dateinamen, Pfeile, Nord-Ausrichtung und Notizen. Beim nächsten Öffnen fragt der Browser nach dem Zugriff auf den Bildordner; ohne Ordner-Zugriff (z. B. iPhone) werden neu gewählte Fotos über den Dateinamen zugeordnet.
- **Import von 360°-Fotos:** Bildordner wählen, Fotos auswählen oder hineinziehen (JPG 2:1, z. B. Insta360 X6 aus Insta360 Studio). Aufnahmezeit, GPS und Blickrichtung (XMP PoseHeading bzw. EXIF GPSImgDirection) werden gelesen; Bilder, die nicht 2:1 sind, werden gemeldet.
- **360°-Viewer:** ziehen = umsehen, Mausrad bzw. zwei Finger = Zoom, Kompass, Vollbild (am iPhone als Vollfenster). Große Bilder (8192 px) werden für die Anzeige verkleinert – „Anzeige-Fassung“ automatisch (Handy 4096 px, Desktop 8192 px) oder fest.
- **Pfeil-Verbindungen:** automatisch aus Zeitfolge und GPS-Nähe (Abstand einstellbar), Richtung aus GPS-Peilung und Nord. Von Hand: „✎ Pfeile bearbeiten“, ins Bild tippen = neuer Pfeil (mit Gegenpfeil), auf einen Pfeil tippen = Ziel ändern, verschieben, löschen. Beim Weitergehen bleibt die Blickrichtung erhalten.
- **Nord-Ausrichtung je Bild:** „Blickrichtung = Norden“ oder Gradzahl eintragen; automatische GPS-Pfeile richten sich danach neu aus.
- **Standpunkt-Liste:** Vorschaubild, Name, Zeit, GPS, Nord, Pfeile, Notiz, Reihenfolge ändern, entfernen, nach Zeit sortieren.
- Viewer: Pannellum 2.5.6 (MIT-Lizenz).
