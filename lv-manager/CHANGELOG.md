# CHANGELOG – LV.ritl (RIEMER Tools)

Leistungsverzeichnisse nach ÖNORM A 2063 mit Materiallisten, Bieterangeboten und ONLV-Export · #ritl_lv
Neueste Version oben. Versionen ≤ V9.2 nachträglich rekonstruiert (aus `tool_versions` und den Quellen-ZIPs).

## V10.2 · 17.12.2026 · BETA
Freigabe-Fassung aus DEV V10.1.38 – fasst die DEV-Versionen V10.1.1 bis V10.1.38 seit Beta V10.1 zusammen (Details in den Einträgen darunter).

**Neu**
- Nennweiten-Erkennung versteht die Lüftungs-Schreibweise „Blechdicke/Ø“ in beiden Reihenfolgen: „verz.0,6/200mm“, „0,6 / 200 mm“, „0,6/200“, „200/0,6“ → Ø 200.
  - Erkannt wird nur, wenn eine Zahl eine Blechdicke mit Komma bis 3 mm ist und die andere ein Ø von 50 bis 2000 mm.
  - Kein Ø bei Datum (17.12/2026), Brüchen und Zoll (1/2", 3/4 Zoll, 0,6/200"), Mengen und Preisen (2,50/100 Stk, 0,5/100 m), Ketten (0,6/200/300) oder Rechteckmaßen (200/100mm).
- Bei Wickelfalzrohr, Spiralfalzrohr und Luftleitung gilt der Ø direkt als Nennweite; eine DN-Zuordnung ist nicht nötig.
- Startvorschlag für Synonyme um „Wickelfalzrohr (Lüftung)“ ergänzt: Wickelfalzrohr, Wickelfalz, Spiralfalzrohr, Luftleitung rund. Abstände sind keine hinterlegt, weil es noch keine Quelle gibt. Ohne Tabellenzeile bzw. ohne Abstandswert meldet das Tool „Abstand offen“ und erfindet keinen Wert.
- Prüfen › Befestigungsabstände: Schalter je LV. Er wird im LV gespeichert und geht damit in Backup und Sync mit.
- Bei eingeschaltetem Schalter rechnet jede passende Position automatisch mit Befestigungsabstand. Das gilt auch für neue, geänderte und importierte Positionen.
  - Passend heißt: Einheit m/lfm, Rohrmaterial eindeutig und Abstand aus der Vorlage.
  - Passt eine Position nicht mehr (z. B. Einheit auf Stk geändert), fällt sie automatisch wieder heraus.
- Kennzeichnung **„automatisch (LV-Schalter)“** am Positions-Schalter und in der Prüfen-Tabelle.
- Einschalten zeigt zuerst eine Vorschau: Material/DN, Abstand, Punkte, Mengen vorher → nachher. Positionen, die nicht automatisch rechnen, sind mit Grund aufgelistet.
- Ausschalten zeigt eine Liste mit den Mengen vorher → nachher und fragt nach. Danach rechnen nur die automatisch eingeschalteten Positionen wieder ohne Abstand.
- **Prüfen › Befestigungsabstände › „Befestigungsabstand für alle passenden m-Positionen …“:** Vorschau aller Positionen in m mit eindeutig erkanntem Rohrmaterial und Abstand aus der Vorlage – je Position Material/DN, Abstand, Befestigungspunkte und die Mengen der Materialzeilen vorher → nachher; nicht passende (mehrdeutig, keine DN, kein Rohrmaterial) mit Grund. Positionen mit Abstand von Hand bleiben immer unverändert, einzeln abgeschaltete nur mit eigener Rückfrage. Anwenden nach Bestätigung, **Rückgängig** und **Alle wieder aus** (nur die über den Sammelschalter eingeschalteten).
- **Abstand von Hand → „In Vorlage übernehmen“:** übernimmt Rohrmaterial, DN bzw. Außen-Ø und den Abstand nach Vorschau in die zentrale Abstandstabelle; ein bestehender Vorlagenwert wird nur nach Rückfrage (alt → neu) überschrieben. Quelle: „Manuelle Eingabe in LV-Position (Name, JJJJMMTT-HH:MM)“, Bemerkung LV und Positionsnummer. Läuft über die OneDrive/SharePoint-Synchronisation VORLAGEN wie die übrige Tabelle.
- **VORLAGEN › Befestigungsabstände › „Hilti-Tabelle 4.53/4.54“:** Vorschlag aus dem Hilti-Katalog „Rohrleitungen: Masse, Gewichte, Befestigungsabstände“ (max. Stützabstand, Richtwerte – Angaben der Rohrhersteller beachten): 15 Tabellen mit 282 Zeilen (Stahl EN 10255/10220, Edelstahl EN 10296/10312, Kupfer EN 1057, Guss EN 877, PVC-U DIN 8062, PP SDR 17,6, PE 100 SDR 17, Geberit Mapress Edelstahl/C-Stahl, Geberit Mepla, Uponor Unipipe MLC, Rehau RAUPEX, Rehau RAUTITAN stabil). Vorschau je Tabelle (neue Materialien, Abstände, Nennweiten, Synonyme, Hinweise), wahlweise **Ergänzen** oder **Ersetzen** (nur die Materialien der Tabelle), Übernahme erst nach Bestätigung.
- Bestehende Rohrmaterialien werden genutzt; neu angelegt nur, wo die Tabelle eigene Werte hat (Stahlrohr EN 10220, Edelstahl dünnwandig EN 10312, Geberit Mapress Edelstahl, Uponor Unipipe MLC, Rehau RAUTITAN stabil). Nennweiten-Zuordnung DN ↔ Außen-Ø je Material, Synonyme für Normen und Systemnamen (Markennamen nur eindeutig, z. B. „Mapress C-Stahl“, nicht „Mapress“ allein).
- **Abstand auch je Außen-Ø:** neue Spalte „Ø mm“ in der Abstandstabelle (und im XLSX „Außen-Ø mm“); nennt der Text genau einen Außendurchmesser (z. B. „Ø 54“, „22 × 1,5“), gilt die Zeile dieses Ø – auch ohne DN.
- Unklare Stellen werden nicht geraten: „⚠ prüfen“ (EN 10220 Ø 32 = 4,25 m; Kupfer DN 50 und DN 125 doppelt gedruckt – bei DN-Angabe mehrdeutig), Guss EN 877 „offen“ (1,5–2,0 m je Hersteller) – angezeigt als „Abstand offen“ statt einer Rechnung.
- Abstandstabelle nach Material filterbar.
- **KI-Analyse (Prüfen) und KI-Import (Positionen › Importe):** Antwort per eingefügtem JSON-Block, über „Aus Datei (.json/.txt)“ (auch mehrere Dateien) oder per Drag & Drop einer .json/.txt-Datei ins Antwortfeld. Mehrere JSON-Blöcke bzw. Teile – auch reine JSON-Dateien ohne ```-Rahmen – werden zusammengeführt.
- **Positionen: LG und ULG klappbar** (Pfeil in der Gruppenzeile); der Zustand wird gemerkt, „Alles auf/zu“ wirkt mit.
- **Positionen: Filter „nur mit Materialliste“** und **„nur markierte“** (reine Ansicht).
- **Prüftreffer markieren:** Prüfen › Treffer › „Treffer markieren“ markiert die angezeigten Treffer als Positionsmerkmal (ersetzt die bisherige Markierung, „Markierung aufheben“). Markierte Positionen tragen ein Lesezeichen; im Angebot filtert „Nur markierte Positionen“ Angebot und Exporte.
- **Positionen › Importe › KI-Import:** „Prompt kopieren“ und „Agent-Anleitung kopieren“ für einen eigenen Copilot-Agenten „RIEMER LV-Import“ (Agent Builder). Copilot liest das LV – ÖNORM-gegliedert (LG/ULG/Pos) oder mit freier Nummerierung – wörtlich ein: Nummer, Kurztext, Langtext, Menge, Einheit, Textpositionen, Materiallisten, LG/ULG-Überschriften und die Fundstelle (Seite/Zeile). Regeln: Texte wörtlich, nichts erfinden, Unklares markieren.
- **Festes Antwortformat** `RIEMER-LV-IMPORT` Version 1, auch in mehreren Teilen; das Tool prüft die Antwort und meldet Fehler klar (kein JSON, fehlerhaft, ohne Positionen, falsche Version, Antwort des falschen Agenten).
- **Vorschau vor der Übernahme:** Struktur, Positionen mit neuer und ursprünglicher Nummer, Menge/Einheit, Material, Fundstelle und Warnungen (Menge oder Einheit fehlt, doppelte bzw. im LV schon vorhandene Nummer, unklare Struktur, Hinweise von Copilot).
- **Übernahme erst nach Bestätigung** – in dieses LV (Positionen anhängen) oder als neues Ausschreibungs-LV im Projekt. Freie Nummern: LG/ULG-Vorschlag aus der Nummer (z. B. „2.1.4“ → 02.01.04) oder alle in eine Sammel-LG (Vorgabe 90). Die Nummer im LV bleibt an der Position gespeichert und ist im Positionseditor sichtbar („Nr. im LV“).
- Agent-Anleitung und Prompt liegen versioniert auch als Datei im Repo (`ki/lv-import-anleitung.md`).
- **Synchronisation VORLAGEN** gleicht jetzt auch die Befestigungs-Datenbank ab (Rohrmaterialien, Synonyme, Nennweiten-Zuordnung, Befestigungsabstände, LB-HT-Zuordnung) – als ein Datensatz im Unterordner `befestigungsabstaende`: hochladen, auf anderen Geräten übernehmen, Konflikte (lokal und zentral geändert) mit Auswahl wie bei den Vorlagen.
- Eine leere Datenbank auf einem Gerät löscht nie den zentralen Stand – sie übernimmt ihn.
- **Gesamtstückliste:** Hinweis „n Zeilen „je Abstand“ ungeklärt (m Positionen) – mit 0 gezählt“; ein Klick öffnet Prüfen › Befestigungsabstände mit dem Filter „Abstand ungeklärt“. Die XLSX bekommt dazu eine Hinweiszeile.
- **Backup VORLAGEN** enthält die geladenen Leistungsbeschreibungen (z. B. LB-HT 014) unverändert, so wie sie aus der ONLB gelesen wurden. Wiederherstellen „Ergänzen“ fügt hinzu bzw. ersetzt gleiche Kennung/Version, „Ersetzen“ übernimmt genau die LB aus dem Backup; ältere Backups ohne LB lassen die vorhandenen unberührt.
- **OneDrive/SharePoint-Synchronisation VORLAGEN:** Leistungsbeschreibungen sind eigene Datensätze im Unterordner `leistungsbeschreibungen` (hochladen, übernehmen, löschen wie Vorlagen).
- **Backup-Datenquelle „Ordner“ (B):** zusätzlich je Leistungsbeschreibung eine eigene Datei `LV-ritl_LB_<Kennung-Version>.json` im Ordner – nur bei Änderung geschrieben; fehlt eine LB auf einem Gerät, wird sie aus dem Ordner geholt. Die Ordner-Datei des Backups bleibt dadurch klein; am Server liegen wie bisher keine LB-Daten.
- **VORLAGEN › Befestigungsabstände › LB-HT-Zuordnung** (startet leer, im Backup VORLAGEN, Blatt „LB-HT-Zuordnung“ im XLSX-Export/-Import): LB-HT-Nummer bzw. Bereich (LG, ULG, Grundtext oder Folgeposition) → Rohrmaterial, optional DN und Produktbereich. Der längste passende Bereich gewinnt; gleich lange Bereiche mit verschiedenen Werten gelten als mehrdeutig (⚠, keine Rechnung). Nummern werden vereinheitlicht (61.2.3a → 61.02.03A).
- **„Aus LB-HT vorschlagen“:** liest eine geladene LB-HT (VORLAGEN › Leistungsbeschreibungen, ONLB) und schlägt über eure Synonyme Rohrmaterialien je ULG bzw. Grundtext vor – Vorschau, Übernahme nur nach Bestätigung, vorhandene Einträge bleiben. Gespeichert wird nur Nummer → Material; die LB-HT-Texte bleiben unverändert.
- **Kennwert-Quelle „LB-HT“:** Reihenfolge Hand → Vorlage → LB-HT → Text → Copilot.
- **LB-HT-Nummer je Position:** beim ONLV-Import einer Ausschreibung auf Basis LB-HT automatisch (nicht bei frei formulierten Z-Positionen), beim Einfügen aus einer geladenen LB-HT ebenso; im Kennwerte-Feld (Position, Prüfen › Befestigungsabstände) sichtbar und änderbar.
- **VORLAGEN › Befestigungsabstände** (fester Ordner, zentral für alle LVs, im Backup VORLAGEN): vier Tabellen zum Bearbeiten – **Rohrmaterialien**, **Synonyme** (ein Begriff gehört nur einem Material; Doppel werden beim Speichern abgelehnt), **Nennweiten-Zuordnung** (Außendurchmesser bzw. Zoll → DN je Material) und **Befestigungsabstände** (Material, DN von, DN bis, Abstand m, Quelle). Abstände und Nennweiten starten leer.
- **XLSX-Export und -Import** mit je einem Blatt pro Tabelle; beim Import ersetzt jedes vorhandene Blatt seine Tabelle, Konflikte werden vor dem Übernehmen gemeldet und übersprungen.
- **„Synonym-Vorschlag“** lädt einen Startvorschlag (11 Rohrmaterialien mit Begriffen, keine Maße) nur nach Vorschau und Bestätigung; vorhandene oder widersprüchliche Begriffe werden übersprungen.
- **Materialzeile „je Abstand“** (Schalter neben der Menge, auch in Positionsvorlagen): Stück = aufrunden(LV-Menge lfm ÷ Befestigungsabstand) × Menge je Position, ohne Zuschlag. Die Menge der Zeile ist die Stückzahl je Befestigungspunkt (normal 1).
- **Kennwerte je Position** (Rohrmaterial, Nennweite) aus einer erweiterbaren Quellen-Liste: Hand → Vorlage → Text (Kurz- und Langtext über die Synonyme) → Copilot-Kennwerte aus der KI-Analyse; Hand gewinnt. Erkennung: normalisiert, längster Treffer, Werkstoffnummer vor Wort, auch in zusammengesetzten Wörtern (z. B. „Kupferrohr“); Nennweiten DN 50, DN50, Ø 54, d 63, 54×1,5, 2", 1 1/2". LB-HT ist als Quelle vorbereitet, aber noch nicht aktiv.
- **Status je Position** ✓ erkannt · ✎ von Hand · ⚠ mehrdeutig · ✗ fehlt. Bei ⚠/✗ wird nie gerechnet: die Zeile ist rot, ohne Preis und ohne Menge in der Gesamtstückliste.
- **Prüfen › Befestigungsabstände:** alle Positionen mit „je Abstand“, Filter „Abstand ungeklärt“, Rohrmaterial/DN von Hand setzen, „Begriff als Synonym“ zuordnen, Rechenweg (z. B. 23 lfm ÷ 2,5 m → 10 Stk) und „Zur Position“.
- Positionseditor: Kennwerte-Feld über der Materialtabelle, sobald eine Zeile „je Abstand“ rechnet; Positionsvorlagen haben eigene Kennwerte (Rohrmaterial, DN).
- **Reiter Prüfen › KI-Analyse** (Ausschreibungs-LV und Bieterangebot) mit Hinweis: Der Copilot-Agent „RIEMER LV-Prüfung“ findet Positionen für Dübel, Schienen, Schellen und Brandschutz im ganzen LV; der Abgleich passiert im Tool ohne KI.
- **„Copilot-Paket erstellen“:** XLSX mit allen Positionen (Pos.-Nr., LG/ULG mit Bezeichnung, Kurztext, gekürzter Langtext, Menge, Einheit) und einem Blatt „Anleitung“ mit dem Prompt – ohne Preise und Kundendaten. Große LVs werden in Teile geteilt („Positionen je Datei“, Vorgabe 400).
- **„Prompt kopieren“ und „Agent-Anleitung kopieren“** (Name, Beschreibung, Anweisungen, Antwortformat, Starter-Prompts für den Agent Builder in Microsoft 365 Copilot); beides aufklappbar in der Box. Prompt, Agent-Anleitung und Antwortformat sind gemeinsam versioniert (Version 1).
- **„Antwort einlesen“:** JSON-Block aus Copilot einfügen oder als Datei laden; fehlerhafte Antworten werden klar gemeldet (kein JSON-Block, JSON fehlerhaft, abweichende Version). Positionsnummern werden auch ohne führende Nullen erkannt; unbekannte Nummern werden gemeldet.
- **Abgleich in drei Gruppen:** „Fehlt im Angebot“ (relevant, noch ohne Materialliste), „Im Angebot, aber unvollständig“ (weiterer Produktbereich oder Artikel aus der Kundenpreisliste), „Schon im Angebot“. Positionen mit Material, die Copilot nicht nennt, stehen als Hinweis. „Zur Position“ springt in die Position.
- **Übernahme per Häkchen** (im Ausschreibungs-LV): vorgeschlagene Artikel werden gegen die Kundenpreisliste geprüft – vorausgewählt sind nur Artikel aus der Kundenpreisliste; „nicht in Kundenpreisliste“ ist markiert und nur bewusst übernehmbar. Übernommene Artikel kommen als Materialzeile in die Position.
- Kein Netzwerkaufruf an Copilot; die LV-Daten gehen nur in das firmeneigene Copilot.
- **Kurztext/Langtext:** Das Materialpaket (V4dev ≥ 1.3.10) liefert im Blatt „Typen“ die Spalten „Kurztext“ (z. B. Platzhalter_0001, Durchbruch_0001) und „Langtext“ (z. B. Abmessungen und Belegung). Neue Positionen bekommen Kurztext = Spalte „Kurztext“ (sonst Bezeichnung bzw. Typname); der Langtext beginnt mit dem Inhalt der Spalte „Langtext“, danach Typ, Befestigungstyp/Abschottungsart, Bauteil, Brandschutz, Materialquelle und Herkunft. Die Vorschau zeigt Kurztext und Langtext.
- **Erneuter Import:** Kurz- und Langtext werden nachgezogen, solange sie noch dem letzten Import entsprechen; von Hand geänderte Texte bleiben.
- Ältere Pakete ohne diese Spalten werden wie bisher übernommen.
- **Ausschreibungs-LV › Positionen:** Kontrollkästchen an jedem **LG- und ULG-Kopf** wählt alle Positionen darunter aus (bzw. hebt die Auswahl auf; teilweise Auswahl ist erkennbar).
- **„LG/ULG ändern“** in der Auswahlleiste verschiebt die ausgewählten Positionen in eine andere Leistungsgruppe/Unterleistungsgruppe – so lassen sich Gruppen auch umnummerieren. Belegte Positionsnummern im Ziel werden automatisch neu vergeben (oder auf Wunsch alle fortlaufend); Überschriften der Herkunft wandern mit, wenn das Ziel noch keine hat, und lassen sich im selben Schritt neu setzen.
- **Ganze Gruppe löschen:** Papierkorb am LG-/ULG-Kopf, mit Bestätigung. Leere LG-/ULG-Überschriften werden mit entfernt.
- **Rückgängig** für Verschieben, Gruppe löschen und das Löschen ausgewählter Positionen (letzter Schritt, in der Leiste über der Liste).
- Bei „Positionen schreibgeschützt“ und im Bieterangebot (Positionen gehören dem Ausschreibungs-LV) gibt es diese Funktionen nicht.
- **Export › Gesamtstückliste** (im Ausschreibungs-LV und im Bieterangebot): je Artikelnummer die Summe über alle Positionen – Materialmenge × Positionsmenge (kg-Positionen wie im Angebot: × Positionsmenge / Gewicht). Zeilen mit Länge zählen als **Gesamtlänge in m** (Menge × Länge × Positionsmenge) mit der Zahl der Zuschnitte; Artikel in Einheit m/mm ohne Länge ebenfalls in m; Stück-Artikel in ihrer Einheit. Gleiche Artikelnummer in m und in Stück ergibt zwei Zeilen.
- **Im Bieterangebot** zusätzlich EP lt. Kundenpreisliste, Preiseinheit, Stufe und GP – die GP-Summe entspricht dem Materialwert der Angebotsrechnung; Artikel ohne Preis stehen als „nicht in Kundenpreisliste“.
- **„Gesamtstückliste (XLSX)“** mit Kopf (Projekt, LV bzw. Bieterangebot, Stand) und am Ende der Zeile **„Verkettung“**: `Artikelnummer#Gesamtmenge; …` in der Reihenfolge der Tabelle (Längen-Artikel mit der Gesamtlänge in m, z. B. `2268365#40.5`; Dezimalpunkt, ganze Zahlen ohne Nachkommastellen). Knopf **„Verkettung kopieren“** (Zwischenablage) und Textfeld zum Markieren.
- **Gesamt-Export:** neue Gruppe AUSGABE › Gesamtstückliste (XLSX/PPTX) mit der Zeile „Verkettung“.
- **Ausschreibungs-LV › Positionen › „Materialpaket importieren“:** dieselbe Funktion wie unter Projekt › Import/Export (Vorschau, neu/aktualisieren über Quelle + TypId, Einheiten wie bisher), Ziel ist fest dieses Ausschreibungs-LV – der aktuelle Stand wird vorher gespeichert und danach neu geladen. Im Bieterangebot gibt es den Knopf nicht.
- **Umfang und Materialquelle** (Materialpaket aus V4dev ≥ 1.3.5): „Umfang“ aus dem Kopfblock und die Spalte „Materialquelle“ (Anhang | Baugruppen | Befestigungstyp) werden gelesen, in der Vorschau gezeigt und im Langtext neuer Positionen vermerkt. Ältere Pakete ohne diese Angaben bleiben lesbar.
- **Projekt › „Materialpaket“** importiert die XLSX-Datei „Materialpaket V1“ aus Revit V4dev (Blätter „Typen“ und „Material“; Kopfzeile = erste Zeile mit „Quelle“ in Spalte A, Spalten über ihre Namen).
- **Vorschau** vor dem Übernehmen: Revit-Projekt, Stand, Typen mit Anzahl, Materialzeilen je Typ, Aktion (neu/aktualisieren mit Mengenänderung), Artikel ohne Preis in der Kundenpreisliste der Bieterangebote, Abschottungen mit **„Material offen“**. Ziel: ein vorhandenes Ausschreibungs-LV des Projekts oder ein neues „Materialpaket …“.
- **Je Typ eine Position** (LG 90 „Materialpaket (Revit)“, ULG 01 Platzhalter / 02 Abschottungen) mit Menge = Anzahl und Materialliste je Stück; Langtext mit Typ, Befestigungstyp bzw. Abschottungsart, Bauteil, Brandschutz und Herkunft.
- **Erneuter Import gleicht ab statt doppelt anzulegen:** Wiedererkennung über Quelle + TypId; Menge und Materialliste werden aktualisiert, Kurz- und Langtext bleiben. Typen, die im neuen Paket fehlen, werden gemeldet und nicht gelöscht.
- Bieterangebote des Ausschreibungs-LVs werden mitgezogen; die Preise rechnet das Angebot wie gewohnt aus der Kundenpreisliste (Stufen), fehlende Artikel stehen dort als „nicht in Kundenpreisliste“.
- Positionen aus dem Materialpaket tragen in Positionen und Angebot das Kennzeichen **„Revit“**, Abschottungen ohne Material **„Material offen“**.
- **KUNDEN › Kundenpreisliste:** Manuelle Produkte stehen oben, sind als „manuell“ gekennzeichnet (auch im Export, Spalte „Manuell“) und lassen sich dort **bearbeiten** (Material, Kurztext, Rabattgruppe, Listpreis, Nettopreis, PE) und **löschen** (mit Rückfrage). Hinzufügen über **„+ Neu“** oder „Produkte aus Excel einfügen“. Importierte Einträge bleiben nur lesbar.
- **„Produkte aus Excel einfügen“** (unter KUNDEN und im Bieterangebot › Preise): ergänzt fehlende Produkte in der Kundenpreisliste der Kundennummer, gekennzeichnet als **„manuell“**. Artikel, die schon aus dem Import in der Liste stehen, bleiben unverändert; manuelle Produkte lassen sich durch erneutes Einfügen aktualisieren.
- **Bereich KUNDEN** neben PROJEKTE und VORLAGEN: Kundenstamm mit Kundennummer, Name, Adresse, Ansprechpartner, Telefon, E-Mail und Notiz, Suche in der Kundenliste. Beim ersten Öffnen werden die Kunden aus den vorhandenen Preislisten angelegt (über Kundennummer bzw. Name); „Aus Preislisten“ ordnet später importierte Listen zu.
- **Kunden-Preisliste je Kundennummer** ist mit Rabatten und Nettopreisen die Basis (Zuordnung mit Gültigkeit von/bis). Es gibt keinen stillen Rückfall auf andere Listen: Fehlt ein Artikel, steht er im Angebot als **„nicht in Kundenpreisliste“**.
- **Rabattüberschreibungen** je Rabattgruppe (% vom Listpreis, mit Gültigkeit), **Nettopreise** je Artikel (fester Preis, optional nur für ein Projekt) und **Projektrabatte** je Projekt (pauschal und je Rabattgruppe).
- **Angebot rechnet nach Stufen:** Nettopreis → Projektrabatt → Rabattüberschreibung → Kunden-Preisliste; ein von Hand eingetragener EP gilt weiterhin vor allem, Lohnanteil und Aufschlag bleiben unverändert. Je Materialzeile zeigt ein Kürzel (N, P, R, K, M), welche Stufe gegriffen hat – mit Erklärung beim Darüberfahren. Im Kopf des Angebots stehen Kunde, Konditionen und „Kunde öffnen“.
- **Preis prüfen:** Im Kunden zeigt eine Artikel-Nr. (optional mit Projekt) sofort den wirksamen Preis und die Stufe.
- **Kundenpreisliste als XLSX:** Export mit dem wirksamen Preis je Artikel samt Stufe und den Konditionen (Blätter Preise, Kunde, Rabatte, Nettopreise, Projektrabatte); Import übernimmt die Konditionen-Blätter wieder.

**Geändert**
- Ein Klick auf eine LG-, ULG- oder Positionszeile öffnet den Bearbeiten-Inhalt in einem Modal. Die Liste bleibt kompakt.
  - Im Modal ist alles wie bisher in der Box: Einordnung, Texte, Mengen, Materialblatt, Befestigungsabstand, KI-Kennwerte, Vorlage, Entfernen.
  - Das Modal sperrt die Seite dahinter (Overlay-Sperre). Auf dem Handy läuft es im Vollbild.
- **Speichern** übernimmt und schließt. **Schließen**, ✕ und Esc schließen direkt, solange nichts geändert ist.
  - Bei ungespeicherten Änderungen kommt eine Rückfrage. „Verwerfen“ stellt den Stand beim Öffnen wieder her, auch die LG/ULG-Texte.
- **Vor/Zurück** (‹ ›, Alt+← / Alt+→) springt zur vorigen bzw. nächsten Position in der Listenreihenfolge, bei LG/ULG zur vorigen bzw. nächsten Gruppe. Änderungen bleiben dabei übernommen.
- Die Klapp-Pfeile von LG und ULG klappen weiterhin die Gruppe ein und aus; sie öffnen kein Modal.
- „Zur Position“ aus Prüfen öffnet das Modal der Position.
- „Position hinzufügen“ öffnet die neue Position gleich im Modal. Verwerfen entfernt sie wieder.
- Rohrmaterial-Erkennung findet Synonyme auch als Wortteil, z. B. Kupferrohr, Gussrohr, Edelstahlrohr, Heizungskupferrohr, Trinkwasserkupferrohr, Präzisionsstahlrohre, Stahlrohrleitungen, Edelstahlausführung. PP-Rohr war schon als eigenes Wort erkannt.
  - Ein Wortteil zählt nur, wenn danach im selben Wort ein Rohr- bzw. Leitungsbegriff folgt (Rohr, Rohre, Rohrleitung, Leitung, Rohrbogen, Ausführung …).
  - Davor ist nichts erlaubt, ein Fugen-s-Wort (Heizungs-, Präzisions-) oder ein Wasser-Wort (Trinkwasser-, Kaltwasser- …).
  - Keine Fehltreffer mehr wie Stahlbeton, Stahlträger, Kupferdraht, Gussasphalt, Ausguss oder Gusseisenfuß. „Edelstahlrohr“ wird nie zu „Stahl“.
  - Der spezifischste Treffer gewinnt: Werkstoffnummer → Norm → Handelsname → Wort, dann der längste Begriff.
  - Schwache Begriffe (verzinkt …) bleiben auch als Wortteil nur ein Hinweis.
- Ein Abstand von Hand gewinnt immer: Die Position rechnet mit dem Handwert.
- Eine einzeln abgeschaltete Position bleibt aus. Die Ausnahme wird gemerkt und ist mit „Wieder automatisch“ zurücknehmbar.
- Einzeln eingeschaltete Positionen bleiben an.
- Angebot, Gesamtstückliste und Exporte rechnen mit genau denselben Mengen.
- Die einmalige Aktion „für alle passenden m-Positionen …“ (V10.1.31) wird bei eingeschaltetem LV-Schalter ausgeblendet. „Rückgängig“ und „Alle wieder aus“ bleiben für den Altbestand.
- Korrigierte Werte (Bemerkung „korrigiert – Peter 17.12. (Hilti-Druck: …)“): Stahlrohr EN 10220 Ø 32,0 = 3,25 m (gedruckt 4,25); Kupfer EN 1057 Ø 64 ohne DN, 4,00 m (gedruckt DN 50 – DN 50 ist damit eindeutig Ø 54 / 3,50 m); Kupfer Ø 159 = DN 150, 5,00 m (gedruckt DN 125). Guss EN 877: „festgelegt – Peter 17.12.“ 1,5 m. Keine ⚠-Zeilen mehr.
- „Hilti-Tabelle 4.53/4.54“ mit „Ergänzen“ auf eine schon übernommene Tabelle: die korrigierten Zeilen erscheinen in der Vorschau als **„geändert (alt → neu)“** und werden nach Bestätigung aktualisiert (inkl. Nennweiten-Zuordnung). Zeilen, die jemand selbst geändert hat, werden nie überschrieben, sondern als „selbst geändert – nicht überschrieben“ gemeldet.
- Eine Zeile genau für eine DN (DN von = DN bis) geht vor einer Bereichszeile.
- **Guss DIN EN 877** (Hilti-Tabelle): 1,5 m für DN 40–600 (Peter 17.12.), Hinweis „1,5–2,0 m je nach Hersteller; jede Rohrlänge mindestens 2× abstützen, zusätzlich jedes Formstück – festgelegt 1,5 m“. „Ergänzen“ füllt bisher offene Guss-Zeilen nach.
- Rohrmaterial-Erkennung: spezifische Begriffe gewinnen in der Reihenfolge Werkstoffnummer → Norm → Handelsname → Wort (z. B. „Stahlrohr … EN 10220“ → Stahlrohr EN 10220).
- **Befestigungsabstand je Position:** Der Schalter sitzt über der Materialtabelle und gilt für die ganze Position und alle Materialzeilen – Befestigungspunkte = aufrunden(LV-Menge lfm ÷ Abstand), jede Materialzeile × Menge je Punkt. Keine Einstellung mehr je Materialzeile (auch in Positionsvorlagen ein Schalter je Vorlage).
- **Sofort sichtbar beim Einschalten:** Abstand mit Quelle (Abstandstabelle mit Material/DN oder von Hand), Anzahl der Befestigungspunkte und je Materialzeile die tatsächliche Menge („je Punkt → 10 Stk“). Ist der Abstand ungeklärt (⚠/✗), steht dort klar der Hinweis statt einer 0.
- **Abstand von Hand** je Position möglich (gilt vor der Abstandstabelle).
- **Altbestand:** Positionen, bei denen „je Abstand“ an einzelnen Materialzeilen gesetzt war, werden beim Laden auf die Position gehoben; galt es nur für einen Teil der Zeilen, erscheint ein Hinweis zum Prüfen der Mengen je Befestigungspunkt.
- **Box „Importe“** im Reiter Positionen: „PMSE mehrere Lösungen – XLSX“ und „Positionen aus Excel einfügen“ stehen nebeneinander (mobil untereinander) in einer aufklappbaren Box; der Zustand wird gemerkt. Die Drop-Zone ist deutlich kleiner.
- **Drop-Zone erkennt die Datei:** ein Materialpaket (Blatt „Typen“) geht an den Materialpaket-Import (Vorschau wie bisher, nur im Ausschreibungs-LV eines Projekts), jede andere XLSX an den PMSE-Import. In Vorlagen-LVs gibt es bei einem Materialpaket einen Hinweis statt eines Imports. Die Importe selbst sind unverändert.
- **Gesamtstückliste › Verkettung:** je Artikel eine Zeile `Artikelnummer#Menge` untereinander (statt „; “), Mengen immer auf ganze Zahlen aufgerundet – auch Längen-Artikel in m (z. B. 13,75 m → 14); Rechenrauschen wird vorher abgefangen (12,0000001 → 12). Gleiche Artikelnummer wird vor dem Aufrunden zusammengefasst. Gilt für das Textfeld, „Verkettung kopieren“ und die XLSX (dort je Artikel eine eigene Zeile unter „Verkettung“).
- **Dialog „LG/ULG ändern“:** Ziel-LG und Ziel-ULG mit Auswahllisten wie im Positionseditor (LB Haustechnik bzw. ULG 00–50/90), oben ergänzt um die LG/ULG dieses LV mit ihren Überschriften; die ULG-Liste richtet sich nach der gewählten LG. Eine neue Nummer lässt sich weiter eintippen. Bei einer bestehenden LG/ULG sind die Überschrift-Felder vorbelegt; geändert wird eine Überschrift nur, wenn man sie ändert.
- KI-Analyse: Agent-Anleitung nennt die LB-HT-Standardtexte als optionale Wissensquelle und das Feld `lbht`; das Copilot-Paket hat die Spalte „LB-HT-Nr.“. Der Abgleich vergleicht `lbht` mit der LB-HT-Nummer der Position: gleich → „✓ LB-HT“, abweichend → Hinweis „⚠ LB-HT weicht ab“. Antwortformat bleibt Version 1.
- Angebot und Gesamtstückliste rechnen „je Abstand“ mit derselben Regel; im Angebot steht unter der Menge „je 2,5 m → 10 Stk“ bzw. „Abstand ungeklärt“.
- KI-Analyse: Beim Einlesen der Antwort werden Copilot-Kennwerte (Rohrmaterial, DN) je Position gemerkt.
- **Antwortformat (bleibt Version 1)** je Treffer optional: `vorlage` (Id einer Positionsvorlage, leer erlaubt), `kennwerte` mit `rohrmaterial`, `dn` (beide wörtlich aus dem LV-Text), `abstand_m`, `feuerwiderstand`, `untergrund` – nur wenn sie im Text stehen, nichts erfinden – und `lbht` (LB-HT-Positionsnummer, auf die sich Copilot stützt). Prompt und Agent-Anleitung beschreiben die Felder.
- Die Treffer-Zeile zeigt vorhandene Kennwerte, Vorlage und LB-HT als Hinweis; für den Abgleich werden sie nicht verwendet. Unbekannte Felder in der Antwort werden toleriert.
- Das Antwortformat der KI-Analyse kennt zwei optionale Felder je Treffer: **„vorlage“** (später: Id einer Positionsvorlage aus einer mitgegebenen Liste) und **„kennwerte“** (später: z. B. DN, Abstand, EI, Untergrund). Sie werden gelesen, leer gelassen bzw. vorerst ignoriert; Prompt und Agent-Anleitung nennen sie. Das Format bleibt Version 1 – bestehende Agenten und Antworten funktionieren weiter.
- **Zuschnitte** (Artikel in „Stk“ mit „Länge mm“, z. B. Montageschienen, I-Träger) werden in **Stück je Länge** übernommen: Einheit bleibt Stk, Menge = Stück je Typ-Stück, die Länge steht an der Zeile („· L=500 mm“) – in Positionen, Angebot und Export. Gleiche Artikelnummer mit anderer Länge bleibt eine eigene Materialzeile. Die Umrechnung in Meter aus V10.1.8 entfällt.
- **Ausschreibungs-LV › Positionen:** Die Knöpfe „Zum Angebot →“ bzw. „Zum Angebot“ entfallen – der Weg ins Angebot ist dem Bieterangebot vorbehalten.
- **Materialpaket:** Quelle „Durchbruch“ bekommt eine eigene Unterleistungsgruppe (LG 90, ULG 03 „Durchbrüche“); Durchbrüche und Abschottungen ohne Material zeigen „Material offen“.
- **Materialpaket – Zuschnitte:** Artikel in „Stk“ mit „Länge mm“ wurden als Meter je Stück übernommen (in V10.1.9 auf Stück je Länge zurückgestellt).
- **Bieterangebot › Preise:** Die Knöpfe „+ Neu“, „Export“ und „Löschen“ entfallen; die Tabelle ist nur noch eine Ansicht. Es bleibt „Produkte aus Excel einfügen“. Bei manuellen Produkten (Kürzel „M“) führt der Stift zum Kunden unter KUNDEN, wo sie bearbeitet und gelöscht werden.
- **Prüfen (Befestigung/Brandschutz):** Standardmäßig nur **offene Treffer** – Positionen mit Stichwort- bzw. LG-Treffer, denen noch nichts zugeordnet ist. „Zugeordnet“ heißt: Materialliste mit mindestens einem Artikel (Zeile mit Art.-Nr.); im Bieterangebot zusätzlich Materialwert der Position > 0 (mindestens ein Preis gefunden). Schalter **„alle Treffer anzeigen“**; Zähler „offen x von y“.
- **Ersetzen und Aktualisieren** der Kundenpreisliste behalten manuelle Produkte. Steht die Artikelnummer eines manuellen Produkts in der importierten Datei, wird es zu einem normalen Eintrag der Kundenpreisliste: Werte aus der Datei, das Kennzeichen „manuell“ entfällt.
- **Hinweis nach dem Import** (Meldung und in der Box „Kundenpreisliste“): „x manuelle Produkte bleiben erhalten und müssen weiterhin manuell gepflegt werden“ und „y manuelle Produkte wurden durch die Kundenpreisliste ersetzt“.
- Abgleich der Artikelnummern beim Import ohne Unterscheidung von Groß-/Kleinschreibung.
- **Bieterangebot › LV-Daten:** kein „Weiter zu Positionen“ mehr – das bleibt dem Ausschreibungs-LV vorbehalten.
- **Ersetzen einer Preisliste** behält die manuellen Produkte (weiter gekennzeichnet).
- **Je Kundennummer genau eine Preisliste und je Preisliste genau ein Kunde** – die Verknüpfung läuft nur über die Kundennummer. Die Zuordnung von Hand und mehrere Listen je Kunde entfallen; im Kunden steht die eine Preisliste mit Artikelzahl, Stand und „Export XLSX“.
- **Import einer Preisliste:** Gibt es für die Kundennummer schon eine Liste, fragt LV.ritl „Aktualisieren“ (Artikel ergänzen bzw. überschreiben) oder „Ersetzen“ – eine zweite Liste entsteht nie. Fehlt der Kunde, wird er automatisch angelegt. Ohne Kundennummer im Dateinamen fragt der Import nach ihr; ohne Nummer wird nicht importiert. Neu im Kunden: „Preisliste importieren“ (Datei einer anderen Kundennummer wird abgelehnt).
- **Kundennummer gesperrt:** Sie wird beim Anlegen eines Kunden abgefragt (Pflicht, eindeutig) und ist danach nicht mehr änderbar, weil Angebote über sie auf die Preisliste verweisen.
- **Kunde löschen** löscht seine Preisliste mit (mit Rückfrage).
- Einfügen von Preisen ohne vorhandene Preisliste ist gesperrt (zuerst eine Liste mit Kundennummer importieren).
- Wiederherstellen führt Kunden über die Kundennummer zusammen (kein doppelter Kunde neben einem automatisch angelegten).
- Gibt es aus älteren Daten oder Backups **mehrere Listen je Kundennummer**, gilt die neueste. Die übrigen und **Listen ohne Kundennummer** zeigt KUNDEN unter „Preislisten prüfen“ an – mit „Export XLSX“, „Löschen“ bzw. „Kundennummer zuordnen“. Nichts wird ohne Rückfrage gelöscht.
- Preislisten-Import speichert jetzt auch Rabattgruppe, Rabattgruppenbezeichnung und K.Typ (bisher verworfen) – vorhandene Listen ohne Rabattgruppe einmal neu importieren, damit Rabattüberschreibungen greifen.
- Backup PROJEKTE und Wiederherstellen enthalten die Kundendaten; das Backup (ritl-bk) sichert sie automatisch mit. Ältere Backups und Daten bleiben gültig.
- **Teilen ohne TXT-Datei (Regel S-34, Rollout R-31):** Am Handy/Tablet teilt LV.ritl beim Speichern nur noch die Datei – iOS legt bei „In Dateien sichern“ keine zusätzliche TXT mehr ab (Baustein ritl-teilen, ritl-export 1.0.2).

**Behoben**
- Im Bearbeiten-Modal von LG/ULG/Position scrollte das Mausrad bzw. Wischen nur am Rand, nicht über Eingabefeldern, Auswahllisten, Textfeldern und der Materialtabelle. Jetzt scrollt der ganze Inhaltsbereich; die Seite dahinter bleibt gesperrt.
- „Synonym-Vorschlag“ erkennt ein vorhandenes Material jetzt auch ohne Klammerzusatz, z. B. „Wickelfalzrohr“ für „Wickelfalzrohr (Lüftung)“. Die Synonyme landen beim vorhandenen Material, ein zweites wird nicht angelegt. Dort gilt der Ø direkt als Nennweite.
- **Rohrmaterial-Erkennung (Befestigungsabstand):** „C-Stahl Pressrohr DN 20 … verzinkt“ ergab „mehrere Rohrmaterialien: Stahlrohr (Gewinde), C-Stahl (Pressrohr)“. Ursache: das Synonym „verzinkt“ (ebenso „schwarz“, „nahtlos“) bei Stahlrohr (Gewinde) – Oberflächen-/Herstellmerkmale wurden wie Materialbegriffe gewertet. Jetzt haben Synonyme eine **Gewichtung stark/schwach**: nur starke Begriffe bestimmen das Material, der **Kurztext gewinnt vor dem Langtext**; schwache Begriffe erscheinen nur als Hinweis, wenn kein starker greift. Die zentrale Tabelle wird beim Laden migriert (verzinkt, feuerverzinkt, schwarz, nahtlos, schallgedämmt … = schwach), es wird nichts gelöscht; Spalte „Gewichtung“ in der Synonym-Tabelle und im XLSX.
- Ablegen einer Datei auf eine Drop-Zone (KI-Antwortfeld, Box „Importe“, Preisliste) öffnet nicht mehr zusätzlich den allgemeinen Import-Assistenten.
- **Positionsmenge exakt:** Die Positionsliste zeigt die Menge genau wie in der Position – mit Nachkommastellen, ohne Rundung (z. B. 12,50 m, 0,75 h, 1.234,56 m). Ursache: Das Feld „LV-Menge“ war als ganze Zahl angelegt und rundete beim Bearbeiten, die Liste rundete zusätzlich. Das Feld nimmt jetzt Dezimalwerte (12,5 oder 1.234,56). Ebenso exakt: Angebot (Positionszeile, XLS-Zahlenformat), TXT-Formblatt, Kopie einer Position, ONLV-Ausgabe (lvmenge ohne Rundung) und die Angebots-ONLV-Rechnung.
- Im Ausschreibungs-LV (und in Vorlagen-LVs) zeigte die Positionsliste die Spalte „GP-Gesamt [EUR]“ mit Beträgen, sobald eine Kundenpreisliste geladen war – das LV rechnete dafür mit der ersten Kundenpreisliste. Preise gibt es jetzt nur noch im Bieterangebot.
- Die Kennzahl „Artikel in Preisliste“ im Reiter Positionen ist im LV durch „Positionen mit Materialliste“ ersetzt.
- Reiter Export: „HTML Angebot“ und „XLS Angebot“ (Ausgaben mit Preisen) werden nur noch im Bieterangebot angeboten.
- Die Daten bleiben unverändert; das LV-Formblatt (TXT) behält wie bisher die leeren Preisfelder für den Bieter.
- **Materialzeile mit Länge und Einheit Stück** (Stk/St/PC oder leer – z. B. aus Einfügen, XLSX/CSV oder von Hand): Die Länge gilt als **mm je Stück**. Das Angebot rechnet Menge × Länge in mm und rechnet in die Preiseinheit um (z. B. 2 Stk × 500 mm = 1 m × 20 €/m = 20 €) – vorher Menge × Länge als „Stück“ (1000 × EP). In der Spalte Länge steht dann „Länge als mm gerechnet“. Die Gesamtstückliste zählt genauso.
- **Konsole/Gewindebolzen:** auch in der Gesamtstückliste immer in Stück (Länge wird nicht gerechnet) – wie im Angebot.
- Angebot und Gesamtstückliste nutzen dafür eine gemeinsame Regel. Unverändert bleiben Gewindestangen (Stangenlogik), Zeilen mit Längeneinheit (mm/cm/m) und Materialpaket-Zeilen mit „Länge nur Angabe“.
- **Zeilen mit „Länge mm“** (Schienen, Träger) bekommen die Einheit **mm**: Menge = Stück, Länge = mm je Stück, je Länge eine eigene Zeile. Das Angebot rechnet sie wie jede LV-Zeile mit Länge – Menge × Länge, umgerechnet in die Einheit der Preisliste. Beispiel: 2 × 500 mm = 1 m × 20 €/m = 20 €; I-Träger 1 × 2235 mm × 100 €/m = 223,50 €. Vorher (V10.1.10) wurden sie als Stk übernommen und je Stück angeboten.
- Zeilen ohne Länge behalten ihre Einheit (Stk).
- **Längen aus dem Materialpaket** („Länge mm“, z. B. I-Montageträger 2235 / 1042 / 2185 mm) stehen jetzt in der Spalte **„Länge“** der Materialliste – in Positionen, Angebot und Export. Einheit bleibt Stk, Menge = Stück (z. B. 2 bei 845 mm); gleiche Artikelnummer mit anderer Länge bleibt eine eigene Zeile. Der Text-Zusatz „· L=… mm“ entfällt dafür.
- Bei diesen Zeilen in Stück ist die Länge eine **Angabe**: Das Angebot rechnet Stück × EP (nicht Stück × Länge).
- Die Spalte für die Länge wird auch erkannt, wenn sie im Paket nur „Länge“ heißt.
- **Prüfen › Zur Position:** Hat die Position noch keine Materialliste und ist im Bieterangebot „Nur Positionen mit Materialliste“ eingeschaltet, hebt der Sprung den Filter jetzt auf (Schalter sichtbar aus, kurzer Hinweis) – vorher blieb die gesuchte Position unsichtbar.

**Entfernt**
- Die einmalige Aktion „Befestigungsabstand für alle passenden m-Positionen …“ (V10.1.31) samt „Rückgängig“ und „Alle wieder aus“ ist weg. Der LV-Schalter (V10.1.33) ersetzt sie.
  - Positionen, die über die alte Aktion eingeschaltet wurden, bleiben „von Hand an“. Die Mengen ändern sich nicht; das alte Kennzeichen wird beim Öffnen still entfernt.

## V10.1.38 · 17.12.2026 · DEV
Positions-Modal: Scrollen über den ganzen Inhalt (Peter 17.12., A-254).

**Behoben**
- Im Bearbeiten-Modal von LG/ULG/Position scrollte das Mausrad bzw. Wischen nur am Rand, nicht über Eingabefeldern, Auswahllisten, Textfeldern und der Materialtabelle. Jetzt scrollt der ganze Inhaltsbereich; die Seite dahinter bleibt gesperrt.

## V10.1.37 · 17.12.2026 · DEV
Positionen: LG, ULG und Position werden im Modal bearbeitet statt in der aufklappenden Box (A-254).

**Geändert**
- Ein Klick auf eine LG-, ULG- oder Positionszeile öffnet den Bearbeiten-Inhalt in einem Modal. Die Liste bleibt kompakt.
  - Im Modal ist alles wie bisher in der Box: Einordnung, Texte, Mengen, Materialblatt, Befestigungsabstand, KI-Kennwerte, Vorlage, Entfernen.
  - Das Modal sperrt die Seite dahinter (Overlay-Sperre). Auf dem Handy läuft es im Vollbild.
- **Speichern** übernimmt und schließt. **Schließen**, ✕ und Esc schließen direkt, solange nichts geändert ist.
  - Bei ungespeicherten Änderungen kommt eine Rückfrage. „Verwerfen“ stellt den Stand beim Öffnen wieder her, auch die LG/ULG-Texte.
- **Vor/Zurück** (‹ ›, Alt+← / Alt+→) springt zur vorigen bzw. nächsten Position in der Listenreihenfolge, bei LG/ULG zur vorigen bzw. nächsten Gruppe. Änderungen bleiben dabei übernommen.
- Die Klapp-Pfeile von LG und ULG klappen weiterhin die Gruppe ein und aus; sie öffnen kein Modal.
- „Zur Position“ aus Prüfen öffnet das Modal der Position.
- „Position hinzufügen“ öffnet die neue Position gleich im Modal. Verwerfen entfernt sie wieder.

## V10.1.36 · 17.12.2026 · DEV
Startvorschlag: vorhandenes Material „Wickelfalzrohr“ wird genutzt statt doppelt angelegt (A-252).

**Behoben**
- „Synonym-Vorschlag“ erkennt ein vorhandenes Material jetzt auch ohne Klammerzusatz, z. B. „Wickelfalzrohr“ für „Wickelfalzrohr (Lüftung)“. Die Synonyme landen beim vorhandenen Material, ein zweites wird nicht angelegt. Dort gilt der Ø direkt als Nennweite.

## V10.1.35 · 17.12.2026 · DEV
Lüftung: Blechdicke/Ø wie „verz.0,6/200mm“ wird als Ø erkannt (A-252 Nachtrag).

**Neu**
- Nennweiten-Erkennung versteht die Lüftungs-Schreibweise „Blechdicke/Ø“ in beiden Reihenfolgen: „verz.0,6/200mm“, „0,6 / 200 mm“, „0,6/200“, „200/0,6“ → Ø 200.
  - Erkannt wird nur, wenn eine Zahl eine Blechdicke mit Komma bis 3 mm ist und die andere ein Ø von 50 bis 2000 mm.
  - Kein Ø bei Datum (17.12/2026), Brüchen und Zoll (1/2", 3/4 Zoll, 0,6/200"), Mengen und Preisen (2,50/100 Stk, 0,5/100 m), Ketten (0,6/200/300) oder Rechteckmaßen (200/100mm).
- Bei Wickelfalzrohr, Spiralfalzrohr und Luftleitung gilt der Ø direkt als Nennweite; eine DN-Zuordnung ist nicht nötig.
- Startvorschlag für Synonyme um „Wickelfalzrohr (Lüftung)“ ergänzt: Wickelfalzrohr, Wickelfalz, Spiralfalzrohr, Luftleitung rund. Abstände sind keine hinterlegt, weil es noch keine Quelle gibt. Ohne Tabellenzeile bzw. ohne Abstandswert meldet das Tool „Abstand offen“ und erfindet keinen Wert.

## V10.1.34 · 17.12.2026 · DEV
Einmal-Aktion „für alle passenden m-Positionen“ entfernt, Rohrmaterial auch als Wortteil erkannt (A-252).

**Entfernt**
- Die einmalige Aktion „Befestigungsabstand für alle passenden m-Positionen …“ (V10.1.31) samt „Rückgängig“ und „Alle wieder aus“ ist weg. Der LV-Schalter (V10.1.33) ersetzt sie.
  - Positionen, die über die alte Aktion eingeschaltet wurden, bleiben „von Hand an“. Die Mengen ändern sich nicht; das alte Kennzeichen wird beim Öffnen still entfernt.

**Geändert**
- Rohrmaterial-Erkennung findet Synonyme auch als Wortteil, z. B. Kupferrohr, Gussrohr, Edelstahlrohr, Heizungskupferrohr, Trinkwasserkupferrohr, Präzisionsstahlrohre, Stahlrohrleitungen, Edelstahlausführung. PP-Rohr war schon als eigenes Wort erkannt.
  - Ein Wortteil zählt nur, wenn danach im selben Wort ein Rohr- bzw. Leitungsbegriff folgt (Rohr, Rohre, Rohrleitung, Leitung, Rohrbogen, Ausführung …).
  - Davor ist nichts erlaubt, ein Fugen-s-Wort (Heizungs-, Präzisions-) oder ein Wasser-Wort (Trinkwasser-, Kaltwasser- …).
  - Keine Fehltreffer mehr wie Stahlbeton, Stahlträger, Kupferdraht, Gussasphalt, Ausguss oder Gusseisenfuß. „Edelstahlrohr“ wird nie zu „Stahl“.
  - Der spezifischste Treffer gewinnt: Werkstoffnummer → Norm → Handelsname → Wort, dann der längste Begriff.
  - Schwache Begriffe (verzinkt …) bleiben auch als Wortteil nur ein Hinweis.

## V10.1.33 · 17.12.2026 · DEV
Dauerhafter LV-Schalter „Befestigungsabstand automatisch für alle passenden m-Positionen“ (A-251).

**Neu**
- Prüfen › Befestigungsabstände: Schalter je LV. Er wird im LV gespeichert und geht damit in Backup und Sync mit.
- Bei eingeschaltetem Schalter rechnet jede passende Position automatisch mit Befestigungsabstand. Das gilt auch für neue, geänderte und importierte Positionen.
  - Passend heißt: Einheit m/lfm, Rohrmaterial eindeutig und Abstand aus der Vorlage.
  - Passt eine Position nicht mehr (z. B. Einheit auf Stk geändert), fällt sie automatisch wieder heraus.
- Kennzeichnung **„automatisch (LV-Schalter)“** am Positions-Schalter und in der Prüfen-Tabelle.
- Einschalten zeigt zuerst eine Vorschau: Material/DN, Abstand, Punkte, Mengen vorher → nachher. Positionen, die nicht automatisch rechnen, sind mit Grund aufgelistet.
- Ausschalten zeigt eine Liste mit den Mengen vorher → nachher und fragt nach. Danach rechnen nur die automatisch eingeschalteten Positionen wieder ohne Abstand.

**Geändert**
- Ein Abstand von Hand gewinnt immer: Die Position rechnet mit dem Handwert.
- Eine einzeln abgeschaltete Position bleibt aus. Die Ausnahme wird gemerkt und ist mit „Wieder automatisch“ zurücknehmbar.
- Einzeln eingeschaltete Positionen bleiben an.
- Angebot, Gesamtstückliste und Exporte rechnen mit genau denselben Mengen.
- Die einmalige Aktion „für alle passenden m-Positionen …“ (V10.1.31) wird bei eingeschaltetem LV-Schalter ausgeblendet. „Rückgängig“ und „Alle wieder aus“ bleiben für den Altbestand.

## V10.1.32 · 17.12.2026 · DEV
Hilti-Tabelle 4.53/4.54: Druckfehler korrigiert (Peter 17.12., A-248 Nachtrag).

**Geändert**
- Korrigierte Werte (Bemerkung „korrigiert – Peter 17.12. (Hilti-Druck: …)“): Stahlrohr EN 10220 Ø 32,0 = 3,25 m (gedruckt 4,25); Kupfer EN 1057 Ø 64 ohne DN, 4,00 m (gedruckt DN 50 – DN 50 ist damit eindeutig Ø 54 / 3,50 m); Kupfer Ø 159 = DN 150, 5,00 m (gedruckt DN 125). Guss EN 877: „festgelegt – Peter 17.12.“ 1,5 m. Keine ⚠-Zeilen mehr.
- „Hilti-Tabelle 4.53/4.54“ mit „Ergänzen“ auf eine schon übernommene Tabelle: die korrigierten Zeilen erscheinen in der Vorschau als **„geändert (alt → neu)“** und werden nach Bestätigung aktualisiert (inkl. Nennweiten-Zuordnung). Zeilen, die jemand selbst geändert hat, werden nie überschrieben, sondern als „selbst geändert – nicht überschrieben“ gemeldet.

## V10.1.31 · 17.12.2026 · DEV
Befestigungsabstand für alle passenden m-Positionen, Handwerte in die Vorlage, Guss 1,5 m (A-248, Nachtrag A-247).

**Neu**
- **Prüfen › Befestigungsabstände › „Befestigungsabstand für alle passenden m-Positionen …“:** Vorschau aller Positionen in m mit eindeutig erkanntem Rohrmaterial und Abstand aus der Vorlage – je Position Material/DN, Abstand, Befestigungspunkte und die Mengen der Materialzeilen vorher → nachher; nicht passende (mehrdeutig, keine DN, kein Rohrmaterial) mit Grund. Positionen mit Abstand von Hand bleiben immer unverändert, einzeln abgeschaltete nur mit eigener Rückfrage. Anwenden nach Bestätigung, **Rückgängig** und **Alle wieder aus** (nur die über den Sammelschalter eingeschalteten).
- **Abstand von Hand → „In Vorlage übernehmen“:** übernimmt Rohrmaterial, DN bzw. Außen-Ø und den Abstand nach Vorschau in die zentrale Abstandstabelle; ein bestehender Vorlagenwert wird nur nach Rückfrage (alt → neu) überschrieben. Quelle: „Manuelle Eingabe in LV-Position (Name, JJJJMMTT-HH:MM)“, Bemerkung LV und Positionsnummer. Läuft über die OneDrive/SharePoint-Synchronisation VORLAGEN wie die übrige Tabelle.

**Geändert**
- Eine Zeile genau für eine DN (DN von = DN bis) geht vor einer Bereichszeile.
- **Guss DIN EN 877** (Hilti-Tabelle): 1,5 m für DN 40–600 (Peter 17.12.), Hinweis „1,5–2,0 m je nach Hersteller; jede Rohrlänge mindestens 2× abstützen, zusätzlich jedes Formstück – festgelegt 1,5 m“. „Ergänzen“ füllt bisher offene Guss-Zeilen nach.

## V10.1.30 · 17.12.2026 · DEV
Befestigungsabstände aus der Hilti-Tabelle 4.53/4.54 als bestätigbarer Vorschlag (A-247).

**Neu**
- **VORLAGEN › Befestigungsabstände › „Hilti-Tabelle 4.53/4.54“:** Vorschlag aus dem Hilti-Katalog „Rohrleitungen: Masse, Gewichte, Befestigungsabstände“ (max. Stützabstand, Richtwerte – Angaben der Rohrhersteller beachten): 15 Tabellen mit 282 Zeilen (Stahl EN 10255/10220, Edelstahl EN 10296/10312, Kupfer EN 1057, Guss EN 877, PVC-U DIN 8062, PP SDR 17,6, PE 100 SDR 17, Geberit Mapress Edelstahl/C-Stahl, Geberit Mepla, Uponor Unipipe MLC, Rehau RAUPEX, Rehau RAUTITAN stabil). Vorschau je Tabelle (neue Materialien, Abstände, Nennweiten, Synonyme, Hinweise), wahlweise **Ergänzen** oder **Ersetzen** (nur die Materialien der Tabelle), Übernahme erst nach Bestätigung.
- Bestehende Rohrmaterialien werden genutzt; neu angelegt nur, wo die Tabelle eigene Werte hat (Stahlrohr EN 10220, Edelstahl dünnwandig EN 10312, Geberit Mapress Edelstahl, Uponor Unipipe MLC, Rehau RAUTITAN stabil). Nennweiten-Zuordnung DN ↔ Außen-Ø je Material, Synonyme für Normen und Systemnamen (Markennamen nur eindeutig, z. B. „Mapress C-Stahl“, nicht „Mapress“ allein).
- **Abstand auch je Außen-Ø:** neue Spalte „Ø mm“ in der Abstandstabelle (und im XLSX „Außen-Ø mm“); nennt der Text genau einen Außendurchmesser (z. B. „Ø 54“, „22 × 1,5“), gilt die Zeile dieses Ø – auch ohne DN.
- Unklare Stellen werden nicht geraten: „⚠ prüfen“ (EN 10220 Ø 32 = 4,25 m; Kupfer DN 50 und DN 125 doppelt gedruckt – bei DN-Angabe mehrdeutig), Guss EN 877 „offen“ (1,5–2,0 m je Hersteller) – angezeigt als „Abstand offen“ statt einer Rechnung.
- Abstandstabelle nach Material filterbar.

**Geändert**
- Rohrmaterial-Erkennung: spezifische Begriffe gewinnen in der Reihenfolge Werkstoffnummer → Norm → Handelsname → Wort (z. B. „Stahlrohr … EN 10220“ → Stahlrohr EN 10220).

## V10.1.29 · 17.12.2026 · DEV
KI-Antwort aus Datei und per Drag & Drop, LG/ULG klappbar, Filter und Prüftreffer-Markierung, schärfere Rohrmaterial-Erkennung (A-246).

**Neu**
- **KI-Analyse (Prüfen) und KI-Import (Positionen › Importe):** Antwort per eingefügtem JSON-Block, über „Aus Datei (.json/.txt)“ (auch mehrere Dateien) oder per Drag & Drop einer .json/.txt-Datei ins Antwortfeld. Mehrere JSON-Blöcke bzw. Teile – auch reine JSON-Dateien ohne ```-Rahmen – werden zusammengeführt.
- **Positionen: LG und ULG klappbar** (Pfeil in der Gruppenzeile); der Zustand wird gemerkt, „Alles auf/zu“ wirkt mit.
- **Positionen: Filter „nur mit Materialliste“** und **„nur markierte“** (reine Ansicht).
- **Prüftreffer markieren:** Prüfen › Treffer › „Treffer markieren“ markiert die angezeigten Treffer als Positionsmerkmal (ersetzt die bisherige Markierung, „Markierung aufheben“). Markierte Positionen tragen ein Lesezeichen; im Angebot filtert „Nur markierte Positionen“ Angebot und Exporte.

**Behoben**
- **Rohrmaterial-Erkennung (Befestigungsabstand):** „C-Stahl Pressrohr DN 20 … verzinkt“ ergab „mehrere Rohrmaterialien: Stahlrohr (Gewinde), C-Stahl (Pressrohr)“. Ursache: das Synonym „verzinkt“ (ebenso „schwarz“, „nahtlos“) bei Stahlrohr (Gewinde) – Oberflächen-/Herstellmerkmale wurden wie Materialbegriffe gewertet. Jetzt haben Synonyme eine **Gewichtung stark/schwach**: nur starke Begriffe bestimmen das Material, der **Kurztext gewinnt vor dem Langtext**; schwache Begriffe erscheinen nur als Hinweis, wenn kein starker greift. Die zentrale Tabelle wird beim Laden migriert (verzinkt, feuerverzinkt, schwarz, nahtlos, schallgedämmt … = schwach), es wird nichts gelöscht; Spalte „Gewichtung“ in der Synonym-Tabelle und im XLSX.
- Ablegen einer Datei auf eine Drop-Zone (KI-Antwortfeld, Box „Importe“, Preisliste) öffnet nicht mehr zusätzlich den allgemeinen Import-Assistenten.

## V10.1.28 · 16.12.2026 · DEV
Positionsmenge mit Nachkommastellen; Befestigungsabstand je Position mit sofortiger Mengenanzeige (A-245).

**Behoben**
- **Positionsmenge exakt:** Die Positionsliste zeigt die Menge genau wie in der Position – mit Nachkommastellen, ohne Rundung (z. B. 12,50 m, 0,75 h, 1.234,56 m). Ursache: Das Feld „LV-Menge“ war als ganze Zahl angelegt und rundete beim Bearbeiten, die Liste rundete zusätzlich. Das Feld nimmt jetzt Dezimalwerte (12,5 oder 1.234,56). Ebenso exakt: Angebot (Positionszeile, XLS-Zahlenformat), TXT-Formblatt, Kopie einer Position, ONLV-Ausgabe (lvmenge ohne Rundung) und die Angebots-ONLV-Rechnung.

**Geändert**
- **Befestigungsabstand je Position:** Der Schalter sitzt über der Materialtabelle und gilt für die ganze Position und alle Materialzeilen – Befestigungspunkte = aufrunden(LV-Menge lfm ÷ Abstand), jede Materialzeile × Menge je Punkt. Keine Einstellung mehr je Materialzeile (auch in Positionsvorlagen ein Schalter je Vorlage).
- **Sofort sichtbar beim Einschalten:** Abstand mit Quelle (Abstandstabelle mit Material/DN oder von Hand), Anzahl der Befestigungspunkte und je Materialzeile die tatsächliche Menge („je Punkt → 10 Stk“). Ist der Abstand ungeklärt (⚠/✗), steht dort klar der Hinweis statt einer 0.
- **Abstand von Hand** je Position möglich (gilt vor der Abstandstabelle).
- **Altbestand:** Positionen, bei denen „je Abstand“ an einzelnen Materialzeilen gesetzt war, werden beim Laden auf die Position gehoben; galt es nur für einen Teil der Zeilen, erscheint ein Hinweis zum Prüfen der Mengen je Befestigungspunkt.

## V10.1.27 · 16.12.2026 · DEV
KI-Import von Ausschreibungs-LVs aus PDF oder Excel mit Copilot (A-244, Idee I-074 ②).

**Neu**
- **Positionen › Importe › KI-Import:** „Prompt kopieren“ und „Agent-Anleitung kopieren“ für einen eigenen Copilot-Agenten „RIEMER LV-Import“ (Agent Builder). Copilot liest das LV – ÖNORM-gegliedert (LG/ULG/Pos) oder mit freier Nummerierung – wörtlich ein: Nummer, Kurztext, Langtext, Menge, Einheit, Textpositionen, Materiallisten, LG/ULG-Überschriften und die Fundstelle (Seite/Zeile). Regeln: Texte wörtlich, nichts erfinden, Unklares markieren.
- **Festes Antwortformat** `RIEMER-LV-IMPORT` Version 1, auch in mehreren Teilen; das Tool prüft die Antwort und meldet Fehler klar (kein JSON, fehlerhaft, ohne Positionen, falsche Version, Antwort des falschen Agenten).
- **Vorschau vor der Übernahme:** Struktur, Positionen mit neuer und ursprünglicher Nummer, Menge/Einheit, Material, Fundstelle und Warnungen (Menge oder Einheit fehlt, doppelte bzw. im LV schon vorhandene Nummer, unklare Struktur, Hinweise von Copilot).
- **Übernahme erst nach Bestätigung** – in dieses LV (Positionen anhängen) oder als neues Ausschreibungs-LV im Projekt. Freie Nummern: LG/ULG-Vorschlag aus der Nummer (z. B. „2.1.4“ → 02.01.04) oder alle in eine Sammel-LG (Vorgabe 90). Die Nummer im LV bleibt an der Position gespeichert und ist im Positionseditor sichtbar („Nr. im LV“).
- Agent-Anleitung und Prompt liegen versioniert auch als Datei im Repo (`ki/lv-import-anleitung.md`).

## V10.1.26 · 16.12.2026 · DEV
Reiter Positionen: Box „Importe“, Drop-Zone auch für Materialpakete (A-243).

**Geändert**
- **Box „Importe“** im Reiter Positionen: „PMSE mehrere Lösungen – XLSX“ und „Positionen aus Excel einfügen“ stehen nebeneinander (mobil untereinander) in einer aufklappbaren Box; der Zustand wird gemerkt. Die Drop-Zone ist deutlich kleiner.
- **Drop-Zone erkennt die Datei:** ein Materialpaket (Blatt „Typen“) geht an den Materialpaket-Import (Vorschau wie bisher, nur im Ausschreibungs-LV eines Projekts), jede andere XLSX an den PMSE-Import. In Vorlagen-LVs gibt es bei einem Materialpaket einen Hinweis statt eines Imports. Die Importe selbst sind unverändert.

## V10.1.25 · 16.12.2026 · DEV
Keine Preise im Ausschreibungs-LV (A-240).

**Behoben**
- Im Ausschreibungs-LV (und in Vorlagen-LVs) zeigte die Positionsliste die Spalte „GP-Gesamt [EUR]“ mit Beträgen, sobald eine Kundenpreisliste geladen war – das LV rechnete dafür mit der ersten Kundenpreisliste. Preise gibt es jetzt nur noch im Bieterangebot.
- Die Kennzahl „Artikel in Preisliste“ im Reiter Positionen ist im LV durch „Positionen mit Materialliste“ ersetzt.
- Reiter Export: „HTML Angebot“ und „XLS Angebot“ (Ausgaben mit Preisen) werden nur noch im Bieterangebot angeboten.
- Die Daten bleiben unverändert; das LV-Formblatt (TXT) behält wie bisher die leeren Preisfelder für den Bieter.

## V10.1.24 · 16.12.2026 · DEV
Befestigungsabstände in der OneDrive/SharePoint-Synchronisation VORLAGEN (A-239).

**Neu**
- **Synchronisation VORLAGEN** gleicht jetzt auch die Befestigungs-Datenbank ab (Rohrmaterialien, Synonyme, Nennweiten-Zuordnung, Befestigungsabstände, LB-HT-Zuordnung) – als ein Datensatz im Unterordner `befestigungsabstaende`: hochladen, auf anderen Geräten übernehmen, Konflikte (lokal und zentral geändert) mit Auswahl wie bei den Vorlagen.
- Eine leere Datenbank auf einem Gerät löscht nie den zentralen Stand – sie übernimmt ihn.

## V10.1.23 · 16.12.2026 · DEV
Verkettung als Liste mit aufgerundeten Mengen (A-237); Auswahllisten im Dialog „LG/ULG ändern“ (A-238).

**Geändert**
- **Gesamtstückliste › Verkettung:** je Artikel eine Zeile `Artikelnummer#Menge` untereinander (statt „; “), Mengen immer auf ganze Zahlen aufgerundet – auch Längen-Artikel in m (z. B. 13,75 m → 14); Rechenrauschen wird vorher abgefangen (12,0000001 → 12). Gleiche Artikelnummer wird vor dem Aufrunden zusammengefasst. Gilt für das Textfeld, „Verkettung kopieren“ und die XLSX (dort je Artikel eine eigene Zeile unter „Verkettung“).
- **Dialog „LG/ULG ändern“:** Ziel-LG und Ziel-ULG mit Auswahllisten wie im Positionseditor (LB Haustechnik bzw. ULG 00–50/90), oben ergänzt um die LG/ULG dieses LV mit ihren Überschriften; die ULG-Liste richtet sich nach der gewählten LG. Eine neue Nummer lässt sich weiter eintippen. Bei einer bestehenden LG/ULG sind die Überschrift-Felder vorbelegt; geändert wird eine Überschrift nur, wenn man sie ändert.

## V10.1.22 · 16.12.2026 · DEV
Gesamtstückliste zeigt ungeklärte Abstände; Leistungsbeschreibungen in Backup und Synchronisation (A-236).

**Neu**
- **Gesamtstückliste:** Hinweis „n Zeilen „je Abstand“ ungeklärt (m Positionen) – mit 0 gezählt“; ein Klick öffnet Prüfen › Befestigungsabstände mit dem Filter „Abstand ungeklärt“. Die XLSX bekommt dazu eine Hinweiszeile.
- **Backup VORLAGEN** enthält die geladenen Leistungsbeschreibungen (z. B. LB-HT 014) unverändert, so wie sie aus der ONLB gelesen wurden. Wiederherstellen „Ergänzen“ fügt hinzu bzw. ersetzt gleiche Kennung/Version, „Ersetzen“ übernimmt genau die LB aus dem Backup; ältere Backups ohne LB lassen die vorhandenen unberührt.
- **OneDrive/SharePoint-Synchronisation VORLAGEN:** Leistungsbeschreibungen sind eigene Datensätze im Unterordner `leistungsbeschreibungen` (hochladen, übernehmen, löschen wie Vorlagen).
- **Backup-Datenquelle „Ordner“ (B):** zusätzlich je Leistungsbeschreibung eine eigene Datei `LV-ritl_LB_<Kennung-Version>.json` im Ordner – nur bei Änderung geschrieben; fehlt eine LB auf einem Gerät, wird sie aus dem Ordner geholt. Die Ordner-Datei des Backups bleibt dadurch klein; am Server liegen wie bisher keine LB-Daten.

## V10.1.21 · 16.12.2026 · DEV
LB-HT-Zuordnung (Positionsnummer → Rohrmaterial/DN) und LB-HT als Copilot-Wissensquelle (A-233).

**Neu**
- **VORLAGEN › Befestigungsabstände › LB-HT-Zuordnung** (startet leer, im Backup VORLAGEN, Blatt „LB-HT-Zuordnung“ im XLSX-Export/-Import): LB-HT-Nummer bzw. Bereich (LG, ULG, Grundtext oder Folgeposition) → Rohrmaterial, optional DN und Produktbereich. Der längste passende Bereich gewinnt; gleich lange Bereiche mit verschiedenen Werten gelten als mehrdeutig (⚠, keine Rechnung). Nummern werden vereinheitlicht (61.2.3a → 61.02.03A).
- **„Aus LB-HT vorschlagen“:** liest eine geladene LB-HT (VORLAGEN › Leistungsbeschreibungen, ONLB) und schlägt über eure Synonyme Rohrmaterialien je ULG bzw. Grundtext vor – Vorschau, Übernahme nur nach Bestätigung, vorhandene Einträge bleiben. Gespeichert wird nur Nummer → Material; die LB-HT-Texte bleiben unverändert.
- **Kennwert-Quelle „LB-HT“:** Reihenfolge Hand → Vorlage → LB-HT → Text → Copilot.
- **LB-HT-Nummer je Position:** beim ONLV-Import einer Ausschreibung auf Basis LB-HT automatisch (nicht bei frei formulierten Z-Positionen), beim Einfügen aus einer geladenen LB-HT ebenso; im Kennwerte-Feld (Position, Prüfen › Befestigungsabstände) sichtbar und änderbar.

**Geändert**
- KI-Analyse: Agent-Anleitung nennt die LB-HT-Standardtexte als optionale Wissensquelle und das Feld `lbht`; das Copilot-Paket hat die Spalte „LB-HT-Nr.“. Der Abgleich vergleicht `lbht` mit der LB-HT-Nummer der Position: gleich → „✓ LB-HT“, abweichend → Hinweis „⚠ LB-HT weicht ab“. Antwortformat bleibt Version 1.

## V10.1.20 · 16.12.2026 · DEV
Befestigungsabstände je Rohrmaterial und Nennweite, Synonyme, Materialzeile „je Abstand“ (A-232, Idee I-075).

**Neu**
- **VORLAGEN › Befestigungsabstände** (fester Ordner, zentral für alle LVs, im Backup VORLAGEN): vier Tabellen zum Bearbeiten – **Rohrmaterialien**, **Synonyme** (ein Begriff gehört nur einem Material; Doppel werden beim Speichern abgelehnt), **Nennweiten-Zuordnung** (Außendurchmesser bzw. Zoll → DN je Material) und **Befestigungsabstände** (Material, DN von, DN bis, Abstand m, Quelle). Abstände und Nennweiten starten leer.
- **XLSX-Export und -Import** mit je einem Blatt pro Tabelle; beim Import ersetzt jedes vorhandene Blatt seine Tabelle, Konflikte werden vor dem Übernehmen gemeldet und übersprungen.
- **„Synonym-Vorschlag“** lädt einen Startvorschlag (11 Rohrmaterialien mit Begriffen, keine Maße) nur nach Vorschau und Bestätigung; vorhandene oder widersprüchliche Begriffe werden übersprungen.
- **Materialzeile „je Abstand“** (Schalter neben der Menge, auch in Positionsvorlagen): Stück = aufrunden(LV-Menge lfm ÷ Befestigungsabstand) × Menge je Position, ohne Zuschlag. Die Menge der Zeile ist die Stückzahl je Befestigungspunkt (normal 1).
- **Kennwerte je Position** (Rohrmaterial, Nennweite) aus einer erweiterbaren Quellen-Liste: Hand → Vorlage → Text (Kurz- und Langtext über die Synonyme) → Copilot-Kennwerte aus der KI-Analyse; Hand gewinnt. Erkennung: normalisiert, längster Treffer, Werkstoffnummer vor Wort, auch in zusammengesetzten Wörtern (z. B. „Kupferrohr“); Nennweiten DN 50, DN50, Ø 54, d 63, 54×1,5, 2", 1 1/2". LB-HT ist als Quelle vorbereitet, aber noch nicht aktiv.
- **Status je Position** ✓ erkannt · ✎ von Hand · ⚠ mehrdeutig · ✗ fehlt. Bei ⚠/✗ wird nie gerechnet: die Zeile ist rot, ohne Preis und ohne Menge in der Gesamtstückliste.
- **Prüfen › Befestigungsabstände:** alle Positionen mit „je Abstand“, Filter „Abstand ungeklärt“, Rohrmaterial/DN von Hand setzen, „Begriff als Synonym“ zuordnen, Rechenweg (z. B. 23 lfm ÷ 2,5 m → 10 Stk) und „Zur Position“.
- Positionseditor: Kennwerte-Feld über der Materialtabelle, sobald eine Zeile „je Abstand“ rechnet; Positionsvorlagen haben eigene Kennwerte (Rohrmaterial, DN).

**Geändert**
- Angebot und Gesamtstückliste rechnen „je Abstand“ mit derselben Regel; im Angebot steht unter der Menge „je 2,5 m → 10 Stk“ bzw. „Abstand ungeklärt“.
- KI-Analyse: Beim Einlesen der Antwort werden Copilot-Kennwerte (Rohrmaterial, DN) je Position gemerkt.

## V10.1.19 · 16.12.2026 · DEV
KI-Analyse: Kennwerte und LB-HT im Antwortformat, Anzeige in der Treffer-Zeile (A-231, Nachtrag).

**Geändert**
- **Antwortformat (bleibt Version 1)** je Treffer optional: `vorlage` (Id einer Positionsvorlage, leer erlaubt), `kennwerte` mit `rohrmaterial`, `dn` (beide wörtlich aus dem LV-Text), `abstand_m`, `feuerwiderstand`, `untergrund` – nur wenn sie im Text stehen, nichts erfinden – und `lbht` (LB-HT-Positionsnummer, auf die sich Copilot stützt). Prompt und Agent-Anleitung beschreiben die Felder.
- Die Treffer-Zeile zeigt vorhandene Kennwerte, Vorlage und LB-HT als Hinweis; für den Abgleich werden sie nicht verwendet. Unbekannte Felder in der Antwort werden toleriert.

## V10.1.18 · 16.12.2026 · DEV
KI-Analyse: Antwortformat für eine spätere Ausbaustufe vorbereitet (A-231, Nachtrag).

**Geändert**
- Das Antwortformat der KI-Analyse kennt zwei optionale Felder je Treffer: **„vorlage“** (später: Id einer Positionsvorlage aus einer mitgegebenen Liste) und **„kennwerte“** (später: z. B. DN, Abstand, EI, Untergrund). Sie werden gelesen, leer gelassen bzw. vorerst ignoriert; Prompt und Agent-Anleitung nennen sie. Das Format bleibt Version 1 – bestehende Agenten und Antworten funktionieren weiter.

## V10.1.17 · 16.12.2026 · DEV
Box „KI-Analyse“ im Reiter Prüfen – Copilot findet Hilti-relevante Positionen, das Tool gleicht mit dem Angebot ab (A-231, Idee I-074 ①).

**Neu**
- **Reiter Prüfen › KI-Analyse** (Ausschreibungs-LV und Bieterangebot) mit Hinweis: Der Copilot-Agent „RIEMER LV-Prüfung“ findet Positionen für Dübel, Schienen, Schellen und Brandschutz im ganzen LV; der Abgleich passiert im Tool ohne KI.
- **„Copilot-Paket erstellen“:** XLSX mit allen Positionen (Pos.-Nr., LG/ULG mit Bezeichnung, Kurztext, gekürzter Langtext, Menge, Einheit) und einem Blatt „Anleitung“ mit dem Prompt – ohne Preise und Kundendaten. Große LVs werden in Teile geteilt („Positionen je Datei“, Vorgabe 400).
- **„Prompt kopieren“ und „Agent-Anleitung kopieren“** (Name, Beschreibung, Anweisungen, Antwortformat, Starter-Prompts für den Agent Builder in Microsoft 365 Copilot); beides aufklappbar in der Box. Prompt, Agent-Anleitung und Antwortformat sind gemeinsam versioniert (Version 1).
- **„Antwort einlesen“:** JSON-Block aus Copilot einfügen oder als Datei laden; fehlerhafte Antworten werden klar gemeldet (kein JSON-Block, JSON fehlerhaft, abweichende Version). Positionsnummern werden auch ohne führende Nullen erkannt; unbekannte Nummern werden gemeldet.
- **Abgleich in drei Gruppen:** „Fehlt im Angebot“ (relevant, noch ohne Materialliste), „Im Angebot, aber unvollständig“ (weiterer Produktbereich oder Artikel aus der Kundenpreisliste), „Schon im Angebot“. Positionen mit Material, die Copilot nicht nennt, stehen als Hinweis. „Zur Position“ springt in die Position.
- **Übernahme per Häkchen** (im Ausschreibungs-LV): vorgeschlagene Artikel werden gegen die Kundenpreisliste geprüft – vorausgewählt sind nur Artikel aus der Kundenpreisliste; „nicht in Kundenpreisliste“ ist markiert und nur bewusst übernehmbar. Übernommene Artikel kommen als Materialzeile in die Position.
- Kein Netzwerkaufruf an Copilot; die LV-Daten gehen nur in das firmeneigene Copilot.

## V10.1.16 · 16.12.2026 · DEV
Eine Stück/Länge-Regel für Angebot und Gesamtstückliste (A-230).

**Behoben**
- **Materialzeile mit Länge und Einheit Stück** (Stk/St/PC oder leer – z. B. aus Einfügen, XLSX/CSV oder von Hand): Die Länge gilt als **mm je Stück**. Das Angebot rechnet Menge × Länge in mm und rechnet in die Preiseinheit um (z. B. 2 Stk × 500 mm = 1 m × 20 €/m = 20 €) – vorher Menge × Länge als „Stück“ (1000 × EP). In der Spalte Länge steht dann „Länge als mm gerechnet“. Die Gesamtstückliste zählt genauso.
- **Konsole/Gewindebolzen:** auch in der Gesamtstückliste immer in Stück (Länge wird nicht gerechnet) – wie im Angebot.
- Angebot und Gesamtstückliste nutzen dafür eine gemeinsame Regel. Unverändert bleiben Gewindestangen (Stangenlogik), Zeilen mit Längeneinheit (mm/cm/m) und Materialpaket-Zeilen mit „Länge nur Angabe“.

## V10.1.15 · 16.12.2026 · DEV
Materialpaket: Kurztext und Langtext aus Revit übernehmen (A-229).

**Neu**
- **Kurztext/Langtext:** Das Materialpaket (V4dev ≥ 1.3.10) liefert im Blatt „Typen“ die Spalten „Kurztext“ (z. B. Platzhalter_0001, Durchbruch_0001) und „Langtext“ (z. B. Abmessungen und Belegung). Neue Positionen bekommen Kurztext = Spalte „Kurztext“ (sonst Bezeichnung bzw. Typname); der Langtext beginnt mit dem Inhalt der Spalte „Langtext“, danach Typ, Befestigungstyp/Abschottungsart, Bauteil, Brandschutz, Materialquelle und Herkunft. Die Vorschau zeigt Kurztext und Langtext.
- **Erneuter Import:** Kurz- und Langtext werden nachgezogen, solange sie noch dem letzten Import entsprechen; von Hand geänderte Texte bleiben.
- Ältere Pakete ohne diese Spalten werden wie bisher übernommen.

## V10.1.14 · 16.12.2026 · DEV
Positionen je LG/ULG auswählen, verschieben und Gruppen löschen (A-227).

**Neu**
- **Ausschreibungs-LV › Positionen:** Kontrollkästchen an jedem **LG- und ULG-Kopf** wählt alle Positionen darunter aus (bzw. hebt die Auswahl auf; teilweise Auswahl ist erkennbar).
- **„LG/ULG ändern“** in der Auswahlleiste verschiebt die ausgewählten Positionen in eine andere Leistungsgruppe/Unterleistungsgruppe – so lassen sich Gruppen auch umnummerieren. Belegte Positionsnummern im Ziel werden automatisch neu vergeben (oder auf Wunsch alle fortlaufend); Überschriften der Herkunft wandern mit, wenn das Ziel noch keine hat, und lassen sich im selben Schritt neu setzen.
- **Ganze Gruppe löschen:** Papierkorb am LG-/ULG-Kopf, mit Bestätigung. Leere LG-/ULG-Überschriften werden mit entfernt.
- **Rückgängig** für Verschieben, Gruppe löschen und das Löschen ausgewählter Positionen (letzter Schritt, in der Leiste über der Liste).
- Bei „Positionen schreibgeschützt“ und im Bieterangebot (Positionen gehören dem Ausschreibungs-LV) gibt es diese Funktionen nicht.

## V10.1.13 · 16.12.2026 · DEV
Gesamtstückliste als XLSX mit Verkettung (A-226).

**Neu**
- **Export › Gesamtstückliste** (im Ausschreibungs-LV und im Bieterangebot): je Artikelnummer die Summe über alle Positionen – Materialmenge × Positionsmenge (kg-Positionen wie im Angebot: × Positionsmenge / Gewicht). Zeilen mit Länge zählen als **Gesamtlänge in m** (Menge × Länge × Positionsmenge) mit der Zahl der Zuschnitte; Artikel in Einheit m/mm ohne Länge ebenfalls in m; Stück-Artikel in ihrer Einheit. Gleiche Artikelnummer in m und in Stück ergibt zwei Zeilen.
- **Im Bieterangebot** zusätzlich EP lt. Kundenpreisliste, Preiseinheit, Stufe und GP – die GP-Summe entspricht dem Materialwert der Angebotsrechnung; Artikel ohne Preis stehen als „nicht in Kundenpreisliste“.
- **„Gesamtstückliste (XLSX)“** mit Kopf (Projekt, LV bzw. Bieterangebot, Stand) und am Ende der Zeile **„Verkettung“**: `Artikelnummer#Gesamtmenge; …` in der Reihenfolge der Tabelle (Längen-Artikel mit der Gesamtlänge in m, z. B. `2268365#40.5`; Dezimalpunkt, ganze Zahlen ohne Nachkommastellen). Knopf **„Verkettung kopieren“** (Zwischenablage) und Textfeld zum Markieren.
- **Gesamt-Export:** neue Gruppe AUSGABE › Gesamtstückliste (XLSX/PPTX) mit der Zeile „Verkettung“.

## V10.1.12 · 16.12.2026 · DEV
Materialpaket direkt im Ausschreibungs-LV importieren; Umfang und Materialquelle (A-225).

**Neu**
- **Ausschreibungs-LV › Positionen › „Materialpaket importieren“:** dieselbe Funktion wie unter Projekt › Import/Export (Vorschau, neu/aktualisieren über Quelle + TypId, Einheiten wie bisher), Ziel ist fest dieses Ausschreibungs-LV – der aktuelle Stand wird vorher gespeichert und danach neu geladen. Im Bieterangebot gibt es den Knopf nicht.
- **Umfang und Materialquelle** (Materialpaket aus V4dev ≥ 1.3.5): „Umfang“ aus dem Kopfblock und die Spalte „Materialquelle“ (Anhang | Baugruppen | Befestigungstyp) werden gelesen, in der Vorschau gezeigt und im Langtext neuer Positionen vermerkt. Ältere Pakete ohne diese Angaben bleiben lesbar.

## V10.1.11 · 15.12.2026 · DEV
Materialpaket: Zuschnitte mit Einheit mm (A-219, Präzisierung Peter 15.12.2026).

**Behoben**
- **Zeilen mit „Länge mm“** (Schienen, Träger) bekommen die Einheit **mm**: Menge = Stück, Länge = mm je Stück, je Länge eine eigene Zeile. Das Angebot rechnet sie wie jede LV-Zeile mit Länge – Menge × Länge, umgerechnet in die Einheit der Preisliste. Beispiel: 2 × 500 mm = 1 m × 20 €/m = 20 €; I-Träger 1 × 2235 mm × 100 €/m = 223,50 €. Vorher (V10.1.10) wurden sie als Stk übernommen und je Stück angeboten.
- Zeilen ohne Länge behalten ihre Einheit (Stk).

## V10.1.10 · 15.12.2026 · DEV
Materialpaket: Länge in die Spalte „Länge“ der Materialliste (A-219, Befund Peter 15.12.2026).

**Behoben**
- **Längen aus dem Materialpaket** („Länge mm“, z. B. I-Montageträger 2235 / 1042 / 2185 mm) stehen jetzt in der Spalte **„Länge“** der Materialliste – in Positionen, Angebot und Export. Einheit bleibt Stk, Menge = Stück (z. B. 2 bei 845 mm); gleiche Artikelnummer mit anderer Länge bleibt eine eigene Zeile. Der Text-Zusatz „· L=… mm“ entfällt dafür.
- Bei diesen Zeilen in Stück ist die Länge eine **Angabe**: Das Angebot rechnet Stück × EP (nicht Stück × Länge).
- Die Spalte für die Länge wird auch erkannt, wenn sie im Paket nur „Länge“ heißt.

## V10.1.9 · 15.12.2026 · DEV
Materialpaket: Schienen in Stück je Länge (A-219, Entscheidung Peter 15.12.2026).

**Geändert**
- **Zuschnitte** (Artikel in „Stk“ mit „Länge mm“, z. B. Montageschienen, I-Träger) werden in **Stück je Länge** übernommen: Einheit bleibt Stk, Menge = Stück je Typ-Stück, die Länge steht an der Zeile („· L=500 mm“) – in Positionen, Angebot und Export. Gleiche Artikelnummer mit anderer Länge bleibt eine eigene Materialzeile. Die Umrechnung in Meter aus V10.1.8 entfällt.

## V10.1.8 · 15.12.2026 · DEV
Ausschreibungs-LV ohne „Zum Angebot“ (A-220); Materialpaket mit echter Revit-Datei abgestimmt (A-219).

**Geändert**
- **Ausschreibungs-LV › Positionen:** Die Knöpfe „Zum Angebot →“ bzw. „Zum Angebot“ entfallen – der Weg ins Angebot ist dem Bieterangebot vorbehalten.
- **Materialpaket:** Quelle „Durchbruch“ bekommt eine eigene Unterleistungsgruppe (LG 90, ULG 03 „Durchbrüche“); Durchbrüche und Abschottungen ohne Material zeigen „Material offen“.
- **Materialpaket – Zuschnitte:** Artikel in „Stk“ mit „Länge mm“ wurden als Meter je Stück übernommen (in V10.1.9 auf Stück je Länge zurückgestellt).

## V10.1.7 · 15.12.2026 · DEV
Materialpaket aus Revit importieren (A-219, Idee I-073 ①).

**Neu**
- **Projekt › „Materialpaket“** importiert die XLSX-Datei „Materialpaket V1“ aus Revit V4dev (Blätter „Typen“ und „Material“; Kopfzeile = erste Zeile mit „Quelle“ in Spalte A, Spalten über ihre Namen).
- **Vorschau** vor dem Übernehmen: Revit-Projekt, Stand, Typen mit Anzahl, Materialzeilen je Typ, Aktion (neu/aktualisieren mit Mengenänderung), Artikel ohne Preis in der Kundenpreisliste der Bieterangebote, Abschottungen mit **„Material offen“**. Ziel: ein vorhandenes Ausschreibungs-LV des Projekts oder ein neues „Materialpaket …“.
- **Je Typ eine Position** (LG 90 „Materialpaket (Revit)“, ULG 01 Platzhalter / 02 Abschottungen) mit Menge = Anzahl und Materialliste je Stück; Langtext mit Typ, Befestigungstyp bzw. Abschottungsart, Bauteil, Brandschutz und Herkunft.
- **Erneuter Import gleicht ab statt doppelt anzulegen:** Wiedererkennung über Quelle + TypId; Menge und Materialliste werden aktualisiert, Kurz- und Langtext bleiben. Typen, die im neuen Paket fehlen, werden gemeldet und nicht gelöscht.
- Bieterangebote des Ausschreibungs-LVs werden mitgezogen; die Preise rechnet das Angebot wie gewohnt aus der Kundenpreisliste (Stufen), fehlende Artikel stehen dort als „nicht in Kundenpreisliste“.
- Positionen aus dem Materialpaket tragen in Positionen und Angebot das Kennzeichen **„Revit“**, Abschottungen ohne Material **„Material offen“**.

## V10.1.6 · 15.12.2026 · DEV
Prüfen › „Zur Position“ zeigt auch Positionen ohne Materialliste (A-217).

**Behoben**
- **Prüfen › Zur Position:** Hat die Position noch keine Materialliste und ist im Bieterangebot „Nur Positionen mit Materialliste“ eingeschaltet, hebt der Sprung den Filter jetzt auf (Schalter sichtbar aus, kurzer Hinweis) – vorher blieb die gesuchte Position unsichtbar.

## V10.1.5 · 15.12.2026 · DEV
Manuelle Produkte unter KUNDEN pflegen, Bieterangebot › Preise schlank, Prüfen zeigt offene Treffer (A-216, Nacharbeit).

**Neu**
- **KUNDEN › Kundenpreisliste:** Manuelle Produkte stehen oben, sind als „manuell“ gekennzeichnet (auch im Export, Spalte „Manuell“) und lassen sich dort **bearbeiten** (Material, Kurztext, Rabattgruppe, Listpreis, Nettopreis, PE) und **löschen** (mit Rückfrage). Hinzufügen über **„+ Neu“** oder „Produkte aus Excel einfügen“. Importierte Einträge bleiben nur lesbar.

**Geändert**
- **Bieterangebot › Preise:** Die Knöpfe „+ Neu“, „Export“ und „Löschen“ entfallen; die Tabelle ist nur noch eine Ansicht. Es bleibt „Produkte aus Excel einfügen“. Bei manuellen Produkten (Kürzel „M“) führt der Stift zum Kunden unter KUNDEN, wo sie bearbeitet und gelöscht werden.
- **Prüfen (Befestigung/Brandschutz):** Standardmäßig nur **offene Treffer** – Positionen mit Stichwort- bzw. LG-Treffer, denen noch nichts zugeordnet ist. „Zugeordnet“ heißt: Materialliste mit mindestens einem Artikel (Zeile mit Art.-Nr.); im Bieterangebot zusätzlich Materialwert der Position > 0 (mindestens ein Preis gefunden). Schalter **„alle Treffer anzeigen“**; Zähler „offen x von y“.

## V10.1.4 · 15.12.2026 · DEV
Manuelle Produkte beim Import der Kundenpreisliste (A-216, Nacharbeit).

**Geändert**
- **Ersetzen und Aktualisieren** der Kundenpreisliste behalten manuelle Produkte. Steht die Artikelnummer eines manuellen Produkts in der importierten Datei, wird es zu einem normalen Eintrag der Kundenpreisliste: Werte aus der Datei, das Kennzeichen „manuell“ entfällt.
- **Hinweis nach dem Import** (Meldung und in der Box „Kundenpreisliste“): „x manuelle Produkte bleiben erhalten und müssen weiterhin manuell gepflegt werden“ und „y manuelle Produkte wurden durch die Kundenpreisliste ersetzt“.
- Abgleich der Artikelnummern beim Import ohne Unterscheidung von Groß-/Kleinschreibung.

## V10.1.3 · 15.12.2026 · DEV
Bieterangebot › Preise nur noch zum Ergänzen, Kundenpreisliste unter KUNDEN einsehen (A-216, Nacharbeit).

**Neu**
- **KUNDEN › Kundenpreisliste:** Box zum Einsehen der aktuellen Liste des Kunden – Material, Kurztext, Rabattgruppe, Listpreis, Nettopreis, PE, Stufe und wirksamer EP des Kunden, Kennzeichen „manuell“, Suche und Export XLSX. Die Preise sind dort nicht änderbar; geändert wird nur über Rabattüberschreibungen, Nettopreise und Projektrabatte.
- **„Produkte aus Excel einfügen“** (unter KUNDEN und im Bieterangebot › Preise): ergänzt fehlende Produkte in der Kundenpreisliste der Kundennummer, gekennzeichnet als **„manuell“**. Artikel, die schon aus dem Import in der Liste stehen, bleiben unverändert; manuelle Produkte lassen sich durch erneutes Einfügen aktualisieren.

**Geändert**
- **Bieterangebot › LV-Daten:** kein „Weiter zu Positionen“ mehr – das bleibt dem Ausschreibungs-LV vorbehalten.
- **Bieterangebot › Preise:** „Preisliste importieren“ und „Preisliste auswählen“ entfallen – die Liste kommt fest über die Kundennummer (Import unter KUNDEN). „Preisliste aus Excel einfügen“ heißt jetzt „Produkte aus Excel einfügen“. Importierte Zeilen sind dort nur noch lesbar, manuelle Produkte (Kürzel „M“) bleiben änderbar.
- **Ersetzen einer Preisliste** behält die manuellen Produkte (weiter gekennzeichnet).

## V10.1.2 · 15.12.2026 · DEV
Kunde und Preisliste 1:1 über die Kundennummer (A-216, Nacharbeit).

**Geändert**
- **Je Kundennummer genau eine Preisliste und je Preisliste genau ein Kunde** – die Verknüpfung läuft nur über die Kundennummer. Die Zuordnung von Hand und mehrere Listen je Kunde entfallen; im Kunden steht die eine Preisliste mit Artikelzahl, Stand und „Export XLSX“.
- **Import einer Preisliste:** Gibt es für die Kundennummer schon eine Liste, fragt LV.ritl „Aktualisieren“ (Artikel ergänzen bzw. überschreiben) oder „Ersetzen“ – eine zweite Liste entsteht nie. Fehlt der Kunde, wird er automatisch angelegt. Ohne Kundennummer im Dateinamen fragt der Import nach ihr; ohne Nummer wird nicht importiert. Neu im Kunden: „Preisliste importieren“ (Datei einer anderen Kundennummer wird abgelehnt).
- **Kundennummer gesperrt:** Sie wird beim Anlegen eines Kunden abgefragt (Pflicht, eindeutig) und ist danach nicht mehr änderbar, weil Angebote über sie auf die Preisliste verweisen.
- **Kunde löschen** löscht seine Preisliste mit (mit Rückfrage).
- Einfügen von Preisen ohne vorhandene Preisliste ist gesperrt (zuerst eine Liste mit Kundennummer importieren).
- Wiederherstellen führt Kunden über die Kundennummer zusammen (kein doppelter Kunde neben einem automatisch angelegten).

**Behoben / Übernahme vorhandener Daten**
- Gibt es aus älteren Daten oder Backups **mehrere Listen je Kundennummer**, gilt die neueste. Die übrigen und **Listen ohne Kundennummer** zeigt KUNDEN unter „Preislisten prüfen“ an – mit „Export XLSX“, „Löschen“ bzw. „Kundennummer zuordnen“. Nichts wird ohne Rückfrage gelöscht.

## V10.1.1 · 15.12.2026 · DEV
Bereich KUNDEN mit Preislisten, Rabatten, Nettopreisen und Projektrabatten (A-216).

**Neu**
- **Bereich KUNDEN** neben PROJEKTE und VORLAGEN: Kundenstamm mit Kundennummer, Name, Adresse, Ansprechpartner, Telefon, E-Mail und Notiz, Suche in der Kundenliste. Beim ersten Öffnen werden die Kunden aus den vorhandenen Preislisten angelegt (über Kundennummer bzw. Name); „Aus Preislisten“ ordnet später importierte Listen zu.
- **Kunden-Preisliste je Kundennummer** ist mit Rabatten und Nettopreisen die Basis (Zuordnung mit Gültigkeit von/bis). Es gibt keinen stillen Rückfall auf andere Listen: Fehlt ein Artikel, steht er im Angebot als **„nicht in Kundenpreisliste“**.
- **Rabattüberschreibungen** je Rabattgruppe (% vom Listpreis, mit Gültigkeit), **Nettopreise** je Artikel (fester Preis, optional nur für ein Projekt) und **Projektrabatte** je Projekt (pauschal und je Rabattgruppe).
- **Angebot rechnet nach Stufen:** Nettopreis → Projektrabatt → Rabattüberschreibung → Kunden-Preisliste; ein von Hand eingetragener EP gilt weiterhin vor allem, Lohnanteil und Aufschlag bleiben unverändert. Je Materialzeile zeigt ein Kürzel (N, P, R, K, M), welche Stufe gegriffen hat – mit Erklärung beim Darüberfahren. Im Kopf des Angebots stehen Kunde, Konditionen und „Kunde öffnen“.
- **Preis prüfen:** Im Kunden zeigt eine Artikel-Nr. (optional mit Projekt) sofort den wirksamen Preis und die Stufe.
- **Kundenpreisliste als XLSX:** Export mit dem wirksamen Preis je Artikel samt Stufe und den Konditionen (Blätter Preise, Kunde, Rabatte, Nettopreise, Projektrabatte); Import übernimmt die Konditionen-Blätter wieder.
- **Gesamt-Export:** neue Gruppe KUNDEN (Kunden, Konditionen) als XLSX/PPTX.

**Geändert**
- Preislisten-Import speichert jetzt auch Rabattgruppe, Rabattgruppenbezeichnung und K.Typ (bisher verworfen) – vorhandene Listen ohne Rabattgruppe einmal neu importieren, damit Rabattüberschreibungen greifen.
- Backup PROJEKTE und Wiederherstellen enthalten die Kundendaten; das Backup (ritl-bk) sichert sie automatisch mit. Ältere Backups und Daten bleiben gültig.
- **Teilen ohne TXT-Datei (Regel S-34, Rollout R-31):** Am Handy/Tablet teilt LV.ritl beim Speichern nur noch die Datei – iOS legt bei „In Dateien sichern“ keine zusätzliche TXT mehr ab (Baustein ritl-teilen, ritl-export 1.0.2).

## V10.1 · 15.12.2026 · BETA
Freigabe-Fassung aus DEV V10.0.9 – fasst die DEV-Versionen V9.6 bis V10.0.9 seit Beta V9.5 zusammen (Details in den Einträgen darunter).

**Neu**
- **Reiter „Prüfen“ – Vorfilter Befestigung und Brandschutz (Idee I-009, Schritt ①):** Im geöffneten LV (Ausschreibungs-LV, Vorlage oder Bieterangebot) findet der neue Reiter alle Positionen, die mit **Befestigung** oder **Brandschutz** zu tun haben. Gefunden wird über die Leistungsgruppen der LB-HT (z. B. LG 55 Brandschutzklappen, ULG 83.10–83.13 Feuerschutz/Abschottungen, ULG 09.30 Tragprofile, ULG 54.10 Befestigungen) und über Stichworte im Kurz- und Langtext (z. B. Dübel, Anker, Montageschiene, Abhängung, Rohrschelle, Abschottung, Manschette, EI 90). Groß-/Kleinschreibung ist egal, ein Teilwort reicht („Dübel“ findet „Spreizdübel“).
- **Trefferliste** mit Positionsnummer, Kurztext, Bereich (Befestigung/Brandschutz) und **Grund** (welche LG/ULG, welches Stichwort in Kurz- oder Langtext). Suche, Filter nach Bereich und Grund, **Zur Position** springt zur Position (in Positionen bzw. im Angebot) und hebt sie kurz hervor. Die Zahl der Treffer steht am Reiter.
- **Stichwortliste bearbeitbar:** Einträge (Stichwort, LG oder ULG je Bereich) hinzufügen und entfernen; vorbelegt mit sinnvollen Standardwerten, **Standard wiederherstellen** jederzeit möglich. Die Liste lässt sich als **JSON** oder **XLSX** speichern und wieder **importieren** – Vorbereitung für eine gemeinsame Liste im Team-Ordner.
- **Export:** „Treffer Befestigung/Brandschutz“ und „Stichwortliste“ als XLSX/PPTX direkt am Bereich und im Gesamt-Export (Gruppe PRÜFEN).
- Alles läuft lokal im Browser – keine KI, kein Server, keine Produktvorschläge (folgen in einem späteren Schritt). Vorhandene LVs und Daten bleiben unverändert; eine geänderte Stichwortliste ist im Backup enthalten.
- **Export XLSX/PPTX (Regel S-27, Rollout R-23, Baustein ritl-export 1.0.1):** Knopf **Export** im Kopf öffnet den Export-Dialog mit Auswahl (Gruppe, Alle, Keine) und erzeugt eine Excel-Datei (ein Blatt je Tabelle) bzw. eine PowerPoint-Datei im RIEMER-Folienlayout. Enthalten: PROJEKTE (Projekte), VORLAGEN (Vorlagenordner, Positionsvorlagen), POSITIONEN (Positionen, Materiallisten), PREISE (aktive Preisliste), ANGEBOT (Angebot mit EP/GP, Angebotssummen). Dazu je Bereich kleine Knöpfe **XLSX/PPTX** (Kopf „Alle Projekte“/„Alle Vorlagenordner“, Werkzeugzeile in Positionen, Preise und Angebot). Das bisherige **„XLS Angebot“** bleibt unverändert und lässt sich im Dialog zusätzlich mitwählen (eigene Datei). Die Auswahl im Dialog wird mit den Einstellungen im Backup gesichert.
- **Teilen-Blatt beim Speichern am Handy und Tablet:** Exporte und „Backup speichern“ öffnen am Touchscreen das Teilen-Blatt („In Dateien sichern“, AirDrop, Mail) – in der Home-Bildschirm-App zeigte iOS Downloads bisher nur als Vorschau. Am Computer bleibt es beim normalen Download; lässt der Browser das Teilen nicht zu, wird ebenfalls normal geladen.
- **Eigenes App-Symbol für den Home-Bildschirm:** In Safari „Teilen → Zum Home-Bildschirm“ legt LV.ritl jetzt mit eigenem Symbol und Namen ab (vorher ein Bildschirmfoto der Seite). Gilt für die Anmeldeseite und das Tool.
- **Einheitliches Backup (ritl-bk 2.0, S-17):** Das Backup kommt jetzt aus dem gemeinsamen Baustein aller RIEMER Tools. Fenster und Abläufe bleiben wie gewohnt, „04 Dateiablage“ bleibt im Fenster „Backup“.
- **Neue Begriffe:** Datenquelle **A · Lokal**, **B · Ordner**, **C · Server** und Stufe **1 · settings**, **2 · datenbank**, **3 · storage** (kurz z. B. C3).
- **„Backup einrichten“:** zeigt oben, was die Lizenz höchstens erlaubt (z. B. „Lizenz: höchstens C3“) und das Kontingent. Du wählst Datenquelle und Stufe darunter; was über der Lizenz liegt, ist gesperrt („· durch die Lizenz begrenzt“). Die Wahl gilt für LV.ritl auf allen Geräten; „Vorgabe der Lizenz verwenden“ setzt sie zurück.
- **Datenquelle wechseln** mit Rückfrage – der Stand wird dabei übernommen (in den Ordner geschrieben bzw. mit dem Server abgeglichen).
- **Fenster „Backup“ › 03 Zentral:** Stände der Historie lassen sich mit 🗑 löschen; darunter steht die Belegung „x von y MB“.
- Ein neues Gerät ohne eigene Daten übernimmt den Stand vom Server bzw. aus dem Ordner ohne Rückfrage und lädt neu.
- **Backup-Stufe je Lizenz (S-16):** Die Stufe (settings, datenbank oder storage) legt der Anbieter im Lizenz-Admin fest. Sie gilt in allen RIEMER Tools und auf allen Geräten – das Backup muss nicht mehr auf jedem Gerät einzeln eingerichtet werden.
  - Lokal (01) gilt die Stufe der Lizenz (bei A mindestens datenbank). Zentral (02): bei B die Stufe der Lizenz (mindestens datenbank), bei A settings, ohne Server-Freigabe höchstens datenbank.
  - Zentrales Sichern ist mit Lizenz immer eingeschaltet. Nur „Lokal in den Ordner sichern“ bleibt je Gerät, weil der Ordner auf jedem Gerät verknüpft werden muss.
- „Backup einrichten“ öffnet sich mit Lizenz nicht mehr von selbst (nur bei A, solange kein Ordner verknüpft ist) und zeigt oben die Stufe der Lizenz; die Auswahl ist gesperrt.
- **Server als Datenquelle (RITL-Sync):** In „Backup einrichten“ › 02 Zentral lässt sich „Server ist die Datenquelle“ einschalten (Stufe `settings`, `datenbank` oder `storage`). LV.ritl lädt dann beim Start den Serverstand und schreibt jede Änderung nach wenigen Sekunden zurück – so arbeiten mehrere Geräte mit demselben Stand. Wie beim zentralen Backup bleiben die Leistungsbeschreibungen dabei lokal.
- Jeder Stand am Server hat eine Nummer. Hat ein anderes Gerät inzwischen gespeichert und gibt es auch hier Änderungen, fragt das Tool: „Serverstand übernehmen“ oder „Meinen Stand behalten“. Neuere Stände anderer Geräte werden beim Zurückkehren ins Fenster und jede Minute erkannt und ohne eigene Änderungen automatisch geladen; LV.ritl lädt danach kurz neu.
- **storage über den Server:** Mit „Server ist die Datenquelle“ werden hochgeladene Dateien (Dateiablage) einzeln am Server abgelegt und auf allen Geräten abgeglichen – zusammen höchstens 50 MB je Lizenz.
- **Datenquelle je Lizenz (Admin):** Welche Variante gilt, legt der Anbieter im Lizenz-Admin fest.
  - **A · Ordner ist die Datenbank (Datenhoheit):** Die Datei `Backup_LV-ritl.json` im verknüpften OneDrive-/SharePoint-Ordner ist der aktuelle Stand. LV.ritl lädt sie beim Start, schreibt jede Änderung nach wenigen Sekunden zurück und erkennt Änderungen anderer Geräte (beim Zurückkehren ins Fenster und alle 20 s). Bei gleichzeitigen Änderungen fragt das Tool „Stand im Ordner übernehmen“ oder „Meinen Stand behalten“; Konfliktkopien von OneDrive werden angezeigt. Am Server liegen nur die Einstellungen (settings) samt Ordnername.
  - **B · Server ist die Datenbank:** „Server ist die Datenquelle“ ist automatisch eingeschaltet (Stufe datenbank oder storage) – auf allen Geräten und in jedem Browser.
- „Backup einrichten“ zeigt die Variante der Lizenz und sperrt die Auswahl, die dazu nicht passt.

**Geändert**
- **Dialoge mit Enter und Esc (Regel S-25, Rollout R-21):** Enter löst in jedem Dialog den Hauptknopf aus (Speichern, Importieren, Einfügen, OK …), Esc bricht ohne Änderung ab. Im mehrzeiligen Textfeld bleibt Enter ein Zeilenumbruch (Strg+Enter speichert), Enter auf Checkboxen und Auswahllisten löst nichts aus, gehaltenes Enter speichert nur einmal. Info-Dialoge (Anleitung) schließen mit Enter. Beim Öffnen steht der Fokus im Dialog (bei Positionsvorlagen im Stichwort), nach dem Schließen wieder dort, wo er vorher war.
- **Menüband und Reiterleiste kompakt (Regel S-26, Rollout R-22):** Das Menüband in PROJEKTE, VORLAGEN und im Projekt ist jetzt eine Zeile (≈45 statt 118 px) mit Symbol und Text nebeneinander; die Gruppennamen stehen als Hinweis beim Darüberfahren. Passt es nicht in die Breite, lässt es sich seitlich wischen – ohne Bildlaufleiste, eine weiche Kante zeigt weitere Knöpfe. Die Reiterleiste ist ebenfalls 45 px hoch, am Handy ohne Bildlaufleiste, Knöpfe mindestens 40 px.
- **Bereichsfarben (Regel S-28, Rollout R-24):** Boxen und Kennzahl-Kacheln zeigen ihre Funktion mit einer Bereichsfarbe (hell und dunkel). Zuordnung:
  - Zone a (Blau): Übersicht und Navigation – Alle Projekte, Alle Vorlagenordner, Projekt-/Ordnerinhalt, Kennzahl-Kacheln (Positionen, Export)
  - Zone b (Laubgrün): LV bearbeiten – LV-Kenndaten, LV-Ersteller/Planer, Auftraggeber, Bieter-Daten, Bieter, Positionsvorlagen
  - Zone c (Bernstein): Preise und Kalkulation – Preisliste importieren, Globale Kalkulationsparameter
  - Zone d (Violett): interne/globale Angaben und Bibliothek – Angebot Ersteller (global), Intern (projektspezifisch), Leistungsbeschreibungen
- Bausteine aktualisiert: **RITL-UI 1.7** (Seite hinter offenen Dialogen gesperrt) und **ritl-bk 2.14**.
- **Tool-Typ „Datenbank“ (Regel S-23, Rollout R-19):** Das Tool ist als Typ Datenbank gekennzeichnet – Daten bleiben wie bisher im Tool, keine Projektdateien.
- Backup-Baustein auf **ritl-bk 2.12** aktualisiert (Verhalten unverändert).
- **Scrollen (R-15):** Der Kopf (Header) läuft beim Scrollen aus dem Bild, die Reiterleiste bleibt oben stehen. Das Mausrad über der Reiterleiste schiebt nur die Leiste seitlich und scrollt nicht mehr die Seite; innere Scrollbereiche und Dialoge geben das Scrollen nicht an die Seite weiter.
- **Backup intern vereinfacht** (Optionen des Bausteins ritl-bk statt eigener Umwege): Der Abgleich mit Server bzw. Ordner und das zentrale Sichern starten erst, wenn LV.ritl seine Daten geladen hat; nach dem Übernehmen eines Stands lädt LV.ritl neu, sobald alles (auch die Dateien vom Server) übernommen ist. „04 Dateiablage“ im Fenster „Backup“ sieht aus und funktioniert wie bisher.
- **Auf-/Zuklappen gilt nicht mehr als Änderung:** Es entsteht dadurch kein neuer Stand am Server, im Ordner oder in der Historie. Der Zustand wird mit der nächsten echten Änderung mitgesichert.
- **Am Handy und Tablet:** Eingabefelder in 16 px – iOS zoomt beim Antippen nicht mehr hinein.
- Fenster erscheinen am Handy als Blatt von unten über die volle Breite; die Seite dahinter scrollt nicht mit.
- Platz für Notch und Home-Leiste (Safe-Area); Knöpfe reagieren ohne Verzögerung auf Tippen.
- Backup: alle Datenquellen gleichzeitig aktiv, jede in ihrer Stufe (ritl-bk 2.7)
- **Leistungsbeschreibungen gehören jetzt zur Stufe 3 · storage:** Stufe 2 · datenbank enthält Projekte, LVs, Angebote, Vorlagen und Preislisten; die geladenen Leistungsbeschreibungen kommen mit Stufe 3 in die Backup-Datei (lokal und im Ordner). Am Server liegen wie bisher keine LB-Daten – bei C3 gehen die ONLB-Originale über die Dateiablage auf alle Geräte.
- Mit Lizenz gilt die Vorgabe sofort, ohne dass sich „Backup einrichten“ öffnet (nur bei B ohne verknüpften Ordner).
- C · Server mit Stufe 1 gleicht nur die Einstellungen (Hell/Dunkel, auf-/zugeklappte Bereiche) über den Server ab; die Daten bleiben im Browser.
- Nach dem Übernehmen eines Stands vom Server oder aus dem Ordner lädt LV.ritl erst neu, wenn auch alle Dateien geladen sind. Ältere Backups mit Leistungsbeschreibungen lassen sich weiter vollständig wiederherstellen.
- Von der Lizenz festgelegte Häkchen und Stufen (auch bei Datenquelle A und B) tragen den Hinweis „durch die Lizenz festgelegt“ – die Sperre ist gewollt.
- Gesperrte storage-Zeile unter 02 Zentral: „nur mit ‚Server ist die Datenquelle‘ (Freigabe im Admin)“ statt „zentral folgt später“.
- In der Admin-Vorschau steht „Admin-Vorschau – zentrale Funktionen hier nicht verfügbar“ statt einer stillen Sperre.
- Ohne Server-Freigabe heißt der Hinweis bei „Server ist die Datenquelle“ jetzt „Freigabe im Admin (Datenquelle ‚Server‘)“.
- „Server ist die Datenquelle“ ist nur wählbar, wenn die Lizenz im Admin dafür freigegeben ist; sonst ist das Häkchen gesperrt mit Hinweis.
- Status im Backup-Dialog und am Backup-Symbol zeigt die Datenquelle mit Stand-Nummer. Ohne Netz wird gesammelt und beim Wiederverbinden abgeglichen; die 10-Tage-Historie läuft weiter.
- Auf- und zugeklappte Bereiche lösen keine Abfrage zwischen Geräten mehr aus.
- Variante A funktioniert nur in Chrome oder Edge am Computer. In Safari, Firefox und auf iPhone/iPad erklärt das Tool das im Backup-Dialog.
- Fußzeile nach RIEMER-Webapp-Design (Regel 25): links „© <Jahr> Peter Riemer · toolbox@riemer.co · RIEMER Tools“ mit Link `mailto:toolbox@riemer.co` statt Link auf riemer.co; rechts „LV.ritl · #ritl_lv · ÖNORM A2063 · lokal im Browser“.
- Die Seite scrollt jetzt als Ganzes (Rahmen mindestens fensterhoch als Flex-Spalte); die Fußzeile steht mit `margin-top:auto` und `position:sticky; bottom:0` immer am unteren Fensterrand – bei wenig Inhalt unten am Fenster, bei viel Inhalt beim Scrollen sichtbar. Kompakt in einer Zeile (12,5 px), unter 620 px ohne rechte Kurzinfo.
- Meldungen (Toasts) sitzen über der Fußzeile (64 px vom unteren Rand).

**Behoben**
- Ein Gerät, das einen Stand vom Server übernommen hatte, schickte ihn nach dem Neuladen unverändert noch einmal – das andere Gerät meldete dann beim nächsten Speichern einen Konflikt.
- Ein neues Gerät mit Datenquelle C oder B fragt nicht mehr fälschlich „Neuerer Stand am Server/im Ordner“.
- Datenquelle B: storage ist unter 02 Zentral immer wählbar, auch wenn die Prüfung am Server gerade nicht klappt, und springt nach „Übernehmen“ nicht mehr auf datenbank zurück.
- Datenquelle A (Ordner ist die Datenbank): Ändert ein anderes Gerät nur Einstellungen (z. B. Hell/Dunkel), fragt LV.ritl nicht mehr fälschlich „Neuerer Stand im Ordner“. Für den Ordner zählen nur noch die Arbeitsdaten; die Einstellungen gleicht der Server ab.
- Hat nur dieses Gerät eine Einstellung geändert und liegt im Ordner inzwischen ein neuerer Stand, lädt LV.ritl ihn ohne Abfrage, statt „Neuerer Stand im Ordner“ zu fragen.
- Gibt es gleichzeitig eine Abfrage für den Ordner und eine für den Server, kommen sie nacheinander – die zweite überschreibt die erste nicht mehr.
- „Ordner verknüpfen“ in „Backup einrichten“: Der Abgleich startet erst mit „Übernehmen“, die Abfrage schiebt sich nicht mehr über das offene Fenster.
- Lässt sich die Ordner-Verknüpfung im Browser nicht speichern, bleibt LV.ritl nicht mehr hängen.

## V10.0.9 · 03.12.2026 · DEV
**Neu**
- **Reiter „Prüfen“ – Vorfilter Befestigung und Brandschutz (Idee I-009, Schritt ①):** Im geöffneten LV (Ausschreibungs-LV, Vorlage oder Bieterangebot) findet der neue Reiter alle Positionen, die mit **Befestigung** oder **Brandschutz** zu tun haben. Gefunden wird über die Leistungsgruppen der LB-HT (z. B. LG 55 Brandschutzklappen, ULG 83.10–83.13 Feuerschutz/Abschottungen, ULG 09.30 Tragprofile, ULG 54.10 Befestigungen) und über Stichworte im Kurz- und Langtext (z. B. Dübel, Anker, Montageschiene, Abhängung, Rohrschelle, Abschottung, Manschette, EI 90). Groß-/Kleinschreibung ist egal, ein Teilwort reicht („Dübel“ findet „Spreizdübel“).
- **Trefferliste** mit Positionsnummer, Kurztext, Bereich (Befestigung/Brandschutz) und **Grund** (welche LG/ULG, welches Stichwort in Kurz- oder Langtext). Suche, Filter nach Bereich und Grund, **Zur Position** springt zur Position (in Positionen bzw. im Angebot) und hebt sie kurz hervor. Die Zahl der Treffer steht am Reiter.
- **Stichwortliste bearbeitbar:** Einträge (Stichwort, LG oder ULG je Bereich) hinzufügen und entfernen; vorbelegt mit sinnvollen Standardwerten, **Standard wiederherstellen** jederzeit möglich. Die Liste lässt sich als **JSON** oder **XLSX** speichern und wieder **importieren** – Vorbereitung für eine gemeinsame Liste im Team-Ordner.
- **Export:** „Treffer Befestigung/Brandschutz“ und „Stichwortliste“ als XLSX/PPTX direkt am Bereich und im Gesamt-Export (Gruppe PRÜFEN).
- Alles läuft lokal im Browser – keine KI, kein Server, keine Produktvorschläge (folgen in einem späteren Schritt). Vorhandene LVs und Daten bleiben unverändert; eine geänderte Stichwortliste ist im Backup enthalten.

## V10.0.8 · 27.11.2026 · DEV
**Neu**
- **Export XLSX/PPTX (Regel S-27, Rollout R-23, Baustein ritl-export 1.0.1):** Knopf **Export** im Kopf öffnet den Export-Dialog mit Auswahl (Gruppe, Alle, Keine) und erzeugt eine Excel-Datei (ein Blatt je Tabelle) bzw. eine PowerPoint-Datei im RIEMER-Folienlayout. Enthalten: PROJEKTE (Projekte), VORLAGEN (Vorlagenordner, Positionsvorlagen), POSITIONEN (Positionen, Materiallisten), PREISE (aktive Preisliste), ANGEBOT (Angebot mit EP/GP, Angebotssummen). Dazu je Bereich kleine Knöpfe **XLSX/PPTX** (Kopf „Alle Projekte“/„Alle Vorlagenordner“, Werkzeugzeile in Positionen, Preise und Angebot). Das bisherige **„XLS Angebot“** bleibt unverändert und lässt sich im Dialog zusätzlich mitwählen (eigene Datei). Die Auswahl im Dialog wird mit den Einstellungen im Backup gesichert.

**Geändert**
- **Dialoge mit Enter und Esc (Regel S-25, Rollout R-21):** Enter löst in jedem Dialog den Hauptknopf aus (Speichern, Importieren, Einfügen, OK …), Esc bricht ohne Änderung ab. Im mehrzeiligen Textfeld bleibt Enter ein Zeilenumbruch (Strg+Enter speichert), Enter auf Checkboxen und Auswahllisten löst nichts aus, gehaltenes Enter speichert nur einmal. Info-Dialoge (Anleitung) schließen mit Enter. Beim Öffnen steht der Fokus im Dialog (bei Positionsvorlagen im Stichwort), nach dem Schließen wieder dort, wo er vorher war.
- **Menüband und Reiterleiste kompakt (Regel S-26, Rollout R-22):** Das Menüband in PROJEKTE, VORLAGEN und im Projekt ist jetzt eine Zeile (≈45 statt 118 px) mit Symbol und Text nebeneinander; die Gruppennamen stehen als Hinweis beim Darüberfahren. Passt es nicht in die Breite, lässt es sich seitlich wischen – ohne Bildlaufleiste, eine weiche Kante zeigt weitere Knöpfe. Die Reiterleiste ist ebenfalls 45 px hoch, am Handy ohne Bildlaufleiste, Knöpfe mindestens 40 px.
- **Bereichsfarben (Regel S-28, Rollout R-24):** Boxen und Kennzahl-Kacheln zeigen ihre Funktion mit einer Bereichsfarbe (hell und dunkel). Zuordnung:
  - Zone a (Blau): Übersicht und Navigation – Alle Projekte, Alle Vorlagenordner, Projekt-/Ordnerinhalt, Kennzahl-Kacheln (Positionen, Export)
  - Zone b (Laubgrün): LV bearbeiten – LV-Kenndaten, LV-Ersteller/Planer, Auftraggeber, Bieter-Daten, Bieter, Positionsvorlagen
  - Zone c (Bernstein): Preise und Kalkulation – Preisliste importieren, Globale Kalkulationsparameter
  - Zone d (Violett): interne/globale Angaben und Bibliothek – Angebot Ersteller (global), Intern (projektspezifisch), Leistungsbeschreibungen
- Bausteine aktualisiert: **RITL-UI 1.7** (Seite hinter offenen Dialogen gesperrt) und **ritl-bk 2.14**.

## V10.0.7 · 25.11.2026 · DEV
**Geändert**
- **Tool-Typ „Datenbank“ (Regel S-23, Rollout R-19):** Das Tool ist als Typ Datenbank gekennzeichnet – Daten bleiben wie bisher im Tool, keine Projektdateien.
- Backup-Baustein auf **ritl-bk 2.12** aktualisiert (Verhalten unverändert).

## V10.0.6 · 25.11.2026 · DEV
**Geändert**
- **Scrollen (R-15):** Der Kopf (Header) läuft beim Scrollen aus dem Bild, die Reiterleiste bleibt oben stehen. Das Mausrad über der Reiterleiste schiebt nur die Leiste seitlich und scrollt nicht mehr die Seite; innere Scrollbereiche und Dialoge geben das Scrollen nicht an die Seite weiter.

## V10.0.5 · 22.11.2026 · DEV
**Geändert**
- **Backup intern vereinfacht** (Optionen des Bausteins ritl-bk statt eigener Umwege): Der Abgleich mit Server bzw. Ordner und das zentrale Sichern starten erst, wenn LV.ritl seine Daten geladen hat; nach dem Übernehmen eines Stands lädt LV.ritl neu, sobald alles (auch die Dateien vom Server) übernommen ist. „04 Dateiablage“ im Fenster „Backup“ sieht aus und funktioniert wie bisher.
- **Auf-/Zuklappen gilt nicht mehr als Änderung:** Es entsteht dadurch kein neuer Stand am Server, im Ordner oder in der Historie. Der Zustand wird mit der nächsten echten Änderung mitgesichert.

**Behoben**
- Ein Gerät, das einen Stand vom Server übernommen hatte, schickte ihn nach dem Neuladen unverändert noch einmal – das andere Gerät meldete dann beim nächsten Speichern einen Konflikt.

## V10.0.4 · 22.11.2026 · DEV
**Neu**
- **Teilen-Blatt beim Speichern am Handy und Tablet:** Exporte und „Backup speichern“ öffnen am Touchscreen das Teilen-Blatt („In Dateien sichern“, AirDrop, Mail) – in der Home-Bildschirm-App zeigte iOS Downloads bisher nur als Vorschau. Am Computer bleibt es beim normalen Download; lässt der Browser das Teilen nicht zu, wird ebenfalls normal geladen.

## V10.0.3 · 22.11.2026 · DEV
**Neu**
- **Eigenes App-Symbol für den Home-Bildschirm:** In Safari „Teilen → Zum Home-Bildschirm“ legt LV.ritl jetzt mit eigenem Symbol und Namen ab (vorher ein Bildschirmfoto der Seite). Gilt für die Anmeldeseite und das Tool.

## V10.0.2 · 22.11.2026 · DEV
**Geändert**
- **Am Handy und Tablet:** Eingabefelder in 16 px – iOS zoomt beim Antippen nicht mehr hinein.
- Fenster erscheinen am Handy als Blatt von unten über die volle Breite; die Seite dahinter scrollt nicht mit.
- Platz für Notch und Home-Leiste (Safe-Area); Knöpfe reagieren ohne Verzögerung auf Tippen.

## V10.0.1 · 20.11.2026 · DEV
**Geändert**
- Backup: alle Datenquellen gleichzeitig aktiv, jede in ihrer Stufe (ritl-bk 2.7)

## V10.0 · 19.11.2026 · DEV
**Neu**
- **Einheitliches Backup (ritl-bk 2.0, S-17):** Das Backup kommt jetzt aus dem gemeinsamen Baustein aller RIEMER Tools. Fenster und Abläufe bleiben wie gewohnt, „04 Dateiablage“ bleibt im Fenster „Backup“.
- **Neue Begriffe:** Datenquelle **A · Lokal**, **B · Ordner**, **C · Server** und Stufe **1 · settings**, **2 · datenbank**, **3 · storage** (kurz z. B. C3).
- **„Backup einrichten“:** zeigt oben, was die Lizenz höchstens erlaubt (z. B. „Lizenz: höchstens C3“) und das Kontingent. Du wählst Datenquelle und Stufe darunter; was über der Lizenz liegt, ist gesperrt („· durch die Lizenz begrenzt“). Die Wahl gilt für LV.ritl auf allen Geräten; „Vorgabe der Lizenz verwenden“ setzt sie zurück.
- **Datenquelle wechseln** mit Rückfrage – der Stand wird dabei übernommen (in den Ordner geschrieben bzw. mit dem Server abgeglichen).
- **Fenster „Backup“ › 03 Zentral:** Stände der Historie lassen sich mit 🗑 löschen; darunter steht die Belegung „x von y MB“.
- Ein neues Gerät ohne eigene Daten übernimmt den Stand vom Server bzw. aus dem Ordner ohne Rückfrage und lädt neu.

**Geändert**
- **Leistungsbeschreibungen gehören jetzt zur Stufe 3 · storage:** Stufe 2 · datenbank enthält Projekte, LVs, Angebote, Vorlagen und Preislisten; die geladenen Leistungsbeschreibungen kommen mit Stufe 3 in die Backup-Datei (lokal und im Ordner). Am Server liegen wie bisher keine LB-Daten – bei C3 gehen die ONLB-Originale über die Dateiablage auf alle Geräte.
- Mit Lizenz gilt die Vorgabe sofort, ohne dass sich „Backup einrichten“ öffnet (nur bei B ohne verknüpften Ordner).
- C · Server mit Stufe 1 gleicht nur die Einstellungen (Hell/Dunkel, auf-/zugeklappte Bereiche) über den Server ab; die Daten bleiben im Browser.
- Nach dem Übernehmen eines Stands vom Server oder aus dem Ordner lädt LV.ritl erst neu, wenn auch alle Dateien geladen sind. Ältere Backups mit Leistungsbeschreibungen lassen sich weiter vollständig wiederherstellen.

**Behoben**
- Ein neues Gerät mit Datenquelle C oder B fragt nicht mehr fälschlich „Neuerer Stand am Server/im Ordner“.

## V9.9 · 19.11.2026 · DEV
**Neu**
- **Backup-Stufe je Lizenz (S-16):** Die Stufe (settings, datenbank oder storage) legt der Anbieter im Lizenz-Admin fest. Sie gilt in allen RIEMER Tools und auf allen Geräten – das Backup muss nicht mehr auf jedem Gerät einzeln eingerichtet werden.
  - Lokal (01) gilt die Stufe der Lizenz (bei A mindestens datenbank). Zentral (02): bei B die Stufe der Lizenz (mindestens datenbank), bei A settings, ohne Server-Freigabe höchstens datenbank.
  - Zentrales Sichern ist mit Lizenz immer eingeschaltet. Nur „Lokal in den Ordner sichern“ bleibt je Gerät, weil der Ordner auf jedem Gerät verknüpft werden muss.
- „Backup einrichten“ öffnet sich mit Lizenz nicht mehr von selbst (nur bei A, solange kein Ordner verknüpft ist) und zeigt oben die Stufe der Lizenz; die Auswahl ist gesperrt.

**Geändert**
- Von der Lizenz festgelegte Häkchen und Stufen (auch bei Datenquelle A und B) tragen den Hinweis „durch die Lizenz festgelegt“ – die Sperre ist gewollt.
- Gesperrte storage-Zeile unter 02 Zentral: „nur mit ‚Server ist die Datenquelle‘ (Freigabe im Admin)“ statt „zentral folgt später“.
- In der Admin-Vorschau steht „Admin-Vorschau – zentrale Funktionen hier nicht verfügbar“ statt einer stillen Sperre.
- Ohne Server-Freigabe heißt der Hinweis bei „Server ist die Datenquelle“ jetzt „Freigabe im Admin (Datenquelle ‚Server‘)“.

**Behoben**
- Datenquelle B: storage ist unter 02 Zentral immer wählbar, auch wenn die Prüfung am Server gerade nicht klappt, und springt nach „Übernehmen“ nicht mehr auf datenbank zurück.

## V9.8 · 19.11.2026 · DEV
**Behoben**
- Datenquelle A (Ordner ist die Datenbank): Ändert ein anderes Gerät nur Einstellungen (z. B. Hell/Dunkel), fragt LV.ritl nicht mehr fälschlich „Neuerer Stand im Ordner“. Für den Ordner zählen nur noch die Arbeitsdaten; die Einstellungen gleicht der Server ab.
- Hat nur dieses Gerät eine Einstellung geändert und liegt im Ordner inzwischen ein neuerer Stand, lädt LV.ritl ihn ohne Abfrage, statt „Neuerer Stand im Ordner“ zu fragen.
- Gibt es gleichzeitig eine Abfrage für den Ordner und eine für den Server, kommen sie nacheinander – die zweite überschreibt die erste nicht mehr.
- „Ordner verknüpfen“ in „Backup einrichten“: Der Abgleich startet erst mit „Übernehmen“, die Abfrage schiebt sich nicht mehr über das offene Fenster.
- Lässt sich die Ordner-Verknüpfung im Browser nicht speichern, bleibt LV.ritl nicht mehr hängen.

## V9.7 · 19.11.2026 · DEV
**Neu**
- **Server als Datenquelle (RITL-Sync):** In „Backup einrichten“ › 02 Zentral lässt sich „Server ist die Datenquelle“ einschalten (Stufe `settings`, `datenbank` oder `storage`). LV.ritl lädt dann beim Start den Serverstand und schreibt jede Änderung nach wenigen Sekunden zurück – so arbeiten mehrere Geräte mit demselben Stand. Wie beim zentralen Backup bleiben die Leistungsbeschreibungen dabei lokal.
- Jeder Stand am Server hat eine Nummer. Hat ein anderes Gerät inzwischen gespeichert und gibt es auch hier Änderungen, fragt das Tool: „Serverstand übernehmen“ oder „Meinen Stand behalten“. Neuere Stände anderer Geräte werden beim Zurückkehren ins Fenster und jede Minute erkannt und ohne eigene Änderungen automatisch geladen; LV.ritl lädt danach kurz neu.
- **storage über den Server:** Mit „Server ist die Datenquelle“ werden hochgeladene Dateien (Dateiablage) einzeln am Server abgelegt und auf allen Geräten abgeglichen – zusammen höchstens 50 MB je Lizenz.
- **Datenquelle je Lizenz (Admin):** Welche Variante gilt, legt der Anbieter im Lizenz-Admin fest.
  - **A · Ordner ist die Datenbank (Datenhoheit):** Die Datei `Backup_LV-ritl.json` im verknüpften OneDrive-/SharePoint-Ordner ist der aktuelle Stand. LV.ritl lädt sie beim Start, schreibt jede Änderung nach wenigen Sekunden zurück und erkennt Änderungen anderer Geräte (beim Zurückkehren ins Fenster und alle 20 s). Bei gleichzeitigen Änderungen fragt das Tool „Stand im Ordner übernehmen“ oder „Meinen Stand behalten“; Konfliktkopien von OneDrive werden angezeigt. Am Server liegen nur die Einstellungen (settings) samt Ordnername.
  - **B · Server ist die Datenbank:** „Server ist die Datenquelle“ ist automatisch eingeschaltet (Stufe datenbank oder storage) – auf allen Geräten und in jedem Browser.
- „Backup einrichten“ zeigt die Variante der Lizenz und sperrt die Auswahl, die dazu nicht passt.

**Geändert**
- „Server ist die Datenquelle“ ist nur wählbar, wenn die Lizenz im Admin dafür freigegeben ist; sonst ist das Häkchen gesperrt mit Hinweis.
- Status im Backup-Dialog und am Backup-Symbol zeigt die Datenquelle mit Stand-Nummer. Ohne Netz wird gesammelt und beim Wiederverbinden abgeglichen; die 10-Tage-Historie läuft weiter.
- Auf- und zugeklappte Bereiche lösen keine Abfrage zwischen Geräten mehr aus.
- Variante A funktioniert nur in Chrome oder Edge am Computer. In Safari, Firefox und auf iPhone/iPad erklärt das Tool das im Backup-Dialog.

## V9.6 · 18.11.2026 · DEV
**Geändert**
- Fußzeile nach RIEMER-Webapp-Design (Regel 25): links „© <Jahr> Peter Riemer · toolbox@riemer.co · RIEMER Tools“ mit Link `mailto:toolbox@riemer.co` statt Link auf riemer.co; rechts „LV.ritl · #ritl_lv · ÖNORM A2063 · lokal im Browser“.
- Die Seite scrollt jetzt als Ganzes (Rahmen mindestens fensterhoch als Flex-Spalte); die Fußzeile steht mit `margin-top:auto` und `position:sticky; bottom:0` immer am unteren Fensterrand – bei wenig Inhalt unten am Fenster, bei viel Inhalt beim Scrollen sichtbar. Kompakt in einer Zeile (12,5 px), unter 620 px ohne rechte Kurzinfo.
- Meldungen (Toasts) sitzen über der Fußzeile (64 px vom unteren Rand).

## V9.5 · 18.11.2026 · DEV
**Neu**
- Menüband PROJEKTE/VORLAGEN: neuer Bereich **Externe Links** mit „A2063-Dateiprüfung“ – kostenfreie Prüfung von ONLV, ONRE und ONLB bei der W. Scheidl KG (öffnet in neuem Tab).
- Backup einrichten › Zentral: Auswahl **„kein Backup zentral erstellen“** wie in STAKE.ritl (statt Kontrollkästchen); settings und datenbank als weitere Stufen.

**Geändert**
- Menüband: OneDrive / SharePoint ist ein eigener Abschnitt mit Trennsteg wie Backup & Restore (nicht mehr bis zum rechten Rand gestreckt).

## V9.4 · 18.11.2026 · DEV
**Neu**
- Backup nach RIEMER-Standard: Header-Knopf „Backup“ mit Status-Symbol (Ordner = Lokal, Wolke = Server) und Dialog mit **01 Lokal** (eine Datei `Backup_LV-ritl.json`, wird überschrieben), **02 OneDrive & SharePoint** (verknüpfter Ordner, automatisch nach jeder Änderung), **03 Zentral** (RIEMER Toolbox, je Lizenz, Historie 10 Tage) und **04 Dateiablage**.
- Backup-Stufen **settings** (Hell/Dunkel, auf-/zugeklappte Bereiche), **datenbank** (zusätzlich alle Projekte, LVs, Angebote, Vorlagen, Preislisten, Leistungsbeschreibungen) und **storage** (zusätzlich alle hochgeladenen Dateien). storage ist unter Lokal immer wählbar, zentral gesperrt; zentral ohne Leistungsbeschreibungen.
- Modal „Backup einrichten“ beim ersten Laden: Lokal und Zentral je mit Stufe und zu erwartender komprimierter Größe.
- Dateiablage (RITLF, IndexedDB `lv_files`): jede hochgeladene Datei (ONLV, ONLB, XML, JSON-Pakete, Excel/CSV, Preislisten) wird als Original gespeichert – gleiche Datei wird ersetzt, Backups selbst nicht. Wiederherstellen ersetzt die Dateiablage („Enthält n Datei(en) …“).

**Geändert**
- Zentraler Header RITL-UI 1.3 (Offline-Kennzeichen, Ablauf-Hinweis).
- Backup je Bereich (PROJEKTE/VORLAGEN, Import-Assistent) bleibt unverändert.

## V9.3 · 17.11.2026 · DEV
**Geändert**
- Header über den zentralen Header RITL-UI: App-Bild 38 px, Eyebrow „LV nach ÖNORM A2063 · #ritl_lv“, `LV.ritl` mit Edition, DEV/BETA und Version · Datum; rechts Speichern (Chip), Anleitung, Hell/Dunkel, An-/Abmelden, Toolbox-Logo, „RIEMER Tools“.
- Footer sitzt immer am unteren Rand des Browserfensters; nur der Inhalt dazwischen scrollt.
- Farben nur noch über die Tokens der Farbkarte – die Farben je Lizenz (Corporate Design) greifen jetzt im ganzen Tool, auch in der XML-Vorschau, in den Tabellenköpfen und im App-Bild.
- Seitenränder 22 px wie in allen RIEMER Tools.

**Behoben**
- Farben je Lizenz wurden nicht angewendet: `</head>` in einem Text der Excel-Bibliothek lenkte die Einfügestelle des Lizenzservers um.

## V9.2 · 17.11.2026 · BETA
**Behoben**
- Das vom Lizenzserver eingefügte Skript (Toolbox-Logo, Abmelden) erschien als Text am Seitenende („İ“ in der Excel-Bibliothek verschob die Einfügestelle).
- Toolbox-Logo und DEV-Kennzeichen erscheinen in der Toolbox nur noch einmal.

## V9.1 · 13.11.2026
**Neu**
- RIEMER-Tools-Logo mit Link zur Toolbox vor dem Schriftzug „RIEMER Tools“.

## V9.0 · 12.11.2026
**Geändert**
- Kopfzeile nach RIEMER-Webapp-Design (Eyebrow mit Version und Datum, Editions-Kennzeichen), Schriften über `riemer-toolbox/fonts`.

## V8.9 · 12.11.2026
**Neu**
- Erste Version in der RIEMER Toolbox: Import-Assistent für JSON, ONLV und ONLB, Bereiche PROJEKTE/VORLAGEN mit Projekt- bzw. Vorlagen-Ansicht, Positionsvorlagen, Angebots-LV und Textfassung mit Preisen.
- Programmcode vorkompiliert (2,5 MB statt 5,3 MB, schnellerer Start).
