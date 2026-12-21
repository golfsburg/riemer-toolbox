# CHANGELOG – FOC.ritl (RIEMER Tools)

Fardriver-Controller einstellen und simulieren – Ströme, Gänge, Kurven und Funktionen mit Wirkung auf Tempo, Beschleunigung und Reichweite · #ritl_foc
Neueste Version oben. Versionen ≤ V1.2 waren Entwürfe im Chat und wurden nicht veröffentlicht.

## V1.8.2 · 21.12.2026 · DEV
**Behoben**
- Dev-Kanal lädt wieder die aktuelle Dev-Fassung (Neu-Upload nach Beta V1.8). Inhalt unverändert wie V1.8.1.

## V1.8.1 · 21.12.2026 · DEV
Inhalt wie die zurückgezogene Dev V1.7.14, jetzt auf Basis der Beta V1.8.

**Neu**
- **Schritt-Leiste** unter den Reitern: „1 · .heb einlesen · 2 · Kalibrieren · 3 · Ändern · 4 · Prüfen · 5 · Übertragen“ – je Schritt ein Status (✓ erledigt, orange Warnung, rot Fehler, grau offen) mit Kurztext (z. B. „noch nicht kalibriert“, „1 Fehler · 5 Warnungen“, „Liste kopiert“). Ein Klick öffnet den passenden Bereich (Kalibrierung, Prüfung, Änderungsliste direkt angesprungen). Am Handy kompakt mit Kreis und Kurzname.
- **TUNE „Einfach / Experte“:** Einfach zeigt nur Ströme, Gänge und die Drehmomentkurve; Gas & Feldschwächung, Rekuperation und „nur Doku“-Werte stehen unter „Experte“. Hinweis „N weitere Werte unter Experte – davon M geändert“. Die Wahl wird mitgesichert.
- Gang-Drehzahlen zeigen daneben die Geschwindigkeit (≈ km/h, mit * solange nicht kalibriert).
- **Begriffe:** kurze Erklärungen (Akku-/Phasenstrom, rpm, Drehmomentkurve, Feldschwächung, Rekuperation, KI/KP, Basis, nur Doku) in der Anleitung, Knopf „Begriffe“ in TUNE.

**Geändert**
- Reiter in Ablauf-Reihenfolge: HEB · BIKE · TUNE · SIM · FUNC · CHECK (auch in der Tab-Leiste am Handy). Neue Geräte starten mit HEB.
- **CHECK nach Schwere:** Gruppen „Fehler“, „Warnungen“, „Hinweise“ und eingeklappt „In Ordnung“; Fehler mit ✕, Warnungen mit !. Kopf, Reiter und Schritt-Leiste nennen dieselben Zahlen („1 Fehler · 5 Warnungen“).
- Änderungsliste: der Hinweis vor dem Übertragen ist neutral statt orange; nur noch eine Spalte „Basis (im Controller)“ – weicht sie von der eingelesenen .heb ab, steht der .heb-Wert als Hinweis darunter.
- **FUNC Weg C:** „Gangkonzept 45 / 70 / 70 km/h“ statt „alle Gänge 45 km/h“ – Gang L 45 km/h (Straße), M/H 70 km/h (nur Privatgrund); Knopf übernimmt das Ziel in die Änderungsliste, mit Rückfrage, solange nicht kalibriert.
- HEB zeigt anfangs nur die Felder mit Zuordnung in FOC (Filter „Alle Felder“ weiter wählbar).
- „↺ Basis …“ ist als klickbar erkennbar (zum Zurücksetzen).
- Kleinigkeiten: Ergebnis-Kasten ohne doppelte Nummer, „v max“ rechts in der Reiterleiste nur noch auf breiten Bildschirmen, leere Statuszeilen ausgeblendet, „Akku & Schutz (Controller-Werte)“ benannt, Einleitung in TUNE ohne „rechts“; am Handy „Alle auf/zu“ ausgeblendet und Kennzahl-Leiste kompakter.

## V1.8 · 21.12.2026 · BETA
Freigabe-Fassung aus DEV V1.7.13 – fasst die DEV-Versionen V1.7.1 bis V1.7.13 seit Beta V1.7 zusammen (Details in den Einträgen darunter).

**Neu**
- **Modul HEB.ritl – Fardriver-Konfiguration (.heb) einlesen, nur lesen:** die in der Fardriver-App unter Comm › Export gesicherte `.heb` per Datei oder Drag & Drop einlesen. Kein Schreiben von `.heb`, kein Bluetooth – Verbinden, Auslesen und Einspielen bleiben in der Fardriver-App. Die Datei bleibt lokal im Browser (Zustand + Backup Stufe datenbank).
- Prüfung beim Einlesen: Länge laut Quelle 696 Byte (26 Parameterblöcke à 12 Byte + 384 Byte CAN-Konfiguration), klare Meldung bei unbekanntem Format (zu kurz/zu groß, Text/JSON/ZIP/PDF); abweichende Länge wird als Hinweis gezeigt. Eine Prüfsumme der `.heb` ist in der Quelle nicht dokumentiert und wird deshalb nicht geprüft.
- Ansicht „Konfiguration (.heb)“: alle Werte als Tabelle mit Gruppe, Name, Wert, Einheit, Rohwert, Adresse (Wort-Adresse, Byte, Bit) und Quelle; Suche, Gruppenfilter, Anzeige „bekannt/unbekannt/mit Zuordnung in FOC/nur Unterschiede“. Felder, die die Quelle nicht benennt, stehen als „unbekannt (Name, Adresse, Rohwert)“ – nichts wird geraten; Einheiten nur, wo die Quelle sie nennt.
- Vergleich zweier `.heb` (Basis vs. geändert) mit markierten Unterschieden.
- „In TUNE/BIKE übernehmen …“ mit Vorschau vorher/nachher: Zuordnungen mit eindeutiger Einheit (z. B. MaxLineCurr / 4 → Max. Akkustrom, Gang-Prozente, Spannungsgrenzen, Boost-Zeiten) sind vorausgewählt; unsichere Zuordnungen (Kurven-Ratios, Rückspeiseströme, Temperaturen, Gas-Spannung, Pins, Reifen) sind als „prüfen“ markiert und abgewählt. Ziel wählbar: Basis + aktueller Stand oder nur Basis.
- Export (ritl-export): „Konfiguration (.heb)“ und „Vergleich“ als XLSX/PPTX.
- **Home-Bildschirm-App (Regel S-29, Rollout R-25, Mobil-Umfang voll):** FOC startet vom iPhone-Home-Bildschirm wie eine App – eigenes Symbol, Manifest im Loader-Ordner, Statusleiste `black-translucent`, kein Weißblitz (Hintergrund hell/dunkel), Zurück-Chip beim Modulwechsel, Ziehen-zum-Aktualisieren, Installationshinweis (Safari), Erststart in der App (Lizenz + „Daten aus Backup übernehmen“).
- Am Handy (≤ 860 px) Tab-Leiste unten (TUNE · SIM · FUNC · BIKE · CHECK), Header fest oben; Fußzeile scrollt mit dem Inhalt.
- **Export (Regel S-27, Rollout R-23, Baustein ritl-export 1.0.1):** Knopf „Export“ im Kopf (Gesamt-Export mit Auswahl, XLSX und PPTX). Je Bereich kleine Knöpfe: „Alle Gänge im Vergleich“ (XLSX + PPTX), „Änderungsliste für die Fardriver-App“ (XLSX + PPTX) und die Diagramme (PPTX mit vier Folien: Zugkraft, Beschleunigung, Leistung & Strom, Kurven – unabhängig vom gewählten Diagramm und davon, ob das Modul gerade sichtbar ist). Die Auswahl wird mit dem Backup gesichert.
- **Module im Link (Regel S-21):** Jedes Modul hat einen eigenen Link mit `#name` (#tune, #sim, #func …). Ein Link oder Lesezeichen öffnet direkt dieses Modul, Neu laden bleibt im Modul, „Zurück“/„Vor“ im Browser wechseln zwischen den zuletzt geöffneten Modulen.
- **Teilen-Blatt beim Speichern am Handy und Tablet:** Exporte und „Backup speichern“ öffnen am Touchscreen das Teilen-Blatt („In Dateien sichern“, AirDrop, Mail) – in der Home-Bildschirm-App zeigte iOS Downloads bisher nur als Vorschau. Am Computer bleibt es beim normalen Download; lässt der Browser das Teilen nicht zu, wird ebenfalls normal geladen.

**Geändert**
- BIKE.ritl › Kalibrierung: Hinweis auf das Ziel Gang L / M / H = 45 / 70 / 70 km/h – nach dem Kalibrieren je Gang mit „Gang auf Geschwindigkeit begrenzen“ setzen. Die Startwerte der Gänge bleiben bis dahin unverändert, die Basis bleibt der Controller-Stand (.heb vom 17.11.2026).
- Die Prüfung „Moped (L1e) – 45 km/h“ bleibt: Gänge über 45 km/h werden weiter als „nicht für öffentliche Straßen“ gemeldet.
- **HEB.ritl mit echter Datei abgeglichen (T-291):** Export „20261117 Basis Config.heb“ und App-Screenshots desselben Stands (Firmware YJ72V150AB_17_1_H90). 180 von 188 sichtbaren Feldern stimmen mit der App überein, 6 zeigen den richtigen Rohwert bei anderer Anzeige der App, 2 passen nicht (siehe unten).
- Zuordnungen nach TUNE/FUNC/BIKE: jetzt mit der App bestätigt und vorausgewählt – Gas-Spannungen (Rohwert / 20 = V), Drehmomentkurve (Ratios in Speed), Rückspeiseströme (A), Akkukapazität (Ah), Temperaturgrenzen (°C), Pins, Seitenständer (BCEnable), Reifen, Motor-Nennleistung (W). Neu zugeordnet: Throttle Acc/Dec Step, ECOAccCoeff, LowVolRestore (LowVolProtect + 2 V). Weiter „prüfen“ (mit Grund): Rekuperationskurve (Werte passen, Drehzahl-Zuordnung bei überall −25 % nicht prüfbar), DeepWeak, RE-Funktion, Schiebehilfe, Boost-Ströme.
- Pins zeigen zusätzlich die Nummer der App (z. B. „6 – PIN3 (App 2-PIN3)“, „13-Invalid“) – nach der Tabelle `PIN_lut` der Quelle.
- Einheiten aus der App ergänzt (rpm, W, A, Ah, °C, s, km, ms), Hinweise auf die App-Bezeichnung (z. B. Max_Acc = Throttle Acc Step, Stage1Curr = TurtleSpeedCurrCoeff), CAN Detect in ms.
- Änderungsliste für die Fardriver-App: zeigt die Basis aus der eingelesenen `.heb` (Spalte „Basis (.heb)“, Hinweis bei Abweichung) und nennt die Basis-Datei; der fest verdrahtete Hinweis auf „20261117 Basis Config.heb“ entfällt. Auch im kopierten Text und im XLSX/PPTX.
- RITL-UI 1.9: Header am Handy einzeilig (≤ 64 px) mit „⋯“-Bottom-Sheet; angeheftet sind „Setups“ und „Backup“.
- Zustand wird beim Verlassen der App sofort gesichert; beim Zurückkommen nach > 5 min Backup-Abgleich.
- **Bereichsfarben (Regel S-28, Rollout R-24):** Boxen und Kennzahl-Kacheln zeigen ihre Funktion mit einer von vier Farben (Tönung Fläche 4 %, Rahmen 45 %, Kopf 8 %). Zuordnung: Zone a (Blau): Übersicht/Erklärung – CHECK „Prüfung“, FUNC (Gangschalter, Funktionen), BIKE „Controller-Daten“ · Zone b (Laubgrün): Einstellen/Eingabe – TUNE (Strom, Gänge, Kurve, Gas, Rekuperation), BIKE (Akku & Schutz, Fahrzeug & Kalibrierung) · Zone c (Bernstein): Auswertung – „Ergebnis & Simulation“ samt Kennzahlen (TUNE, SIM) · Zone d (Violett): Ausgabe – CHECK „Änderungsliste für die Fardriver-App“. Höchstens drei Zonen je Ansicht, kein Rot.
- Kennzahl-Änderungen (+/−) in den Kacheln für 4,5:1 Kontrast leicht abgedunkelt.
- **Enter/Esc in Dialogen (Regel S-25, Rollout R-21):** zentraler Tasten-Handler. Anleitung: Enter oder Esc schließt. Setups: Enter im Namensfeld speichert das aktuelle Setup, Esc schließt.
- **Ribbon kompakt (Regel S-26, Rollout R-22):** Modul-Leiste ≈45 px hoch, nie eine Bildlaufleiste (Verlaufskante zeigt weitere Reiter), sichtbarer Fokus-Ring auf den Reitern.
- Bausteine: RITL-UI 1.7, ritl-bk 2.14, neu ritl-export 1.0.1 (JSZip 3.10.1 eingebettet).
- **Scrollen nach Ebenen (Regel S-18 neu, Rollout R-20):** Offene Dialoge sperren die Seite zentral über RITL-UI 1.7 (Rad, Touch, Tastatur); Hilfe- und Setup-Dialog tragen `data-ritl-overlay`. Eigene Sperr-Regel entfernt.
- Mausrad über dem Ribbon scrollt wieder die Seite (kein eigener `wheel`-Handler mehr); `overscroll-behavior:contain` nur noch auf Dialogen. Listen, Spalten und Ribbons reichen am Ende an das Fenster weiter.
- Bausteine aktualisiert: **RITL-UI 1.7**, **ritl-bk 2.14** (Verhalten sonst unverändert).
- **Tool-Typ „Datenbank“ (Regel S-23, Rollout R-19):** Das Tool ist als Typ Datenbank gekennzeichnet – Daten bleiben wie bisher im Tool, keine Projektdateien.
- Backup-Baustein auf **ritl-bk 2.12** aktualisiert (Verhalten unverändert).
- **Scrollen (Regel S-18/S-19):** Der Header läuft beim Scrollen nach unten mit aus dem Bild, die Modul-Leiste bleibt oben am Fensterrand stehen. Die Ergebnis-Spalte rechts und die Kennzahlen-Leiste kleben unter der Modul-Leiste.
- **Mausrad nur im Bereich der Maus:** Innere Scrollbereiche (Ergebnis-Spalte, Dialoge, Kennzahlen-Leiste) reichen am Ende nicht mehr an die Seite weiter. Über der Modul-Leiste schiebt das Rad nur die Leiste waagrecht, die Seite bleibt stehen.
- **Backup intern vereinfacht:** Ein Wechsel von Modul, Diagramm oder Gang und das Auf-/Zuklappen von Bereichen gilt nicht mehr als Änderung – es entsteht kein neuer Stand am Server, im Ordner oder in der Historie. Die Ansicht wird weiter mitgesichert und beim Wiederherstellen eines Backups übernommen; der automatische Abgleich zwischen Geräten lässt die Ansicht jedes Geräts unverändert.
- **Am Handy und Tablet:** Eingabefelder in 16 px – iOS zoomt beim Antippen nicht mehr hinein.
- Fenster erscheinen am Handy als Blatt von unten über die volle Breite; die Seite dahinter scrollt nicht mit.
- Platz für Notch und Home-Leiste (Safe-Area); Knöpfe reagieren ohne Verzögerung auf Tippen.
- Als App auf dem Home-Bildschirm mit eigenem App-Symbol.

**Behoben**
- LowSpeed und BackSpeed waren in der Quelle vertauscht: Adresse 0x28 ist LowSpeed (4500 rpm), 0x29 ist BackSpeed (1000 rpm) – laut App.
- BackPTime: Die Umrechnung „× 10“ der Quelle stimmt nicht (App: 18 = 240 s) und wird nicht mehr angewendet.
- Brake 7 und Park 2 heißen in der App „Disabled“ – angezeigt statt der abweichenden Namen der Quelle.
- Version im Datei-Kopf wie in der App (z. B. „H90“).

**Entfernt**
- Fahrzeugklasse „Mofa – 25 km/h“ (die HMW FoxE ist ein Moped L1e). Gespeicherte Stände und Backups mit Klasse „Mofa“ werden beim Laden auf „Moped (L1e)“ umgestellt; es wird nichts gelöscht. Beispiel im Setup-Dialog jetzt „Straße 45“ statt „Mofa 25“.

## V1.7.13 · 21.12.2026 · DEV
**Entfernt**
- Fahrzeugklasse „Mofa – 25 km/h“ (die HMW FoxE ist ein Moped L1e). Gespeicherte Stände und Backups mit Klasse „Mofa“ werden beim Laden auf „Moped (L1e)“ umgestellt; es wird nichts gelöscht. Beispiel im Setup-Dialog jetzt „Straße 45“ statt „Mofa 25“.

**Geändert**
- BIKE.ritl › Kalibrierung: Hinweis auf das Ziel Gang L / M / H = 45 / 70 / 70 km/h – nach dem Kalibrieren je Gang mit „Gang auf Geschwindigkeit begrenzen“ setzen. Die Startwerte der Gänge bleiben bis dahin unverändert, die Basis bleibt der Controller-Stand (.heb vom 17.11.2026).
- Die Prüfung „Moped (L1e) – 45 km/h“ bleibt: Gänge über 45 km/h werden weiter als „nicht für öffentliche Straßen“ gemeldet.

## V1.7.12 · 21.12.2026 · DEV
**Geändert**
- **HEB.ritl mit echter Datei abgeglichen (T-291):** Export „20261117 Basis Config.heb“ und App-Screenshots desselben Stands (Firmware YJ72V150AB_17_1_H90). 180 von 188 sichtbaren Feldern stimmen mit der App überein, 6 zeigen den richtigen Rohwert bei anderer Anzeige der App, 2 passen nicht (siehe unten).
- Zuordnungen nach TUNE/FUNC/BIKE: jetzt mit der App bestätigt und vorausgewählt – Gas-Spannungen (Rohwert / 20 = V), Drehmomentkurve (Ratios in Speed), Rückspeiseströme (A), Akkukapazität (Ah), Temperaturgrenzen (°C), Pins, Seitenständer (BCEnable), Reifen, Motor-Nennleistung (W). Neu zugeordnet: Throttle Acc/Dec Step, ECOAccCoeff, LowVolRestore (LowVolProtect + 2 V). Weiter „prüfen“ (mit Grund): Rekuperationskurve (Werte passen, Drehzahl-Zuordnung bei überall −25 % nicht prüfbar), DeepWeak, RE-Funktion, Schiebehilfe, Boost-Ströme.
- Pins zeigen zusätzlich die Nummer der App (z. B. „6 – PIN3 (App 2-PIN3)“, „13-Invalid“) – nach der Tabelle `PIN_lut` der Quelle.
- Einheiten aus der App ergänzt (rpm, W, A, Ah, °C, s, km, ms), Hinweise auf die App-Bezeichnung (z. B. Max_Acc = Throttle Acc Step, Stage1Curr = TurtleSpeedCurrCoeff), CAN Detect in ms.

**Behoben**
- LowSpeed und BackSpeed waren in der Quelle vertauscht: Adresse 0x28 ist LowSpeed (4500 rpm), 0x29 ist BackSpeed (1000 rpm) – laut App.
- BackPTime: Die Umrechnung „× 10“ der Quelle stimmt nicht (App: 18 = 240 s) und wird nicht mehr angewendet.
- Brake 7 und Park 2 heißen in der App „Disabled“ – angezeigt statt der abweichenden Namen der Quelle.
- Version im Datei-Kopf wie in der App (z. B. „H90“).

**Offen**
- CurveTime (App 100 ms bei Rohwert 49) und MaxKP (App MaxKC 169, Rohwert 120) passen nicht zur Quelle – als Hinweis am Feld vermerkt.

## V1.7.11 · 21.12.2026 · DEV
**Neu**
- **Modul HEB.ritl – Fardriver-Konfiguration (.heb) einlesen, nur lesen:** die in der Fardriver-App unter Comm › Export gesicherte `.heb` per Datei oder Drag & Drop einlesen. Kein Schreiben von `.heb`, kein Bluetooth – Verbinden, Auslesen und Einspielen bleiben in der Fardriver-App. Die Datei bleibt lokal im Browser (Zustand + Backup Stufe datenbank).
- Prüfung beim Einlesen: Länge laut Quelle 696 Byte (26 Parameterblöcke à 12 Byte + 384 Byte CAN-Konfiguration), klare Meldung bei unbekanntem Format (zu kurz/zu groß, Text/JSON/ZIP/PDF); abweichende Länge wird als Hinweis gezeigt. Eine Prüfsumme der `.heb` ist in der Quelle nicht dokumentiert und wird deshalb nicht geprüft.
- Ansicht „Konfiguration (.heb)“: alle Werte als Tabelle mit Gruppe, Name, Wert, Einheit, Rohwert, Adresse (Wort-Adresse, Byte, Bit) und Quelle; Suche, Gruppenfilter, Anzeige „bekannt/unbekannt/mit Zuordnung in FOC/nur Unterschiede“. Felder, die die Quelle nicht benennt, stehen als „unbekannt (Name, Adresse, Rohwert)“ – nichts wird geraten; Einheiten nur, wo die Quelle sie nennt.
- Vergleich zweier `.heb` (Basis vs. geändert) mit markierten Unterschieden.
- „In TUNE/BIKE übernehmen …“ mit Vorschau vorher/nachher: Zuordnungen mit eindeutiger Einheit (z. B. MaxLineCurr / 4 → Max. Akkustrom, Gang-Prozente, Spannungsgrenzen, Boost-Zeiten) sind vorausgewählt; unsichere Zuordnungen (Kurven-Ratios, Rückspeiseströme, Temperaturen, Gas-Spannung, Pins, Reifen) sind als „prüfen“ markiert und abgewählt. Ziel wählbar: Basis + aktueller Stand oder nur Basis.
- Export (ritl-export): „Konfiguration (.heb)“ und „Vergleich“ als XLSX/PPTX.

**Geändert**
- Änderungsliste für die Fardriver-App: zeigt die Basis aus der eingelesenen `.heb` (Spalte „Basis (.heb)“, Hinweis bei Abweichung) und nennt die Basis-Datei; der fest verdrahtete Hinweis auf „20261117 Basis Config.heb“ entfällt. Auch im kopierten Text und im XLSX/PPTX.

**Quelle des Formats:** Community-Reverse-Engineering [jackhumbert/fardriver-controllers](https://github.com/jackhumbert/fardriver-controllers) (MIT-Lizenz, © 2024 Jack Humbert) – `HEB.bt` (010-Editor-Template) und `fardriver.hpp` (Datenstrukturen, Parameter-Adressen), Stand 30.01.2026. Noch nicht gegen echte Dateien und App-Werte geprüft (folgt mit T-291).

## V1.7.10 · 03.12.2026 · DEV
**Neu**
- **Home-Bildschirm-App (Regel S-29, Rollout R-25, Mobil-Umfang voll):** FOC startet vom iPhone-Home-Bildschirm wie eine App – eigenes Symbol, Manifest im Loader-Ordner, Statusleiste `black-translucent`, kein Weißblitz (Hintergrund hell/dunkel), Zurück-Chip beim Modulwechsel, Ziehen-zum-Aktualisieren, Installationshinweis (Safari), Erststart in der App (Lizenz + „Daten aus Backup übernehmen“).
- Am Handy (≤ 860 px) Tab-Leiste unten (TUNE · SIM · FUNC · BIKE · CHECK), Header fest oben; Fußzeile scrollt mit dem Inhalt.
**Geändert**
- RITL-UI 1.9: Header am Handy einzeilig (≤ 64 px) mit „⋯“-Bottom-Sheet; angeheftet sind „Setups“ und „Backup“.
- Zustand wird beim Verlassen der App sofort gesichert; beim Zurückkommen nach > 5 min Backup-Abgleich.

## V1.7.9 · 28.11.2026 · DEV
**Geändert**
- **Bereichsfarben (Regel S-28, Rollout R-24):** Boxen und Kennzahl-Kacheln zeigen ihre Funktion mit einer von vier Farben (Tönung Fläche 4 %, Rahmen 45 %, Kopf 8 %). Zuordnung: Zone a (Blau): Übersicht/Erklärung – CHECK „Prüfung“, FUNC (Gangschalter, Funktionen), BIKE „Controller-Daten“ · Zone b (Laubgrün): Einstellen/Eingabe – TUNE (Strom, Gänge, Kurve, Gas, Rekuperation), BIKE (Akku & Schutz, Fahrzeug & Kalibrierung) · Zone c (Bernstein): Auswertung – „Ergebnis & Simulation“ samt Kennzahlen (TUNE, SIM) · Zone d (Violett): Ausgabe – CHECK „Änderungsliste für die Fardriver-App“. Höchstens drei Zonen je Ansicht, kein Rot.
- Kennzahl-Änderungen (+/−) in den Kacheln für 4,5:1 Kontrast leicht abgedunkelt.

## V1.7.8 · 27.11.2026 · DEV
**Neu**
- **Export (Regel S-27, Rollout R-23, Baustein ritl-export 1.0.1):** Knopf „Export“ im Kopf (Gesamt-Export mit Auswahl, XLSX und PPTX). Je Bereich kleine Knöpfe: „Alle Gänge im Vergleich“ (XLSX + PPTX), „Änderungsliste für die Fardriver-App“ (XLSX + PPTX) und die Diagramme (PPTX mit vier Folien: Zugkraft, Beschleunigung, Leistung & Strom, Kurven – unabhängig vom gewählten Diagramm und davon, ob das Modul gerade sichtbar ist). Die Auswahl wird mit dem Backup gesichert.

**Geändert**
- **Enter/Esc in Dialogen (Regel S-25, Rollout R-21):** zentraler Tasten-Handler. Anleitung: Enter oder Esc schließt. Setups: Enter im Namensfeld speichert das aktuelle Setup, Esc schließt.
- **Ribbon kompakt (Regel S-26, Rollout R-22):** Modul-Leiste ≈45 px hoch, nie eine Bildlaufleiste (Verlaufskante zeigt weitere Reiter), sichtbarer Fokus-Ring auf den Reitern.
- Bausteine: RITL-UI 1.7, ritl-bk 2.14, neu ritl-export 1.0.1 (JSZip 3.10.1 eingebettet).

## V1.7.7 · 26.11.2026 · DEV
**Geändert**
- **Scrollen nach Ebenen (Regel S-18 neu, Rollout R-20):** Offene Dialoge sperren die Seite zentral über RITL-UI 1.7 (Rad, Touch, Tastatur); Hilfe- und Setup-Dialog tragen `data-ritl-overlay`. Eigene Sperr-Regel entfernt.
- Mausrad über dem Ribbon scrollt wieder die Seite (kein eigener `wheel`-Handler mehr); `overscroll-behavior:contain` nur noch auf Dialogen. Listen, Spalten und Ribbons reichen am Ende an das Fenster weiter.
- Bausteine aktualisiert: **RITL-UI 1.7**, **ritl-bk 2.14** (Verhalten sonst unverändert).

## V1.7.6 · 25.11.2026 · DEV
**Geändert**
- **Tool-Typ „Datenbank“ (Regel S-23, Rollout R-19):** Das Tool ist als Typ Datenbank gekennzeichnet – Daten bleiben wie bisher im Tool, keine Projektdateien.
- Backup-Baustein auf **ritl-bk 2.12** aktualisiert (Verhalten unverändert).

## V1.7.5 · 25.11.2026 · DEV
**Geändert**
- **Scrollen (Regel S-18/S-19):** Der Header läuft beim Scrollen nach unten mit aus dem Bild, die Modul-Leiste bleibt oben am Fensterrand stehen. Die Ergebnis-Spalte rechts und die Kennzahlen-Leiste kleben unter der Modul-Leiste.
- **Mausrad nur im Bereich der Maus:** Innere Scrollbereiche (Ergebnis-Spalte, Dialoge, Kennzahlen-Leiste) reichen am Ende nicht mehr an die Seite weiter. Über der Modul-Leiste schiebt das Rad nur die Leiste waagrecht, die Seite bleibt stehen.

## V1.7.4 · 22.11.2026 · DEV
**Geändert**
- **Backup intern vereinfacht:** Ein Wechsel von Modul, Diagramm oder Gang und das Auf-/Zuklappen von Bereichen gilt nicht mehr als Änderung – es entsteht kein neuer Stand am Server, im Ordner oder in der Historie. Die Ansicht wird weiter mitgesichert und beim Wiederherstellen eines Backups übernommen; der automatische Abgleich zwischen Geräten lässt die Ansicht jedes Geräts unverändert.

## V1.7.3 · 22.11.2026 · DEV
**Neu**
- **Module im Link (Regel S-21):** Jedes Modul hat einen eigenen Link mit `#name` (#tune, #sim, #func …). Ein Link oder Lesezeichen öffnet direkt dieses Modul, Neu laden bleibt im Modul, „Zurück“/„Vor“ im Browser wechseln zwischen den zuletzt geöffneten Modulen.

## V1.7.2 · 22.11.2026 · DEV
**Neu**
- **Teilen-Blatt beim Speichern am Handy und Tablet:** Exporte und „Backup speichern“ öffnen am Touchscreen das Teilen-Blatt („In Dateien sichern“, AirDrop, Mail) – in der Home-Bildschirm-App zeigte iOS Downloads bisher nur als Vorschau. Am Computer bleibt es beim normalen Download; lässt der Browser das Teilen nicht zu, wird ebenfalls normal geladen.

## V1.7.1 · 22.11.2026 · DEV
**Geändert**
- **Am Handy und Tablet:** Eingabefelder in 16 px – iOS zoomt beim Antippen nicht mehr hinein.
- Fenster erscheinen am Handy als Blatt von unten über die volle Breite; die Seite dahinter scrollt nicht mit.
- Platz für Notch und Home-Leiste (Safe-Area); Knöpfe reagieren ohne Verzögerung auf Tippen.
- Als App auf dem Home-Bildschirm mit eigenem App-Symbol.

## V1.7 · 19.11.2026 · DEV
**Neu**
- **Einheitliches Backup (ritl-bk 2.0, S-17):** Das Backup kommt jetzt aus dem gemeinsamen Baustein aller RIEMER Tools. Fenster und Abläufe bleiben wie gewohnt.
- **Neue Begriffe:** Datenquelle **A · Lokal**, **B · Ordner**, **C · Server** und Stufe **1 · settings**, **2 · datenbank**, **3 · storage** (kurz z. B. C3).
- **„Backup einrichten“:** zeigt oben, was die Lizenz höchstens erlaubt (z. B. „Lizenz: höchstens C3“) und das Kontingent. Du wählst Datenquelle und Stufe darunter; was über der Lizenz liegt, ist gesperrt („· durch die Lizenz begrenzt“). Die Wahl gilt für FOC.ritl auf allen Geräten; „Vorgabe der Lizenz verwenden“ setzt sie zurück.
- **Datenquelle wechseln** mit Rückfrage – der Stand wird dabei übernommen (in den Ordner geschrieben bzw. mit dem Server abgeglichen).
- **Fenster „Backup“ › 03 Zentral:** Stände der Historie lassen sich mit 🗑 löschen; darunter steht die Belegung „x von y MB“.
- **Stufe 3 · storage** geht bei C · Server jetzt auch über den Server (Dateiablage über das Kontingent der Lizenz). FOC.ritl lädt derzeit keine Dateien hoch – die Dateiablage ist leer.
- Ein neues Gerät ohne eigene Daten übernimmt den Stand vom Server bzw. aus dem Ordner ohne Rückfrage.

**Geändert**
- Mit Lizenz gilt die Vorgabe sofort, ohne dass sich „Backup einrichten“ öffnet (nur bei B ohne verknüpften Ordner).
- C · Server mit Stufe 1 gleicht nur die Einstellungen (Hell/Dunkel, Ansicht, Setups) über den Server ab; Setup, Basis und Fahrzeugdaten bleiben im Browser.
- Setups (Favoriten) › „In Ordner teilen“ / „Aus Ordner übernehmen“ nutzen den Ordner aus dem Backup wie bisher.

**Behoben**
- Ein neues Gerät mit Datenquelle C oder B fragt nicht mehr fälschlich „Neuerer Stand am Server/im Ordner“.

## V1.6 · 19.11.2026 · DEV
**Neu**
- **Backup-Stufe je Lizenz (S-16):** Die Stufe (settings, datenbank oder storage) legt der Anbieter im Lizenz-Admin fest. Sie gilt in allen RIEMER Tools und auf allen Geräten – das Backup muss nicht mehr auf jedem Gerät einzeln eingerichtet werden.
  - Lokal (01) gilt die Stufe der Lizenz (bei A mindestens datenbank). Zentral (02): bei A settings, sonst die Stufe der Lizenz – storage gilt zentral wie datenbank, weil FOC.ritl keine Dateien hochlädt.
  - Zentrales Sichern ist mit Lizenz immer eingeschaltet. Nur „Lokal in den Ordner sichern“ bleibt je Gerät, weil der Ordner auf jedem Gerät verknüpft werden muss.
- „Backup einrichten“ öffnet sich mit Lizenz nicht mehr von selbst (nur bei A, solange kein Ordner verknüpft ist) und zeigt oben die Stufe der Lizenz; die Auswahl ist gesperrt.

**Geändert**
- Von der Lizenz festgelegte Häkchen und Stufen (auch bei Datenquelle A und B) tragen den Hinweis „durch die Lizenz festgelegt“ – die Sperre ist gewollt.
- In der Admin-Vorschau steht „Admin-Vorschau – zentrale Funktionen hier nicht verfügbar“ statt einer stillen Sperre.
- Ohne Server-Freigabe heißt der Hinweis bei „Server ist die Datenquelle“ jetzt „Freigabe im Admin (Datenquelle ‚Server‘)“.

## V1.5 · 19.11.2026 · DEV
**Behoben**
- Datenquelle A: Ändert ein Gerät nur Einstellungen, während ein anderes Gerät die Ordner-Datei neu geschrieben hat, holt es den neueren Stand, statt fälschlich ‚Neuerer Stand im Ordner‘ zu fragen.

## V1.4 · 19.11.2026 · DEV
**Neu**
- **Backup einrichten:** Beim ersten Start (später über Backup › „Backup einrichten …“) wählst du, wo und wie umfangreich FOC.ritl gesichert wird – mit der Größe je Stufe:
  - `settings`: Hell/Dunkel, Ansicht, Auf/Zu und Setups (Favoriten)
  - `datenbank`: zusätzlich Setup (Änderungen), Basis (Controllerwerte), Fahrzeug, Akku & Kalibrierung
  - `storage`: datenbank + Dateiablage – nur lokal. FOC.ritl lädt keine Dateien hoch, die Ablage bleibt leer; storage entspricht daher datenbank.
- **Backup-Dialog in drei Abschnitten:** 01 Lokal (eine Datei `Backup_FOC-ritl.json`, die bei jedem Sichern überschrieben wird, mit Stufe), 02 OneDrive & SharePoint (verknüpfter Ordner, auf Wunsch automatisch), 03 Zentral · RIEMER Toolbox.
- **Zentrales Backup** je Lizenz am Lizenzserver (EU, Frankfurt): automatisch nach Änderungen, Historie 10 Tage (ein Stand je Tag und Stufe), Anklicken stellt wieder her; belegter Platz von 50 MB je Lizenz wird angezeigt.
- **Server als Datenquelle (RITL-Sync):** In „Backup einrichten“ › 02 Zentral lässt sich „Server ist die Datenquelle“ einschalten (wenn die Lizenz dafür freigegeben ist). FOC.ritl lädt dann beim Start den Serverstand und speichert Änderungen nach wenigen Sekunden – für die Arbeit auf mehreren Geräten. Haben zwei Geräte gleichzeitig geändert, fragt das Tool: „Serverstand übernehmen“ oder „Meinen Stand behalten“.
- **Datenquelle je Lizenz (Admin):**
  - **A · Ordner ist die Datenbank (Datenhoheit):** Setup, Basis und Fahrzeugdaten liegen nur in `Backup_FOC-ritl.json` im verknüpften OneDrive-/SharePoint-Ordner; Änderungen anderer Geräte werden erkannt, bei gleichzeitigen Änderungen fragt das Tool „Stand im Ordner übernehmen“ oder „Meinen Stand behalten“. Am Server liegen nur die Einstellungen samt Ordnername. Nur in Chrome oder Edge am Computer.
  - **B · Server ist die Datenbank:** „Server ist die Datenquelle“ ist automatisch eingeschaltet (Stufe datenbank).
- **Backup-Symbol am Header-Knopf:** Ordner = lokal, Wolke = Server; grün aktiv, orange Achtung, grau aus, Wolke durchgestrichen offline. Der Tooltip nennt den Zustand im Klartext.

**Geändert**
- Wiederherstellen fragt vorher nach und unterscheidet settings (nur Einstellungen) und datenbank. Ältere Sicherungen aus V1.3 und ohne Kopf lassen sich weiter laden.
- „Automatisch im Ordner sichern“ aus V1.3 wird übernommen (Lokal ein, Stufe datenbank).
- Offline-Version: kein Serverzugriff, der Abschnitt „Zentral“ entfällt.

## V1.3 · 19.11.2026 · DEV
**Neu**
- Fünf Module als Ribbon: TUNE.ritl (Abstimmung), SIM.ritl (Simulation), FUNC.ritl (Funktionen), BIKE.ritl (Fahrzeug, Akku & Kalibrierung), CHECK.ritl (Prüfen & Übertragen)
- Basis = ausgelesene Werte des Controllers YJ72V150AB (HMW FoxE) vom 17.11.2026
- Live-Simulation: Höchstgeschwindigkeit je Gang, 0–25 / 0–45 km/h, Zugkraft, Akkuleistung und -strom, Spannungseinbruch, Reichweite, Rekuperation – mit Abweichung zur Basis
- Diagramme: Zugkraft & Fahrwiderstand, Beschleunigung, Leistung & Strom, Drehmoment- und Rekuperationskurve
- Prüfung: Controller-Grenzen (150 A / 405 A), BMS, Zellspannungen, Temperatur, Gasgriff, Traktion/Wheelie, Fahrzeugklasse (Moped L1e 45 km/h)
- Änderungsliste mit Pfad in der Fardriver-App, kopierbar; „Als neue Basis übernehmen“
- Funktionen (Seitenständer, Tempomat, P, Auto-P, Rückwärts, Sitzkontakt, Schiebehilfe, Gang merken, Park, TCS) mit Erklärung und Animation
- Gangschalter-Diagnose: warum nur L ↔ M schaltet, drei Wege zu Gang H, Gangkonzept 45 km/h
- Helfer „Gang auf Geschwindigkeit begrenzen“ und Kalibrierung der Übersetzung (GPS + Drehzahl)
- Setups (Favoriten), Backup lokal und OneDrive/SharePoint, Hell/Dunkel, Header RITL-UI 1.3
