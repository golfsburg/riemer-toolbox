# CHANGELOG – RITL-UI (zentraler Header der RIEMER Tools)

Quelle: `ritl-ui/ritl-ui.html` · verwaltet im Lizenz-Admin unter **Header · RITL-UI** · #ritl
Der Lizenzserver ersetzt in jedem Tool den Block `<!--ritl-ui:start--> … <!--ritl-ui:end-->` beim Ausliefern durch die neueste aktive Version aus dem Kanal der Lizenz (Dev sieht Dev + Beta + Stabil, Beta sieht Beta + Stabil).
Neueste Version oben.

## 1.10 · 13.12.2026 · Dev
**Neu – Eingabefeld bleibt über der Tastatur (A-174, Regel S-33)**
- **Bildschirmtastatur am Handy:** Tippt man in ein Feld in einem Fenster oder Bottom-Sheet (z. B. Dateiname bei „Speichern unter …“), rückt das Blatt über die Tastatur, und das Feld wird sichtbar in die Mitte gescrollt. Bisher lag es auf iPhone (und Android im Overlay-Modus) unter der Tastatur.
- Gilt bis 620 px Breite für alle Fenster als Bottom-Sheet (`dialog:modal`, R-17), das „⋯“-Sheet und eigene feste Sheets mit `data-ritl-sheet`. Tools brauchen **keinen eigenen Code** – das Muster aus WALK360 V0.2.0 ist jetzt zentral.
- RITL-UI setzt `--ritl-kb` (von der Tastatur verdeckte Höhe), `--ritl-vvh` (sichtbare Höhe) und `html[data-ritl-kb]`, solange die Tastatur offen ist. API `RITLUI.tastatur()` → Höhe in px; Ereignis `ritl:tastatur {hoehe}`.
- Pinch-Zoom ist keine Tastatur: Ist die Seite hineingezoomt (`visualViewport.scale` > 1,05), hebt RITL-UI nichts an. Gescrollt wird nur, wenn das Feld wirklich verdeckt ist – kein Nachspringen auf iOS.
- Testseite `ritl-ui/test-tastatur.html` (am Computer mit `?sim=iphone`) und Rundlauf `ritl-ui/tests/tastatur.mjs` (iPhone 13, Pixel 7, Desktop).

**Unverändert**
- Desktop und Tablet ohne Bildschirmtastatur, Android mit „Fenster schrumpft mit“ (Höhe 0): wie 1.9.

## 1.9 · 03.12.2026 · Dev
**Neu – Header am Handy einzeilig (A-119, Regel S-29)**
- **Eine Zeile bis 620 px:** 56 px hoch (plus Safe-Area in der App) statt bisher bis zu drei Zeilen. Links Zurück-Chip (nur App), App-Bild, `NAME.ritl` (kürzt mit „…“) und Badges; rechts **Apps-Kachel** (Toolbox), angeheftete Tool-Knöpfe und **„⋯“**.
- **„⋯“ öffnet ein Bottom-Sheet** (`#ritl-more-sh`) mit Name, Version · Datum und Projektname im Kopf, allen übrigen Tool-Knöpfen (Symbol, Text, Erklärung) und den System-Knöpfen **Anleitung, Sprache, Hell/Dunkel, Anmelden/Abmelden, Kontakt**. Ein Eintrag löst den Original-Knopf aus – Tools brauchen keinen eigenen Code. Schließen mit ×, Tippen daneben oder Esc; die Seite dahinter steht (Overlay-Sperre aus 1.7).
- **Anheften (optional, höchstens zwei):** `data-ritl-pin` am Knopf in `[data-ritl-actions]` oder am Header eine ID-Liste, z. B. `data-ritl-pin="ritl-doc-spe"` für „Speichern“ bei Dokument-Tools. Ohne Angabe bleiben nur Apps-Kachel und „⋯“ sichtbar.
- **Tippziele 44 px** für Zurück, Apps-Kachel, Pins und „⋯“.
- Badges sparen Platz: Edition „Standard“ ab 420 px Breite ausgeblendet, Projektname dort nur als „•“ (ungespeichert), voller Name im Sheet-Kopf.
- API `RITLUI.mehr(true|false)`, `RITLUI.pins()`; Ereignis `ritl:mehr {offen}`.

**Unverändert**
- Über 620 px (Tablet, Computer) wie 1.8.

## 1.8 · 02.12.2026 · Dev
**Neu – Home-Bildschirm-App (Regel S-29, Idee I-050)**
- **App-Modus:** Vom Home-Bildschirm gestartet (`navigator.standalone` bzw. `display-mode: standalone`) setzt RITL-UI `html[data-ritl-app]` und `RITLUI.app`. Statusleiste `black-translucent`: dunkler Streifen unter der Uhrzeit, Header mit Safe-Area oben, `--ritl-top` für klebende Leisten.
- **Zurück-Knopf** `#ritl-back` links im Header – nur in der App: führt zum vorigen Modul (Verlaufsschritte des Tools) oder ruft den obersten Handler aus `RITLUI.zurueck(fn)` (Unteransichten des Tools).
- **Offline-Kennzeichen** `OFFLINE` im Titel, solange keine Verbindung besteht (Ereignis `ritl:netz {online}`).
- **Installationshinweis** „Teilen → Zum Home-Bildschirm“: nur in Safari auf iPhone/iPad, nicht in der App, einmal je Gerät; `RITLUI.homescreen()` zeigt ihn jederzeit.
- **Erststart in der App:** `RITLUI.erststart({leer, backup})` – Lizenzstand und „Daten aus Backup übernehmen …“ (ritl-bk) oder „Leer beginnen“, einmal je App.
- **Lebenszyklus:** `ritl:sichern {grund}` beim Verlassen (`visibilitychange`, `pagehide`), `ritl:zurueck {weg, persisted}` beim Zurückkommen; in der App an einem neuen Tag einmal neu laden (Lizenzprüfung) – nie während einer Eingabe oder bei offenem Fenster, nur online.
- `theme-color` folgt dem Hell/Dunkel-Wechsel.

**Unverändert**
- Ohne App-Modus und außerhalb von Safari am iPhone verhält sich der Header wie 1.7.

## 1.7 · 26.11.2026 · Dev
**Neu**
- **Overlay-Sperre (neue Scrollregel, ersetzt „Scrollen nur im Bereich der Maus“):** Solange eine überlagernde Ebene offen ist – Dialog (`showModal`), Popup, Dropdown/Menü, Bottom-Sheet, Startbildschirm, Hilfe, Toast-Menü mit Inhalt, fixierte Arbeitsfläche –, scrollt die Seite im Hintergrund **nie**: weder Mausrad noch Touch (iPhone/iPad/Android) noch Tastatur (Leertaste, Bild↑/↓, Pos1/Ende, Pfeile). Der Inhalt der Ebene scrollt in sich und reicht am Ende nicht an die Seite weiter.
- **Ein gemeinsames Merkmal:** `data-ritl-overlay` am Element der Ebene; `dialog[open]:modal` zählt immer. Erkennung automatisch (sichtbar = nicht `hidden`, nicht `display:none`/`visibility:hidden`), Altbestand `.modal` zählt mit, solange sichtbar; `data-ritl-overlay="aus"` schließt ein Element aus.
- **API:** `RITLUI.overlay(el, true|false)` meldet eine Ebene ausdrücklich an/ab (z. B. wenn ein Elternelement sie einblendet); `RITLUI.overlay()` liefert `true`, solange gesperrt. Ereignis `ritl:overlay {offen}`.
- Sperre ohne Springen: `html[data-ritl-lock]` mit `overflow:hidden`, Platz der Scrollleiste bleibt (`scrollbar-gutter:stable`, nur wenn eine da war), Scrollposition bleibt; Seiten, die im `body` scrollen, werden ebenfalls gehalten.
- `overscroll-behavior:contain` nur in Overlays.
- **Zoom-Flächen bleiben frei:** Flächen mit `data-ritl-zoom` (Zeichnung, 3D, Organigramm, Karte) innerhalb der obersten Ebene – etwa in der fixierten Arbeitsfläche 🔒 – bekommen Rad, Ziehen, Pinch-Zoom und Tasten unverändert; gesperrt wird nur außerhalb der obersten Ebene.
- Das Sperrfenster „Offline-Version abgelaufen“ ist als Overlay gekennzeichnet.
- Testseite `ritl-ui/test-scroll.html` und Rundlauf `ritl-ui/tests/scroll.mjs` (Desktop + Touch iPhone 13 / Pixel 7).

**Unverändert**
- Kein Rad-Handler für Ribbons: Gleichrangige Bereiche (Listen, Vorschau, Matrix, Seitenspalten, Ribbons) scrollen am Ende die Seite weiter, über Ribbons scrollt das Rad die Seite (waagrecht nur mit Umschalt/Touchpad). Zoom-Flächen fangen das Rad weiter selbst ab. Ohne offene Ebene verhält sich RITL-UI wie 1.6.

## 1.6 · 25.11.2026 · Dev
**Neu**
- **Tool-Typ „Dokument“** (ritl-doc 1.0): Knöpfe **Neu · Öffnen … · Speichern · Speichern unter …** mit Symbolen vor den übrigen Tool-Knöpfen (Text als Tooltip wie bei allen Tool-Knöpfen), Projektname im Titel und **„•“** bei ungespeicherten Änderungen.
- Tastenkürzel **Strg/Cmd+S** (Speichern), **Strg/Cmd+Umschalt+S** (Speichern unter …), **Strg/Cmd+O** (Öffnen …).
- Alle Aktionen laufen über `window.RITL_DOC` (`RITLUI.dokument(api)`) – der Header enthält keinen eigenen Dateicode. Tools ohne ritl-doc sehen keine Änderung.
- Am Lizenzserver für den Kanal Dev hinterlegt.

## 1.5 · 21.11.2026 · Dev
**Geändert**
- Der Header ist nicht mehr fest am oberen Rand (sticky): Beim Scrollen nach unten läuft er aus dem Bild. Oben bleibt das Module-Ribbon des Tools stehen (Skill-Regel 28, Standard S-19, Rollout R-15). Tools ohne klebendes Ribbon scrollen einfach mit; klebende Leisten im Tool mit festem Abstand für den Header (z. B. `top:64px`) bekommen ihren Abstand bei der nächsten Version (`--stk`).

## 1.4 · 19.11.2026 · Stabil
**Geändert**
- Schriftzug „RIEMER Tools“ oben rechts verlinkt auf `mailto:toolbox@riemer.co` (Tooltip „Kontakt: toolbox@riemer.co“) statt auf riemer.co – wie im Skill und in Standard S-04 vorgesehen (Rollout R-09).

## 1.3 · 18.11.2026 · Stabil
**Neu**
- Offline-Version (Idee MUSTER-06): Bei `window.RITL.offline` zeigt der Header das Kennzeichen **OFFLINE** und statt der Eyebrow „Offline-Version für <Kunde> · erstellt TT.MM.JJJJ · gültig bis TT.MM.JJJJ“; oben in der Anleitung erscheint derselbe Hinweis.
- Kein An-/Abmelden, Toolbox-Logo ohne Link.
- Ablaufdatum: 14 Tage vorher „OFFLINE · NOCH n TAGE“, danach Sperrfenster „Offline-Version abgelaufen“ mit „Backup speichern …“ und „Neue Version anfordern“.

## 1.2 · 17.11.2026 · Stabil
**Geändert**
- Schriftzug „RIEMER Tools“ bleibt immer im RIEMER-Blau (Hell #1F5FC2, Dunkel #6EA2FF), auch wenn die Lizenz eigene Farben hat (Idee MUSTER-05).

## 1.1 · 16.11.2026 · Stabil
**Geändert**
- Maße nach PPTX.ritl als Standard: Header 64 px, App-Bild 38 px, Eyebrow 10,5 px (Inter 600), Titel 22 px, Chips 34 px, Toolbox-Logo 30 px, Schriftzug 15 px.
- Rechts immer kompakt: Tool-Knöpfe als eckige Chips nur mit Symbol (Beschriftung als Tooltip und `aria-label`), danach die runden Chips `?` · DE/EN · Hell/Dunkel · An-/Abmelden.
- Arbeitsschritte in der Mitte ab 1500 px, Version ab 1000 px, Schriftzug ab 900 px.

## 1.0 · 16.11.2026 · Stabil
**Neu**
- Header wird aus `<header data-ritl-header data-name … data-eyebrow … data-tool … data-ver … data-date>` aufgebaut.
- Links: App-Bild 52 px (`[data-ritl-icon]`), darüber Eyebrow, darunter `NAME.ritl` mit Edition, DEV/BETA und Version · Datum (aus `window.RITL`, sonst `data-ver`/`data-date`).
- Mitte optional (`[data-ritl-center]`, z. B. Arbeitsschritte, ab 1700 px).
- Rechts in fester Reihenfolge: Tool-Knöpfe (`[data-ritl-actions]`, Text in `<span class="lbl">`) · `?` Anleitung · DE/EN · Hell/Dunkel · An-/Abmelden – als runde Chips (40 px) – · Toolbox-Logo · Schriftzug „RIEMER Tools“.
- Header 80 px hoch (unter 860 px 64 px, unter 620 px zweizeilig); unter 1100 px nur Icons der Tool-Knöpfe, unter 1080 px ohne Schriftzug.
- Hell/Dunkel (`riemer-theme`), Sprache (`riemer-lang`, ruft `setLang` des Tools), Abmelden (Geräteplatz freigeben) und Anmelden (zur Toolbox) erledigt das Kit selbst. Ereignisse `ritl:theme`, `ritl:lang`.
