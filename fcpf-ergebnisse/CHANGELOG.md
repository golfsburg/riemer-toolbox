# CHANGELOG – SCORE.ritl (fcpf-ergebnisse)

## V2.3.2 · 15.12.2026 · DEV
**Geändert**
- **Zentraler Header RITL-UI (Regel S-01, A-209):** Der eigene Kopf ist durch den gemeinsamen Header der RIEMER Tools ersetzt – App-Bild, SCORE.ritl, Edition, DEV-Kennzeichen und **Version · Datum** (S-05), dazu Anleitung (?), Hell/Dunkel, An-/Abmelden und die Toolbox-Kachel. **Design** und **Verein** (nur für Vereins-Admins) stehen als Tool-Knöpfe im Header.
- **Handy (bis 620 px):** Der Header ist einzeilig; Design, Verein, Anleitung, Hell/Dunkel und Anmelden liegen im Menü **„⋯“** (Bottom-Sheet). Unverändert: Die Filterleiste klappt beim Herunterscrollen weg und kommt beim Hochscrollen wieder, Fenster öffnen sich als Bottom-Sheet. Eingabefelder in Fenstern bleiben über der Bildschirmtastatur (S-33).
- **Fußzeile (Regel S-04):** „© 2026 Peter Riemer · toolbox@riemer.co · RIEMER Tools“ mit Mail-Link statt Link auf riemer.co; rechts weiterhin „SCORE.ritl · #ritl_score · Daten: vereine.oefb.at“.
- **Edition FCPF (Vereinsdesign)** bleibt wie bisher: ohne RIEMER-Kopf, Design und Hell/Dunkel in der Filterleiste, Vereins-Fußzeile mit Sponsoren.

## V2.3.1 · 15.12.2026 · DEV
Gleicher Inhalt wie Beta V2.3 – Ausgangspunkt für die nächsten Dev-Versionen.

## V2.3 · 15.12.2026 · BETA
Freigabe-Fassung aus DEV V2.2.5 – fasst die DEV-Versionen V2.2.1 bis V2.2.5 seit Beta V2.2 zusammen (Details in den Einträgen darunter).

**Neu**
- **Export XLSX/PPTX (Regel S-27, Rollout R-23, Baustein ritl-export 1.0.2):** Knopf **„Export“** in der Filterleiste öffnet die Auswahl – eine XLSX (Blatt je Tabelle + Export-Info) und/oder eine PPTX. Enthalten: Meisterschaftsbilanz je Team, Spiele nach Kalenderwoche, Vereinsrangliste, Torschützen je Mannschaft, kommende Pflichtspiele; Diagramme Punkteverlauf, Punkte pro Spiel, Tore und Gegentore, Tore je Kalenderwoche als PPTX-Folie (Druckfarben). Mannschaftsfilter, Testspiele und Suche wirken wie in der Ansicht. Kleine Knöpfe XLSX/PPTX direkt an der Spieltabelle, der Vereinsrangliste und an jedem Diagramm. Die bisherige **PowerPoint im Vereinsdesign** bleibt und steht zusätzlich im Export-Dialog.

**Geändert**
- **Mehr Platz beim Scrollen am Handy:** Die Filterleiste (Mannschaften, Export, Sprungleiste) klappt beim Herunterscrollen weg und kommt beim Hochscrollen sofort wieder. Gilt bis 620 px Breite und im Querformat; am Desktop bleibt sie fest.
- **Querformat:** Der Kopf (SCORE.ritl) scrollt mit, statt oben stehen zu bleiben. Beim Lesen bleibt so die ganze Höhe für den Inhalt (vorher waren 156 von 343 px belegt).
- **Mannschafts-Chips:** Am Handy 44 px hoch; eine Verlaufskante am Rand zeigt, dass links oder rechts weitere Mannschaften liegen. Auch die Sprungleiste (Überblick, Mannschaften …) hat bei Touch 44 px hohe Tippziele.
- **Fenster als Bottom-Sheet bis 620 px (Regel R-17):** Anleitung, Design, Verein verwalten, Posting, Jetzt posten und Export öffnen sich am Handy unten über die volle Breite, mit Abstand zur Home-Leiste; die Knöpfe unten sind 46 px hoch und teilen sich die Breite. Am Desktop und im Querformat wie bisher.
- **Spiele als Kartenliste am Handy (bis 620 px):** Jedes Spiel ist eine Karte – oben KW, Datum und Mannschaft, darunter die Begegnung mit dem **Ergebnis groß rechts** (Halbzeit in Klammern), dann Torschützen und Kurzbericht. Der Posting-Knopf sitzt oben rechts in der Karte (44 × 44 px). Kein waagrechtes Wischen und kein eigenes Scrollen im Bereich mehr – die Seite scrollt einfach weiter. Am Desktop bleibt die Tabelle wie bisher.
- **Diagramm-Infos per Tippen:** Punkteverlauf, Punkte pro Spiel, Tore und Gegentore und Tore je Kalenderwoche zeigen die Details auch am Handy – antippen zeigt, Tippen daneben schließt. Die Trefferpunkte im Punkteverlauf sind bei Touch größer. Mit der Maus wie bisher.
- **Größere Tippziele bei Touch:** „?“-Anleitung, Posting-Knöpfe und „Testspiele zeigen“ mindestens 44 px hoch (Checkbox 22 px).
- **Teilen nur mit dem Bild (Regel S-34, Entscheidung Peter T-204):** „Teilen“ im Posting-Fenster kopiert den Posting-Text zuerst in die Zwischenablage (Hinweis „Text kopiert – beim Posten einfügen“) und teilt dann **nur das Bild** – iOS legt beim Sichern keine zusätzliche Textdatei mehr ab. Ist die Zwischenablage nicht verfügbar, erscheint der Text in einem kleinen Fenster zum Markieren und Kopieren; ohne Teilen-Blatt wird das Bild heruntergeladen. Posting-Bild und -Text sind unverändert.
- **Enter/Esc in allen Fenstern (Regel S-25, Rollout R-21):** ein zentraler Tastatur-Handler. Enter löst den Hauptknopf aus – Design „Speichern“, Verein „Entsperren“ (genau eine Anmeldung, auch bei gehaltener Taste), Posting „Bild speichern“, „Jetzt posten“ (genau eine Veröffentlichung); Anleitung schließt mit Enter. Esc schließt immer nur das oberste Fenster („Jetzt posten“ vor „Posting“). Im Bereich „Verein verwalten“ (Spiele, Kurzberichte, Mannschaften) bleibt Enter wie bisher beim jeweiligen Formular („Spiel speichern“); Strg+Enter in einem Kurzbericht schließt das Fenster nicht. PIN-Feld bekommt beim Öffnen den Fokus.
- **Reiterleisten kompakt, nie mit Bildlaufleiste (Regel S-26, Rollout R-22):** Mannschafts-Auswahl, Sprungleiste und die Reiter in „Verein verwalten“ scrollen bei Platzmangel waagrecht ohne sichtbare Leiste; Verein-Reiter einzeilig.
- **Bereichsfarben (Regel S-28, Rollout R-24)** – Zuordnung: Zone a (Blau): Überblick-Kennzahlen, Mannschaften · Zone b (Laubgrün): Spiele (Ergebnisliste mit Postings) · Zone c (Bernstein): Analysen, Torschützen · Zone d (Violett): Ausblick. Rot bleibt Niederlagen/Fehlern vorbehalten, die Vereinsfarben (Kopf, Teamkarten, Hauptknöpfe) bleiben.
- Versionsangabe `data-ver` im Quelltext (für Freigabe-Fassungen).

**Behoben**
- **Kein Hineinzoomen beim Antippen von Eingabefeldern am Handy (Regel S-20):** Auf Touch-Geräten haben alle Eingabefelder mindestens 16 px Schrift – Suchfeld der Spiele, Design, Posting, Verein verwalten, Jetzt posten. Zoomen mit zwei Fingern bleibt möglich; am Desktop sieht alles aus wie bisher.

## V2.2.5 · 15.12.2026 · DEV
Mobil-Verbesserungen aus der Analyse A-202, Punkt 5 (A-207).

**Geändert**
- **Mehr Platz beim Scrollen am Handy:** Die Filterleiste (Mannschaften, Export, Sprungleiste) klappt beim Herunterscrollen weg und kommt beim Hochscrollen sofort wieder. Gilt bis 620 px Breite und im Querformat; am Desktop bleibt sie fest.
- **Querformat:** Der Kopf (SCORE.ritl) scrollt mit, statt oben stehen zu bleiben. Beim Lesen bleibt so die ganze Höhe für den Inhalt (vorher waren 156 von 343 px belegt).
- **Mannschafts-Chips:** Am Handy 44 px hoch; eine Verlaufskante am Rand zeigt, dass links oder rechts weitere Mannschaften liegen. Auch die Sprungleiste (Überblick, Mannschaften …) hat bei Touch 44 px hohe Tippziele.
- **Fenster als Bottom-Sheet bis 620 px (Regel R-17):** Anleitung, Design, Verein verwalten, Posting, Jetzt posten und Export öffnen sich am Handy unten über die volle Breite, mit Abstand zur Home-Leiste; die Knöpfe unten sind 46 px hoch und teilen sich die Breite. Am Desktop und im Querformat wie bisher.

## V2.2.4 · 15.12.2026 · DEV
Mobil-Verbesserungen aus der Analyse A-202, Punkt 3 (A-205).

**Geändert**
- **Spiele als Kartenliste am Handy (bis 620 px):** Jedes Spiel ist eine Karte – oben KW, Datum und Mannschaft, darunter die Begegnung mit dem **Ergebnis groß rechts** (Halbzeit in Klammern), dann Torschützen und Kurzbericht. Der Posting-Knopf sitzt oben rechts in der Karte (44 × 44 px). Kein waagrechtes Wischen und kein eigenes Scrollen im Bereich mehr – die Seite scrollt einfach weiter. Am Desktop bleibt die Tabelle wie bisher.
- **Diagramm-Infos per Tippen:** Punkteverlauf, Punkte pro Spiel, Tore und Gegentore und Tore je Kalenderwoche zeigen die Details auch am Handy – antippen zeigt, Tippen daneben schließt. Die Trefferpunkte im Punkteverlauf sind bei Touch größer. Mit der Maus wie bisher.
- **Größere Tippziele bei Touch:** „?“-Anleitung, Posting-Knöpfe und „Testspiele zeigen“ mindestens 44 px hoch (Checkbox 22 px).

## V2.2.3 · 15.12.2026 · DEV
**Behoben**
- **Kein Hineinzoomen beim Antippen von Eingabefeldern am Handy (Regel S-20):** Auf Touch-Geräten haben alle Eingabefelder mindestens 16 px Schrift – Suchfeld der Spiele, Design, Posting, Verein verwalten, Jetzt posten. Zoomen mit zwei Fingern bleibt möglich; am Desktop sieht alles aus wie bisher.

## V2.2.2 · 15.12.2026 · DEV
**Geändert**
- **Teilen nur mit dem Bild (Regel S-34, Entscheidung Peter T-204):** „Teilen“ im Posting-Fenster kopiert den Posting-Text zuerst in die Zwischenablage (Hinweis „Text kopiert – beim Posten einfügen“) und teilt dann **nur das Bild** – iOS legt beim Sichern keine zusätzliche Textdatei mehr ab. Ist die Zwischenablage nicht verfügbar, erscheint der Text in einem kleinen Fenster zum Markieren und Kopieren; ohne Teilen-Blatt wird das Bild heruntergeladen. Posting-Bild und -Text sind unverändert.

## V2.2.1 · 15.12.2026 · DEV
Gebündelte Rollouts R-21 bis R-24 (A-199) – im FCPF-Vereinsdesign, Posting- und Bild-Funktionen unverändert.

**Neu**
- **Export XLSX/PPTX (Regel S-27, Rollout R-23, Baustein ritl-export 1.0.2):** Knopf **„Export“** in der Filterleiste öffnet die Auswahl – eine XLSX (Blatt je Tabelle + Export-Info) und/oder eine PPTX. Enthalten: Meisterschaftsbilanz je Team, Spiele nach Kalenderwoche, Vereinsrangliste, Torschützen je Mannschaft, kommende Pflichtspiele; Diagramme Punkteverlauf, Punkte pro Spiel, Tore und Gegentore, Tore je Kalenderwoche als PPTX-Folie (Druckfarben). Mannschaftsfilter, Testspiele und Suche wirken wie in der Ansicht. Kleine Knöpfe XLSX/PPTX direkt an der Spieltabelle, der Vereinsrangliste und an jedem Diagramm. Die bisherige **PowerPoint im Vereinsdesign** bleibt und steht zusätzlich im Export-Dialog.

**Geändert**
- **Enter/Esc in allen Fenstern (Regel S-25, Rollout R-21):** ein zentraler Tastatur-Handler. Enter löst den Hauptknopf aus – Design „Speichern“, Verein „Entsperren“ (genau eine Anmeldung, auch bei gehaltener Taste), Posting „Bild speichern“, „Jetzt posten“ (genau eine Veröffentlichung); Anleitung schließt mit Enter. Esc schließt immer nur das oberste Fenster („Jetzt posten“ vor „Posting“). Im Bereich „Verein verwalten“ (Spiele, Kurzberichte, Mannschaften) bleibt Enter wie bisher beim jeweiligen Formular („Spiel speichern“); Strg+Enter in einem Kurzbericht schließt das Fenster nicht. PIN-Feld bekommt beim Öffnen den Fokus.
- **Reiterleisten kompakt, nie mit Bildlaufleiste (Regel S-26, Rollout R-22):** Mannschafts-Auswahl, Sprungleiste und die Reiter in „Verein verwalten“ scrollen bei Platzmangel waagrecht ohne sichtbare Leiste; Verein-Reiter einzeilig.
- **Bereichsfarben (Regel S-28, Rollout R-24)** – Zuordnung: Zone a (Blau): Überblick-Kennzahlen, Mannschaften · Zone b (Laubgrün): Spiele (Ergebnisliste mit Postings) · Zone c (Bernstein): Analysen, Torschützen · Zone d (Violett): Ausblick. Rot bleibt Niederlagen/Fehlern vorbehalten, die Vereinsfarben (Kopf, Teamkarten, Hauptknöpfe) bleiben.
- Versionsangabe `data-ver` im Quelltext (für Freigabe-Fassungen).

## V2.2 · 15.12.2026 · BETA
Freigabe-Fassung aus DEV V2.1.2 – fasst die DEV-Versionen V2.1 bis V2.1.2 seit Beta V2.0 zusammen (Details in den Einträgen darunter).

**Neu**
- **„Jetzt posten“ im Posting-Fenster (A-138, Idee I-010 ①):** Das fertige Bild 1080 × 1350 mit Text direkt als **Instagram-Beitrag** und/oder auf der **Facebook-Seite** des Vereins veröffentlichen – Ziele wählen, Text (Caption) bearbeiten, Zähler für Zeichen (2200) und Hashtags (30); danach Link „Beitrag öffnen“.
- Veröffentlichen braucht die **Vereins-Admin-PIN** (wie „Verein verwalten“); eine bereits eingegebene PIN wird übernommen.
- Ist kein Konto verbunden, steht „Konto nicht verbunden“ – Bild speichern und Teilen gehen wie bisher. **Story/Reel bleiben beim Teilen-Blatt.**
- Verständliche Fehler: Verbindung abgelaufen („im Admin neu verbinden“), Tageslimit von Meta, fehlende Rechte, kein Instagram-Konto an der Seite. Bei Teilerfolg wird das erfolgreiche Ziel abgehakt – kein Doppel-Posting.
- Meta-Zugriffsschlüssel liegen nur verschlüsselt im Supabase Vault; das Bild liegt nur während der Veröffentlichung in einem privaten Speicher (signierte Adresse, 10 Min.) und wird danach gelöscht. Protokoll je Posting (wann, wohin, Ergebnis).
- **Posting je Spiel:** Bild-Knopf in der Spieltabelle öffnet „Posting“ – Instagram-Bild 1080 × 1350 mit Runde, Wappen, Ergebnis, Mannschaftsnamen und Teamfoto im Vereinsdesign.
- Teamfoto wird **im Browser freigestellt** (nichts wird hochgeladen); bereits freigestellte PNGs werden direkt übernommen, alternativ „Foto als Bild einsetzen“.
- **Wappen** beider Mannschaften kommen automatisch von vereine.oefb.at; jedes Wappen lässt sich ersetzen.
- **Posting-Text nach Vereinsmuster:** Kopfzeile (eigene Zeile für Nachwuchs), Wettbewerb („5. Runde, Gebiet Ost U12 D“, Cup, Freundschaftsspiel), Mannschaften mit vollem Namen, Endstand, Text aus Textbausteinen (je nach Ergebnis, mit Kurzbericht), Torschützen mit Vornamen und einem ⚽️ je Tor, Hashtags (Verein, dann Mannschaft); „Anderer Vorschlag“, „Text kopieren“, „Ergebnis kopieren“; „Bild speichern“ und am Handy „Teilen“.
- **Kopfzeile und Hashtags** je Mannschaft und für den Verein: im Vereinsadmin („Verein verwalten → Mannschaften“) und im Admin-Tool.
- **Posting-Hintergründe** je Verein bzw. je Mannschaft (Admin-Tool); ohne eigenes Bild entsteht ein Hintergrund in den Vereinsfarben.

**Geändert**
- **Tool-Typ „Datenbank“ (Regel S-23, Rollout R-19):** Das Tool ist als Typ Datenbank gekennzeichnet – Daten bleiben wie bisher im Tool, keine Projektdateien.
- **„Name in Spielen“** gilt jetzt auch für ÖFB-Mannschaften in allen Spielen und Postings und bleibt beim nächsten Import erhalten; ein leeres Feld setzt wieder den Namen laut ÖFB.
- Solange ein Fenster (Posting, Verein verwalten, Design …) offen ist, scrollt die Seite dahinter nicht mehr mit.
- Schriften werden selbst gehostet (RIEMER Toolbox `fonts/`) statt von Google Fonts geladen.

## V2.1.2 · 03.12.2026 · DEV
**Neu**
- **„Jetzt posten“ im Posting-Fenster (A-138, Idee I-010 ①):** Das fertige Bild 1080 × 1350 mit Text direkt als **Instagram-Beitrag** und/oder auf der **Facebook-Seite** des Vereins veröffentlichen – Ziele wählen, Text (Caption) bearbeiten, Zähler für Zeichen (2200) und Hashtags (30); danach Link „Beitrag öffnen“.
- Veröffentlichen braucht die **Vereins-Admin-PIN** (wie „Verein verwalten“); eine bereits eingegebene PIN wird übernommen.
- Ist kein Konto verbunden, steht „Konto nicht verbunden“ – Bild speichern und Teilen gehen wie bisher. **Story/Reel bleiben beim Teilen-Blatt.**
- Verständliche Fehler: Verbindung abgelaufen („im Admin neu verbinden“), Tageslimit von Meta, fehlende Rechte, kein Instagram-Konto an der Seite. Bei Teilerfolg wird das erfolgreiche Ziel abgehakt – kein Doppel-Posting.

**Server** (Edge Function `social-post`, Migration `20261203_a138_social_post`)
- Meta-Zugriffsschlüssel liegen nur verschlüsselt im Supabase Vault; das Bild liegt nur während der Veröffentlichung in einem privaten Speicher (signierte Adresse, 10 Min.) und wird danach gelöscht. Protokoll je Posting (wann, wohin, Ergebnis).

## V2.1.1 · 25.11.2026 · DEV
**Geändert**
- **Tool-Typ „Datenbank“ (Regel S-23, Rollout R-19):** Das Tool ist als Typ Datenbank gekennzeichnet – Daten bleiben wie bisher im Tool, keine Projektdateien.

## V2.1 · 19.11.2026 · DEV

### Neu
- **Posting je Spiel:** Bild-Knopf in der Spieltabelle öffnet „Posting“ – Instagram-Bild 1080 × 1350 mit Runde, Wappen, Ergebnis, Mannschaftsnamen und Teamfoto im Vereinsdesign.
- Teamfoto wird **im Browser freigestellt** (nichts wird hochgeladen); bereits freigestellte PNGs werden direkt übernommen, alternativ „Foto als Bild einsetzen“.
- **Wappen** beider Mannschaften kommen automatisch von vereine.oefb.at; jedes Wappen lässt sich ersetzen.
- **Posting-Text nach Vereinsmuster:** Kopfzeile (eigene Zeile für Nachwuchs), Wettbewerb („5. Runde, Gebiet Ost U12 D“, Cup, Freundschaftsspiel), Mannschaften mit vollem Namen, Endstand, Text aus Textbausteinen (je nach Ergebnis, mit Kurzbericht), Torschützen mit Vornamen und einem ⚽️ je Tor, Hashtags (Verein, dann Mannschaft); „Anderer Vorschlag“, „Text kopieren“, „Ergebnis kopieren“; „Bild speichern“ und am Handy „Teilen“.
- **Kopfzeile und Hashtags** je Mannschaft und für den Verein: im Vereinsadmin („Verein verwalten → Mannschaften“) und im Admin-Tool.
- **Posting-Hintergründe** je Verein bzw. je Mannschaft (Admin-Tool); ohne eigenes Bild entsteht ein Hintergrund in den Vereinsfarben.

### Geändert
- **„Name in Spielen“** gilt jetzt auch für ÖFB-Mannschaften in allen Spielen und Postings und bleibt beim nächsten Import erhalten; ein leeres Feld setzt wieder den Namen laut ÖFB.
- Solange ein Fenster (Posting, Verein verwalten, Design …) offen ist, scrollt die Seite dahinter nicht mehr mit.
- Schriften werden selbst gehostet (RIEMER Toolbox `fonts/`) statt von Google Fonts geladen.
