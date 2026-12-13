# CHANGELOG – WALK360.ritl (RIEMER Tools)

360°-Rundgang aus Insta360-Fotos mit Pfeil-Navigation · #ritl_walk360
Neueste Version oben.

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
