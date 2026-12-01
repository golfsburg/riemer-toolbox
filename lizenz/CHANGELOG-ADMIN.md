# CHANGELOG – Lizenz-Admin und Lizenzserver (RIEMER Tools)

Quelle: `lizenz/admin.html` (Baustein `admin`) und die SQL-Funktionen am Lizenzserver (Baustein `server`: `verify_license`, `admin_theme`).
Frühere Änderungen am Admin stehen im CHANGELOG des Loaders (`lizenz/CHANGELOG.md`). Neueste Version oben.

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
