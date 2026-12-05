# CHANGELOG – IPC.ritl (RIEMER Tools)

IPC-Report auswerten: Kategorien, Kategorie-Δ je Kunde, Cross-Selling-Lücken und Kunden-Steckbrief · #ritl_ipc
Neueste Version oben.

## V0.1.1 · 05.12.2026 · DEV
Erste Fassung (Idee I-061, Auftrag A-152, Schnitt ①). Grundgerüst aus JFC.ritl: Header, Filterleiste, Bereiche, Backup, Export.

**Neu**
- **Import IPC-Report (XLSX):** Kopfzeile wird automatisch gefunden (Zeile mit „KD“ und „Name“), die Spaltengruppen darüber werden den Kategorien aus dem Blatt „IPC-Disc-Groups“ zugeordnet – auch gekürzte Namen wie „MQ, Schienen & Kompo“. Leerwerte „ “ und „#“ gelten als leer, „93.859,00 EUR“ als Zahl. Leere Gruppen werden ignoriert.
- **Kontrollsummen:** Die Zeile „Hilfsspalten“ über dem Kopf wird mit der Summe der Daten verglichen; Abweichungen erscheinen als Warnung beim Datenstand.
- **Datenstände:** Segment + Monat (aus dem Dateinamen bzw. dem Datum im Kopf). Mehrere Monate und Segmente nebeneinander; gleicher Datenstand wird ersetzt. Fenster „Daten & Import“ mit den Reitern Datenstände, Kategorien & Discount Groups und Import-Erkennung (jede Spalte mit ihrer Einordnung).
- **Filter:** Segment, Datenstand, Kategorie, VL, VB, Branche, POT, Loyalty, FOCUS und Suche – alle Bereiche und Exporte folgen.
- **01 KPI:** NVU, Segment und gewählte Kategorie YTD gegen YTD Vorjahr, Kunden mit Rückgang, Ausschöpfung POT €, FOCUS-Kunden, Anzahl Lücken; Vormonat, sobald es einen früheren Datenstand gibt.
- **02 Kategorien:** Baum YTD Vorjahr → YTD aktuelles Jahr mit Δ €, Δ % und Käufern; Klick setzt die Kategorie. Dazu **Gewinner & Verlierer** je Kunde in der gewählten Kategorie.
- **03 Cross-Selling-Lücken:** Kunde × Unterkategorie mit Umsatz YTD; Lücke = kauft weder im YTD noch im Vorjahr, obwohl die POT-Klasse passt (A/B, einstellbar) und genug Nachbarkategorien gekauft werden. Export als Matrix und als Liste für die Besuchsplanung.
- **04 Power-Tabelle:** sortierbar, Filter je Spalte (Text bzw. „>1000“, „<0“, „5000-20000“), Spalten wählbar, Kategorie-Spalten folgen der gewählten Kategorie.
- **Kunden-Steckbrief:** Stammdaten, alle Kennzahlen des Reports, alle Kategorien mit Lücken, Verlauf über die Datenstände; blättern mit ‹ ›.
- **Export** XLSX/PPTX je Bereich und gesamt (ritl-export), **Backup** `Backup_IPC-ritl.json` (ritl-bk, Stufe 2 = Datenstände, Stufe 3 + Original-Reports).
- **Kundendaten nur lokal:** im Browser bzw. in der Backup-Datei. Ohne eigene Daten zeigt das Tool erfundene Beispieldaten.
