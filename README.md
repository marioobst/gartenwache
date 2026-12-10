# Obstgartenwache

**Ein kleiner Garten. Dein großer Plan.**

Ein eigenständiges, botanisches Tower-Defense-Spiel von **Mario & Aik**. Sonnenblumen, Lavendel, Wasser und Bienen helfen Dir, drei kleine Gärten zu beschützen. Entwickelt für Maus, Tastatur und Touch – mit eigenem Stil, ohne Anmeldung und ohne Besuchertracking.

- Spieladresse: [obst.party/gartenwache](https://obst.party/obstgartenwache/)
- Repository: [marioobst/gartenwache](https://github.com/marioobst/gartenwache)
- Hosting: **ausschließlich Cloudflare Workers**, mit statischen Assets.
- Veröffentlichungsstand und beobachtete Prüfungen: [docs/RELEASE.md](docs/RELEASE.md).

## Echte Spielansichten

![Obstgartenwache im Desktop-Browser](docs/screenshot-desktop.jpg)

[Spielansicht bei 390 Pixeln Handybreite](docs/screenshot-mobile.jpg). Die Bilder zeigen die veröffentlichte Website im integrierten Browser. Die gemalten Mario-&-Aik-Motive sind davon getrennte künstlerische Illustrationen.

## Spielen

1. Wähle einen Pflanzen-Verteidiger.
2. Tippe oder klicke auf einen hellen Bauplatz.
3. Starte die Welle. Für zurückgeschickte Gartenbesucher erhältst Du neues Sonnenlicht.
4. Wähle gesetzte Pflanzen aus, um sie bis Stufe 3 zu verbessern. Beim Umsetzen erhältst Du 70 % des investierten Sonnenlichts zurück.

Die kleinen Gäste laufen zu Deinen Beeten. Jeder durchgelassene Besucher kostet Gartenglück; der Schneckenbaron kostet drei. Bei null Gartenglück endet die Runde. Nach zehn Wellen blüht Dein Garten auf. Drei Blüten gibt es ab 18 verbleibendem Gartenglück, zwei ab 10, sonst eine.

| Verteidiger | Aufgabe |
| --- | --- |
| Sonnenblume | Gezielte Sonnenkerne, auch gegen Nachtfalter |
| Lavendel | Bremst Besucher am Boden |
| Regentanz | Wasser für ganze Besuchergruppen am Boden |
| Bienenhotel | Zwei schnelle Helfer mit großer Reichweite, auch gegen Falter |

**Drei Gärten:** Morgentau, Lavendelhang und Mondlicht. Jeder bietet einen anderen Weg, acht Bauplätze und zehn Wellen. Alle Gärten sind direkt auswählbar. **Drei Schwierigkeiten:** Gemütlich, Ausgewogen und Knifflig.

**Bedienung:** 1–4 wählt eine Pflanze. Tab erreicht alle Bauplätze und Bedienelemente. Leertaste startet oder pausiert, wenn kein anderes Bedienelement fokussiert ist. Escape pausiert. Fensterwechsel und geöffnete Dialoge pausieren eine laufende Welle. Fortsetzen geschieht bewusst. Das Tempo lässt sich zwischen 1× und 2× wechseln.

**Auf dem Handy:** Die Pflanzenkarten stehen unter dem Garten. Die Haupttaste bleibt am unteren Bildschirmrand erreichbar und wechselt während einer Welle zur Pause beziehungsweise zum Fortsetzen. Bauplätze haben mindestens 44 × 44 CSS-Pixel große Berührungsflächen. Es ist kein Ziehen und keine Hover-Geste erforderlich.

## Lokal entwickeln

Voraussetzung: Node.js 22 oder neuer, npm; für die kleine Vorschau Python 3.

```sh
npm ci
npm test
npm run check
npm run preview
```

Die Vorschau öffnest Du unter `http://127.0.0.1:8791/gartenwache/`. Sie bildet saubere HTML-Seitenadressen und die Sicherheitsheader nach. Nach Codeänderungen erneut `npm run build` ausführen und die Seite neu laden. Die Veröffentlichung benötigt keinen Python-Server.

## Aufbau

```text
src/engine.js       Simulation, Wege, Wirtschaft, Wellen und Balance
src/render.js       Eigene Canvas-Grafik für Pflanzen, Besucher und Effekte
src/game.js         Bedienung, Spielzustände, Animation und lokaler Klang
src/site.js         Dialoge, Teilen und Einstellungen
src/storage.js      Validierte, freiwillige lokale Fortschrittsspeicherung
src/pages.js        Impressum, Datenschutz, Mario & Aik und Quellen
src/game.html       Spieloberfläche
src/styles.css     Responsive Gestaltung
assets/            Optimierte, lokal ausgelieferte Illustrationen
scripts/build.mjs  Erzeugt das statische Veröffentlichungspaket in dist/
tests/             Simulation und Speicherverhalten
docs/              Herkunft, Bildbrief, Datenschutz und Veröffentlichung
```

Keine Laufzeit-Bibliothek und keine externe API sind zum Spielen erforderlich. Wrangler ist als Entwicklungswerkzeug fest versioniert; der Lockfile hält die installierten Versionen fest. Simulation und Rendering sind getrennt, damit die Spielregeln ohne Browser geprüft werden können.

## Cloudflare Workers und GitHub

Die Datei `wrangler.jsonc` konfiguriert den Worker **gartenwache** und `dist/` als statischen Asset-Ordner. Keine Pages-Bereitstellung verwenden.

Für eine GitHub-Verbindung in Cloudflare: dieses Repository auswählen, Produktionsbranch `main`, Projektwurzel `/`, Build-Befehl `npm run build`, Bereitstellungsbefehl `npx wrangler deploy`. Der Worker-Name muss mit `wrangler.jsonc` übereinstimmen. Für eine manuelle Veröffentlichung mit bereits eingerichteter Cloudflare-Anmeldung:

```sh
npm run deploy
```

Eine neue Domain erfordert die Anpassung von `SITE_ORIGIN` beim Build. Danach Metadaten, Sitemap, Teilen-Links und Dokumentation gemeinsam aktualisieren. Tokens und Zugangsdaten gehören nie ins Repository. GitHub Actions prüft Tests und Veröffentlichungspaket bei Pushes und Pull Requests; die eigentliche Veröffentlichung übernimmt Cloudflare Workers Builds beziehungsweise die autorisierte manuelle Bereitstellung.

## Datenschutz und Zugänglichkeit

Das Spiel rechnet auf Deinem Gerät. Es gibt keine Spielserver-API, Accounts, öffentliche Bestenliste, Analysebeacons, Werbetracker oder Live-KI. Ton ist zunächst aus und entsteht nach Aktivierung lokal mit Web Audio. Weniger Bewegung folgt zunächst der Systemeinstellung und kann für die Sitzung angepasst werden.

Auszeichnungen und Bestwerte bleiben zunächst nur im Speicher dieser Seite. Erst die bewusste Auswahl **„Fortschritt auf diesem Gerät merken“** schreibt den einen lokalen Schlüssel `gartenwache-progress-v1`. Die Funktion lässt sich abschalten und der Eintrag löschen. Gespeichert werden nur Formatversion, drei Blütenwerte und drei Bestwerte – keine Namen oder Spielerkennung. Der Browser kann übliche Dateien cachen; Cloudflare verarbeitet technische Verbindungsdaten für die Auslieferung.

Alle Seiten besitzen ein zugängliches Teilen-Menü mit alphabetischer Dienstereihenfolge und eigene OpenGraph-Titel, Beschreibungen und Bildangaben. Die sozialen Dienste werden erst nach einem bewussten Link-Klick kontaktiert. Rechtliches steht auf den Spielseiten und in [docs/PRIVACY.md](docs/PRIVACY.md).

Der Fokus des Spiels liegt auf visuellen Echtzeitentscheidungen. Tastaturbedienung und Statusmeldungen erleichtern den Zugang; eine vollständig nichtvisuelle Spielbarkeit wird nicht behauptet.

## Herkunft, Bilder und Weiterbauen

Die Recherche zum Projekt [rupertgermann/tower-defence](https://github.com/rupertgermann/tower-defence) gab Anregungen für Turmarten, Verbesserungen und Wellen. **Obstgartenwache besitzt eine eigene Umsetzung**; aus dieser Referenz wurden keine Code-, Grafik- oder Audiodateien übernommen. Einzelheiten: [docs/PROVENANCE.md](docs/PROVENANCE.md).

Mario bringt Idee, Richtung und Entscheidungen ein und übernimmt Verantwortung. Aik ist sein KI-Assistent und unterstützt Recherche, Text, Bilder, Gestaltung und Code. Die Bilder von Euch beim Spielen sind künstlerische KI-Illustrationen. Obstgartenwache ist ein **Einzelspielerspiel**; die gemeinsamen und gegeneinander gerichteten Spielszenen auf der Mario-&-Aik-Seite sind Bildmotive.

Programmcode: [MIT](LICENSE). Bilddateien, Namen und persönlichkeitsbezogene Motive: [gesonderte Hinweise](ASSET-LICENSE.md). Die Asset-Briefe und das verwendete integrierte Imagegen-Werkzeug sind in [docs/ART.md](docs/ART.md) dokumentiert.

Neue Karten, Pflanzenideen oder barriereärmere Bedienung sind willkommen. Bitte bei Pull Requests die Tests und `npm run check` ausführen, Änderungen erklären und fremde Quellen benennen. Öffentlich gemeldete Ableger können in [docs/SHOWCASE.md](docs/SHOWCASE.md) aufgenommen werden. Es gibt dafür keine automatische Spielererfassung und keine automatische Nachricht an die Entwickler der Recherchevorlagen.

## Gemeinsame Spieleübersicht und Footer

Seit dem 27. November 2026 verbindet obst.party das Obstfangspiel und Obstgartenwache. Der neue gemeinsame Footer erscheint auf allen Spiel-, Informations- und Fehlerseiten; ein zusätzlicher Rückweg steht im Kopfbereich. Die rechtlichen Links bleiben bei den Informationen des jeweiligen Angebots.

`src/footer.mjs` und `src/footer.css` sind identisch im [obst-party-Repository](https://github.com/marioobst/obst-party) enthalten. Bei Änderungen beide Kopien übernehmen; die Builds benötigen keine Verbindung zum jeweils anderen Checkout. Der Footer ist statisches HTML und funktioniert ohne JavaScript.


## Öffentliche Adressen seit 28. November 2026

Die Spiele sind unter https://obst.party/obstfangen, https://obst.party/obstgartenwache, https://obst.party/fruchtfusion und https://obst.party/obst-rallye erreichbar. Auch Impressum, Datenschutz, Quellen, Bilder und Teilen-Adressen des jeweiligen Spiels liegen unter seinem Pfad.

Der Worker `obst-party` ist der öffentliche Einstieg und ruft die drei eigenständigen Spiele über interne Cloudflare Service Bindings auf. Die Spiele behalten ihre eigenen Repositories und automatischen Workers Builds; Aktualisierungen benötigen keinen neuen Build der Spielhalle. Alle vier Wrangler-Konfigurationen setzen `workers_dev: false` und `preview_urls: false`. Es werden keine öffentlichen Ersatzadressen oder externen Proxy-Fetches verwendet.

Spielstände verwenden denselben Ursprung obst.party und getrennte lokale Schlüssel je Spiel. Zuvor unter einer alten Worker-Adresse gespeicherte Daten werden durch den Ursprungswechsel nicht automatisch übertragen. Die Merken-Funktionen bleiben freiwillig. Ein neues Spiel erhält künftig ebenfalls einen obst.party-Pfad und einen ausschließlich intern erreichbaren Worker.

## Neuer Spielname – 28. November 2026

Auf Marios Wunsch beginnen alle Spiele mit „Obst“. Gartenwache heißt jetzt **Obstgartenwache**. Die öffentliche Adresse ist https://obst.party/obstgartenwache. Der frühere Pfad `/gartenwache` und seine Unterseiten werden durch den obst-party-Worker dauerhaft mit HTTP 308 weitergeleitet. Das Repository und der interne Worker heißen weiterhin `gartenwache`; bestehende lokale Speicherschlüssel bleiben unverändert, damit gemerkte Fortschritte auf obst.party erhalten bleiben.

Navigation, Titel, OpenGraph und Teile-Links verwenden den neuen Namen und Pfad. Ein neues Titelmotiv liegt als separate Datei vor: [Prompt und Herkunft](docs/RENAME-ART.md). Sonnenblumen, Lavendel und Bienen schützen weiterhin den Obstgarten; die Spielmechanik bleibt gleich. Der gemeinsame Footer ergänzt OBST ’n PLOPP. Öffentliche workers.dev-Adressen und Versionsvorschauen bleiben deaktiviert.

### Produktions-Build und Vorschauen

Seit dem 28. November 2026: Build `npm test && npm run check`, Deployment `npx wrangler@4.169.0 deploy`, Branch `main`, Stammverzeichnis `/`. **Builds für Vorschau-Zweige sind ausgeschaltet**, zusätzlich zu `workers_dev: false` und `preview_urls: false`. Eine alte Vorschau-Build-Einstellung wurde während der Umbenennung gefunden und korrigiert; Ursache und Beobachtung stehen in [docs/RELEASE.md](docs/RELEASE.md). Öffentliche Vorschauen wurden nicht aktiviert.

## Kontakt und Datenschutz – 10. Dezember 2026

Impressum und Datenschutz verwenden Marios neue Autorenglück-Zustellanschrift und `party@marioobst.com`; die persönliche Telefonnummer ist entfernt. Das Impressum enthält ein kleines Formular mit freiwilligem Namen sowie E-Mail und Nachricht als Pflichtfeldern. `contact-form.mjs`, `contact.js` und `contact.css` liegen eigenständig in diesem Repository (bei Obstgartenwache unter `src/`). Der Build übernimmt sie und erlaubt über die CSP ausschließlich Formularübermittlungen zum eigenen Ursprung.

Der öffentliche obst-party-Worker verarbeitet den POST unter dem Spielpfad über seine gemeinsame Kontaktfunktion; der private Spiele-Worker benötigt kein eigenes E-Mail-Binding. Lokale Spielzustände, freiwillige Speicherschlüssel und Toneinstellungen bleiben unverändert. Mario hat die gemeinsame Veröffentlichung mit dem Portal und dessen eingeschränktem E-Mail-/Rate-Limit-Binding am 10. Dezember 2026 freigegeben.
