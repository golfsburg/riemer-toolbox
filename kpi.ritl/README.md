# KPI.ritl

Zielmanagement für Teamleiter: Ziele je Rolle aus Vorlagen anlegen, gewichten und mit Schwellen (Strong 1.0 / Outstanding 2.0) bewerten, je Mitarbeiter individuell übersteuern, Ist-Werte monatlich erfassen und auswerten · #ritl_kpi

**Online:** https://golfsburg.github.io/riemer-toolbox/kpi.ritl/
**Lizenz:** proprietär – siehe [LICENSE](LICENSE). Der Quellcode ist nicht öffentlich; ausgeliefert wird das Tool über die RIEMER Toolbox.

## Nutzung
`index.html` ist nur die **Loader-Seite**: Sie prüft die Lizenz und lädt danach das Tool vom Lizenzserver.
Das Tool läuft als Single-File-App im Browser (Computer, Tablet, Handy – auch als Home-Bildschirm-App).

Module: DASHBOARD · ROLLENZIELE · MITARBEITER · BONUS · MERIT · VERLAUF (Jahresverlauf) · VORLAGEN.
Mitgeliefert ist eine Startvorlage (Engineering, Basis 2026) mit 13 Zielarten und 10 Rollen.

## Datenschutz und Backup
- Rollen, Ziele, Mitarbeiter und Ist-Werte werden **lokal** im Browser gespeichert.
- Backup als Datei `Backup_KPI-ritl.json` oder in einen OneDrive-/SharePoint-Ordner.
- **Personenbezogene Daten:** Mitarbeiter-, Ziel- und Bonuswerte sind personenbezogen. Der Abgleich über den
  RIEMER-Server (zentrales Backup) ist standardmäßig **aus** und nur einzuschalten, wenn das im Unternehmen erlaubt ist.

## Home-Bildschirm-App (Regel S-29)
`manifest.webmanifest` und die Symbole `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`
liegen in diesem Ordner (erzeugt mit `scripts/app_icons.mjs` und `scripts/app_manifest.mjs` im privaten Repo).

© 2026 Peter Riemer
