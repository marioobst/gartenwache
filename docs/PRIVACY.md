# Datenflüsse und lokale Speicherung

Stand: 27. November 2026. Diese Dokumentation beschreibt den vorgesehenen, mit der Datenschutzerklärung abzugleichenden Funktionsumfang. Nach Änderungen an Datenflüssen sind Dokumentation, Code und öffentliche Datenschutzhinweise gemeinsam zu aktualisieren.

## Öffentliche Auslieferung

- Hosting ausschließlich auf Cloudflare Workers, nicht Cloudflare Pages.
- Statische HTML-, CSS-, JavaScript- und Bilddateien vom gleichen Ursprung.
- Geplante Standardadresse: `https://gartenwache.marioobst.workers.dev/`; vor Veröffentlichung anhand des tatsächlichen Cloudflare-Ergebnisses bestätigen.
- Technische Verbindungsdaten fallen beim Hosting an. Der Websitecode schreibt keine Zugriffshistorie und verspricht keine pauschale Null-Speicherfrist für den Plattformbetrieb.
- Keine externen Schriftendienste, Medienplayer, Werbe- oder Analyse-Skripte.

## Spiel

Die Simulation läuft vollständig im Browser. Es gibt keine Anmeldung, keine serverseitige Spiel-API, keine öffentliche Bestenliste, keine Live-KI-Anbindung und keine Spieltelemetrie. Spielentscheidungen, Gegnerpositionen, Wellen und laufende Punkte verbleiben im Arbeitsspeicher der Seite.

Ton ist standardmäßig aus. Nach bewusster Aktivierung werden Klänge lokal mit Web Audio synthetisiert. Es werden keine Aufnahme-, Mikrofon-, Kamera-, Standort-, Sprach- oder externen KI-Dienste angefordert.

## Optionale Fortschrittsspeicherung

Die Funktion „Fortschritt auf diesem Gerät merken“ ist standardmäßig ausgeschaltet.

| Eigenschaft | Festlegung |
| --- | --- |
| Speicherort | `localStorage` im Browser des Spielers |
| Einziger Schlüssel | `gartenwache-progress-v1` |
| Schreibbeginn | Erst nach ausdrücklicher Aktivierung der Merken-Funktion |
| Daten | Formatversion, erreichte Medaillen und Bestwerte für die drei Gärten |
| Nicht enthalten | Name, E-Mail-Adresse, Spieler- oder Gerätekennung, Datumshistorie und einzelne Spielzüge |
| Netzwerkübertragung | Keine |
| Lesen beim Laden | Nur den einen Fortschrittsschlüssel lesen, um früher gewählte Speicherung und gespeicherte Werte zu erkennen |
| Abschalten | Den Schlüssel entfernen; Spiel bleibt verwendbar |
| Weitere Löschmöglichkeit | Website-Datenverwaltung des Browsers |

Eingelesene Daten müssen auf gültige Version, Form, Wertebereiche und maximale Länge geprüft werden. Ungültige oder blockierte Browser-Speicherung darf das Spiel nicht beeinträchtigen. Ein Browser ohne verfügbares `localStorage` bleibt ohne Merken-Funktion spielbar. Eine lesende Prüfung des einen Schlüssels bedeutet keinen Zugriff auf sonstige Browserdaten.

Keine Cookies, kein `sessionStorage`, keine IndexedDB und kein Service Worker. Ton- und Bedienzustände werden nicht dauerhaft gespeichert. Ein Browser kann geladene Dateien cachen oder eine vollständige Seite im eigenen Zurück-/Vorwärts-Cache behalten.

## Teilen

Soziale Dienste erscheinen in dieser Reihenfolge: Bluesky, Facebook, Telegram, WhatsApp, X. Ergänzt werden Link kopieren, E-Mail und das native Geräte-Teilen-Menü.

- Keine Social Widgets, Pixel, Vorschaulade-Anfragen oder Drittanbieter-Skripte.
- Ein Anbieter wird erst beim bewussten Öffnen seines Links kontaktiert.
- Geteilt werden kanonische öffentliche Adresse und Seitentitel, ohne Query oder Fragment.
- Fortschritt und Bestwerte sind kein Teil des geteilten Links.
- Clipboard-Schreiben erst nach Klick, mit manuellem Kopierpfad bei fehlender Erlaubnis oder Verfügbarkeit.
- E-Mail und Geräte-Teilen bereiten einen Entwurf beziehungsweise eine native Auswahl vor. Das Spiel sendet selbst keine Nachricht und erfährt keine Empfängerwahl.
- Abbruch eines nativen Teilen-Dialogs ist ein gewöhnlicher Abbruch, kein Spielefehler.

## GitHub und externe Links

GitHub enthält öffentlichen Projektcode, Dokumentation, Quellen und die veröffentlichte Spieladresse. Der Websitecode übermittelt keine Spielaktivität an GitHub. Das Anklicken eines Repository- oder Quellenlinks ist eine bewusste externe Navigation.

Externe Weblinks verwenden `target="_blank"` und `rel="noopener noreferrer"`; die Auslieferung soll `Referrer-Policy: no-referrer` setzen. E-Mail- und Telefonlinks öffnen die vom Nutzer gewählte Anwendung.

## Verantwortlicher und Kontakt

Die vollständigen öffentlichen Kontaktdaten stammen aus der vom Nutzer vorgegebenen [Impressumsvorlage](https://mishmash.work/legal-notice). Betreiber und Verantwortlicher ist Mario V.W.B.R. Obst, mit ständigem Wohnsitz in Erfurt. Die Schweizer c/o-Adresse ist ausschließlich eine veröffentlichte Postempfangsadresse. Verifizierte Kontaktadresse: `trash@mishmash.work`.

## Abgleich vor einer Veröffentlichung

Die zentrale Veröffentlichung muss den tatsächlichen Worker-Hostnamen, die ausgelieferten Sicherheitsheader, Same-Origin-Assets, das Verhalten bei verweigerter Speicherung und den lokalen Löschpfad prüfen. Aussagen zur tatsächlichen Bereitstellung und zu ausgeführten Prüfungen gehören mit ihrem beobachteten Ergebnis in die README oder Release-Notizen.
