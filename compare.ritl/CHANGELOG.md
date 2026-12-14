# CHANGELOG – COMPARE.ritl (RIEMER Tools)

Produktvergleich Montagesysteme: Produktdatenbank je Kategorie mit Quelle und Stand je Kennwert · #ritl_compare
Neueste Version oben.

## V1.0.3 · 08.12.2026 · DEV
**Geändert**
- Toasts „… hinzugefügt“ und „… naheliegende Produkte je Hersteller und System“ laufen über die Übersetzung (Textmuster mit Platzhalter, Zahl/Name getrennt) – EN-Texte liegen als Vorschlag in `translations_en.sql`.
- Regeltext/Hilfe im VERGLEICH: Hinweis, dass Herstellerwerte meist ohne Eigengewicht gelten und die Abweichung Hersteller ↔ Nachrechnung deshalb systematisch ist.

## V1.0.2 · 04.12.2026 · DEV
**Neu** (Idee I-059, Schritt ②)
- **VERGLEICH.ritl:** Jeder Vergleich hat genau ein **Referenzprodukt** (Schienen oder Träger). Beim Wählen der Referenz schlägt das Tool je Hersteller und System das **naheliegendste** Produkt vor – nächste Punktlast bei 1 m aus der einheitlichen Nachrechnung, bei Gleichstand nächstes Wy (ist ein System nicht berechenbar: Herstellerwert 1 m bzw. Wy, steht am Produkt). Produkte **manuell hinzufügen/entfernen**; Filter Hersteller, System, Größe (Höhe).
- **Vergleich speichern/laden** als Satz mit Namen – in der Datenbank, damit lokal und im Backup.
- **Einheitliche Nachrechnung** für alle gleich: Einfeldträger L = 1 m und 2 m, Punktlast Feldmitte und Streckenlast (Gesamtlast) aus Wy, Iy, fy und Eigengewicht; Spannungsnachweis mit γG = 1,35, γQ = 1,5, γM0 = 1,0 (EN 1990, EN 1993-1-1/-1-3) und Durchbiegung ≤ L/200; maßgebender Nachweis (σ/f) je Wert. Fehlen Kennwerte: „nicht berechenbar“ mit Angabe, was fehlt (nie 0). Rechenregeln sichtbar in Box 04 und in der Anleitung.
- **Vergleichstabelle** Referenz gegen Vergleichsprodukte: je Kennwert absolut und Δ % (grün besser, rot schlechter, Gewicht/Maße neutral), Herstellerwerte mit Rechenregel daneben, **Abweichung Hersteller ↔ Nachrechnung** (> 10 % markiert), Querschnittswerte; ungeprüfte Werte gekennzeichnet. Export als XLSX/PPTX mit Rechenregel und Hinweis.
- **Balkendiagramme je Kennwert** (Punkt-/Streckenlast 1 m/2 m Nachrechnung, Punktlast 1 m Herstellerwert, Wy).
- Hinweis „Herstellerangaben, ohne Gewähr – kein statischer Nachweis“ im Modul, in der Tabelle und im Export.

## V1.0.1 · 04.12.2026 · DEV
**Neu**
- **Datei-Upload im Mindestformat** (XLSX oder CSV, eine Zeile je Produkt – Format der „Datenbank v3.0“): hersteller, kategorie, produktbezeichnung, artikelnummer, punktlast_1m, punktlast_2m, streckenlast_1m, streckenlast_2m, widerstandsmoment_wy1, link; weitere Spalten optional (Maße, Querschnittswerte, Werkstoff, Rechenregel, Rohrschellen-Werte). Produkte werden über Artikelnummer bzw. Hersteller + Bezeichnung zugeordnet; jeder Wert bekommt die Quelle „Datei-Upload …“ mit Zeilennummer. 0 und leere Zellen löschen nichts.
- **Abweichungen beim Upload:** Die Vorschau listet Werte, die von vorhandenen abweichen; wählbar „Werte aus Datei übernehmen“ oder „Vorhandene Werte behalten“. Gleiche Werte behalten ihre Fundstelle und ihren Prüfstatus.
- **Kategorie Träger** neben Montageschienen und Rohrschellen (gleiche Kennwerte wie Schienen); Kategorie ist Spalte im Upload (Schiene, Träger, Rohrschelle).
- **Link je Produkt** (Produktseite/Katalog) – in der Tabelle, im Bearbeiten-Fenster und im Export.
- Export und Vorlage im **Mindestformat** (Standard) oder im Vollformat (Quelle, Stand, geprüft je Wert); beide lassen sich wieder hochladen.
- **Startdaten aus der Datenbank v3.0 übernommen:** 117 Artikel (Hilti MT/MQ inkl. Längen- und OC-Varianten, Hilti MT-70…MT-100, Sikla MS 41, siMetrix PRO 46, siFramo TP F, Würth Varifix und W-IP, IPE 100–160), zusammengeführt mit den Handbuchwerten aus V1.0.0 – insgesamt 130 Produkte, alle ungeprüft.
- EN-Texte (200) eingespielt.

**Geändert**
- **Streckenlast** wird als **Gesamtlast auf der Stützweite in kN** geführt (wie Datenbank v3.0). Hilti MQ 2 m und siMetrix entsprechend umgestellt.
- Sikla-Schienen ohne Präfix „MS“ benannt (System „MS 41“), wie in der Datenbank v3.0.

## V1.0.0 · 03.12.2026 · DEV
**Neu** (Idee I-059, Schritt ①)
- Neues Tool COMPARE.ritl (Tool-Typ Datenbank, nach MUSTER.ritl): RITL-UI-Header, Backup ritl-bk (A Lokal · B Ordner · C Server), Export ritl-export, Hell/Dunkel, DE/EN, Home-Bildschirm-App.
- **PRODUKTE.ritl:** Produktdatenbank je Kategorie – **Montageschienen** (Artikel-Nr., b, h, Blechdicke, Werkstoff/Korrosionsschutz, kg/m, A, Iy, Wy, Wz, fy, Herstellerlasten Punktlast in Feldmitte und Streckenlast bei 1 m und 2 m mit Rechenregel) und **Rohrschellen vorbereitet** (Ø min/max, Anschlussgewinde, zul. Last Zug/quer, Schallschutz und Brandschutz geprüft ja/nein als Pflicht, Prüfwert und Nachweis optional). Filter Hersteller, System, Suche; Kennzahlen Produkte, Werte erfasst, ungeprüft, ohne Quelle.
- Je Kennwert **Wert, Quelle, Stelle (Seite/Tabelle), Stand, geprüft, Vermerk**; „Quelle für leere Felder“ setzt eine Quelle auf einmal. Produkt anlegen, bearbeiten, duplizieren, löschen.
- **PRÜFEN.ritl:** ungeprüfte Werte, Werte ohne Quelle und fehlende Werte je Kategorie/Hersteller; Wert mit „geprüft“ bestätigen.
- **QUELLEN.ritl:** Kataloge, Handbücher, Datenblätter mit Link bzw. Dokument, Stand und Status („vorhanden“ / „Dokument fehlt“).
- **XLSX-Import und -Export im gleichen Format** (Blätter Produkte, Werte, Quellen; Felder zur Info): alle oder gefilterte Produkte exportieren, in Excel ergänzen, wieder importieren – mit Vorschau (neu/geändert, Hinweise je Zeile); leere Zellen löschen nichts, geänderte Werte gelten wieder als ungeprüft. Vorlage XLSX.
- **Startdatensatz Montageschienen (46 Profile), alle Werte ungeprüft, je Wert mit Quelle und Seite:**
  - Hilti **MQ** (11 Profile) aus dem Technischen Handbuch der Installationstechnik (Stand 04/2024): Bestelldaten, Querschnittswerte, max. Belastung bei Einzel- und Gleichlast bei 1 m und 2 m.
  - Hilti **MT** (14 Profile) aus dem Technischen Handbuch MT-System (Stand 09/2026): Bestelldaten, Querschnittswerte, max. Last bei Einzellast. Streckenlast bleibt leer – Hilti gibt dort nur die max. Spannweite je Last an.
  - Sikla **siMetrix PRO 46 / PRO 46-P** aus der Anwenderrichtlinie (10/2024): Punkt- und Streckenlast bei 1 m und 2 m nach Eurocode 3.
  - Sikla **MS 41** (18 Einzel- und Doppelschienen) mit Sortiment und Bemaßung aus dem Katalog Montagetechnik (04/2023); Kennwerte aus dem e-Katalog folgen (dort nicht erreichbar).
  - Sikla **siFramo TP F 80/30** mit Querschnittswerten aus dem Katalog Montagetechnik.
  - Quellen auch für die Brandschutz-ETAs von Hilti (MQ & Schellen, MT & Schellen) angelegt – für Rohrschellen später.
- Bereichsfarben: a Produkte/Übersicht · b Produktdaten XLSX · c Prüfen · d Quellen.
