# CHANGELOG – Lizenz-Admin und Lizenzserver (RIEMER Tools)

Quelle: `lizenz/admin.html` (Baustein `admin`) und die SQL-Funktionen am Lizenzserver (Baustein `server`: `verify_license`, `admin_theme`).
Frühere Änderungen am Admin stehen im CHANGELOG des Loaders (`lizenz/CHANGELOG.md`). Neueste Version oben.

## 1.1.7 · 17.12.2026 · Dev (Vorschau, A-250 „eigener Schlüssel je Nutzer“)
**Neu**
- **Lizenz-Dialog › „Nutzer · eigener Schlüssel“:** je Person (E-Mail) ein eigener Schlüssel mit **eigenem Gerätelimit** (Standard 2). Tools, Kanal, Edition und Ablauf gelten aus der Lizenz; der **Hauptschlüssel bleibt** für alle Adressen der Lizenz gültig.
- Nutzer **anlegen** (E-Mail muss zur E-Mail-Liste der Lizenz passen; Schlüssel wird angezeigt + Kopieren), **👁 anzeigen**, **Neu** (alter Schlüssel sofort ungültig), **Geräte frei**, **Sperren/Entsperren**, **Löschen**, Gerätelimit direkt in der Tabelle ändern. Wird sofort gesichert.
- Lizenzliste: „n Nutzer“ unter den Geräten. Protokoll: Kennzeichen **Nutzer** an der E-Mail, im XLSX Spalte „Schlüssel“ (Hauptschlüssel / Nutzer …).

**Lizenzserver (Baustein `server`)**
- Migration **`20261217_a250_license_users`**: Tabelle `license_users` (RLS an, nur service_role), `license_devices.user_id`, `license_log.user_id`; `_check_license` erkennt Nutzer-Schlüssel (E-Mail muss genau passen), `_register_device` zählt Nutzergeräte gegen das Nutzerlimit und Hauptschlüssel-Geräte wie bisher; Admin-Funktion `_admin_users` (über `admin_action('update', { user_op })` – die Admin-Edge-Function bleibt unverändert). Rückweg-SQL liegt im privaten Repo.
- Edge Function **`license-check` v20**: Wasserzeichen auch bei Nutzer-Schlüsseln (Lizenz-ID der Eltern-Lizenz).
- Loader, myTOOLBOX und Tools unverändert.

## 1.1.6 · 17.12.2026 · Dev (Vorschau, A-249 „Protokoll filtern/blättern/exportieren“)
**Neu**
- **Reiter Protokoll:** Filter nach **Kunde/Lizenz, Tool, Ergebnis** (auch „alle Fehler“), **Zeitraum** (Von/Bis, Schnellwahl Heute · 7 Tage · 30 Tage · Alle), **Gerät** (Anfang der Kennung) und **Suche** (E-Mail oder Kunde). Kunde oder Gerät in der Tabelle anklicken = danach filtern.
- **Weiterblättern:** „Weitere 200 laden“, Anzeige „n von gesamt Einträgen“ (statt fest „Letzte 100 Zugriffe“).
- **XLSX-Export** aller Einträge der aktuellen Filter (bis 50 000) über den Baustein **ritl-export** (S-27) mit Blatt „Export-Info“ (Filter, Stand).
- **Mehr Spalten:** E-Mail, Version, Kanal · Edition, Browser · System, Herkunft, Loader, Grund (z. B. „3/3 Geräte belegt“). Erfasst ab dem Server-Stand A-249, ältere Einträge bleiben leer. Keine IP-Adressen, kein Ort.
- Ergebnisse auf Deutsch (Gerätelimit, Schlüssel ungültig, Anmeldung falsch …), Code im Tooltip und im Export.

**Lizenzserver (Baustein `server`)**
- Migration **`20261217_a249_license_log`**: `license_log` + Spalten `email`, `channel`, `edition`, `loader`, `client`, `origin`, `reason`; `verify_license_core`, `portal_login`, `license_logout` schreiben sie mit; neue Funktion `_admin_log` (Filter, Blättern, Gesamtzahl) hinter `admin_action('log')`.
- **Aufbewahrung:** `license_log_aufraeumen(12)` per pg_cron täglich – Einträge älter als 12 Monate werden gelöscht.
- Edge Function **`license-check` v19**: ergänzt Loader, Browser/OS grob (aus dem User-Agent gekürzt) und Herkunft (Host bzw. „datei“).

## 1.1.5 · 09.12.2026 · Dev (Vorschau, A-138 / Idee I-010 ① „Direkt-Posting aus SCORE“)
**Neu**
- **Vereine › Verein bearbeiten › „Instagram & Facebook (Direkt-Posting)“:** „Mit Meta verbinden“ öffnet die Meta-Anmeldung im eigenen Fenster; danach Facebook-Seite wählen (bei genau einer Seite automatisch). Anzeige: Seite, Instagram-Konto, verbunden seit, Anmeldung gültig bis.
- Knöpfe **Neu verbinden**, **Seite wählen**, **Anmeldung erneuern** (verlängert die Meta-Anmeldung um ca. 60 Tage), **Trennen** (löscht die Zugriffsschlüssel am Server).
- **Letzte Postings** je Verein (Ziel, Spiel, Link bzw. Fehler, wer).
- Ohne eingerichtete Meta-App: Hinweis „Meta-App nicht eingerichtet“ mit der Weiterleitungs-URL für die App.

**Lizenzserver (Baustein `server`)**
- Neue Edge Function **`social-post`** (eigene Prüfung: Admin-Token bzw. Lizenz + Gerät + Vereins-PIN) und Migration **`20261203_a138_social_post`**: Tabellen `score_social`, `score_social_oauth`, `score_social_log` (RLS an, nur service_role), privater Bucket `social-tmp`, Token nur im **Vault**. App-ID/Secret als Function-Secrets `META_APP_ID` / `META_APP_SECRET` (setzt Peter).
## 1.1.4 · 04.12.2026 · Dev (Vorschau, V4dev I-053 „MODEL.ritl-Register zentral“)
**Neu**
- **Lizenz-Dialog › Tool „Platzhalter-Add-in“: Schalter „Register-Admin (MODEL.ritl)“.** Wer ihn hat, darf im Add-in das zentrale MODEL.ritl-Register (Kalibrier- und Knotenregeln) für alle veröffentlichen und alte Stände zurückholen; lesen dürfen alle Lizenzen des Tools. In der Lizenzliste steht am Tool „· Register-Admin“.

**Lizenzserver (Baustein `server`)**
- `_clean_tool_cfg` behält `register_admin: true` für `platzhalter-addin` (Migration `clean_tool_cfg_register_admin`) – vorher hätte jedes Speichern im Admin das Recht gelöscht. Andere Tools/Schlüssel unverändert.
- Neu für das Add-in (V4dev 1.0.14): Tabelle `model_register` (Stände mit Kanal, Verlauf), SQL-Funktionen `model_register_holen/_veroeffentlichen/_verlauf/_zurueckholen`, Edge Function `model-register` (eigene Lizenzprüfung, belegt keinen Geräteplatz). Beschreibung im Repo des Add-ins unter `docs/server/model-register/`.

## 1.1.3 · 04.12.2026 · Dev (Vorschau, A-147 „Freigabe-Automatik ②“)
**Neu**
- **Versionen-Dialog › „Als Beta freigeben …“** (an Dev-Versionen) und **„Als Stabil freigeben …“** (an Beta-Versionen) ersetzen „Freigeben →“. Vor dem Kanalwechsel wird die **Versionsregel** geprüft: auf Beta/Stabil nur **V#.#** (zwei Stellen, ohne `-beta` oder anderes Suffix). Eine Dev-Nummer V#.#.# wird abgelehnt mit dem Hinweis „Zuerst Freigabe-Fassung bauen (Leitstand: ‚<tool> beta‘)“. Nicht freigebbare Versionen haben einen blassen Knopf mit Begründung im Tooltip.
- **Rückfrage vor der Freigabe** mit Tool, Version, Edition, Kanalwechsel und bisheriger Beta/Stabil der Edition.
- **Dieselbe Prüfung beim Umstellen des Kanals in der Tabelle** (Auswahl Kanal) – bei Ablehnung springt die Auswahl zurück.
- **„n Dev-Versionen seit Beta/Stabil …“** je Tool (Reiter Tools: Kurzform in der Zeile, ausführlich in den Details) und oben im Versionen-Dialog, je Edition. Gezählt werden Dev-Versionen mit höherer Nummer als die höchste Beta/Stabil; hat die keine Regelnummer, zählt das Freigabedatum.
- **Altformate werden erkannt und nur angezeigt** (nicht geändert): `„V“-Präfix` (z. B. lab-ritl, muster-ritl), `kein Regelformat` (z. B. fcpf-ergebnisse 2.0-beta.4), `dreistellig auf Beta/Stabil`. Eine Version mit „V“-Präfix und zwei Stellen darf freigegeben werden; die Rückfrage nennt das Altformat.

**Server**
- Keine Änderung: der Kanalwechsel läuft wie bisher über die vorhandene Aktion `version_set`. Kein Deploy nötig.

## 1.1.2 · 03.12.2026 · Dev (Vorschau, A-131 „Alte DEV-Versionen löschen“)
**Neu**
- **Versionen-Dialog › „Alte DEV-Versionen löschen …“** (für das Tool) und **„… alle Tools“**: löscht Versionen im Kanal **Dev**, die nicht die aktuelle Dev-Version ihrer Edition sind. Je Edition bleiben die aktuelle und die letzten 2 weiteren Dev-Versionen stehen (Zahl im Dialog änderbar). Beta und Stabil werden nie angefasst.
- **Vorschau vor dem Löschen:** Liste mit Tool, Version, Edition, Datum, HTML-Größe, Quellen und „archiviert“, dazu die Summe; Bestätigung mit Hinweis „nicht rückgängig“.
- **Quellen mitlöschen (Häkchen, an):** Quellen der gelöschten Versionen und vorhandene „Quellen ohne passende Version“. Ablauf nacheinander über die bestehenden Aktionen mit Fortschritt im Hinweis, wie bei „Ältere archivieren“.

**Server**
- Seit der Edge Function `license-admin` v19 werden beim Löschen einer Version oder Quelle auch ihre Dateien im Archiv-Speicher (`tool-archive`) entfernt. Bereits früher verwaiste Dateien bleiben liegen; ein Abgleich Speicher gegen Tabellen ist nicht geplant.

## 1.1.1 · 03.12.2026 · Dev (Vorschau, A-121 / Idee I-054 ① „Tool-Typ-Schalter nur wo das Tool es kann“)
**Geändert**
- **Typ-Schalter (Reiter Tools) nur noch, wo das Tool beide Typen kann:** Kann ein Tool nur *Datenbank* oder nur *Dokument*, ist der Schalter **gesperrt** (🔒) mit dem Hinweis „Tool kann nur … – Umstellung = Umbau im Code (Auftrag über den Leitstand)“. Kein halber Zustand mehr (z. B. Datenbank-Tool auf „Dokument“ → Backup sichert nur noch Einstellungen).
- **Server-Typ passt nicht zum Tool** (z. B. PM: im Code Dokument, am Server noch Datenbank): Schalter bleibt aktiv, aber nur auf einen erlaubten Typ; der falsche Typ steht als „(nicht unterstützt)“ da und ist orange markiert.
- Tool-Details zeigen jetzt **Typ** und **„kann: …“** mit dem Hinweis – auch am Handy lesbar (Tooltip allein reicht dort nicht).

**Lizenzserver (Baustein `server`, Migration `20261203_a121_tools_typen` – wartet auf Peters OK)**
- Neue Spalte **`tools.typen`** (welche Typen das Tool im Code kann; Quelle `ritl.json` „typen“ im privaten Repo). Stand: Dokument = MESH, MSX, PDF, PM, PPTX, Platzhalter-Add-in · beide = MUSTER · alle anderen Datenbank.
- **`typ_set` lehnt Typen ab, die das Tool nicht kann** (`typ_nicht_unterstuetzt`) – Schutz auch ohne Admin-Oberfläche. `typ_list` liefert zusätzlich `typen`. Kein Deploy der Edge Function nötig.
- Solange die Migration fehlt, liefert der Server keine `typen` – der Admin sperrt dann alle Typ-Schalter mit Hinweis „Migration A-121 fehlt“.

**Unverändert**
- `tools.typ` selbst wird nicht geändert; was ein Tool im Code kann, ändert nur ein Umbau (Auftrag über den Leitstand).

## 1.1 · 01.12.2026 · Dev (Vorschau, A-104 / Idee I-044 „Bereichsfarben-Spektrum im Admin“)
**Neu**
- **Bereichsfarben je Lizenz und Tool:** Lizenz bearbeiten › unter „Farben · Corporate Design“ der Abschnitt **Bereichsfarben** – Standard (RIEMER) · Gedeckt · Kräftig · Aus Markenfarbe · Manuell (vier Farben mit Farbwähler/Hex). Gilt für ein Tool oder `*` (alle Tools der Lizenz).
- **Globaler Standard:** Lizenzen › **🎨 Bereichsfarben-Standard** – für alle Lizenzen ohne eigene Bereichsfarben, je Tool oder für alle Tools.
- **Dunkelmodus automatisch** (aufgehellt abgeleitet), mit Haken abschaltbar und dann von Hand einstellbar.
- **Prüfung beim Speichern:** Text auf getönter Fläche ≥ 4,5:1 hell und dunkel, kein Rot, nicht wie Erfolg/Warnung, nicht zu grau, vier Farbtöne unterscheidbar (≥ 25°) – sonst Hinweisliste und Speichern gesperrt.
- **Vorschau** mit vier Beispiel-Boxen und Kennzahl-Kacheln, hell und dunkel nebeneinander.
- **Lizenzserver:** `verify_license` liefert die Bereichsfarben zusätzlich in `<style id="ritl-theme">` (`--zone-a..d`, hell in `:root`, dunkel in `:root[data-theme="dark"]`); ohne Eintrag bleibt die RIEMER-Palette. Vorrang Lizenz+Tool → Lizenz+`*` → Standard+Tool → Standard+`*`.

**Geändert**
- **Offline-Version:** Die Farben kommen fertig vom Lizenzserver (Akzent + Bereichsfarben inkl. globalem Standard).
- „Auf RIEMER-Blau zurücksetzen“ entfernt nur noch die Akzentfarbe; Bereichsfarben haben ein eigenes „Eintrag entfernen“.

**Unverändert**
- Bedeutung der Bereiche, Zustandsfarben (Grün/Orange/Rot) und der Schriftzug „RIEMER Tools“ sind nicht änderbar. Die Tools brauchen keine Änderung (Regel S-28).

## 1.0
- Stand bis A-101 (01.12.2026): Lizenzen, Tools, Versionen, Header/Backup/Dokument-Bausteine, Server, Vereine, Protokoll, Farben (Akzent) je Lizenz, Offline-Version, „Kopie zuordnen“.
