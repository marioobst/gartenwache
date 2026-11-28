# Veröffentlichungsprotokoll

## 1.0.0 · 27. November 2026

### Inhalt

- Drei eigenständige Gärten mit jeweils acht Bauplätzen und zehn Wellen.
- Vier Pflanzenarten, drei Ausbaustufen, fünf Besuchertypen und drei Schwierigkeiten.
- Touch-, Maus- und Tastaturbedienung; Pause, 2×-Tempo und lokale Klanggestaltung.
- Freiwilliges Speichern von Auszeichnungen auf dem Gerät.
- Impressum, Datenschutz, Mario & Aik und Quellen.
- Sechs neue KI-Illustrationen inklusive Social-Cover und nachvollziehbare Quellenangaben.

### Lokale Prüfung

- Zehn automatisierte Tests für Wirtschaft, Wege, Pause, Spielende, Trefferlogik, Schwierigkeit, vollständige Kampagnen und Browser-Speicherung bestanden.
- Eine gemischte Strategie konnte alle drei Gärten auf Ausgewogen abschließen; dies ist ein automatisierter Balance-Test und kein Beleg dafür, dass jede Strategie gewinnt.
- Im integrierten Browser bei 390 × 844 CSS-Pixeln geprüft: Bauplätze, Pflanzenwahl, Verbesserung, sichtbarer Wellenstart und kein horizontaler Seitenüberlauf.
- Erste Welle im Browser mit zwei Sonnenblumen abgeschlossen; Gartenglück 20, Sonnenlicht 151.
- Teilen pausiert die Welle; Link kopieren erzeugt eine Erfolgsmeldung und verwendet die öffentliche Canonical-Adresse.
- Freiwilliges Merken bleibt nach Neuladen aktiv; der Löschknopf entfernt den Eintrag und nach Neuladen ist die Option aus.
- Mario-&-Aik-Seite, Bilddarstellung und die sauberen lokalen Seitenadressen geprüft.

### Öffentliche Veröffentlichung und Prüfung

- Öffentliches Repository: https://github.com/marioobst/gartenwache. Die Dateien wurden über die bereits autorisierte GitHub-Browseroberfläche übertragen, weil dem lokalen Git keine Anmeldung für Schreibzugriffe zur Verfügung stand.
- Der zurückgelesene erste vollständige GitHub-Stand `0f3ff53` stimmte Datei für Datei mit der lokal geprüften Fassung überein. Nachfolgende Änderungen sind in der Commit-Historie dokumentiert.
- GitHub Actions hat die Spieltests und das vollständige Veröffentlichungspaket erfolgreich geprüft.
- Cloudflare Workers ist mit dem Repository verbunden. Produktionsbranch `main`, Projektwurzel `/`, Build `npm run build`, Deployment `npx wrangler deploy`.
- Erste öffentliche Bereitstellung über Build `4da22d56-53b3-4adf-a4f7-73c12e650851`, Workers-Version `b8f5937a`. Spätere automatische Builds und ihre Versionen stehen im Cloudflare-Verlauf.
- Bestätigte öffentliche Adresse: https://gartenwache.marioobst.workers.dev/.
- Öffentlich geprüft: Spielstart, Bauen, erste Welle, Pflanzenverbesserung, mobile Haupttaste als Start/Pause/Fortsetzen, Unterseiten und deren Canonical-/OpenGraph-Angaben. Die Quellen-Seite teilt ihre eigene öffentliche Adresse.
- Responsive Darstellung bei 320 und 390 CSS-Pixeln Breite ohne horizontalen Überlauf geprüft. Bei 390 × 844 waren sämtliche Bauplätze 44 × 44 CSS-Pixel groß. Desktop zusätzlich bei 1280 × 900 geprüft.
- Echte Live-Screenshots: [Desktop](screenshot-desktop.jpg), [Handy](screenshot-mobile.jpg). Die Handy-Haupttaste bleibt sichtbar und bedienbar, während das Pflanzenteam unter dem Spielfeld durch Scrollen erreicht wird.
- Weiterer Balance-Check: Alle drei Gärten wurden auf Gemütlich durchsimuliert. Auch Mondlicht auf Knifflig ist mit anderer früher Pflanzenplatzierung gewinnbar; eine ungünstige Frühaufstellung verlor schon in Welle 4. Die Wahl der Bauplätze hat damit eine messbare Auswirkung.

### Grenzen der Prüfung

Ein echtes Android- oder iOS-Gerät wurde nicht verwendet; die mobile Prüfung erfolgte über die Browser-Viewport-Einstellung. Das native Geräte-Teilen-Menü hängt von Browser und Betriebssystem ab; seine Erfolg-, Abbruch- und Fehlerpfade sind zusätzlich je Plattform manuell zu prüfen. Eine vollständig nichtvisuelle Bedienbarkeit wird nicht behauptet.

Ein separater technischer HTTP-Abruf außerhalb des Browsers erhielt HTTP 403. Die Website wurde deshalb über den vorgesehenen integrierten Browser geprüft; Sicherheitsfunktionen des Hostings wurden für diesen Abruf nicht abgeschwächt. Die Sicherheitsheader und CSP-Hashes sind im Veröffentlichungspaket automatisiert geprüft. Es wird kein erfolgreicher externer Header-Abruf behauptet.

## Spieleübersicht und gemeinsamer Footer

27. November 2026: Verlinkung von [obst.party](https://obst.party/) aus der Hauptnavigation, zusätzlich ein auf dem Handy sichtbarer Rückweg. Identischer verspielter Footer wie in der Spieleübersicht auf allen sechs HTML-Seiten, einschließlich Fehlerseite. `npm run check` nach der Änderung erfolgreich. Browserprüfung bei 390 Pixeln: kein horizontaler Überlauf und Bauplätze weiterhin 44 Pixel. Keine Änderung an Spielregeln oder Fortschrittsspeicherung. Quelle für die Übersicht: [marioobst/obst-party](https://github.com/marioobst/obst-party).

## Spielnamen und fünftes Spiel – 28. November 2026

Gemeinsamer Footer mit Obstgartenwache, Obst-Fusion, Obst-Rallye, Obstfangen! und OBST ’n PLOPP. Neue öffentliche Pfade werden vom obst-party-Worker bereitgestellt; bisherige Pfade leiten mit HTTP 308 weiter. Bestehende Spielregeln und Speicherkennungen bleiben unverändert. Tests und Veröffentlichungspaket wurden lokal mit npm run check geprüft. Neue Titelmotive sind separat samt Bildprompts dokumentiert.

### Korrektur der alten Vorschau-Build-Einstellung

Beim Namens-Pull-Request waren die beiden GitHub-Actions-Prüfungen erfolgreich. Die bestehende Cloudflare-Verbindung führte zusätzlich noch Branch-Vorschau-Builds aus. Deren Befehl `npx wrangler preview` scheiterte mit „Your Wrangler configuration is missing a previews block“. Der Spiel-Build selbst war erfolgreich. Es wurde bewusst kein Vorschau-Block ergänzt: Die Vorgabe lautet, keine öffentlichen Worker- oder Versionsvorschauen bereitzustellen.

Am 28. November 2026 wurden **Builds für Vorschau-Zweige** im bestehenden Cloudflare-Worker-Dashboard ausgeschaltet und nach Neuladen als ausgeschaltet geprüft. Produktionsbranch bleibt `main`, Build-Befehl ist jetzt `npm test && npm run check`, Deployment `npx wrangler@4.169.0 deploy`, Stammverzeichnis `/`. Das vorhandene Build-Token wurde weiterverwendet; keine Zugangsdaten oder neuen Berechtigungen wurden erzeugt. Historische fehlgeschlagene Vorschau-Läufe bleiben zur Nachvollziehbarkeit bestehen. Die Änderung wird mit diesem Dokumentations-Commit erneut geprüft, bevor der Pull Request zusammengeführt wird.
