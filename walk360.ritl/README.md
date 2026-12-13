# WALK360.ritl

360°-Rundgang aus eigenen Fotos (Insta360 X6, equirektangulare JPGs) mit Pfeil-Navigation wie bei Street View · RIEMER Tools `#ritl_walk360`.

**Online:** https://golfsburg.github.io/riemer-toolbox/walk360.ritl/
**Lizenz:** `LicenseRef-Proprietary` – siehe [LICENSE](LICENSE)

> 🔒 Geschütztes Tool: `index.html` ist nur die Schlüssel-Abfrage (Tool-ID `walk360-ritl`). Der eigentliche Code wird nach
> erfolgreicher Lizenzprüfung vom Server geladen – siehe [`../lizenz/LIZENZVERWALTUNG.md`](../lizenz/LIZENZVERWALTUNG.md).

## Bereiche
**FOTOS.ritl** – Bildordner wählen oder Fotos hineinziehen; Zeit, GPS und Blickrichtung (XMP PoseHeading, EXIF GPSImgDirection)
werden aus den Bilddaten gelesen. Standpunkte mit Name, Zeit und Notiz; Verbindungen automatisch aus Zeitfolge und GPS-Nähe.
**RUNDGANG.ritl** – 360°-Ansicht (ziehen, zoomen, Touch), Pfeile zum Weitergehen (Blickrichtung bleibt erhalten),
Pfeile von Hand setzen, verschieben, löschen; Nord-Ausrichtung je Bild mit Kompass.

**Typ dokument:** Ein Rundgang ist eine Datei `Name.walk360.ritl` (Baustein ritl-doc). **Ordner-Modus:** Die Fotos bleiben
im Bildordner neben der Projektdatei – die Datei speichert nur Verweise. Bilder werden weder in den Browser-Speicher kopiert
noch hochgeladen; große Bilder werden nur für die Anzeige verkleinert (4096 px Handy, 8192 px Desktop).

**Viewer:** [Pannellum](https://pannellum.org) 2.5.6 (MIT-Lizenz, © Matthew Petroff), im Tool eingebettet – läuft ohne Internet.

Änderungen je Version: [CHANGELOG](CHANGELOG.md)

## Home-Bildschirm-App (Regel S-29)
`manifest.webmanifest` und die Symbole (`apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`) liegen in diesem Ordner
und sind in `index.html` und im Tool-Head verlinkt.

© 2026 Peter Riemer · toolbox@riemer.co
