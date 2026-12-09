# CHANGELOG – Lizenz-Loader (RIEMER Tools)

Quelle: `lizenz/loader.js` (alle Tool-Startseiten) und die eigene Anmeldeseite `msx-builder/index.html` · Baustein `loader`
Der Loader prüft den Lizenzschlüssel am Lizenzserver (`license-check`) und startet danach das Tool-HTML per `document.write`.
Neueste Version oben.

## 1.2.1 · 02.12.2026 · Dev (A-112 / Idee I-050 „Home-Bildschirm-App“, Regel S-29)
**Neu**
- **Startbild statt weißer Seite:** Während „Lizenz wird geprüft …“ zeigt der Loader App-Symbol und Namen des Tools auf hellem bzw. dunklem Hintergrund – kein Weißblitz beim Start der App.
- **Manifest bleibt erhalten:** Verlinkt die Loader-Seite ein Manifest (`<link rel="manifest">`) und das ausgelieferte Tool nicht, setzt der Loader den Link (feste URL) in den Tool-Head, bevor er das Tool anzeigt – „Zum Home-Bildschirm“ übernimmt so Name, Startadresse und Symbole.
- **In der App (Home-Bildschirm):** `html[data-ritl-app]`, dunkler Streifen unter der Statusleiste (`black-translucent`), Safe-Area im Lizenzformular und der Hinweis, dass die App einen eigenen Speicher hat (Lizenz dort einmal eingeben, Daten über Backup).

**Unverändert**
- Tageskopie, Startsperre und Demo wie 1.2; Kennung an den Server bleibt `loader: "1.2"`. Offline-Start (Service Worker) folgt in einem eigenen Schritt.

## 1.2 · 01.12.2026 · Dev (Vorschau, A-101 / Idee I-040 „Schutz der WebApps“)
**Neu**
- **Tageskopie verschlüsselt:** Die Kopie des Tages in IndexedDB (`riemer-lizenz-cache`, bei MSX `riemer_lizenz`) liegt nur noch verschlüsselt im Gerät – AES-GCM 256 über WebCrypto. Der Schlüssel wird bei jedem Öffnen aus Lizenzschlüssel + Geräte-Kennung + Tool abgeleitet (HKDF) und nie gespeichert; ohne beides ist die Kopie wertlos. Statt des Lizenzschlüssels steht nur noch ein Prüfwert (SHA-256) in der Kopie.
- **Startsperre vorbereitet:** Jeder Abruf sendet eine Einmal-Kennung (`gate`) und die Loader-Version (`loader: "1.2"`) mit. Sobald der Lizenzserver sie nutzt, startet eine gespeicherte Kopie des Tools ohne Loader nicht mehr („Bitte über die RIEMER Toolbox öffnen“). Die Kennung liegt verschlüsselt mit in der Tageskopie – offline am selben Tag startet das Tool weiter.

- **Lizenzserver (`license-check` v18, gehört dazu):** Jede Auslieferung trägt ein unsichtbares **Wasserzeichen** (Lizenz-ID, Zeitpunkt, Geräte-Prüfwert; verschlüsselt, dreifach eingebettet, ohne Einfluss auf das Tool). Mit der Einmal-Kennung des Loaders baut der Server die **Startsperre** ganz am Anfang von `<head>` ein. Tools, die sich selbst als HTML-Datei speichern (z. B. JFC „Mit Daten speichern“), bekommen keine Sperre. Abrufe ohne Kennung (ältere Loader, andere Seiten) bleiben unverändert.
- **Lizenz-Admin › Protokoll › „🔍 Kopie zuordnen“:** Weitergegebene Datei wählen oder einfügen → der Server liest das Wasserzeichen (Admin-Funktion v18, Aktion `wm_lookup`) und zeigt Kunde, E-Mail, Schlüssel-Hinweis, Abrufzeit, Gerät und Tool-Version.

- **Demo ohne Lizenzschlüssel über den Loader:** `data-demo="1"` am Skript-Tag zeigt im Anmeldefenster „Demo ohne Lizenz starten“, `?demo` an der Adresse startet sie direkt. Der Code kommt vom Lizenzserver (nur für dort freigegebene Tools) – erstes Tool: **LS.ritl**. Die öffentliche Seite `ls-manager/index.html` enthält statt des vollen Tool-Codes (117 KB) nur noch die Startseite.

**Geändert**
- Unverschlüsselte Tageskopien älterer Loader (≤ 1.1) werden beim nächsten Öffnen gelöscht und durch eine verschlüsselte ersetzt.
- Browser ohne WebCrypto (sehr alt, unsichere Verbindung) legen keine Tageskopie mehr an – dort wird bei jedem Öffnen geprüft.

**Unverändert**
- Regel S-22: höchstens einmal pro Tag und Gerät prüfen; Neu laden und `?neu` prüfen sofort; Kanal Dev bei jedem Öffnen, ohne Tageskopie; `?abmelden` verwirft Schlüssel und Kopie.

## 1.1 · 22.11.2026
**Neu**
- Lizenzprüfung höchstens einmal pro Tag und Gerät (Regel S-22): Tageskopie in IndexedDB `riemer-lizenz-cache`; Neu laden oder `?neu` prüft sofort; Kanal Dev bei jedem Öffnen.

## 1.0
- Erste Fassung: Schlüssel + E-Mail, Prüfung am Lizenzserver, Tool-HTML per `document.write`, Passwortmanager, Hell/Dunkel.
