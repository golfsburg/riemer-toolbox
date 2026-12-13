# CHANGELOG – WALK360.ritl (RIEMER Tools)

360°-Rundgang aus Insta360-Fotos mit Pfeil-Navigation · #ritl_walk360
Neueste Version oben.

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
