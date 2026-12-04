# CHANGELOG – COMPARE.ritl (RIEMER Tools)

Produktvergleich Montagesysteme: Produktdatenbank je Kategorie mit Quelle und Stand je Kennwert · #ritl_compare
Neueste Version oben.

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
