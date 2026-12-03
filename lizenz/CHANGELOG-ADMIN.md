# CHANGELOG – Lizenz-Admin und Lizenzserver (RIEMER Tools)

Quelle: `lizenz/admin.html` (Baustein `admin`) und die SQL-Funktionen am Lizenzserver (Baustein `server`: `verify_license`, `admin_theme`).
Frühere Änderungen am Admin stehen im CHANGELOG des Loaders (`lizenz/CHANGELOG.md`). Neueste Version oben.

## 1.1.2 · 03.12.2026 · Dev (Vorschau, A-138 / Idee I-010 ① „Direkt-Posting aus SCORE“)
**Neu**
- **Vereine › Verein bearbeiten › „Instagram & Facebook (Direkt-Posting)“:** „Mit Meta verbinden“ öffnet die Meta-Anmeldung im eigenen Fenster; danach Facebook-Seite wählen (bei genau einer Seite automatisch). Anzeige: Seite, Instagram-Konto, verbunden seit, Anmeldung gültig bis.
- Knöpfe **Neu verbinden**, **Seite wählen**, **Anmeldung erneuern** (verlängert die Meta-Anmeldung um ca. 60 Tage), **Trennen** (löscht die Zugriffsschlüssel am Server).
- **Letzte Postings** je Verein (Ziel, Spiel, Link bzw. Fehler, wer).
- Ohne eingerichtete Meta-App: Hinweis „Meta-App nicht eingerichtet“ mit der Weiterleitungs-URL für die App.

**Lizenzserver (Baustein `server`)**
- Neue Edge Function **`social-post`** (eigene Prüfung: Admin-Token bzw. Lizenz + Gerät + Vereins-PIN) und Migration **`20261203_a138_social_post`**: Tabellen `score_social`, `score_social_oauth`, `score_social_log` (RLS an, nur service_role), privater Bucket `social-tmp`, Token nur im **Vault**. App-ID/Secret als Function-Secrets `META_APP_ID` / `META_APP_SECRET` (setzt Peter).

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
