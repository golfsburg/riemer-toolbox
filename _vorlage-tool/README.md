# TOOLNAME

Kurzbeschreibung des Tools.

**Online:** https://golfsburg.github.io/riemer-toolbox/TOOLORDNER/
**Lizenz:** MIT – siehe [LICENSE](LICENSE)

## Nutzung
`index.html` ist nur die **Loader-Seite**: Sie prüft die Lizenz und lädt danach das Tool vom Lizenzserver.

## Home-Bildschirm-App (Regel S-29)
- `manifest.webmanifest` (Name, Startadresse, `display: standalone`, Farben, Symbole) liegt im Ordner und ist in
  `index.html` **und** im Tool-Head verlinkt (Tool: feste URL, weil der Loader den `<head>` ersetzt).
- Statusleiste `black-translucent`, `viewport-fit=cover`, Hintergrund hell/dunkel ohne Weißblitz.
- Symbole: `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` –
  erzeugt im privaten Repo mit `node scripts/app_icons.mjs <tool-id>` und `node scripts/app_manifest.mjs <tool-id>`.

## Neues Tool aus dieser Vorlage anlegen
1. Ordner `_vorlage-tool` kopieren und umbenennen (Kleinbuchstaben, Bindestriche, z. B. `rohr-rechner`).
2. Gewünschte Lizenz aus `../LICENSES/` als `LICENSE` in den Ordner kopieren.
3. `SPDX-License-Identifier` und `<meta name="license">` in `index.html` anpassen
   (`MIT`, `CC-BY-NC-4.0` oder `LicenseRef-Proprietary`).
4. Tool in der Tabelle der Haupt-`README.md` und in der Startseite `index.html` eintragen.

© 2026 Peter Riemer
