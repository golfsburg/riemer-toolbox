# CHANGELOG – SCORE.ritl (fcpf-ergebnisse)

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
