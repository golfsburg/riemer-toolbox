# CHANGELOG – IPC.ritl (RIEMER Tools)

IPC-Report auswerten: Kategorien, Kategorie-Δ je Kunde, Cross-Selling-Lücken und Kunden-Steckbrief · #ritl_ipc
Neueste Version oben.

## V0.1.6 · 08.12.2026 · DEV
**Behoben**
- Kategorienliste: Gehört eine Disc-Group-Kategorie mehreren Report-Gruppen (z. B. „MT Profile & Komponenten“ ← „MT Medium“ und „MT Heavy“), werden jetzt alle angezeigt, nicht nur die erste.
- Import-Protokoll: Eine über Alias (MT Medium/Heavy) belegte Kategorie gilt als belegt und wird nicht mehr als „ähnlich“ zu einer anderen Report-Gruppe vorgeschlagen.
- V0.1.4 enthielt versehentlich ritl-bk 2.14 – ab V0.1.5 wieder 2.15.

**Geändert (Entwicklung)**
- Build-Skript: Ergebnisdatei wird robust übernommen (genau eine Datei, sonst klarer Fehler) und baut nur noch gegen den Stand von `origin/main` des öffentlichen Repos (ritl-ui, ritl-bk, ritl-export), sonst Abbruch – damit kein veralteter Baustein mehr in eine Fassung gelangt.

## V0.1.5 · 06.12.2026 · DEV
**Geändert**
- Import: Die Report-Gruppen „MT Medium“ und „MT Heavy“ werden der Kategorie „MT Profile & Komponenten“ aus „IPC-Disc-Groups“ zugeordnet (Untergruppen davon, ohne eigene Discount-Group-Codes) und erscheinen nicht mehr als „ohne Treffer“; in der Kategorienliste gilt „MT Profile & Komponenten“ als im Report enthalten.

## V0.1.4 · 06.12.2026 · DEV
**Geändert**
- Import-Protokoll: Report-Gruppen ohne Treffer in „IPC-Disc-Groups“ werden jetzt mit Namen in der Warnung genannt und mit dem ähnlichsten, noch nicht zugeordneten Disc-Group-Eintrag als Hinweis („ähnlich: …“) angezeigt – nur Hinweis, nichts wird automatisch zugeordnet.
- Ursache der Lücken im Beispielreport geklärt: kein Erkennungsfehler, sondern Namensunterschiede zwischen den Blättern (z. B. „MM Schienen“ im Report vs. „MM Schellen“ in IPC-Disc-Groups; „MT Medium/Heavy“ im Report vs. „MT Profile & Komponenten“; „DX Verbrauchsmaterial“ fehlt im SHK-Block).

## V0.1.3 · 06.12.2026 · DEV
**Behoben**
- Backup bei Datenquelle „lokal“ und „Ordner“ behält die Lizenz-Stufe (datenbank/storage); nur Server/zentral ist auf Einstellungen begrenzt (ritl-bk 2.15 nachgebessert).
- „Backup einrichten“ sperrt am Server datenbank/storage mit dem Hinweis „Kundendaten bleiben lokal“.

## V0.1.2 · 06.12.2026 · DEV
**Geändert**
- **Kundendaten nie ins zentrale Backup:** Das Backup-Adapter-Objekt begrenzt die zentrale Stufe (Server / zentrales Backup) fest auf Stufe 1 · settings (`zentralMax:'settings'`, ritl-bk 2.15). Datenstände (Stufe 2) und Original-Reports (Stufe 3) gehen nur noch lokal bzw. in den Ordner der Firma – egal, was Lizenz oder Servermodus erlauben. Anleitung und Backup-Texte entsprechend angepasst.
- Δ € / Δ % je Kategorie (Baum, Steckbrief, Gesamt-Export, Power-Tabelle) rechnen jetzt mit geprüften Zahlen: fehlende oder ungültige Werte zählen als 0, es erscheint nie `NaN` oder `Infinity`.

**Unverändert**
- Import, Datenstände, Filter, KPI, Lücken, Power-Tabelle und Export wie V0.1.1.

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
