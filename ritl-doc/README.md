# ritl-doc 1.4.2 – Projekte als eigene Datei (Tool-Typ „Dokument“)

Baustein: [`ritl-doc.html`](ritl-doc.html) · Änderungen: [`CHANGELOG.md`](CHANGELOG.md) · Testseite: [`test.html`](test.html)
Vorhaben Tool-Typen „Dokument“/„Datenbank“ (25.11.2026). Pilot: PDF.ritl = dokument, DRIVE.ritl = datenbank; übrige Tools über Rollout R-19.

Ein Block `<!--ritl-doc:start-->…<!--ritl-doc:end-->` (CSS + JS) enthält Neu, Öffnen, Speichern, Speichern unter, Zuletzt geöffnet,
Zwischenspeicher, Warnung bei ungespeicherten Änderungen und die Übernahme alter Daten. Tool-spezifisch ist nur der **Adapter**.
Die Knöpfe im Header kommen aus **RITL-UI 1.6**, das Backup der Einstellungen aus **ritl-bk 2.12** (Modus dokument).
Der Lizenzserver ersetzt den Block beim Ausliefern durch die Fassung des Kanals (Tabelle `ritl_doc_versions`, ab 1.0 Kanal Dev).

## Festgelegt

- **Dateiname:** `<Projektname>.<tool>.ritl`, z. B. `Angebot Muster.pdf.ritl` (`<tool>` = Adapter `endung`, Standard: Tool-ID ohne `-ritl`).
- **Inhalt:** gzip-JSON (`CompressionStream`), Kopf `ritl {tool, name, version, typ:'dokument', format:1, projekt, erstellt, geaendert, sha256}`
  + `daten` + `einstellungen` (projektbezogen) + `dateien [{id, name, mime, size, b64}]`. `sha256` über `JSON.stringify({daten, einstellungen, dateien})`.
- **Kein Passwortschutz** in 1.0.
- **Ablage nur lokal bzw. im Ordner – nie am Server.**

## Einbau

```html
<script>
window.RITL_DOC_ADAPTER = {
  tool: 'pdf-ritl', name: 'PDF', endung: 'pdf', ereignis: 'pdf:change',
  daten: () => ({ … }),                          // Projektdaten (JSON-fähig)
  einstellungen: () => ({ … }),                  // optional: projektbezogene Einstellungen
  dateien: () => [{ id, name, mime, blob }],     // optional, auch Promise
  laden: ({ daten, einstellungen, dateien, kopf }) => { … },   // Projekt ins Tool laden (dateien mit blob)
  leer: () => { … },                             // Tool auf ein leeres Projekt setzen
  istLeer: () => true | false,                   // Pflicht ab 1.4.1: hat das Tool keinen Inhalt (Daten, Einstellungen, Dateien)? auch Promise
  vorschlag: () => 'Angebot Muster',             // optional: Namensvorschlag für „Speichern unter“
  warnAbMB: 200, zwSeltenAbMB: 500, zwGrossMin: 5, // optional (ab 1.1): Grenzen für große Projekte, siehe unten
  alt: () => ({ daten, einstellungen, dateien }) | null,       // optional: alter Stand im Browser (Übernahme)
  // start: false  → kein Startbildschirm (leeres Projekt) · bereit: Promise · alias: ['alte-tool-id']
};
</script>
<!-- danach: Block ritl-doc (vor ritl-bk), ritl-bk-Adapter mit typ:'dokument' -->
```

Das Tool meldet jede Änderung über sein Ereignis (`document.dispatchEvent(new Event('pdf:change'))`) oder `RITL_DOC.aenderung()`.
Während `laden()`/`leer()` zählen Ereignisse nicht als Änderung.

**Fehler (ab 1.3):** Wirft `laden()` oder verwirft sein Promise (z. B. Projektdatei aus einer neueren Tool-Version), gilt die Datei als abgewiesen:
ritl-doc meldet `e.message` als Hinweis unten und das bisher offene Projekt bleibt unverändert offen. Hat das Tool selbst schon gemeldet,
`e.ritlGemeldet = true` setzen – dann keine zweite Meldung. Fehler aus `leer()`, `daten()`, `dateien()` werden ebenso gemeldet
(„Neues Projekt: …“, „Speichern: …“). Alle API-Aufrufe (`neu`, `oeffnen`, `speichern`, `speichernUnter`, `schliessen`, `uebernehmen`, `startbild`,
`zuletztImport`) verwerfen nie, sondern liefern dann `false` – auch Header-Knöpfe und Strg+S/O lösen keine unbehandelte Promise-Rejection mehr aus.
Misslingt „Wiederherstellen“ beim Start, bleibt der Zwischenspeicher erhalten (nächster Start fragt erneut). Optionaler Platz für den Startbildschirm im Tool: `<div data-ritl-doc-start hidden></div>` – sonst Dialog.

**Vorhandener Stand ohne Projektdatei (ab 1.4, A-198):** Liegt beim Startbildschirm noch ein Stand im Tool (z. B. lokal gesichert
oder von ritl-bk wiederhergestellt), wird er nie ohne Rückfrage geleert:
- **Esc** im Startbildschirm (und der Knopf „Mit diesem Stand weiterarbeiten“) übernimmt den Stand als ungespeichertes Projekt
  („• Neues Projekt“) – `leer()` wird dabei **nicht** aufgerufen. Nur wenn das Tool leer ist, entsteht ein neues leeres Projekt (über `leer()`, ab 1.4.1).
- **Neues Projekt / Öffnen / Zuletzt geöffnet** fragen „Nicht gespeicherter Stand“: Verwerfen · Abbrechen · Speichern.
- **Speichern / Speichern unter** ohne offenes Projekt speichern den vorhandenen Stand (bisher wurde vorher geleert).
- **`istLeer()` ist Pflicht (ab 1.4.1, Regel S-35):** `true`, wenn das Tool weder Daten noch projektbezogene Einstellungen noch Dateien
  vom Nutzer hat – Standardwerte (Vorgabe-Titel, heutiges Datum, Status „Entwurf“, Zufalls-IDs) zählen **nicht**. Ist das Tool leer, ruft
  ritl-doc wie bisher `leer()` auf (Standardwerte werden gesetzt); sonst wird `leer()` nie ohne Rückfrage aufgerufen.
- **Notnagel ohne `istLeer()`** (nur bis zum Rollout R-32, ab 1.4.2 fail-safe): Vergleich von `daten()` + `einstellungen()` mit dem Stand
  direkt nach dem letzten `leer()` (je Browser gemerkt). Ohne gemerkten Stand gilt nur **eindeutig leer** als leer: jeder Text, jede Zahl ≠ 0,
  `true`, jede nicht leere Liste und jede Datei ist Inhalt. Ausgenommen sind nur **einzelne Text-Werte** unter Schlüsseln wie `id`, `version`,
  `erstellt`, `datum`, `zeit` (Kennungen/Zeitstempel) – Objekte, Listen oder Zahlen darunter zählen. Im Zweifel fragt ritl-doc nach
  (ein Tool ohne `istLeer()` fragt deshalb beim ersten „Neues Projekt“ in einem Browser meist einmal nach).

## API `window.RITL_DOC`

`version` · `neu()` · `oeffnen()` · `speichern()` · `speichernUnter()` · `schliessen()` · `uebernehmen()` · `startbild()` · `aenderung()` ·
`name` · `geaendert` · `offen` · `datei` · `zuletzt[]` · `fs` · `zuletztExport()` / `zuletztImport(liste)` (für ritl-bk, ohne Handles).
Ereignisse: `ritldoc:ready` · `ritldoc:state {name, geaendert, offen, datei}` (RITL-UI zeigt damit Projektname und „•“).

## Verhalten

| | Chrome/Edge (File System Access) | Safari, Firefox, iPhone/iPad |
| --- | --- | --- |
| Öffnen | `showOpenFilePicker`, Handle wird gemerkt | `<input type=file>` (iOS ohne `accept`) |
| Speichern | überschreibt die Datei direkt | erneuter Download mit gleichem Namen |
| Speichern unter | `showSaveFilePicker` mit Namensvorschlag | eigener Dialog „Projektname“, dann Download (am Touchscreen übernimmt `ritl-teilen` das Teilen-Blatt) |
| Zuletzt geöffnet | Klick öffnet direkt (Zugriff ggf. bestätigen) | Klick → „Datei auswählen“ |

- **Zuletzt geöffnet:** 10 Einträge (Name, Datei, Ordner, Zeit, Handle) in IndexedDB `ritl-doc` (`zul:<tool>`). Startbildschirm ohne Projekt:
  „Neues Projekt“ · „Öffnen …“ · Liste. Esc auf dem Startbildschirm = neues, leeres Projekt.
- **Zwischenspeicher:** alle 30 s, bei `visibilitychange` (verdeckt), `beforeunload` und `pagehide` (synchron gestartet) je Projekt in IndexedDB
  (`zw:<tool>:<id>`, Daten + Dateien als Blob + Handle). Beim Start: „Nicht gespeicherte Änderungen an … von <Zeit> wiederherstellen?“ – Verwerfen löscht ihn. Nach dem Speichern wird er gelöscht.
- **Große Projekte (ab 1.1):** Vor jedem Speichern und Zwischenspeichern zählt ritl-doc die Größe aller Dateien (`blob.size`, vor der base64-Kodierung).
  Ab `warnAbMB` (Standard **200 MB**) erscheint einmal je Projekt der Hinweis „Großes Projekt“ (Größe, Speichern dauert länger, Datei wird groß,
  ggf. Dateien entfernen) – unten im Fenster, schließbar mit ✕, **blockiert nichts**; beim Speichern zusätzlich „Speichern … ca. X MB – bitte warten“.
  Ab `zwSeltenAbMB` (Standard **500 MB**) läuft der Zwischenspeicher nur noch alle `zwGrossMin` Minuten (Standard **5**, `0` = ausgesetzt) und nicht mehr
  bei `pagehide`; der Hinweis erscheint dann noch einmal und sagt das. Werte sind Zahl oder Funktion, `0` bei `warnAbMB`/`zwSeltenAbMB` schaltet die Stufe ab.
  Zustand: `RITL_DOC.groesse` → `{bytes, warnAbMB, zwSeltenAbMB, zwGrossMin, zwischenspeicher: 'normal'|'selten'|'aus'}`. Dateiformat unverändert (`format:1`).
- **Warnung** vor Neu/Öffnen/Schließen bei ungespeicherten Änderungen: eigener Dialog (Nicht speichern · Abbrechen · Speichern) + `beforeunload`.
- **Ordner der Firma:** Beim ersten „Speichern unter“ Hinweis mit „Ordner der Firma öffnen ↗“ aus `backup.ordner_vorgabe` (ritl-bk 2.11, gemerkt in `riemer-<prefix>-bklic`).
- **Übernahme alter Daten:** Liefert `alt()` beim ersten Start Daten, fragt ritl-doc, ob der Stand als „<Tool> – übernommen.<tool>.ritl“ gespeichert werden soll
  (Merker `riemer-<prefix>-doc-uebernahme`: `ja` bzw. `nein`; „Später“ fragt beim nächsten Start wieder). Manuell: `RITL_DOC.uebernehmen()`.
- **Prüfung beim Öffnen:** `typ` muss `dokument` sein und `tool` passen (oder in `alias`), stimmt `sha256` nicht, wird nachgefragt.

## Test

`test.html` lädt RITL-UI, ritl-doc und ritl-bk direkt aus diesem Repo (Tool „TEST“, Titel/Notizen/Dateien). `?nofs=1` stellt einen Browser ohne
File System Access nach. **Größen-Test (1.1):** Feld „MB“ + „Künstliche Datei hinzufügen“ (Nullbytes), Grenzen per
`?warnmb=2&zwmb=5&zwmin=0` (sonst 200 / 500 / 5). Playwright-Rundlauf (A-012): Neu → Daten → Speichern unter → Neu → Öffnen → Vergleich (Daten + Dateien) → Strg+S →
Warnung → Zwischenspeicher nach Neuladen → beforeunload → Zuletzt geöffnet → Übernahme, Hell/Dunkel, 1920/1280/390 px, mit und ohne FS API;
ab 1.1 zusätzlich Größen-Test (Hinweis einmal je Projekt, nicht blockierend, Escape, Format, Zwischenspeicher selten/ausgesetzt, 210 MB mit Standardgrenzen);
ab 1.3 Fehler-Teil (`laden`/`leer` werfen über `window.T_LADENFEHLER`/`T_LEERFEHLER` der Testseite → Meldung, keine unbehandelte Rejection,
Zwischenspeicher bleibt; Fremdwerte mit `"'<>` in Zuletzt geöffnet und Ordner der Firma nur als Text, `javascript:`-Link ignoriert, Hell/Dunkel).
ab 1.4 Esc-Teil (Startbildschirm mit vorhandenem Stand: Esc und „Mit diesem Stand weiterarbeiten“ behalten ihn, Neu/Öffnen fragen nach, Strg+S speichert ihn, ohne Stand wie bisher; `?stand=…`, `?istleer=1`).
Einzelne Teile: `RDOC_NUR=fehler` bzw. `groesse` bzw. `fs` bzw. `esc`. Testseite mit `istLeer()` (wie ein regelkonformes Tool), Notnagel über `?ohneistleer=1`; 1.4.2: `?zahl=5`, `?aktiv=1`, `?datumobj=1`, `?ohneeinst=1`.

Rundläufe im Repo (starten selbst einen kleinen Webserver auf dem Repo, Playwright muss installiert sein), aus dem Repo-Stamm:

| Skript | Inhalt | Dauer |
| --- | --- | --- |
| `node ritl-doc/tests/rundlauf.mjs [Ausgabe]` | ohne Lizenz, 65 Schritte (davon 15 Größen-Test), mit und ohne File System Access, Bilder Hell/Dunkel | ca. 2½ min |
| `node ritl-doc/tests/lizenz.mjs [Ausgabe]` | mit Lizenz: `pdf-ritl` mit `backup.typ` dokument vom Server (nur settings + „Zuletzt geöffnet“ an den Server, Gerät B), Gegenprobe `datenbank` | ca. 20 s |
| `RITL_TEST_KEY=… RITL_TEST_EMAIL=… node ritl-doc/tests/lizenz-live.mjs` | wie oben, aber gegen den echten Lizenzserver mit eigener **Test-Lizenz** (Kanal Dev, pdf-ritl, C ≥ 1, 2 freie Geräte). Schlüssel nur als Umgebungsvariable, nie in eine Datei. Legt 2 Geräte (`ritl-doc-test-A/-B`) und einen Stand pdf-ritl · settings an | ca. 30 s |

Ausgabe standardmäßig im Temp-Ordner (`ergebnis.txt` + Bilder), Exit-Code 1 bei einem ✗. Der Lizenz-Rundlauf ruft den Lizenzserver **nicht** auf:
Playwright fängt `tool-backup` ab und antwortet in der Form von `public._backup_cfg` – kein echter Lizenzschlüssel, keine Geräteplätze, keine Stände in Lizenzdaten.
