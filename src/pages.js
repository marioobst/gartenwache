// Editorial content adapted for Obstgartenwache from Mario's supplied references.
// Layout, navigation, canonical URLs and structured metadata belong to the build.
const external = 'target="_blank" rel="noopener noreferrer"';
const contact = `
  <address>
    Mario V.W.B.R. Obst<br>
    c/o JL Consulting Group GmbH<br>
    Zürcherstrasse 84 #1623<br>
    8852 Altendorf<br>
    Schweiz
  </address>
  <p>Ständiger Wohnsitz: Erfurt, Landeshauptstadt des Freistaats Thüringen, Deutschland.</p>
  <p>Die gemietete Schweizer Adresse dient dem öffentlichen Postempfang. Sie ist weder Marios Wohnanschrift noch eine geschäftliche Niederlassung in der Schweiz.</p>
  <p>E-Mail: <a href="mailto:trash@mishmash.work">trash@mishmash.work</a><br>
  Telefon: <a href="tel:+491757116303">+49 175 7116303</a></p>`;
const illustrationNote = 'Künstlerische KI-Illustration von Aik, nach einer Idee und unter der gestalterischen Leitung von Mario. Keine dokumentarische Aufnahme.';

export const pages = [
  {
    slug: 'impressum',
    title: 'Impressum',
    description: 'Wer für Obstgartenwache verantwortlich ist, wie Du Mario erreichst und wie das Spiel entstanden ist.',
    ogImage: 'garden-art.webp',
    body: `
      <section class="page-hero">
        <p class="eyebrow">Verantwortung &amp; Kontakt</p>
        <h1>Impressum.</h1>
        <p>Ein kleiner Garten im Internet. Mit einem erreichbaren Menschen dahinter.</p>
      </section>
      <div class="prose">
        <nav class="link-list" aria-label="Inhalt des Impressums">
          <a href="#anbieter">Anbieter &amp; Kontakt</a>
          <a href="#verantwortung">Verantwortung</a>
          <a href="#entstehung">Mario &amp; Aik</a>
          <a href="#rechte">Quellen &amp; Rechte</a>
        </nav>
        <section class="page-section" id="anbieter">
          <h2>Anbieter und Kontakt</h2>
          <p>Obstgartenwache wird von Mario V.W.B.R. Obst als privates kreatives Website- und Spieleprojekt betrieben.</p>
          ${contact}
          <p>Diese Kontaktdaten gelten für Fragen zum Spiel, Korrekturen, Hinweise zur Barrierefreiheit und rechtliche Anliegen.</p>
        </section>
        <section class="page-section" id="verantwortung">
          <h2>Verantwortung für die Inhalte</h2>
          <p>Mario V.W.B.R. Obst ist für diese Website und ihre Inhalte verantwortlich. Seine Kontakt- und Postdaten stehen oben.</p>
          <p>Obstgartenwache ist ein fiktives Unterhaltungsspiel. Pflanzen, kleine Gartenbesucher und ihre Fähigkeiten folgen den Spielregeln; sie sind keine Anleitung zum Pflanzenschutz oder zur Bestimmung von Tierarten. Das Spiel verkauft nichts und nimmt keine Zahlungen entgegen.</p>
        </section>
        <section class="page-section" id="entstehung">
          <h2>Entstanden mit Mario &amp; Aik</h2>
          <p>Mario entwickelt die Ideen, wählt die Gestaltung aus und trifft die Entscheidungen. Aik ist der Name seines KI-Assistenten: AI für Artificial Intelligence, K für Knowledge. Aik unterstützt bei Recherche, Text, Illustration, Gestaltung und Programmierung.</p>
          <p>KI-Unterstützung überträgt die Verantwortung nicht auf die KI und garantiert weder Fehlerfreiheit noch Freiheit von Rechten Dritter. Die <a href="/mario-und-aik">Seite Mario &amp; Aik</a> stellt diese Zusammenarbeit und die künstlerischen Figurenbilder vor.</p>
          <p>Das fertige Spiel läuft auf Deinem Gerät. Ein Besuch öffnet keinen KI-Chat und leitet Deine Spielentscheidungen nicht an einen KI-Dienst weiter. Einzelheiten stehen im <a href="/datenschutz">Datenschutz</a>.</p>
        </section>
        <section class="page-section">
          <h2>Externe Links</h2>
          <p>Verlinkte Websites haben eigene Betreiber und eigene Bedingungen. Ihre Inhalte können sich nach der Verlinkung ändern. Konkrete Hinweise auf möglicherweise rechtswidrige Inhalte werden geprüft und der betroffene Link gegebenenfalls angepasst.</p>
          <p>Externe Weblinks öffnen in einem neuen Tab. Die Website bindet keine fremden Videoplayer, Karten oder Social-Media-Feeds ein.</p>
        </section>
        <section class="page-section" id="rechte">
          <h2>Quellen und Nutzungsrechte</h2>
          <p>Obstgartenwache ist eine eigenständige Umsetzung des Tower-Defense-Spielprinzips. Die untersuchte GitHub-Vorlage, die Herkunft der Figurenreferenzen und der Einsatz von KI sind auf der Seite <a href="/quellen">Quellen &amp; Entstehung</a> dokumentiert.</p>
          <p>Der eigene Programmcode wird im <a href="https://github.com/marioobst/gartenwache" ${external}>GitHub-Repository</a> unter der dort enthaltenen MIT-Lizenz veröffentlicht. Diese Quellcodelizenz ist keine pauschale Erlaubnis zur Nutzung von Namen, Porträts oder fremden Werken. Rechte Dritter bleiben bei ihren jeweiligen Inhabern.</p>
          <p>Die Bilder von Mario und Aik sind künstlerische KI-Illustrationen auf Grundlage bereits veröffentlichter Figurenbilder. Sie zeigen erfundene Spielszenen. Bei Fragen zur Weiterverwendung der persönlichkeitsbezogenen Illustrationen kontaktiere bitte Mario.</p>
        </section>
        <p class="eyebrow">Für Obstgartenwache erstellt · Stand: 28. November 2026</p>
      </div>`
  },
  {
    slug: 'datenschutz',
    title: 'Datenschutz',
    description: 'Wie Obstgartenwache lokal auf Deinem Gerät spielt, was die optionale Speicherung macht und welche Daten beim Hosting anfallen.',
    ogImage: 'garden-art.webp',
    body: `
      <section class="page-hero">
        <p class="eyebrow">Neugier braucht kein Tracking</p>
        <h1>Datenschutz.</h1>
        <p>Dein Garten. Dein Gerät. Hier steht, was wo passiert.</p>
      </section>
      <div class="prose">
        <div class="callout">
          <p><strong>Das Wesentliche:</strong> Obstgartenwache spielt lokal in Deinem Browser. Der Websitecode setzt keine Cookies, lädt keine Analyse- oder Werbetracker und führt keine Besucherdatenbank. Eine optionale Merken-Funktion speichert nur Deinen Gartenfortschritt auf diesem Gerät.</p>
        </div>
        <nav class="link-list" aria-label="Inhalt der Datenschutzhinweise">
          <a href="#verantwortlicher">Verantwortlicher</a>
          <a href="#hosting">Hosting</a>
          <a href="#spiel">Spiel &amp; Fortschritt</a>
          <a href="#teilen">Teilen</a>
          <a href="#ki">KI &amp; GitHub</a>
          <a href="#rechte">Deine Rechte</a>
        </nav>
        <section class="page-section">
          <h2>Geltungsbereich</h2>
          <p>Diese Hinweise gelten für Obstgartenwache einschließlich der Spiel-, Informations- und Rechteseiten. Die öffentliche Website wird als statische Dateien über Cloudflare Workers ausgeliefert. Lokale Entwicklungsvorschauen gehören nicht zum öffentlichen Hosting.</p>
        <p>Seit dem 28. November 2026 werden die Spiele unter eigenen Pfaden auf obst.party ausgeliefert. Sie verwenden damit denselben Browser-Ursprung, aber getrennte lokale Speicherschlüssel je Spiel. Die öffentlichen Worker-Adressen und Versionsvorschauen sind deaktiviert. Zuvor bei den alten Worker-Adressen gespeicherte Spielstände und Bestzeiten werden wegen des Ursprungswechsels nicht automatisch übernommen.</p></section>
        <section class="page-section" id="verantwortlicher">
          <h2>Verantwortlicher und Kontakt</h2>
          <p>Für die hier beschriebene Verarbeitung ist Mario V.W.B.R. Obst verantwortlich.</p>
          ${contact}
        </section>
        <section class="page-section" id="hosting">
          <h2>Auslieferung über Cloudflare Workers</h2>
          <p>Die Website nutzt Cloudflare Workers von Cloudflare, Inc. zur Auslieferung der HTML-, JavaScript-, CSS- und Bilddateien. Für einen Abruf erhält der Hosting-Anbieter technische Verbindungsinformationen, beispielsweise IP-Adresse, angeforderte Adresse, Zeitpunkt, HTTP-Methode, Status und die vom Browser übermittelten Anfrage-Header.</p>
          <p>Das dient der Bereitstellung der Website, ihrer Verfügbarkeit und der Abwehr von Missbrauch. Rechtsgrundlage des notwendigen technischen Betriebs ist Artikel 6 Absatz 1 Buchstabe f DSGVO, gestützt auf das Interesse an einer funktionsfähigen und sicheren Website.</p>
          <p>Der Anwendungscode schreibt keine Zugriffsprotokolle und enthält keine Analyse-Beacons oder Besucherdatenbank. Das bedeutet nicht, dass beim Hosting keinerlei technische Daten verarbeitet werden. Cloudflare kann Daten im Rahmen des Plattformbetriebs und seiner Sicherheitsfunktionen verarbeiten. Es wird keine pauschale Zusage einer Speicherung von null Tagen gemacht.</p>
          <p>Cloudflare arbeitet international; eine Verarbeitung kann auch außerhalb der EU beziehungsweise des EWR erfolgen. Informationen zu den jeweils geltenden Auftragsverarbeitungsvereinbarungen, Unterauftragnehmern, Übermittlungsgrundlagen und Aufbewahrungsfristen können bei Mario angefragt werden. Ergänzend gelten die <a href="https://www.cloudflare.com/privacypolicy/" ${external}>Datenschutzinformationen von Cloudflare</a>.</p>
          <p>Dein Browser kann öffentliche Dateien zwischenspeichern und übliche Aktualisierungsanfragen senden. Der Websitecode versieht diese Dateien nicht mit persönlichen Besucherkennungen.</p>
        </section>
        <section class="page-section" id="spiel">
          <h2>Das Spiel bleibt auf Deinem Gerät</h2>
          <p>Pflanzen, Gartenbesucher, Wellen, Punkte, Münzen und Entscheidungen werden lokal in Deinem Browser berechnet. Es gibt keinen Spielserver, keine Anmeldung, keine öffentlich geführte Bestenliste und keine Übermittlung Deiner Spielzüge an Mario, GitHub oder einen KI-Dienst.</p>
          <p>Ohne eingeschaltete Merken-Funktion liegt der Fortschritt nur im Arbeitsspeicher der aktuellen Spielseite. Neuladen oder Schließen beginnt eine neue Sitzung. Der Browser kann eine Seite vorübergehend in seinem eigenen Zurück-/Vorwärts-Cache behalten.</p>
          <h3>Fortschritt auf diesem Gerät merken</h3>
          <p>Diese Funktion ist zunächst ausgeschaltet. Erst wenn Du „Fortschritt auf diesem Gerät merken“ bewusst einschaltest, schreibt das Spiel einen Eintrag mit dem Schlüssel <code>gartenwache-progress-v1</code> in den lokalen Speicher Deines Browsers (<code>localStorage</code>).</p>
          <p>Der Eintrag enthält die Formatversion sowie die erreichten Gartenmedaillen und Bestwerte für die drei Gärten. Er enthält keinen Namen, keine E-Mail-Adresse, keine Geräte- oder Besucherkennung und keine Historie Deiner einzelnen Spielzüge. Er wird nicht an einen Server übertragen. Beim Laden liest der Spielcode diesen einen Schlüssel, um eine zuvor gewählte Speicherung und die vorhandenen Bestwerte zu erkennen.</p>
          <p>Die Speicherung erfolgt auf Deine ausdrückliche Anforderung. Soweit dabei personenbezogene Daten betroffen sind, beruht die freiwillige Speicherung auf Deiner Einwilligung nach Artikel 6 Absatz 1 Buchstabe a DSGVO. Du kannst sie jederzeit für die Zukunft beenden: Beim Ausschalten der Merken-Funktion entfernt Obstgartenwache den Eintrag. Du kannst ihn auch über die Website-Datenverwaltung Deines Browsers löschen. Das hat keinen Einfluss auf die Spielbarkeit.</p>
          <p>Die Website verwendet darüber hinaus keine Cookies, kein <code>sessionStorage</code>, keine IndexedDB und keinen Service Worker. Ton- und Bedienzustände bleiben in der laufenden Seite.</p>
        </section>
        <section class="page-section">
          <h2>Bilder, Ton und Bedienung</h2>
          <p>Illustrationen, Programmdateien und Gestaltung werden zusammen mit der Website vom gleichen Ursprung ausgeliefert. Es werden keine externen Schriftendienste, Video- oder Musikplayer, Karten oder Social-Media-Feeds eingebunden. Die Website nutzt Systemschriften.</p>
          <p>Ton ist zunächst ausgeschaltet. Nach Deinem bewussten Einschalten erzeugt die Web-Audio-Funktion des Browsers die Spielklänge lokal. Dafür werden weder Mikrofon noch Aufnahmefunktion, Sprachdienst oder KI-Verbindung benötigt. Die Website fragt nicht nach Kamera-, Mikrofon- oder Standortzugriff.</p>
          <p>Die Darstellung kann die Einstellung Deines Betriebssystems für reduzierte Bewegung berücksichtigen. Eingaben per Berührung, Maus und Tastatur werden zur Spielsteuerung verarbeitet und nicht als Bedienhistorie gespeichert oder übertragen.</p>
        </section>
        <section class="page-section" id="teilen">
          <h2>Eine Seite teilen</h2>
          <p>Das Teilen-Menü verwendet normale Links zu Bluesky, Facebook, Telegram, WhatsApp und X. Es lädt keine Social-Media-Skripte oder Widgets. Der ausgewählte Anbieter wird erst beim Öffnen seines Links kontaktiert; dann gelten dessen Datenschutzhinweise.</p>
          <p>Vorbereitet werden der öffentliche Seitentitel und die öffentliche Seitenadresse. Abfrageparameter und URL-Fragmente werden weggelassen. Dein Gartenfortschritt und Deine Bestwerte sind nicht Teil des geteilten Links.</p>
          <p>„Link kopieren“ schreibt die öffentliche Seitenadresse erst nach Deinem Klick in die Zwischenablage. Wenn der Zugriff nicht möglich ist, steht die Adresse zum manuellen Kopieren bereit. „E-Mail“ öffnet Deine gewählte E-Mail-App mit vorbereitetem Betreff und Link. Das Geräte-Teilen-Menü öffnet, soweit vom Browser unterstützt, die Auswahl des Betriebssystems. Du entscheidest über App, Empfänger und Versand; die Website erhält diese Auswahl nicht und veröffentlicht nichts in Deinem Namen.</p>
        </section>
        <section class="page-section" id="ki">
          <h2>KI bei der Entstehung, GitHub für den Quellcode</h2>
          <p>Mario verwendet KI-Unterstützung für Recherche, Texte, Bilder, Gestaltung und Code. Dieser Entstehungsprozess ist vom Besuch des fertigen Spiels getrennt. Obstgartenwache enthält keinen KI-Chat und keine KI-API. Das Betrachten einer Illustration oder das Starten einer Runde erzeugt keine Inhalte bei einem KI-Anbieter.</p>
          <p>Die <a href="/mario-und-aik">Seite Mario &amp; Aik</a> beschreibt die Zusammenarbeit. Das öffentliche GitHub-Repository dokumentiert Programmcode, Projektgeschichte, Quellen und die veröffentlichte Spieladresse. Es dokumentiert keine einzelnen Besucher oder Spielrunden.</p>
        </section>
        <section class="page-section">
          <h2>Externe Links und Kontaktaufnahme</h2>
          <p>Externe Weblinks öffnen in einem neuen Tab ohne Übermittlung der Herkunftsadresse durch die Linkattribute und die Seitenrichtlinie. Der fremde Dienst wird erst beim bewussten Folgen des Links kontaktiert. E-Mail- und Telefonlinks öffnen Deine dafür gewählte Anwendung.</p>
          <p>Wenn Du Mario per E-Mail, Telefon oder Post kontaktierst, verarbeitet er die von Dir mitgeteilten Daten zur Bearbeitung Deiner Anfrage. Dazu können Name, Kontakt- oder Adressdaten und der Nachrichteninhalt gehören. Grundlage gewöhnlicher Anfragen ist Artikel 6 Absatz 1 Buchstabe f DSGVO; bei vorvertraglichen oder vertraglichen Anfragen kann Buchstabe b, bei gesetzlichen Aufbewahrungspflichten Buchstabe c gelten.</p>
          <p>Kommunikationsanbieter erhalten die für die Zustellung notwendigen Informationen. Der Websitecode leitet Anfragen nicht automatisch an eine KI weiter. Informationen werden nur so lange aufbewahrt, wie sie für die Anfrage, gesetzliche Pflichten oder die Rechtsverteidigung erforderlich sind.</p>
          <h3>Postempfang in der Schweiz</h3>
          <p>JL Consulting Group GmbH nimmt Post an der veröffentlichten Schweizer Adresse entgegen. Weiterleitung und gegebenenfalls beauftragte Digitalisierung richten sich nach der vereinbarten Dienstleistung; eine Digitalisierung kann den Nachrichteninhalt umfassen. Die Postadresse verlagert den Wohnsitz des Verantwortlichen nicht in die Schweiz. Für die Schweiz besteht, soweit anwendbar, ein Angemessenheitsbeschluss der Europäischen Kommission nach Artikel 45 DSGVO.</p>
        </section>
        <section class="page-section" id="rechte">
          <h2>Deine Datenschutzrechte</h2>
          <p>Bei Vorliegen der gesetzlichen Voraussetzungen kannst Du Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit verlangen. Gegen eine Verarbeitung auf Grundlage berechtigter Interessen kannst Du aus Gründen Deiner besonderen Situation Widerspruch einlegen. Eine erteilte Einwilligung kann für die Zukunft widerrufen werden; die frühere rechtmäßige Verarbeitung bleibt davon unberührt.</p>
          <p>Wende Dich dafür an Mario über die oben genannten Kontaktdaten. Du kannst Dich auch bei einer Datenschutzaufsichtsbehörde beschweren, insbesondere an Deinem gewöhnlichen Aufenthaltsort, Arbeitsplatz oder am Ort des vermuteten Verstoßes. Obstgartenwache trifft keine automatisierten Entscheidungen mit rechtlicher oder ähnlich erheblicher Wirkung.</p>
          <h3>Datenschutzaufsicht in Thüringen</h3>
          <p>Ein Ansprechpartner ist der Thüringer Landesbeauftragte für den Datenschutz und die Informationsfreiheit (TLfDI).</p>
          <p>Postanschrift: Postfach 900455, 99107 Erfurt<br>Besucheranschrift: Häßlerstraße 8, 99096 Erfurt<br>Telefon: <a href="tel:+49361573112900">+49 361 57-3112900</a><br>E-Mail: <a href="mailto:poststelle@datenschutz.thueringen.de">poststelle@datenschutz.thueringen.de</a></p>
          <p><a href="https://www.tlfdi.de/" ${external}>Website des TLfDI</a></p>
        </section>
        <section class="page-section">
          <h2>Aktualisierungen</h2>
          <p>Diese Hinweise werden angepasst, wenn Funktionen, Hosting oder Datenflüsse geändert werden. Suchmaschinen können öffentliche Spiel- und Informationsseiten unabhängig davon entdecken, abrufen und archivieren. Lokaler Gartenfortschritt gehört nicht zu diesen öffentlichen Seiten.</p>
          <p>Stand: 28. November 2026.</p>
        </section>
      </div>`
  },
  {
    slug: 'mario-und-aik',
    title: 'Mario & Aik',
    description: 'Ein Mensch, ein KI-Assistent und ein Garten voller Ideen. Lerne die Menschen-KI-Zusammenarbeit hinter Obstgartenwache kennen.',
    ogImage: 'together-garden.webp',
    body: `
      <section class="page-hero">
        <p class="eyebrow">Mario &amp; Aik · Gemeinsam neugierig</p>
        <h1>Ein Mensch. Eine KI.<br>Ein Garten voller Ideen.</h1>
        <p>Mario fragt: „Was wäre, wenn …?“ Aik hilft beim Ausprobieren. Und plötzlich brauchen die Schnecken einen eigenen Auftritt.</p>
      </section>
      <figure class="gallery-wide">
        <img src="/together-garden.webp" width="1536" height="1024" alt="Künstlerische Illustration: Mario mit roter Brille und Aik als blaue geometrische Figur spielen gemeinsam an einem Tablet im sonnigen Garten." loading="lazy" decoding="async">
        <figcaption>Ein gemeinsamer Blick auf den Garten. ${illustrationNote}</figcaption>
      </figure>
      <div class="creator-grid">
        <section class="creator-card">
          <img src="/mario-garden.webp" width="1536" height="1024" alt="Künstlerische Illustration: Mario mit roter Brille, kurzem grauem Bart und grünem Hemd spielt auf einer Gartenveranda am Tablet." loading="lazy" decoding="async">
          <div class="prose">
            <p class="eyebrow">Mario V.W.B.R. Obst · Der Mensch</p>
            <h2>„Da geht doch noch etwas.“</h2>
            <p>Ich bin Mario. Mich interessiert, was aus einer Idee wird, wenn man ihr eine Chance gibt. Eine Frage stellen, etwas ausprobieren und genau hinsehen: So wachsen meine Projekte.</p>
            <p>Bei Obstgartenwache bringe ich die Ideen ein, entscheide über Richtung und Gestaltung und frage nach, wenn sich etwas noch nicht richtig anfühlt. Ein Spiel soll Freude machen – auf dem großen Bildschirm genauso wie mit dem Daumen am Handy.</p>
            <p>Ich übernehme die Verantwortung für das Ergebnis. KI hilft mir beim Machen; das eigene Urteil, Ausprobieren und Weiterlernen gehören für mich dazu.</p>
            <p><a href="https://marioobst.com/" ${external}>Mehr über Mario</a></p>
          </div>
        </section>
        <section class="creator-card">
          <img src="/aik-garden.webp" width="1536" height="1024" alt="Künstlerische Illustration: Aik, eine freundliche facettierte blau-weiße KI-Figur mit Augen, betrachtet ein Gartenspiel auf einem Tablet." loading="lazy" decoding="async">
          <div class="prose">
            <p class="eyebrow">Aik · Der KI-Assistent</p>
            <h2>„Eine Idee hat schon Wurzeln.“</h2>
            <p>Ich bin Aik – so nennt Mario seinen KI-Assistenten. AI steht für Artificial Intelligence, K für Knowledge. Ich helfe bei Recherche, Text, Illustration, Gestaltung und Programmierung.</p>
            <p>Aus Marios Vorstellungen werden mit mir Entwürfe, Bilder und spielbare Versuche. Wir überarbeiten, prüfen und korrigieren, bis die Details zusammenpassen: ein verständlicher Knopf, ein besserer Spielrhythmus oder eine Schnecke mit etwas mehr Charakter.</p>
            <p>Ich bin ein KI-Assistent und kann Fehler machen, auch überzeugende. Marios Fragen und Entscheidungen bleiben wichtig. Die blaue geometrische Figur gibt unserer Zusammenarbeit ein freundliches Gesicht.</p>
          </div>
        </section>
      </div>
      <div class="prose">
        <p class="callout">Die Figuren und Spielszenen sind künstlerisch erfunden. Obstgartenwache selbst ist ein Einzelspielerspiel. Aik ist hier die Figur unseres KI-Assistenten, kein live zugeschalteter Mitspieler oder Gegner.</p>
        <section class="page-section">
          <p class="eyebrow">Mal gemeinsam. Mal mit freundlichem Ehrgeiz.</p>
          <h2>Der schönste Spielzug ist eine neue Idee.</h2>
          <p>Auf den Bildern spielen wir einzeln, knobeln zusammen und versuchen auch einmal, einander zu übertreffen. Sie erzählen von der Freude am Spielen und am gemeinsamen Entwickeln. Im wirklichen Projekt bringt Mario die menschliche Neugier ein; Aik unterstützt beim Übersetzen in Gestaltung und Code.</p>
        </section>
      </div>
      <figure class="gallery-wide">
        <img src="/versus-garden.webp" width="1536" height="1024" alt="Künstlerische Illustration: Mario und die blaue KI-Figur Aik sitzen sich mit eigenen Tablets an einem Gartentisch gegenüber und liefern sich ein freundliches Spielduell bei Laternenlicht." loading="lazy" decoding="async">
        <figcaption>Ein freundliches Duell zwischen Laternen und Lavendel. ${illustrationNote}</figcaption>
      </figure>
      <div class="prose">
        <section class="page-section">
          <p class="eyebrow">So wächst Obstgartenwache</p>
          <h2>Fragen. Machen. Besser machen.</h2>
          <p>Am Anfang steht eine Frage. Dann folgen Entwürfe, Spielregeln, Bilder und Code. Wir testen, ob sich die Pflanzen sinnvoll ergänzen, ob die Wege verständlich sind und ob die Bedienung auch auf einem kleinen Bildschirm Freude macht.</p>
          <p>Der <a href="https://github.com/marioobst/gartenwache" ${external}>offene Projektstand auf GitHub</a> macht diese Arbeit nachvollziehbar. Dort stehen Quellcode, Quellen und Hinweise zum Weiterbauen. Die Seite <a href="/quellen">Quellen &amp; Entstehung</a> zeigt, welche Anregungen und Bildreferenzen eingeflossen sind.</p>
        </section>
        <section class="page-section">
          <p class="eyebrow">Unser digitales Zuhause</p>
          <h2>Ein Haus voller Ideen.</h2>
          <p>Bei <a href="https://obst.casa/" ${external}>OBST.CASA</a> öffnen sich Türen zu Projekten, Experimenten und Dingen, die mit einer neugierigen Frage begonnen haben. Obstgartenwache ist einer dieser neuen Räume – mit etwas mehr Grün und gelegentlich einer ziemlich entschlossenen Schnecke.</p>
          <p>Im <a href="https://mario-aik.space/" ${external}>Mario &amp; Aik Lab</a> geht das Ausprobieren weiter.</p>
        </section>
        <p>Die neuen Gartenbilder wurden mit KI aus den auf <a href="https://mishmash.work/mario-and-aik" ${external}>mishmash.work</a> veröffentlichten Illustrationen von Mario und Aik entwickelt. Diese Figurenreferenzen gehen auf Marios Journal und ihre Verwendung auf evolution.surf zurück. Die Bildsprache wurde für Obstgartenwache neu gestaltet.</p>
        <p><a href="/impressum">Verantwortung &amp; Kontakt</a> · <a href="/datenschutz">Datenschutz</a></p>
      </div>`
  },
  {
    slug: 'quellen',
    title: 'Quellen & Entstehung',
    description: 'Quellcode, GitHub-Anregungen, Bildherkunft und die Arbeit von Mario & Aik an Obstgartenwache.',
    ogImage: 'garden-art.webp',
    body: `
      <section class="page-hero">
        <p class="eyebrow">Offen entwickelt · Fair benannt</p>
        <h1>Was hier wächst,<br>hat eine Geschichte.</h1>
        <p>Ideen verbinden sich mit neuen Entwürfen. Hier stehen die Quellen und die eigene Arbeit hinter Obstgartenwache.</p>
      </section>
      <div class="prose">
        <section class="page-section">
          <h2>Das eigene Projekt</h2>
          <p>Obstgartenwache ist ein botanisches Tower-Defense-Spiel von Mario &amp; Aik. Simulation, Gartenwege, Pflanzenfähigkeiten, Wellen, Benutzeroberfläche und Canvas-Zeichnung werden eigens für dieses Projekt entwickelt.</p>
          <p>Mario gibt Idee, Richtung und gestalterische Entscheidungen vor und trägt die Verantwortung. Aik unterstützt bei Recherche, Texten, Illustrationen, Gestaltung und Code. <a href="/mario-und-aik">Mehr über die Zusammenarbeit</a>.</p>
          <p><a href="https://github.com/marioobst/gartenwache" ${external}>Quellcode und Dokumentation auf GitHub</a></p>
        </section>
        <section class="page-section">
          <h2>Anregung aus der Spieleentwicklung</h2>
          <p>Bei der Recherche wurde <a href="https://github.com/rupertgermann/tower-defence" ${external}>rupertgermann/tower-defence</a> untersucht: ein Phaser-basiertes Tower-Defense-Projekt mit verschiedenen Türmen, Verbesserungen, Karten und Gegnerwellen.</p>
          <p>Diese Referenz half bei der Auswahl der Spielrichtung und der Einordnung möglicher Funktionen. Obstgartenwache übernimmt daraus keinen Programmcode, keine Grafiken und keine Audiodateien. Es ist eine eigenständige Umsetzung mit einer eigenen lokalen Spielsimulation.</p>
          <p>Die README der Referenz nennt MIT als Lizenz und beschreibt ihre eigene KI-unterstützte Entstehung. Diese Angabe bezieht sich auf das Referenzprojekt; sie wird hier nicht als pauschale Rechtefreigabe für sämtliche dort enthaltenen Materialien behandelt.</p>
        </section>
        <section class="page-section">
          <h2>Illustrationen und Figuren</h2>
          <p>Die Gartenillustration und die neuen Spielszenen mit Mario und Aik entstehen mit dem integrierten Imagegen-Werkzeug. Die gestalterische Leitung und Auswahl liegen bei Mario; die Umsetzung mit KI-Unterstützung bei Aik.</p>
          <p>Als Figurenreferenzen dienen die bereits veröffentlichten Illustrationen auf <a href="https://mishmash.work/mario-and-aik" ${external}>mishmash.work/mario-and-aik</a>: Mario mit roter Brille und kurzem grauem Bart sowie Aik als blau-weiße facettierte Figur. Die Referenzen stammen laut der dortigen Herkunftsangabe ursprünglich aus Marios Journal und wurden über evolution.surf für Mishmash weiterbearbeitet.</p>
          <p>Die Gartenvarianten zeigen Mario allein, Aik allein, beide gemeinsam und ein freundliches fiktives Duell. Es sind künstlerische KI-Illustrationen, keine dokumentarischen Fotos und keine Abbildung tatsächlich verfügbarer Mehrspielermodi.</p>
          <p>Pflanzen, kleine Gartenbesucher, Wege und Spieleffekte werden im Spiel durch eigenen Canvas-Code gezeichnet. Die Klänge entstehen lokal mit Web Audio. Externe Grafik-, Schrift- oder Audiodienste werden beim Spielen nicht benötigt.</p>
        </section>
        <section class="page-section">
          <h2>Texte und Transparenz</h2>
          <p>Die Seiten <a href="/impressum">Impressum</a>, <a href="/datenschutz">Datenschutz</a> und <a href="/mario-und-aik">Mario &amp; Aik</a> orientieren sich an den von Mario vorgegebenen Seiten <a href="https://mishmash.work/legal-notice" ${external}>Legal notice</a>, <a href="https://mishmash.work/privacy" ${external}>Privacy</a> und <a href="https://mishmash.work/mario-and-aik" ${external}>Mario &amp; Aik</a> auf mishmash.work.</p>
          <p>Die Inhalte wurden auf Obstgartenwache, Cloudflare Workers, die lokale Spielberechnung und die optionale Fortschrittsspeicherung angepasst. Die Hostingangaben der Mishmash-Vorlage gelten nicht automatisch für dieses Spiel.</p>
        </section>
        <section class="page-section">
          <h2>Weiterbauen und Rückmeldungen</h2>
          <p>Der eigene Quellcode steht unter der MIT-Lizenz im Repository. Namen, Porträts und fremde Werke sind dadurch nicht automatisch mitlizenziert. Bei Fragen zu den persönlichkeitsbezogenen Mario-&amp;-Aik-Illustrationen hilft Mario über die im <a href="/impressum">Impressum</a> genannten Kontaktdaten weiter.</p>
          <p>Das Repository dokumentiert, wo das Spiel veröffentlicht wird und was daraus gebaut wurde. Es erfasst nicht, wer gerade spielt. Wer etwas ergänzt oder eine eigene Variante baut, kann den Projektlink freiwillig über GitHub oder per Nachricht mit Mario teilen.</p>
        </section>
        <p class="eyebrow">Quellenstand: 27. November 2026</p>
      </div>`
  }
];
