# CHANGELOG – ritl-doc (RIEMER Tools)

Baustein für Tools vom Typ „Dokument“: Projekte als eigene Datei `<Projektname>.<tool>.ritl`. Neueste Version oben.

## 1.4.2 · 15.12.2026 · DEV
Nachprüfung A-198 – betrifft nur Tools **ohne** `istLeer()` (Notnagel), jetzt fail-safe.

**Behoben**
- **Notnagel konnte noch ohne Rückfrage leeren:** Unter Schlüsseln wie `zeit`, `datum`, `typ`, `app` wurden ganze Objekte/Listen übergangen, Zahlen und `true` zählten nicht als Inhalt (z. B. `{betrag:5}`, `{aktiv:true}`). Jetzt sind nur noch **einzelne Text-Werte** unter diesen Schlüsseln Nebensache; Zahlen ≠ 0, `true`, Objekte und Listen darunter sind Inhalt.
- Ohne gemerkten Leer-Stand gilt nur ein **eindeutig leeres** Tool als leer (auch Text in den Einstellungen zählt) – lieber einmal zu oft fragen.

**Geändert**
- Testseite: `istLeer()` standardmäßig (wie ein regelkonformes Tool), Notnagel mit `?ohneistleer=1`; neue Fälle `?zahl=`, `?aktiv=1`, `?datumobj=1`, `?ohneeinst=1`. Rundlauf `RDOC_NUR=esc` 33 Prüfungen.

## 1.4.1 · 15.12.2026 · DEV
Nacharbeit aus der Abnahme A-198.

**Behoben**
- **Leeres Tool → wieder `leer()`:** Esc, Speichern ohne Projekt und Start mit `start: false` riefen in 1.4 bei leerem Tool `leer()` nicht mehr auf (Standardwerte fehlten, anders als in 1.3). Jetzt wie bisher ein neues leeres Projekt über `leer()` – es geht dabei nichts verloren.
- **Einstellungen zählen als Stand:** Ohne `istLeer()` prüft ritl-doc jetzt `daten()` **und** `einstellungen()` – ein Stand nur in den projektbezogenen Einstellungen wird nicht mehr ohne Rückfrage geleert.
- **Keine unnötigen Rückfragen mehr durch Kennungen und Zeitstempel:** Felder wie `id`, `version`, `erstellt`, `datum`, `zeit` und reine Datums-/Uhrzeit-Texte zählen beim Vergleich nicht als Inhalt (vorher galt ein leeres Tool mit Zufalls-ID nach dem Neuladen als „Stand“).

**Geändert**
- `istLeer()` im Adapter ist **Pflicht** (Regel S-35, Rollout R-32) und deckt Daten, Einstellungen und Dateien ab; Vergleich/Schätzung bleiben nur als Notnagel.
- Rundlauf `RDOC_NUR=esc` um die Fälle M1–M3 erweitert (25 Prüfungen); Testseite `?einst=…`, Kennung/Zeitstempel in `daten()`.

## 1.4 · 15.12.2026 · DEV
Auftrag A-198 (Fund aus der Prüfung A-197, AGENDA).

**Behoben**
- **Esc im Startbildschirm löscht keinen Stand mehr:** Bisher löste Esc im Dialog „<Tool> – Projekt“ „Neues Projekt“ aus – ohne offenes Projekt ohne Rückfrage, und `leer()` leerte einen Stand, der noch im Tool lag (z. B. lokal gesichert, nach „Verwerfen“ des Zwischenspeichers). Jetzt geht es mit diesem Stand als ungespeichertes Projekt weiter („• Neues Projekt“, Zwischenspeicher läuft); nur bei leerem Tool entsteht ein neues leeres Projekt.
- **Neues Projekt / Öffnen / Zuletzt geöffnet** fragen bei so einem Stand nach: „Nicht gespeicherter Stand“ – Verwerfen · Abbrechen · Speichern (speichert den Stand als Projektdatei, danach geht es weiter).
- **Speichern / Strg+S / Speichern unter** ohne offenes Projekt speichern den vorhandenen Stand – vorher wurde zuerst geleert und ein leeres Projekt gespeichert. Gleiches beim Start mit `start: false`.

**Neu**
- Startbildschirm: Hinweis „Im Tool liegt noch ein Stand …“ mit Knopf **„Mit diesem Stand weiterarbeiten“** (auch für Touch ohne Esc).
- Adapter **`istLeer()`** (empfohlen): meldet genau, ob das Tool leer ist (Standardwerte zählen nicht). Ohne `istLeer()` vergleicht ritl-doc mit dem Stand direkt nach dem letzten `leer()` (je Browser gemerkt), sonst schätzt es (Text, Listen, Dateien = Inhalt) – im Zweifel fragt es nach.
- Testseite: `?stand=Text` (Testtool startet mit eigenem Stand), `?istleer=1` (Adapter mit `istLeer()`); Rundlauf-Teil `RDOC_NUR=esc` (18 Prüfungen).

**Unverändert**
- API und Dateiformat (`format:1`). Mit offenem Projekt verhalten sich Neu/Öffnen/Schließen wie bisher.

## 1.3 · 14.12.2026 · DEV
Auftrag A-180 (Fund aus der Abnahme A-176, WALK360).

**Behoben**
- **Keine unbehandelte Promise-Rejection mehr:** Wies das Tool eine Projektdatei in `laden()` ab (z. B. WALK360 bei einer Datei aus einer neueren Version), lief der Fehler beim Öffnen ungefangen durch. Jetzt erscheint die Meldung des Tools als Hinweis und das bisher offene Projekt bleibt unverändert.
- Gleiches für alle anderen Wege: Header-Knöpfe, Strg+S/Strg+O, Startbildschirm, Esc, „Wiederherstellen“ beim Start, Übernahme – Fehler aus `laden`/`leer`/`daten`/`dateien` werden gemeldet („Neues Projekt: …“, „Speichern: …“), die API liefert `false`.
- „Wiederherstellen“ misslingt → der Zwischenspeicher bleibt erhalten (vorher gelöscht), der nächste Start fragt erneut.

**Geändert – Verhalten für einbettende Tools**
- Die öffentlichen Aufrufe `RITL_DOC.neu/oeffnen/speichern/speichernUnter/schliessen/uebernehmen/startbild/zuletztImport` **werfen nicht mehr**: Bei einem Fehler zeigt ritl-doc die Meldung und liefert `false`. Wer bisher selbst mit `try/catch` gemeldet hat, bekommt sonst zwei Meldungen – dann `e.ritlGemeldet = true` setzen (bzw. die eigene Meldung weglassen).
- Rückfrage „Nicht gespeicherte Änderungen“ → „Speichern“ schlägt fehl: Meldung „Speichern: …“, der Vorgang (Neu/Öffnen/Schließen) bricht ab.

**Neu**
- Adapter: `e.ritlGemeldet = true` im Fehler unterdrückt die zweite Meldung, wenn das Tool selbst schon gemeldet hat.
- Rundlauf um den Fehler-Teil erweitert (9 Schritte, auch Fremdwerte mit `"'<>` und `javascript:`-Link, hell/dunkel); `RDOC_NUR=fehler|groesse|fs` für einzelne Teile; Versionsprüfungen RITL-UI/ritl-bk als „mindestens“.

**Geprüft, unverändert**
- `esc` maskiert `& < > " '`; der Link „Ordner der Firma“ wird nur mit `https://` gezeigt – kein href ohne Schema-Prüfung.

**Unverändert**
- API und Dateiformat (`format:1`).

## 1.2 · 26.11.2026 · DEV
**Geändert**
- **Startbildschirm und Rückfragen als überlagernde Ebene gekennzeichnet** (`data-ritl-overlay`): Mit RITL-UI 1.7 scrollt die Seite dahinter nicht mehr – weder Rad noch Touch noch Tastatur. `overscroll-behavior:contain` nur im Inhalt.
- Der eingebettete Startbereich `[data-ritl-doc-start]` des Tools bleibt Teil der Seite (kein Overlay); deckt er die Arbeitsfläche ab, setzt das Tool selbst `data-ritl-overlay`.
- Der Hinweis „Großes Projekt“ bleibt ohne Sperre (blockiert nichts, wie 1.1).

**Unverändert**
- API und Dateiformat (`format:1`) – Projekte aus 1.0, 1.1 und 1.2 öffnen sich gegenseitig.

## 1.1 · 25.11.2026 · DEV
**Neu**
- **Hinweis „Großes Projekt“:** Vor dem Speichern und Zwischenspeichern wird die Gesamtgröße der Dateien ermittelt. Ab ca. **200 MB** erscheint einmal je Projekt ein Hinweis (Größe, Speichern dauert länger, Datei wird groß, ggf. Dateien entfernen) – blockiert nichts, schließbar mit ✕. Beim Speichern großer Projekte zusätzlich „Speichern … – bitte warten“.
- **Zwischenspeicher bei sehr großen Projekten** (ab ca. **500 MB**) nur noch alle 5 Minuten und nicht mehr beim Verlassen der Seite; der Hinweis sagt das.
- Adapter (optional): `warnAbMB` (200), `zwSeltenAbMB` (500), `zwGrossMin` (5, `0` = Zwischenspeicher aussetzen). Zustand über `RITL_DOC.groesse`.
- Testseite: Größen-Test mit künstlichen Dateien und Grenzen per `?warnmb=&zwmb=&zwmin=`; Rundlauf um 15 Schritte erweitert.

**Geändert**
- API nur ergänzt (`groesse`), Dateiformat (`format:1`) unverändert – Projekte aus 1.0 und 1.1 öffnen sich gegenseitig.

## 1.0 · 25.11.2026 · DEV
**Neu**
- **Projekte als Datei:** Neu · Öffnen … · Speichern · Speichern unter … – Datei `<Projektname>.<tool>.ritl` (z. B. „Angebot Muster.pdf.ritl“), gzip-komprimiertes JSON mit Kopf (Tool, Version, Typ, erstellt, geändert, Prüfsumme SHA-256), Projektdaten, projektbezogenen Einstellungen und allen Dateien. Ablage nur auf dem Gerät bzw. im Ordner, nie am Server. Kein Passwortschutz.
- **Chrome/Edge:** „Speichern“ überschreibt die geöffnete Datei direkt. **Safari, Firefox, iPhone/iPad:** Öffnen über die Dateiauswahl, Speichern als Download (am Touchscreen über das Teilen-Blatt).
- **Startbildschirm ohne Projekt:** „Neues Projekt“, „Öffnen …“ und „Zuletzt geöffnet“ (10 Einträge; in Chrome/Edge mit einem Klick wieder offen).
- **Zwischenspeicher:** alle 30 Sekunden und beim Verlassen der Seite; beim nächsten Start „Nicht gespeicherte Änderungen von … wiederherstellen?“.
- **Warnung** vor Neu, Öffnen und Schließen, wenn Änderungen nicht gespeichert sind (Nicht speichern · Abbrechen · Speichern).
- Beim ersten „Speichern unter“ Hinweis **„Ordner der Firma öffnen ↗“** (Vorgabe aus dem Lizenz-Admin, ritl-bk 2.11).
- **Übernahme alter Daten:** Beim ersten Start mit vorhandenem Stand im Browser wird angeboten, ihn als „<Tool> – übernommen.<tool>.ritl“ zu speichern.
- Testseite `ritl-doc/test.html` (mit `?nofs=1` ohne File System Access).
- Am Lizenzserver für den Kanal Dev hinterlegt (`ritl_doc_versions`).
