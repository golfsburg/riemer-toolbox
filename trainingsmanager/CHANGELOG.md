# CHANGELOG – Trainingsmanager (RIEMER Tools)

Neueste Version oben.

## V3.6.3 · 15.12.2026 · DEV
**Behoben**
- **Glocken-Knopf „Neu“:** Der blaue Hinweis-Punkt liegt am Handy (Header einzeilig, ≤ 620 px) direkt an der Glocke an, statt abgesetzt oben rechts über dem Knopf; am PC unverändert am Symbol.

## V3.6.2 · 15.12.2026 · DEV
Design-Umbau auf RIEMER-Standard (A-210, Peter 15.12.2026): Vereins-Design mit Grün, Wappen und Sponsoren entfällt.

**Neu**
- **Header RITL-UI** (Regel S-01): TRAIN.ritl mit eigenem App-Bild (Taktiktafel mit Spielfeld und zwei Spielern), Eyebrow „Trainingsübungen & Taktiktafel · #ritl_train“, Edition, DEV-Kennzeichen, Version · Datum (S-05), Hell/Dunkel, Anmelden, Toolbox. Am Handy einzeilig mit „⋯“-Menü; „Neu“ (Versionshinweise, Glocke) ist angeheftet.
- **Anleitung** hinter „?“: Übung wählen, Abspielen (inkl. Tastatur), Taktiktafel.
- **App-Bild als Favicon** im Browser-Tab (S-15).

**Geändert**
- **Farben und Schriften nach der RIEMER-Farbkarte** (Inter, JetBrains Mono, Akzent Blau), hell und dunkel; Vereinsschrift Barlow und Grün/Rot-Akzente entfernt.
- **Bereiche als Modul-Ribbon:** Passspiel, Dribbling, Torschuss, Spielformen, Bewegung, Taktiktafel, Alle Übungen als Reiter mit Anzahl der Einträge; Bereichswechsel ist ein Schritt im Browser-Verlauf (Zurück wechselt ins vorige Modul). Übungen in der Leiste darunter.
- **Knöpfe Speicher, Neu, Vollbild** im RITL-UI-Header mit Symbol; der DE/EN-Umschalter ist ausgeblendet (TRAIN ist nur deutsch).
- **Fußzeile** einzeilig nach Standard (S-04): „© 2026 Peter Riemer · toolbox@riemer.co · RIEMER Tools“, am PC am Fensterrand.
- Bereichsfarben (S-28) unverändert: a Übersicht · b Bedienung/Eingabe · c Beschreibung · d Optionen.
- Spielfeld bleibt rasengrün; Abspiel-Leiste am Handy, Tippziele 44 px und „kein Zoom“ unverändert.

**Entfernt**
- Vereinswappen, Link „‹ Übersicht/Toolbox“ (übernimmt RITL-UI), Sponsoren-Leiste und #GEMMAFCPF in der Fußzeile.

## V3.6.1 · 15.12.2026 · DEV
Gleicher Inhalt wie Beta V3.6 – Ausgangspunkt für die nächsten Dev-Versionen.

## V3.6 · 15.12.2026 · BETA
Freigabe-Fassung aus DEV V3.5.4 – fasst die DEV-Versionen V3.5.1 bis V3.5.4 seit Stabil V3.5 zusammen (Details in den Einträgen darunter).

**Neu**
- **Abspiel-Leiste am Handy:** feste Leiste unten (mit Safe-Area) mit ⟲ Neu · ◀ Schritt · ▶ Abspielen/Pause · Schritt ▶ · Tempo · Zeitleiste – hoch zweizeilig, quer einzeilig, alle Knöpfe 44 px. Gilt für alle Übungen mit Abspielen; iPad und PC bleiben unverändert.
- **Bewegung (3D):** Knopf „↺ Ansicht“ setzt die gedrehte Ansicht zurück (bisher nur per Doppeltippen).
- **Bereichsfarben (Regel S-28, Rollout R-24):** Boxen zeigen ihre Funktion mit einer von vier Farben. Zone a (Blau): Übersichtskarten · Zone b (Laubgrün): Bedienleisten, Eingabe und Taktiktafel-Formulare · Zone c (Bernstein): Übungsbeschreibung · Zone d (Violett): Einstellungen/Optionen. Höchstens drei Zonen je Ansicht, kein Rot.

**Geändert**
- **Spielfeld und Steuerung gleichzeitig sichtbar:** Am Handy wird das Feld höchstens so groß, dass es samt Leiste auf den Bildschirm passt (iPhone quer 268 statt 456 px); „Abspielen“ holt das Feld ganz ins Bild.
- **Quer:** Schritt-Text und Entscheidung stehen rechts neben dem Feld statt darüber. **Hoch:** Entscheidung ①/② erscheint kompakt direkt über der Leiste.
- **Handy ohne Zoom:** Auswahlfelder und Eingaben am Touch-Gerät in 16 px – iOS zoomt beim Antippen (Tempo, Entscheidung, Ansicht) nicht mehr hinein.
- **Safe-Area:** `viewport-fit=cover`; Inhalt, Menüband und Fuß halten im Querformat Abstand zur Notch.
- **Tippziele ≥ 44 px am Touch-Gerät:** Kopfknöpfe („‹ Toolbox“, Speicher, Neu, Vollbild), Reiter, Knöpfe und Auswahlfelder in den Bedienleisten, Zeitleiste, „Übungsbeschreibung“; Checkboxen 22 px.
- **Reiter mit Verlaufskante** links/rechts, solange weitere Reiter außerhalb liegen (wie beim Menüband).
- Tastatur-Hinweis („Leertaste = Play/Pause …“) wird am Touch-Gerät ausgeblendet.
- **Dialoge per Tastatur (Regel S-25, Rollout R-21):** In „Neu“ und „Speicher“ gilt Enter = Hauptknopf (Verbinden bzw. Schließen) und Esc = Schließen; ein zentraler Handler ersetzt die eigenen Esc-Handler.
- **Menüband kompakt (Regel S-26, Rollout R-22):** einzeilig (≈45 px) ohne Bildlaufleiste, Verlaufskante bei Platzmangel, Gruppennamen als Tooltip, sichtbarer Fokusrahmen.
- Offenes Overlay sperrt das Scrollen der Seite (S-18).
- Theme aus `riemer-theme` (hell/dunkel) wird beim Start übernommen.
- **Tool-Typ „Datenbank“ (Regel S-23, Rollout R-19):** Das Tool ist als Typ Datenbank gekennzeichnet – Daten bleiben wie bisher im Tool, keine Projektdateien.

## V3.5.4 · 15.12.2026 · DEV
**Neu**
- **Abspiel-Leiste am Handy:** feste Leiste unten (mit Safe-Area) mit ⟲ Neu · ◀ Schritt · ▶ Abspielen/Pause · Schritt ▶ · Tempo · Zeitleiste – hoch zweizeilig, quer einzeilig, alle Knöpfe 44 px. Gilt für alle Übungen mit Abspielen; iPad und PC bleiben unverändert.

**Geändert**
- **Spielfeld und Steuerung gleichzeitig sichtbar:** Am Handy wird das Feld höchstens so groß, dass es samt Leiste auf den Bildschirm passt (iPhone quer 268 statt 456 px); „Abspielen“ holt das Feld ganz ins Bild.
- **Quer:** Schritt-Text und Entscheidung stehen rechts neben dem Feld statt darüber. **Hoch:** Entscheidung ①/② erscheint kompakt direkt über der Leiste.

## V3.5.3 · 15.12.2026 · DEV
**Geändert**
- **Handy ohne Zoom:** Auswahlfelder und Eingaben am Touch-Gerät in 16 px – iOS zoomt beim Antippen (Tempo, Entscheidung, Ansicht) nicht mehr hinein.
- **Safe-Area:** `viewport-fit=cover`; Inhalt, Menüband und Fuß halten im Querformat Abstand zur Notch.
- **Tippziele ≥ 44 px am Touch-Gerät:** Kopfknöpfe („‹ Toolbox“, Speicher, Neu, Vollbild), Reiter, Knöpfe und Auswahlfelder in den Bedienleisten, Zeitleiste, „Übungsbeschreibung“; Checkboxen 22 px.
- **Reiter mit Verlaufskante** links/rechts, solange weitere Reiter außerhalb liegen (wie beim Menüband).
- Tastatur-Hinweis („Leertaste = Play/Pause …“) wird am Touch-Gerät ausgeblendet.

**Neu**
- **Bewegung (3D):** Knopf „↺ Ansicht“ setzt die gedrehte Ansicht zurück (bisher nur per Doppeltippen).

## V3.5.2 · 27.11.2026 · DEV
**Neu**
- **Bereichsfarben (Regel S-28, Rollout R-24):** Boxen zeigen ihre Funktion mit einer von vier Farben. Zone a (Blau): Übersichtskarten · Zone b (Laubgrün): Bedienleisten, Eingabe und Taktiktafel-Formulare · Zone c (Bernstein): Übungsbeschreibung · Zone d (Violett): Einstellungen/Optionen. Höchstens drei Zonen je Ansicht, kein Rot.

**Geändert**
- **Dialoge per Tastatur (Regel S-25, Rollout R-21):** In „Neu“ und „Speicher“ gilt Enter = Hauptknopf (Verbinden bzw. Schließen) und Esc = Schließen; ein zentraler Handler ersetzt die eigenen Esc-Handler.
- **Menüband kompakt (Regel S-26, Rollout R-22):** einzeilig (≈45 px) ohne Bildlaufleiste, Verlaufskante bei Platzmangel, Gruppennamen als Tooltip, sichtbarer Fokusrahmen.
- Offenes Overlay sperrt das Scrollen der Seite (S-18).
- Theme aus `riemer-theme` (hell/dunkel) wird beim Start übernommen.

## V3.5.1 · 25.11.2026 · DEV
**Geändert**
- **Tool-Typ „Datenbank“ (Regel S-23, Rollout R-19):** Das Tool ist als Typ Datenbank gekennzeichnet – Daten bleiben wie bisher im Tool, keine Projektdateien.

## V3.5 · 07.11.2026 · STABLE
Auch in der RIEMER Toolbox verfügbar.
