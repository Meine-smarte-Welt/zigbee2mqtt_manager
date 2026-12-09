| 🇩🇪<br>**Deutsch** | [🇬🇧<br>**English**](README.en.md) | [🇳🇱<br>**Nederlands**](README.nl.md) | [🇫🇷<br>**Français**](README.fr.md) | [🇪🇸<br>**Español**](README.es.md) | [🇮🇹<br>**Italiano**](README.it.md) | [🇷🇸<br>**Српски**](README.sr.md) | [🇷🇴<br>**Română**](README.ro.md) |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|

[![YouTube abonnieren](https://img.shields.io/badge/YouTube-Abonnieren-FF0000?logo=youtube&logoColor=white)](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1)
[![Facebook](https://img.shields.io/badge/Facebook-Folgen-1877F2?logo=facebook&logoColor=white)](https://www.facebook.com/meinesmartewelt)
[![Instagram](https://img.shields.io/badge/Instagram-Folgen-E4405F?logo=instagram&logoColor=white)](https://www.instagram.com/meinesmartewelt)
[![TikTok](https://img.shields.io/badge/TikTok-Folgen-000000?logo=tiktok&logoColor=white)](https://www.tiktok.com/@meinesmartewelt)
[![Blog](https://img.shields.io/badge/Blog-Lesen-3b6642)](https://meinesmartewelt.de)
[![Unterstützen](https://img.shields.io/badge/Unterst%C3%BCtzen-Linktree-ed8c2a)](https://meinesmartewelt.de/linktree)

![Zigbee2MQTT Manager – Banner](docs/images/zigbee2mqtt_manager.webp)

# Zigbee2MQTT Manager für Home Assistant

📖 **Ausführliche Anleitung mit Hintergründen:** [Zigbee2MQTT Manager für Home Assistant auf meinesmartewelt.de](https://meinesmartewelt.de/zigbee2mqtt-manager-home-assistant/)

<p>
  <a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=Meine-smarte-Welt&amp;repository=zigbee2mqtt_manager&amp;category=integration"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Repository in Home Assistant öffnen" height="32"></a>
</p>

Zigbee2MQTT verwalten, ohne Home Assistant zu verlassen: Geräte, Batterien, Firmware-Updates, Gruppen, Bindings und Bridge in einer Dashboard-Karte – als HACS-Integration. Aufbau und Design orientieren sich an der Karte von [FRITZ!Box Anrufe](https://github.com/Meine-smarte-Welt/fritzbox_anrufe): Symbol-Kategorien, Zeilenlisten, Detail-Popup, Akkordeon-Abschnitte, grafischer Editor und frei einstellbare Farben.

## Inhalt

- [Funktionsumfang](#funktionsumfang)
- [Neu in 1.6.2](#neu-in-162)
- [Neu in 1.6.1](#neu-in-161)
- [Neu in 1.6.0](#neu-in-160)
- [Neu in 1.5.1](#neu-in-151)
- [Neu in 1.5.0](#neu-in-150)
- [Neu in 1.4.0](#neu-in-140)
- [Neu in 1.3.0](#neu-in-130)
- [Neu in 1.2.1](#neu-in-121)
- [Bilder](#bilder)
- [Voraussetzungen](#voraussetzungen)
- [Installation](#installation)
- [Die Karte](#die-karte)
- [Farben](#farben)
- [Mehrere Instanzen (mehrere Sticks)](#mehrere-instanzen-mehrere-sticks)
- [Services](#services)
- [Ereignisse für Automationen](#ereignisse-für-automationen)
- [Sensoren](#sensoren)
- [Versionsanzeige und Update-Hinweis](#versionsanzeige-und-update-hinweis)
- [Notification Center (optional)](#notification-center-optional)
- [Einstellungen der Integration](#einstellungen-der-integration)
- [Sicherheit](#sicherheit)
- [Bekannte Einschränkungen](#bekannte-einschränkungen)
- [Fehlerbehebung](#fehlerbehebung)
- [Versionshistorie](#versionshistorie)
- [Datei-Integrität](#datei-integrität)

## Funktionsumfang

Die Karte hat sieben Kategorien in einer Symbolleiste (unter ca. 480 px Kartenbreite nur Symbole). Jede Kategorie ist einzeln ein- und ausblendbar.

| Kategorie | Was es kann |
|---|---|
| **Geräte** | Liste mit Erreichbarkeit, Modell, Signal, Batterie, „zuletzt gesehen“; Statistik-Chips als Filter (Offline / Batterie niedrig / Updates); Suche; Sortierung; **Gruppieren** nach Hersteller oder Geräteklasse; **Filter** (Status, Strom, Signal, …) |
| **Batterie** | Batteriegeräte, niedrigster Stand zuerst; Farben nach niedriger und kritischer Schwelle |
| **Updates** | Installierte vs. verfügbare Firmware; „Alle prüfen“ und „Alle nacheinander installieren“ als Hintergrundauftrag mit Fortschritt und Abbruch |
| **Gruppen** | Anlegen, umbenennen, löschen; Mitglieder hinzufügen und entfernen |
| **Bindings** | Übersicht aller Geräte-Verknüpfungen; Lösen; Neu verknüpfen im Geräte-Popup |
| **Netzwerk** | **Netzwerkkarte** aus den Nachbartabellen der Router: oben Coordinator, Router und Endgeräte als Wolken, darunter je Router ein Akkordeon mit seinen Verbindungen; Knopf zur Zigbee2MQTT-Oberfläche |
| **Einstellungen** (Zahnrad) | **App- und Zigbee2MQTT-Version** (automatischer Update-Check, farbiger Release-Link und persistente HA-Benachrichtigung), Status, Koordinator, Pairing, Bridge-Optionen, Neustart, Ereignisprotokoll, **Notification Center** |

**Geräte-Popup** (Tipp auf eine Zeile) mit Akkordeon-Abschnitten: Informationen · **Funktionen (Expose)** · **Entitäten (für Automationen)** · Umbenennen (mit Liste der betroffenen HA-Entitäten) · Geräteoptionen (Formular aus dem Z2M-Optionsschema) · Firmware · Bindings · Gruppen · Entfernen.

Der Abschnitt **Funktionen (Expose)** zeigt alle Funktionen, die Zigbee2MQTT für das Gerät bereitstellt (z. B. Schalter, Helligkeit, Farbe, Temperatur, Linkqualität): mit Namen, Eigenschaft, **aktuellem Wert** samt Einheit, Zugriff (Lesen / Schreiben / Abfragen), Wertebereich bzw. Auswahlwerten, Beschreibung und Kennzeichnung als Konfiguration oder Diagnose. Zusammengesetzte Funktionen (z. B. Farbe x/y) und Gruppen wie Licht oder Schalter werden aufgelöst und gruppiert; ab neun Funktionen gibt es ein Filterfeld. Solange der Abschnitt offen ist, aktualisieren sich die Werte, sobald das Gerät etwas sendet (höchstens alle 3 Sekunden). **Schreibbare Schalter** (Ja/Nein-Funktionen, z. B. der Status einer Steckdose oder eines Lichts) lassen sich direkt umlegen: Der neue Wert wird sofort angezeigt und kurz danach vom Gerät bestätigt. Ist der Wert noch unbekannt, erscheinen stattdessen die Knöpfe „An“ und „Aus“. Alle anderen Funktionen werden nur angezeigt; steuern lässt sich das Gerät dafür wie bisher über seine Home-Assistant-Entitäten. Mit `read_only: true` entfallen die Schalter.

**Gruppieren und Filtern** (Geräte, Batterie und Updates): Die Auswahl **Gruppieren** fasst die Liste als Akkordeon nach **Hersteller** oder **Geräteklasse** zusammen (Lampen, Steckdosen & Schalter, Heizung & Klima, Rollos & Jalousien, Schlösser, Lüfter, Taster & Fernbedienungen, Sensoren, Sonstige). Jede Gruppe zeigt die Anzahl und, falls vorhanden, die Offline-Geräte; die zwei Symbole neben der Auswahl klappen alle Gruppen auf oder zu. Der einklappbare Bereich **Filter** grenzt die Liste ein: Status (online / offline), Stromversorgung (nur Batterie / nur Netzbetrieb / Batterie niedrig), Signal (gut / mittel / schwach), Netzwerk-Rolle (Router / Endgerät), Firmware (Update verfügbar), zuletzt gesehen (vor mehr als 24 Stunden / 7 Tagen), in keiner Zigbee-Gruppe, Hersteller und Geräteklasse. Mehrere Filter gelten gleichzeitig; aktive Filter erscheinen als kleine Chips, die sich mit einem Tipp entfernen lassen. Die Geräteklasse leitet die Integration aus den Funktionen des Geräts ab (Zigbee2MQTT liefert keine feste Klasse); Geräte ohne bekannte Funktionen landen unter „Sonstige“. Ohne aktive Z2M-Verfügbarkeit wird „online/offline“ wie beim Statuspunkt aus „zuletzt gesehen“ abgeleitet. Bei aktiver Gruppierung gilt `max_rows` nicht.

**Raum, HA-Gerät und Beschreibung (seit 1.2.0):** Die Geräteliste zeigt hinter dem Modell den **Raum** aus Home Assistant (über das zugehörige MQTT-Gerät ermittelt; Option `show_area`). Im Popup stehen zusätzlich der Name des **Home-Assistant-Geräts** und, falls in Zigbee2MQTT hinterlegt, die **Beschreibung** des Geräts (Z2M-Einstellung `description`). Mit `show_description: true` (Standard) erscheint sie als zweite Zeile in der Liste und hervorgehoben oben im Popup. Die Suche berücksichtigt Raum, HA-Gerät und Beschreibung, und unter **Gruppieren** gibt es zusätzlich **Raum**. Ändern sich Raum oder Gerätename in Home Assistant, zieht die Karte nach. Die Beschreibung lässt sich im Popup im Abschnitt **Beschreibung** bearbeiten (Textfeld, höchstens 500 Zeichen; **Speichern** schreibt ihn über Zigbee2MQTT in die Geräteeinstellung `description`, ein leeres Feld entfernt ihn; nicht im Nur-lesen-Modus).

**Deaktivierte Geräte (seit 1.2.0, Issue #7):** In Zigbee2MQTT deaktivierte Geräte (`disabled: true`) gelten nicht mehr als offline. Sie zählen nicht bei „Offline“, in den Sensoren, im Störungs-Sensor und in den Meldungen ans Notification Center, sondern haben den eigenen Status „Deaktiviert“ (Abzeichen, Filter **Status → Deaktiviert**, Zähler `disabled`). Der Chip **Deaktiviert** (nur sichtbar, wenn es solche Geräte gibt) filtert die Liste, und der Sensor **Deaktivierte Geräte** zählt sie und führt die Namen als Attribut.

**Lange nichts gehört (seit 1.2.0):** Meldet Zigbee2MQTT ein Gerät als online, es sendet aber seit mehr als N Stunden nichts mehr (Standard 24, unter **Konfigurieren** einstellbar, 0 = aus), bekommt es das orange Abzeichen „lange still“, einen orangen Statuspunkt und die Zeit seit der letzten Nachricht in Orange. Dazu gibt es den Chip **Lange still** (nur sichtbar, wenn es solche Geräte gibt) und den Filter **Status → Lange nichts gehört**. Die Zeit seit der letzten Nachricht („vor 5 Sekunden“, „vor 3 Minuten“) steht in jeder Zeile; mit der Sortierung **Zuletzt gesehen (alt zuerst)** stehen die stillsten Geräte oben. Voraussetzung ist `advanced.last_seen: ISO_8601` in Zigbee2MQTT. Die Anzeige ist informativ; den Störungs-Sensor löst sie nur aus, wenn du das einschaltest.

**Entitäten kopieren:** Der Popup-Abschnitt **Entitäten (für Automationen)** listet die Home-Assistant-Entitäten des Geräts mit einem Kopieren-Symbol je Zeile. Das Kopieren-Symbol in der Popup-Kopfzeile schreibt alle Entitäts-Namen (einer pro Zeile) in die Zwischenablage, zum Beispiel zum Einfügen in Automationen und Skripte. Erlaubt der Browser die Zwischenablage nicht (sie braucht HTTPS), erscheint der Text markiert in einem Feld zum Kopieren mit Strg+C.

Weitere Punkte:

- **Zwischenspeicher:** Batterie, Signal, OTA-Status und „zuletzt gesehen“ überleben einen Home-Assistant-Neustart (Z2M sendet Gerätezustände nicht retained).
- **Gruppen sind keine Geräte mehr:** Gruppen-Topics tauchen nicht als Phantomgerät in der Liste auf.
- **Zwei-Klick-Bestätigung** statt Browser-Dialog bei riskanten Aktionen (Entfernen, Update, Neustart, Lösen, Löschen).
- **Nur lesen:** `read_only: true` blendet alle Bedienelemente zum Ändern aus (Wandtablets).
- **Zoom:** `zoom` skaliert die ganze Karte.
- **Sprachen:** Deutsch, Englisch, Niederländisch, Französisch und Spanisch (nach Home-Assistant-Sprache).
- **Diagnose-Download** mit anonymisierten Namen und IEEE-Adressen.

## Neu in 1.6.2

- **Alle Funktionen sind jetzt geprüft:** Kategorien ausblenden, Notification Center und externer MQTT-Broker (Rückmeldungen „funktioniert“ aus der Karte). Badges, Haken und Kreuz entfallen, die Funktionen bleiben. Neue Funktionen werden wieder als experimentell gekennzeichnet.
- **Mehrspaltige Geräteliste abschaltbar (Wunsch aus den Rückmeldungen):** Unter **Einstellungen → Kategorien** wählst du jetzt die **Spalten der Geräteliste** (Wie im Karteneditor, Automatisch, 1 bis 4). „1“ schaltet die Spalten ab. Das gilt für diesen Browser und auch im Seitenleisten-Eintrag, der bisher immer „Automatisch“ nutzte.
- **Meine smarte Welt:** Unter **Einstellungen** gibt es zusätzlich „Unterstützen“ (Linktree), der YouTube-Link führt direkt zum Abo. Einrichtungs- und Optionsdialog zeigen einen kurzen Hinweis darauf. Alle Funktionen bleiben ohne Abo oder Spende nutzbar.

## Neu in 1.6.1

- **Fünf Funktionen sind jetzt geprüft:** Zahlenwerte setzen, eigene Gerätebilder, mehrspaltige Geräteliste, Statistik, Netzwerkbaum (Rückmeldungen „funktioniert“ aus der Karte). **Experimentell bleiben:** Kategorien ausblenden, Notification Center, externer MQTT-Broker.
- **Hinweis nach Rückmeldung ausblenden (Issue #32):** Bei experimentellen Funktionen verschwindet das Badge nach deiner Rückmeldung, je Home-Assistant-Benutzer und Version. Unter **Einstellungen** bleiben sie aufgelistet. Der Merker liegt in den Benutzerdaten von Home Assistant.

## Neu in 1.6.0

- **Experimentelles ist immer sichtbar und aktiv.** Der Hauptschalter in den Optionen, `show_experimental` und die Schalter je Funktion entfallen. Alte gespeicherte Werte werden ignoriert. Das ersetzt die Beschreibung unter „Neu in 1.4.0“.
- **Badge „Experimentell“** mit Haken (funktioniert) und Kreuz (Fehler); alle experimentellen Funktionen stehen als Liste unter **Einstellungen** und in [EXPERIMENTELL.md](EXPERIMENTELL.md).
- Der Reiter **Bridge** heißt jetzt **Einstellungen**, mit Rückmeldung, Wunsch, Kategorien und „Meine smarte Welt“.
- **Statistik** ist ein normaler Reiter (`show_statistics`). Die Geräteliste ist auf breiten Karten mehrspaltig (`list_columns: 1` schaltet das ab).
- **Zahlenwerte setzen** fragt jetzt vor dem Senden nach.

## Neu in 1.5.1

- **Statistik, Online/Offline (Fehlerbericht):** Meldet Zigbee2MQTT keine Verfügbarkeit, zeigte der Reiter „0 Online, 0 Offline“, und die Geräte standen nur unten im Balken „unbekannt“. Jetzt gibt es eine Kachel **Unbekannt** und, solange kein Gerät Online oder Offline meldet, einen Hinweis, `availability: true` in Zigbee2MQTT zu aktivieren.
- **Foto aufnehmen auf Android (Fehlerbericht):** Der Knopf öffnete denselben Datei-Dialog wie „Hochladen“. Jetzt öffnet sich auch auf Smartphone und Tablet zuerst die **eigene Kameraansicht** (nur mit HTTPS). Ohne HTTPS oder ohne Kamerazugriff fällt die Karte auf die Kamera-App des Geräts über das Dateifeld zurück. Wird die Kamera ausdrücklich verweigert, erscheint ein Hinweis.
- **Funktionen (Expose) im Popup (Fehlerbericht):** Der zweite Scrollbalken ist weg (die Liste scrollt nicht mehr für sich), und bei Zahlenfeldern steht die Beschriftung jetzt **über** dem Regler. Vorher wurde sie neben dem Regler zusammengequetscht (zum Beispiel „ti  mer“ statt `timer`).
- Vollständig abwärtskompatibel; neu ist nur ein Übersetzungsschlüssel der Karte (`st_avail_hint`).

## Neu in 1.5.0

> **Teststand:** Backend (Netzwerkaufbau, Statistik, Bildprüfung) mit Testprogrammen; Karte in Chrome (Headless) mit simulierten Daten: alle Reiter, Regler und Direkteingabe (auch negative Werte), Statistik, Bild hochladen (große JPEG- und PNG-Datei, Skalierung auf höchstens 640 Pixel), Foto mit einer simulierten Kamera, Bild entfernen, alle neun Sprachvarianten, ohne JavaScript-Fehler. **Nicht** an echter Hardware, nicht in einer laufenden Home-Assistant-Installation, nicht mit einer echten Kamera und nicht in der Companion-App.

- **Netzwerkkarte folgt den gemeldeten Eltern-Knoten (Issue #31):** Der Router-Baum wird jetzt aus der Beziehung `relationship` der Nachbartabellen gebaut (0 = Eltern-Knoten); die LQI-Näherung dient nur noch als Ausweichlösung für Router ohne gemeldeten Eltern-Knoten. Zyklen werden aufgelöst. Im Router-Akkordeon unter der Karte steht, woher der Eltern-Knoten stammt (gemeldet oder geschätzt) und, falls abweichend, der günstigste Weg. **Das ersetzt das bisherige Verhalten ohne Schalter.**
- **Zahlenwerte mit Regler und Direkteingabe, auch negativ (Issue #26, weiter experimentell `expose_numeric_edit`):** Schreibbare Zahlen haben einen Regler und ein Eingabefeld, die sich gegenseitig nachführen. Negative Werte sind möglich (zum Beispiel Offset oder Kalibrierung), auch in den Geräteoptionen. Ohne Grenzen von Zigbee2MQTT bleibt das Feld frei, der Regler nutzt einen weichen Bereich.
- **Statistik (neu, experimentell `statistics_tab`):** Eigener Reiter mit Kacheln und Balken: Gerätearten, Stromversorgung, Hersteller und Modelle, Signalqualität (gut/mittel/schwach), Batterie, zuletzt gesehen, Firmware-Stand und Netzdaten. Die Auswertung läuft im Backend.
- **Eigene Gerätebilder (neu, experimentell `device_images`):** Im Popup unter **Bild** ein Foto **hochladen** oder mit der **Kamera aufnehmen**. Das Bild wird vor dem Hochladen im Browser verkleinert (höchstens 640 Pixel, Vorschau 160 Pixel); das Backend prüft Format und Größe erneut. Das eigene Bild ersetzt in Liste und Popup das Standardbild. Auf dem Smartphone öffnet sich die Kamera-App, am Desktop eine Kameraansicht (nur mit HTTPS).
- **Logo als Symbol:** Das Logo steht in Home Assistant als Symbol `zmm:logo` zur Verfügung (zum Beispiel in Kacheln und Schaltflächen). Ein Symbol mit dem Präfix `mdi:` lässt sich von einer Integration nicht ergänzen; deshalb ein eigener Symbolsatz.
- **Serbisch in der Karte (Dank an Brano, PR #29)** und **rumänische README (Dank an den Autor von PR #30)** übernommen.
- **Version 1.4.0 → 1.5.0 vollständig abwärtskompatibel:** Es wurde nichts entfernt oder umbenannt; neu sind die Aktionen `set_image` und `remove_image`, der WebSocket-Befehl `zigbee2mqtt_manager/images`, die experimentellen Funktionen `device_images` und `statistics_tab` sowie das Symbol `zmm:logo`.

## Neu in 1.4.0

> **Teststand:** Geprüft mit Testprogrammen (Python-Backend in einer echten Home-Assistant-Testumgebung) und in Chrome (Headless) mit Daten, die das Backend selbst erzeugt hat. **Nicht** an echter Hardware, nicht in einer laufenden Home-Assistant-Installation, nicht in der Companion-App (Details unter [Bekannte Einschränkungen](#bekannte-einschränkungen)).

- **Experimentelle Funktionen (neu):** Neue Funktionen sind ab dieser Version zunächst **experimentell** und **standardmäßig unsichtbar**. Dreistufig: (1) **Hauptschalter** *Experimentelle Funktionen* unter **Konfigurieren** (Standard: aus), (2) Kartenschlüssel `show_experimental` (Standard: aus; im Editor in der Gruppe **Experimentell**; die Seitenleiste zeigt sie immer), (3) **Schalter je Funktion** in der Karte unter **Bridge → Experimentell** (Standard: aus). Ist etwas davon aus, ändert sich gegenüber 1.3.1 nichts; das Backend verhält sich dann so, als gäbe es die Funktion nicht. Welche Funktionen es gibt, steht in `EXPERIMENTELL.md`.
- **Zahlenwerte direkt setzen (Issue #26, experimentell `expose_numeric_edit`):** Im Popup unter **Funktionen (Expose)** erscheint für schreibbare Zahlen (zum Beispiel Helligkeit, Kalibrierung) ein Eingabefeld mit Knopf **Setzen** (auch mit Enter). Min, Max und Schrittweite kommen von Zigbee2MQTT; das Backend prüft Zahl, Bereich und Schrittweite erneut und sendet an `<Base-Topic>/<Name>/set`. Nur Administratoren, nicht im Nur-lesen-Modus; verschachtelte Funktionen (zum Beispiel Farbe) bleiben ausgenommen. Aufzählungen und Textfelder sind weiterhin nicht bearbeitbar.
- **Geräteliste in mehreren Spalten (Issue #24, experimentell `list_columns`):** Neuer Kartenschlüssel `list_columns` (`auto`, `1`, `2`, `3`, `4`; Standard `auto`) – wirkt nur, wenn die Funktion eingeschaltet ist. Die Spaltenzahl richtet sich nach der **Breite der Karte** (nicht des Bildschirms): 2 Spalten ab 640 px, 3 ab 960 px, eine Vorgabe von 2 bis 4 wird bei schmaler Karte verringert. Gilt auch für gruppierte Listen.
- **Italienisch (Dank an Salvatore Scalzi, PR #25):** Neue Sprache `it` für Integration, Karte und Notification-Center-Texte. Eine italienische README gibt es nur gekürzt. Die Texte stammen aus dem Pull Request; die Texte der neuen Funktionen habe ich ohne Muttersprachler ergänzt.
- **Serbisch, Notification-Center-Texte und Entitätsnamen (Dank an Brano, PR #28):** `sr` und `sr-Latn` im Notification Center, Korrektur der Entitätsnamen (offline). Die Karte unterscheidet dabei weiter `sr-Latn` von `sr`. Aus dem Pull Request wurde der Teil für die Karte nicht übernommen, weil er nur die veraltete Datei `frontend/zigbee2mqtt-manager-card.js` betraf (siehe Bekannte Einschränkungen).
- **Version 1.3.1 → 1.4.0 vollständig abwärtskompatibel:** Es wurde nichts entfernt oder umbenannt; neu sind nur die Aktion `experimental_set_feature`, die Option `experimental_enabled` (und `experimental_features`), die Kartenschlüssel `show_experimental` und `list_columns` sowie ein Block `experimental` im Diagnose-Download.

## Neu in 1.3.0

> **Teststand:** Alles hier Beschriebene ist gegen simulierte Daten geprüft, **nicht an echter Hardware** (Details unter [Bekannte Einschränkungen](#bekannte-einschränkungen)).

- **Symbol der Integration neben dem Titel (Wunsch):** Links vom Kartentitel erscheint das Symbol der Integration. Im Karteneditor unter **Darstellung** lässt es sich mit dem Schalter **Symbol der Integration neben dem Titel anzeigen** (`show_title_icon`, Standard: an) ein- und ausschalten; in YAML: `show_title_icon: false`. Es wirkt nur, wenn der Titel angezeigt wird. Die Bilddatei (`zigbee2mqtt-manager-icon.png`) liegt im `www`-Ordner der Integration; lässt sie sich nicht laden, erscheint der Titel einfach ohne Symbol.
- **Karteneditor in mehreren Sprachen (Issue #22, Dank an @robex2005):** Beschriftungen, Hilfetexte, Abschnittstitel, Farbfelder und die Versionsanzeige im Editor richten sich nach der Home-Assistant-Sprache: Deutsch (unverändert), Englisch, Niederländisch, Französisch, Spanisch und Rumänisch. Serbisch (`sr`, `sr-Latn`) und andere Sprachen fallen im Editor auf Englisch zurück. Die niederländischen, französischen, spanischen und rumänischen Editor-Texte stammen von mir und sind **nicht von Muttersprachlern geprüft**.
- **Rumänisch (Dank an @robex2005, PR #21):** Neue Sprache `ro` für Integration (Einrichtung, Optionen, Entitätsnamen, Services), Karte, Willkommensmeldung und Notification-Center-Texte. Die Texte stammen aus dem Pull Request; die zehn Texte der neuen Funktionen (Zoom, verlorene Geräte), die Texte zur Beschreibung, der Hinweis zum Verschieben der Karte und die beiden Optionstexte sind von mir ohne Muttersprachler ergänzt. Eine rumänische README gibt es noch nicht. Die neuen Texte dieser Version sind ebenfalls ohne Muttersprachler ergänzt.
- **Issues #19 und #20:** betreffen laut den Kommentaren die Integration *FRITZ!Box Netzwerk*, nicht diese; hier wurde nichts geändert.
- **Netzwerkkarte in der Karte (Kategorie Netzwerk):** Oben steht die Zeichnung nach dem Vorbild von [FRITZ!Box Netzwerk](https://github.com/Meine-smarte-Welt/fritzbox_netzwerk): links der **Coordinator**, nach rechts die **Router** (eine Spalte je Sprung), daran je Router eine gestrichelte **Wolke** mit der Zahl seiner Endgeräte. Die Zahl an der Linie ist die Verbindungsqualität (LQI). Ein Tipp auf einen Router öffnet das Geräte-Popup, ein Tipp auf eine Wolke klappt das passende Akkordeon auf. Darunter gibt es **je Coordinator und Router ein Akkordeon** mit **Verbindungen zu Routern** (Name, Beziehung Elternknoten / Kind / Nachbar, Signal) und **Endgeräten** (Name, Signal); Endgeräte ohne bekannte Verbindung stehen in einem eigenen Akkordeon. Der Knopf **Netz neu einlesen** (Zwei-Klick-Bestätigung, nur Administratoren, nicht im Nur-lesen-Modus) fragt bei Zigbee2MQTT die Netzwerkkarte ab. Zigbee2MQTT liest dafür **jedes Gerät einzeln** aus; das dauert je nach Netz mehrere Minuten und belastet das Zigbee-Netz (nach 10 Minuten bricht die Integration ab). Das Ergebnis wird gespeichert und übersteht Neustarts; „Stand: vor …“ zeigt das Alter. Der Knopf **Zigbee2MQTT-Oberfläche öffnen** bleibt (Adresse wie bei 1.2.1). *Ungeprüft an echter Hardware:* Aufbau und Dauer der Antwort von Zigbee2MQTT. **Wichtig zur Genauigkeit:** Zigbee2MQTT liefert Nachbartabellen, keine festen Routen. Die Karte hängt jeden Router an den Weg zum Coordinator mit den geringsten Kosten (starke Verbindungen, wenige Sprünge) und jedes Endgerät an den Router, der es als Kind führt (sonst an die beste Verbindung). Das ist eine **Näherung**; die echten Routen können abweichen. Die Zeichnung wird in Originalgröße angezeigt und scrollt in schmalen Karten waagerecht. **Zoom:** Über der Zeichnung gibt es einen **Zoombalken** mit Knöpfen für Verkleinern, Vergrößern, **Einpassen** und 100 %; am Smartphone zoomst du mit **zwei Fingern** (auseinanderziehen / zusammenschieben), am Desktop zusätzlich mit **Strg + Mausrad**. Der Zoom reicht von 15 bis 300 % und wird im Browser gemerkt. **Verschieben:** Mit gedrückter linker Maustaste ziehst du die Zeichnung nach links, rechts, oben und unten (nur Maus; am Smartphone wischst du wie gewohnt). Am Desktop hat die Zeichnung eine feste Höchsthöhe (78 % der Fensterhöhe, höchstens 760 px) und scrollt dann auch senkrecht, was bei großem Zoom nötig ist. Ein einfacher Klick auf einen Router öffnet weiter das Popup, nach dem Ziehen wird der Klick unterdrückt. *Das Ziehen ist nur mit simulierten Mausereignissen im Headless-Browser (Chromium) geprüft, nicht in einer echten Home-Assistant-Installation.* *Die Zwei-Finger-Geste ist nur mit simulierten Touch-Ereignissen im Headless-Browser geprüft, nicht auf einem echten Smartphone und nicht in der Companion-App.* Router ohne bekannten Weg erscheinen orange gestrichelt unter dem Coordinator.
- **Offline-Status ignorieren (Issue #15):** Im Geräte-Popup gibt es den Abschnitt **Überwachung** mit dem Schalter **Offline-Status ignorieren** (nur Administratoren). Ein so markiertes Gerät zählt nicht als offline: keine Störung, kein Ereignis, keine Meldung ans Notification Center, kein Eintrag bei „Offline“. Es hat den Status **Offline, wird ignoriert** (Abzeichen und Filter **Status → Offline ignoriert**). Gedacht für z. B. Lampen hinter einem Wandschalter. Die Auswahl gilt je Gerät und übersteht Neustarts; ob das Gerät erreichbar ist, siehst du weiterhin im Popup.
- **Beschreibung anzeigen (Issue #16):** Das Feld **Beschreibung** aus Zigbee2MQTT (Z2M-Einstellung `description`, zum Beispiel für Standort und Datum des Batteriewechsels) steht jetzt an drei Stellen: als **kursive Zeile in der Geräteliste**, **hervorgehoben oben im Geräte-Popup** und zum Bearbeiten im Popup-Abschnitt **Beschreibung** (nur Administratoren). Bisher hieß dein eigener Text in der Karte *Kommentar*, während *Beschreibung* der Herstellertext des Produkts war; das ist jetzt umgekehrt: dein Text heißt **Beschreibung**, der Herstellertext **Produktbeschreibung**. Die Karteneinstellung heißt jetzt `show_description` (Standard: an; im Editor **Beschreibung aus Zigbee2MQTT in der Liste anzeigen**). Der alte Schlüssel `show_comment` wird ignoriert: Er war bis 1.2.2 standardmäßig aus, und der Karteneditor hat ihn in viele Karten als `false` geschrieben, sodass die Beschreibung trotz neuem Standard unsichtbar blieb. Wer die Zeile ausblenden will, setzt `show_description: false`. Die Integration liest den Text aus den Einstellungen von Zigbee2MQTT (`bridge/info`); fehlt das Gerät dort, nimmt sie das Feld `description` aus der Geräteliste (`bridge/devices`).
- **Zahlen eintippen statt nur schieben (Issue #17):** Unter **Einstellungen → Geräte & Dienste → Zigbee2MQTT Manager → Konfigurieren** haben die Regler (Batterie niedrig und kritisch in %, „Lange nichts gehört“ in Stunden, „Verloren“ in Tagen, Batterie-Schwelle bei der Einrichtung) jetzt **daneben ein Eingabefeld**: Du kannst den Wert genau eintippen oder weiter schieben. Im grafischen Karteneditor sind `max_rows` und `zoom` ebenfalls **Eingabefelder**. *Ungeprüft:* Der Options-Dialog wurde nicht in einer laufenden Home-Assistant-Installation geöffnet. *Hinweis:* Der Teil des Issues zum *Matter Manager* ist ein anderes Projekt und wurde hier nicht geändert.
- **Externer MQTT-Broker (Issue #14, experimentell):** Bei der Einrichtung und unter **Neu konfigurieren** gibt es optional Adresse, Port, Benutzername, Passwort und TLS eines **eigenen MQTT-Brokers**. Ist die Adresse leer (Standard), nutzt die Integration wie bisher die MQTT-Integration von Home Assistant. Mit Adresse verbindet sie sich selbst (paho-mqtt) mit diesem Broker, etwa für Zigbee2MQTT an einem zweiten Standort im VPN; die Einrichtung testet die Verbindung. Ohne die MQTT-Integration von Home Assistant für diesen Broker kennt Home Assistant diese Geräte nicht: **Raum, HA-Gerät und die Entitäten-Liste bleiben leer**, nur die Zigbee2MQTT-Daten erscheinen. Pro Broker und Base-Topic ist nur ein Eintrag möglich. Das Passwort steht im Konfigurationseintrag von Home Assistant (nicht im Diagnose-Download). *Ungeprüft* gegen einen echten externen Broker.
- **Zigbee2MQTT-Update-Prüfung (Dank an @seebaer1976, PR #18):** Die Integration prüft beim Start und alle 12 Stunden bei GitHub (Koenkk/zigbee2mqtt), ob es eine neuere Zigbee2MQTT-Version gibt. Unter **Bridge → Status** steht hinter der Z2M-Version grün **Aktuell** oder orange **Update verfügbar: {Version}** mit Link zu den Release-Notizen; **Jetzt prüfen** startet die Abfrage sofort (nicht im Nur-lesen-Modus). Gibt es ein Update, erscheint zusätzlich eine persistente Home-Assistant-Benachrichtigung je Instanz, die nach einem Abgleich ohne Update wieder verschwindet. Zigbee2MQTT wird nicht automatisch installiert, du aktualisierst manuell auf dem Z2M-Server bzw. im Docker-Container. Ist GitHub nicht erreichbar, steht „Prüfung nicht möglich“. Texte in allen Sprachen ergänzt. *Ungeprüft:* die Abfrage gegen GitHub und die Benachrichtigung in einer echten Home-Assistant-Installation.
- **Verlorene Geräte erkennen:** Zigbee2MQTT meldet ein verschwundenes Gerät nur, wenn die Verfügbarkeit (`availability`) aktiv ist, bei Batteriegeräten erst nach Stunden; sonst bleibt es mit seinen letzten Werten stehen. Neu unter **Konfigurieren**: **„Verloren“ nach (Tagen)** (Standard 7, 0 = aus). Ein Gerät, von dem seit länger keine Nachricht kam, gilt als **offline**: roter Punkt, Abzeichen **verloren**, Hinweis „letzte Nachricht …“. Es zählt bei „Offline“, im Störungs-Sensor, in den Ereignissen und im Notification Center und lässt sich mit **Status → Verloren** filtern. Der Schalter **Offline-Status ignorieren** (je Gerät) schaltet das ab, sinnvoll für Taster oder Kontakte, die wochenlang nichts senden. Gespeicherte (retained) Werte des Brokers zählen nicht mehr als neue Nachricht. Die Zeit kommt aus `last_seen` von Zigbee2MQTT (`advanced.last_seen: ISO_8601`), sonst aus der letzten empfangenen Nachricht. *Ungeprüft in Home Assistant und an echter Hardware; nur die Fristberechnung und die Anzeige sind mit simulierten Daten geprüft. Geräte, die von Natur aus selten senden, können fälschlich als verloren gelten: Frist erhöhen oder Offline-Status ignorieren.*
- **Schon in 1.2.2 behoben:** Die Issues #12 und #13 wurden mit 1.2.2 erledigt (siehe Versionshistorie).

## Neu in 1.2.1

- **Netzwerk aus der Hauptansicht:** Die Karte hat die eigene Kategorie **Netzwerk** (Symbol in der Leiste, abschaltbar mit `show_network`); ohne bekannte Adresse erklärt sie, wie du sie einträgst. In der Geräteliste und unter **Bridge → Status** gibt es den Knopf **Netzwerk**. Er öffnet die Zigbee2MQTT-Netzwerkkarte. Die Adresse kommt aus (1) dem Kartenschlüssel `network_url`, (2) der Integrations-Option **Adresse der Netzwerkkarte**, (3) der Z2M-Einstellung `frontend.url` (angehängt wird `/#/network`) oder (4) der Zigbee2MQTT-App in der Seitenleiste (Add-on mit Ingress). Findet sich keine Adresse, erscheint der Knopf nicht. Mit `show_network_link: false` blendest du ihn aus. *Ungeprüft:* ob der Pfad `/#/network` bei jeder Z2M-Version stimmt und ob die Erkennung der Add-on-Seitenleiste bei jeder Installation greift – trage sonst `network_url` ein (z. B. `/a0d7b954_zigbee2mqtt`).
- **Links zur Entität und zum Gerät:** Im Popup öffnet ein Tipp auf einen Entitäts-Namen (Abschnitt **Entitäten**) direkt den Dialog dieser Entität in Home Assistant; das Kopieren-Symbol bleibt. **Gerät öffnen** (Symbol in der Popup-Kopfzeile und Knopf im Abschnitt) führt zur Geräteseite in Home Assistant mit allen Entitäten. Voraussetzung ist, dass Home Assistant das MQTT-Gerät kennt.
- **Name in der Seitenleiste:** Unter **Konfigurieren** lässt sich der **Name in der Seitenleiste** festlegen (Standard „Zigbee2MQTT Manager“, höchstens 40 Zeichen). Er gilt auch als Titel des Panels – damit ist das Panel von der Zigbee2MQTT-App unterscheidbar. Das Symbol bleibt gleich. Die Änderung wirkt sofort, ohne Neustart.
- **Fehlende Geräte (Issue-Wunsch „Geräte verschwinden aus der Liste“):** Die Integration merkt sich jedes Gerät, das Zigbee2MQTT je gemeldet hat (Name, Hersteller, Modell, Bild, letzte Werte; überlebt Neustarts). Verschwindet ein Gerät aus der Z2M-Geräteliste, bleibt es **ausgegraut** mit dem Abzeichen **fehlt** sichtbar. Dazu gibt es den Chip **Fehlt**, den Filter **Status → Fehlt in Zigbee2MQTT**, den Sensor **Fehlende Geräte** (Namen als Attribut), das Ereignis `zigbee2mqtt_manager_device_missing`, einen Eintrag im Ereignisprotokoll und – falls aktiviert – die Meldungsart `device_missing` im Notification Center. Kommt das Gerät zurück, verschwindet die Markierung von selbst. **Vergessen** (im Popup bzw. **Alle fehlenden vergessen** im Filter „Fehlt“) entfernt es dauerhaft aus der Merkliste, nur für Administratoren. Nicht als fehlend zählen: Geräte, die du selbst über die Karte entfernst oder die Zigbee2MQTT als ausgetreten meldet (10 Minuten Schonfrist), und eine leere Geräteliste (z. B. beim Start der Bridge). Fehlende Geräte zählen nicht bei „Geräte“ und lösen keine Störung aus.
- **innr-Steckdosen ohne Bild (Behoben):** Bei Modellen mit Leerzeichen im Namen (z. B. `SP 120`) fehlte das Bild, weil die Karte die Adresse anders bildete als das Z2M-Frontend. Sie ersetzt jetzt wie Z2M `:`, Leerzeichen und `/` durch `-` und nutzt zusätzlich ein von Zigbee2MQTT gemeldetes Bild (`definition.icon`). *Ungeprüft* an den betroffenen Steckdosen; gibt es für ein Modell auf zigbee2mqtt.io kein Bild, bleibt das Symbol.
- **Base-Topic:** Die Option zeigt jetzt das aktuell verwendete Base-Topic im Beschreibungstext. Warum bei einem Update das Standard-Topic `zigbee2mqtt` gelten konnte, ließ sich im Code nicht nachvollziehen; die Integration ändert das Base-Topic nicht selbst. Prüfe es unter **Konfigurieren**, wenn nach einem Update keine Geräte erscheinen.
- **Sprachen:** Neu ist **Српски (Kyrillisch)** – README und Karte. Die Karte hat die wichtigsten Begriffe auf Serbisch übersetzt, übrige Texte erscheinen auf Englisch.

## Bilder

Die Screenshots zeigen den Stand 1.1.0; die Neuerungen aus 1.2.x (Netzwerk-Knopf, Links, fehlende Geräte) sind darauf noch nicht zu sehen.

![Geräteliste in der Karte](docs/images/zigbee2mqtt_manager_karte.webp)

![Funktionen (Expose) im Geräte-Popup](docs/images/zigbee2mqtt_manager_expose.webp)

![Gruppieren und Filtern](docs/images/zigbee2mqtt_manager_gruppierung.webp)

![Grafischer Karten-Editor](docs/images/zigbee2mqtt_manager_ui.webp)

## Voraussetzungen

- Home Assistant **2025.6** oder neuer
- Eingerichtete **MQTT-Integration**
- **Zigbee2MQTT 2.x** (Version 1.x wird erkannt und in der Karte als nicht unterstützt gemeldet)
- Empfohlen: in Zigbee2MQTT `availability: true` setzen, sonst gibt es keinen Online/Offline-Status. Für „zuletzt gesehen“ zusätzlich `advanced.last_seen: ISO_8601`.

## Installation

1. HACS → ⋮ → **Benutzerdefinierte Repositories** → URL dieses Repos, Kategorie **Integration**
2. „Zigbee2MQTT Manager“ installieren, Home Assistant neu starten
3. **Einstellungen → Geräte & Dienste → Integration hinzufügen → Zigbee2MQTT Manager**
4. Base-Topic eintragen (Standard `zigbee2mqtt`) und Schwelle für „Batterie niedrig“ wählen

Manuell: Ordner `custom_components/zigbee2mqtt_manager` nach `<config>/custom_components/` kopieren.

**Schnellzugriff (seit 1.2.0):** [Repository in HACS hinzufügen](https://my.home-assistant.io/redirect/hacs_repository/?owner=Meine-smarte-Welt&repository=zigbee2mqtt_manager&category=integration) · [Integration einrichten](https://my.home-assistant.io/redirect/config_flow_start/?domain=zigbee2mqtt_manager). Nach der Einrichtung erscheint in Home Assistant einmalig ein Hinweis, und die Integration legt in der Seitenleiste den Eintrag **Zigbee2MQTT** an (Home-Assistant-Panel, nur für Administratoren), der die Karte als ganze Seite zeigt – ohne dass du ein Dashboard bauen musst. Abschaltbar unter **Konfigurieren → Eintrag in der Seitenleiste**. Ein echtes Lovelace-Dashboard kann eine Integration nicht selbst anlegen (Home Assistant bietet dafür keine öffentliche Schnittstelle); eine fertige Vorlage liegt in `examples/dashboard-zigbee.yaml`.

## Die Karte

Die Integration liefert die Karte aus und trägt sie als Lovelace-Ressource ein (persistiert, mit `?v=<Version>` gegen veraltete Browser-Caches). Du musst nichts manuell hinzufügen. Läuft Lovelace im YAML-Modus, trage `/zigbee2mqtt_manager_files/zigbee2mqtt-manager-card.js` als Ressource vom Typ `module` ein.

Karte hinzufügen: **Dashboard bearbeiten → Karte hinzufügen → „Zigbee2MQTT Manager“**. Der grafische Editor gruppiert alle Einstellungen in auf-/zuklappbare Abschnitte (Kategorien, Darstellung mit Spalten, Bearbeiten, Netzwerk, Farben). Es ist kein YAML nötig, aber möglich:

```yaml
type: custom:zigbee2mqtt-manager-card
title: Zigbee2MQTT Manager   # leer ("") = keine Überschrift
show_title_icon: true        # Symbol der Integration neben dem Titel
# entry_id: abc123            # nur bei mehreren Z2M-Instanzen
show_devices: true
show_battery: true
show_updates: true
show_groups: true
show_bindings: true
show_bridge: true
default_tab: devices
max_rows: 0                   # 0 = alle, sonst „weitere anzeigen“
zoom: 1
show_stats: true
show_images: true             # Gerätebilder von zigbee2mqtt.io
show_search: true
show_filter_bar: true         # Sortierauswahl
default_sort: name_asc        # name_asc | name_desc | battery_asc | lqi_asc | last_seen_desc | last_seen_asc | ota
show_group_by: true           # Auswahl „Gruppieren“
default_group_by: none        # none | vendor | class
show_filters: true            # Filter-Bereich
show_model: true
show_vendor: true
show_ieee: false
show_lqi: true
show_description: true      # Beschreibung aus Zigbee2MQTT in der Liste
show_battery_value: true
show_last_seen: true
read_only: false
show_pairing: true
```

Weitere Beispiele: [`examples/`](examples/).

## Farben

Im Editor unter **Farben** (oder per `color_*`-Schlüssel). Jeder Wert darf Hex (`#ff9800`), `rgb()`, `hsl()` oder `var(--...)` sein. Leer bedeutet Theme-Standard. Ungültige Werte werden verworfen. Das Swatch öffnet den Farbwähler, das Textfeld nimmt beliebige CSS-Werte, „Alle Farben zurücksetzen“ leert alles.

| Schlüssel | Wirkung |
|---|---|
| `color_tab_active` | Aktiver Tab, Primär-Schaltflächen |
| `color_success` | Gut: online, Signal gut, Batterie voll, aktuell |
| `color_warning` | Warnung: Batterie niedrig, Signal mittel, Update läuft |
| `color_error` | Fehler: offline, Batterie kritisch, Signal schwach |
| `color_info` | Update verfügbar (Firmware, neue App- oder Zigbee2MQTT-Version) |
| `color_row_icon` | Alle Listen-Symbole (überschreibt die Kategorie-Farben) |
| `color_live_banner` | Banner-Hintergrund (Pairing, Firmware-Auftrag) |
| `color_icon_devices`, `_battery`, `_updates`, `_groups`, `_bindings`, `_bridge` | Symbol der Kategorie – färbt Tab-Symbol und Zeilen-Symbole |

Ist `color_row_icon` gesetzt, gewinnt diese einheitliche Farbe.

## Mehrere Instanzen (mehrere Sticks)

Läuft mehr als eine Zigbee2MQTT-Instanz (z. B. drei Koordinator-Sticks mit je eigenem Z2M), wird jede als eigener Eintrag eingerichtet: **Einstellungen → Geräte & Dienste → Integration hinzufügen → Zigbee2MQTT Manager**, jeweils mit dem passenden **Base-Topic** (`mqtt.base_topic` der jeweiligen Z2M-Instanz, z. B. `zigbee2mqtt`, `zigbee2mqtt2`, `zigbee2mqtt3`). Die Base-Topics müssen sich unterscheiden und dürfen nicht ineinander liegen (nicht `zigbee2mqtt` und `zigbee2mqtt/stick2`), sonst lehnt die Einrichtung sie ab. Jede Instanz bekommt eigene Sensoren, Ereignisse (mit `base_topic` in den Daten) und einen eigenen Zwischenspeicher.

In der Karte gibt es zwei Wege:

- **Umschalter (Standard):** Gibt es mehr als eine Instanz und ist keine festgelegt, erscheint oben in der Karte eine Auswahl der Sticks. Die Wahl wird im Browser gemerkt.
- **Eine Karte je Stick:** Im Karten-Editor unter **Instanz (Stick)** die Instanz wählen, oder in YAML:

```yaml
type: custom:zigbee2mqtt-manager-card
base_topic: zigbee2mqtt2     # oder: entry_id: abc123
```

`base_topic` ist die einfachere Variante, weil man die `entry_id` sonst nirgends sieht. Sind beide gesetzt, gilt `entry_id`.

## Services

Beide Services sind für Automationen gedacht. Bei mehreren Instanzen wählt `base_topic` (oder `entry_id`) die Instanz. `check_updates` prüft ohne Angabe **alle** Instanzen; `permit_join` verlangt bei mehreren Instanzen eine Angabe, damit das Pairing nie versehentlich an allen Sticks gleichzeitig öffnet.

```yaml
action: zigbee2mqtt_manager.permit_join
data:
  base_topic: zigbee2mqtt2   # nur bei mehreren Instanzen
  enabled: true
  duration: 120      # Sekunden, 10–254, optional
```

```yaml
action: zigbee2mqtt_manager.check_updates
```

`check_updates` prüft alle OTA-fähigen Geräte im Hintergrund, nacheinander mit Abstand.

## Ereignisse für Automationen

Abschaltbar in den Integrations-Optionen („Home-Assistant-Ereignisse auslösen“). Beim Start wird nur der Ausgangszustand erfasst, es gibt dann keine Ereignisflut.

| Ereignis | Daten |
|---|---|
| `zigbee2mqtt_manager_device_offline` / `_device_online` | `name`, `ieee`, `base_topic` |
| `zigbee2mqtt_manager_battery_low` | `name`, `ieee`, `battery` – beim Unterschreiten der Schwelle |
| `zigbee2mqtt_manager_update_available` | `name`, `ieee`, `installed`, `latest` |
| `zigbee2mqtt_manager_device_joined` / `_device_left` | `name`, `ieee` |
| `zigbee2mqtt_manager_device_missing` | `name`, `ieee` – ein bekanntes Gerät fehlt in der Z2M-Geräteliste (seit 1.2.1) |

```yaml
triggers:
  - trigger: event
    event_type: zigbee2mqtt_manager_battery_low
actions:
  - action: notify.mobile_app_handy
    data:
      message: "{{ trigger.event.data.name }}: Batterie {{ trigger.event.data.battery }} %"
```

## Sensoren

`Geräte`, `Offline-Geräte`, `Geräte mit niedriger Batterie`, `Geräte mit kritischer Batterie`, `Verfügbare Firmware-Updates`, `Deaktivierte Geräte` und `Gruppen`. Die Sensoren für Offline, Batterie, Updates und deaktivierte Geräte tragen die Geräteliste als Attribut. Dazu kommt seit 1.2.1 der Sensor `Fehlende Geräte` (Namen als Attribut).

### Sammelstörung (Binärsensor „Störung“, seit 1.2.0)

Ein Binärsensor (Geräteklasse `problem`) fasst das Netz in einem Zustand zusammen. Er ist **an**, sobald die Bridge offline ist, ein aktives Gerät offline ist, eine Batterie niedrig oder kritisch ist oder (abschaltbar) ein Firmware-Update ansteht bzw. (zuschaltbar) ein Gerät lange nichts gehört hat. Deaktivierte Geräte zählen nicht. Gedacht ist er für eine kleine Kachel auf der Leitseite, die rot wird und per Tipp zum Zigbee-Dashboard führt (`examples/kachel-leitseite.yaml`).

Attribute: `reasons` (Gründe: `bridge_offline`, `offline`, `battery_low`, `battery_critical`, `update_available`, `stale`), `bridge_online`, `devices`, `offline`, `low_battery`, `critical_battery`, `updates_available`, `stale`, `disabled`, `stale_hours` sowie die Namenslisten `offline_devices`, `low_battery_devices`, `critical_battery_devices`, `update_devices`, `stale_devices`, `disabled_devices`.

Unter **Konfigurieren** wählst du, ob Firmware-Updates (Standard: ja) und „lange nichts gehört“ (Standard: nein) die Störung auslösen. Die Entitäts-ID hängt von der Sprache ab (bei englischer Oberfläche z. B. `binary_sensor.zigbee2mqtt_manager_zigbee2mqtt_problem`); sie steht unter Einstellungen → Geräte & Dienste. Eine Automation mit Geräteliste liegt in `examples/sensor-stoerung-automation.yaml`. Die Zähler-Sensoren oben zählen ebenfalls ohne deaktivierte Geräte.

## Versionsanzeige und Update-Hinweis

Die App-Version steht in der Karte unter **Bridge → App-Version**, im Karten-Editor und im Dialog **Konfigurieren**. Beim Start und danach alle 12 Stunden prüft die Integration GitHub auf eine neuere App- und Zigbee2MQTT-Version. Unter **Bridge → Status** steht hinter der installierten Z2M-Version grün **Aktuell** oder orange **Update verfügbar: {Version}**. Der orange Hinweis führt direkt zu den Release-Notizen. Ein Update erzeugt zusätzlich eine persistente Home-Assistant-Benachrichtigung je Instanz, die nach einem erfolgreichen Abgleich ohne Update wieder entfernt wird. **Jetzt prüfen** startet die Abfrage sofort. Zigbee2MQTT aktualisierst du manuell auf dem Z2M-Server bzw. im Docker-Container, nicht über HACS. Ist GitHub nicht erreichbar, erscheint „Prüfung nicht möglich“; die Karte funktioniert weiter.

Weichen Karten- und Integrationsversion voneinander ab (veralteter Browser-Cache), wird auch das orange markiert.

## Notification Center (optional)

**Neu in 1.2.0.** Ist die Integration **Notification Center** installiert, kann der Zigbee2MQTT Manager seine Meldungen dorthin senden. Das Notification Center sammelt die Meldungen aller verbundenen Integrationen und verteilt sie weiter (Push, Sprache usw.). Ohne Notification Center ändert sich nichts: Der Manager läuft wie bisher, es wird nichts gesendet, die Schalter bleiben wirkungslos.

Die Anbindung folgt der gemeinsamen Schnittstelle (Schema 1) über den Home-Assistant-Ereignisbus. Der Manager meldet sich beim Start und auf Nachfrage selbst an und gleicht seinen Ausgangszustand ab. Sie ist standardmäßig **eingeschaltet** und lässt sich an zwei Stellen steuern:

- **Karte:** Bridge (Zahnrad) → Abschnitt **Notification Center** mit Hauptschalter und einem Schalter je Meldungsart (nur Administratoren, nicht im Nur-lesen-Modus). Die Änderung gilt sofort, ohne die Integration neu zu laden.
- **Konfigurieren** der Integration: „Meldungen ans Notification Center senden“ und die Auswahl der Meldungsarten.

| Meldungsart | Dringlichkeit | Wann |
|---|---|---|
| Bridge offline | kritisch | Zigbee2MQTT meldet die Bridge als offline; wird geschlossen, sobald sie wieder online ist |
| Batterie kritisch | kritisch | Batteriestand unter der Schwelle „Batterie kritisch“ |
| Gerät offline | Warnung | Zigbee2MQTT meldet das Gerät als offline |
| Batterie niedrig | Warnung | Batteriestand unter der Schwelle „Batterie niedrig“, aber nicht unter „kritisch“ |
| Firmware-Update verfügbar | Info | Für das Gerät steht ein Firmware-Update bereit |
| Neues Gerät | Info | Ein Gerät ist dem Netz beigetreten (einmalig) |
| Gerät hat das Netz verlassen | Info | Ein Gerät hat das Netz verlassen (einmalig) |

Es gelten die vorhandenen Schwellen aus den Integrations-Optionen; neue Schwellen gibt es nicht. Ein Gerät unter der kritischen Schwelle erscheint nur als „Batterie kritisch“, nicht zusätzlich als „niedrig“. Eine Meldung entsteht je Wechsel genau einmal; fällt der Zustand weg (Gerät wieder online, Batterie getauscht), wird die Meldung automatisch geschlossen. Nach dem Start wartet der Manager etwa 20 Sekunden nach der Geräteliste, bevor er den Ausgangszustand meldet; dieser geht als „initial“ an das Notification Center und löst keine Flut von Push-Meldungen aus. Die Texte liegen in Deutsch, Englisch, Niederländisch, Französisch und Spanisch vor.

Datenschutz: Die Meldungen enthalten Gerätenamen und Batteriestand und bleiben innerhalb von Home Assistant. In der Diagnose und in den Logs stehen nur Zähler je Meldungsart, keine Inhalte.

## Einstellungen der Integration

Unter **Konfigurieren** (mit Anzeige der installierten Version): Schwelle „Batterie niedrig“, Schwelle „Batterie kritisch“ (muss kleiner oder gleich sein) Ereignisse an/aus, Meldungen ans Notification Center an/aus und die Auswahl der Meldungsarten. Über **Neu konfigurieren** lässt sich das Base-Topic ändern. Seit 1.2.0 zusätzlich: „Lange nichts gehört nach … Stunden“ (0 = aus), „Firmware-Updates lösen die Störung aus“ und „Lange nichts gehört löst die Störung aus“. Außerdem: „Eintrag in der Seitenleiste“ (Standard: an). Neu in 1.3.0: optional **Externer MQTT-Broker** (Adresse, Port, Benutzername, Passwort, TLS; seit 1.6.2 geprüft). Neu in 1.3.0: **„Verloren“ nach (Tagen)** (Standard 7, 0 = aus). Die Zahlenfelder (Batterie, Stunden, Tage) haben einen Regler mit Eingabefeld.

## Sicherheit

Alle schreibenden Aktionen (Umbenennen, Optionen, Schalten von Funktionen, Entfernen, Firmware, Gruppen, Bindings, Pairing, Neustart, Versionsprüfung, Einstellungen des Notification Centers) und das Laden der Geräte-Details sind per WebSocket auf **Administratoren** beschränkt. Eingaben werden vom Backend geprüft (doppelte Namen, unbekannte Optionen, erlaubte Bridge-Werte). Beim Schalten einer Funktion prüft das Backend zusätzlich, dass sie existiert, schreibbar ist und der Wert genau ihr Ein- oder Aus-Wert ist. Die Karte maskiert alle Texte; Farbwerte laufen durch eine Allowlist.

## Bekannte Einschränkungen

- **Z2M-Payloads ungeprüft:** `device/options`, die Bindings-Struktur in `bridge/devices` und die Bridge-Optionen (`log_level`, `last_seen`). Weicht deine Z2M-Version ab, bleibt die betroffene Funktion wirkungslos oder meldet einen Fehler.
- Geräteoptionen unterstützen einfache Typen (Zahl, Schalter, Auswahl, Text), keine verschachtelten Optionen.
- Die Entitäten-Vorschau beim Umbenennen findet Geräte über die MQTT-Identifier und kann bei ungewöhnlicher Discovery-Konfiguration leer bleiben.
- „Alle installieren“ wartet pro Gerät bis zu zwei Stunden auf das Ende des Updates.
- Batterie, Signal und OTA-Status erscheinen nach einem Neustart zunächst aus dem Zwischenspeicher und werden mit der nächsten Gerätenachricht aktualisiert.
- **Offline-Anzeige (seit 1.0.5) und Teststand:** Die Karte übernimmt die Verfügbarkeit von Zigbee2MQTT. Hat ein Gerät nach einer Offline-Meldung live gesendet, zeigt die Karte es als erreichbar. Das wurde gegen simulierte Daten geprüft, **nicht an echter Hardware**. Ob damit die in 1.0.4 gemeldeten falschen Offline-Anzeigen (Sensoren, Steckdose) verschwinden, ist offen: Rückmeldung ausdrücklich erwünscht.
- Das Popup und der Abschnitt „Funktionen (Expose)“ wurden in 1.0.5 korrigiert (Endlosschleife beim Neuzeichnen), aber ebenfalls nicht an echter Hardware und nicht in der iOS-/Android-Companion-App geprüft.
- **Neu in 1.1.0, Teststand:** Gruppieren, Filter, Schalter in den Funktionen und das Kopieren wurden mit simulierten Daten und in einem Headless-Browser geprüft, **nicht an echter Hardware** und nicht in der iOS-/Android-Companion-App. Ob Zigbee2MQTT jeden Schalter wie erwartet annimmt (z. B. bei Geräten mit mehreren Endpunkten), ist offen.
- Die Geräteklasse ist eine Näherung aus den Funktionen des Geräts; Sonderfälle können unter „Sonstige“ oder „Sensoren“ landen.
- Schalter wirken sofort und ohne Rückfrage (auch Konfigurationsschalter wie die Kindersicherung). Die Zwischenablage braucht HTTPS.
- **Neu in 1.2.0, Teststand:** Die Anbindung an das Notification Center, Störungs-Sensor, Sensor „Deaktivierte Geräte“, Raum-/HA-Geräte-Zuordnung, Kommentar (Anzeige und Bearbeiten), deaktivierte Geräte samt Chip, „lange nichts gehört“ und der Seitenleisten-Eintrag wurden mit simulierten MQTT-Nachrichten und Registern (pytest mit der Home-Assistant-Testumgebung) und in einem simulierten Browser (jsdom) geprüft, **nicht an echter Hardware, nicht gegen ein echtes Notification Center, nicht in Safari, Chrome, Firefox oder der Companion-App und nicht mit 75 echten Geräten**. Das gilt auch für die Korrekturen zu Flackern und Scroll-Sprung (Issue #5); Anzeigewerte wie „zuletzt gesehen“ und Signal aktualisieren sich dadurch höchstens alle 2 Sekunden. Startet die Bridge neu, können Geräte je nach Verfügbarkeits-Einstellung von Zigbee2MQTT kurz als offline gemeldet und danach wieder geschlossen werden. Die Zuordnung zum HA-Gerät erkennt die IEEE-Adresse in den MQTT-Identifiern; bei ungewöhnlicher Discovery bleiben Raum und HA-Gerät leer. Der Kommentar stammt aus der Z2M-Gerätekonfiguration (`description`) und wird beim Speichern über `bridge/request/device/options` gesetzt; ob deine Z2M-Version ihn in `bridge/info` mitliefert und das Speichern wie erwartet annimmt, ist ungeprüft. „Lange nichts gehört“ ist informativ und kein eigener Meldungstyp im Notification Center. Der Seitenleisten-Eintrag ist ein Home-Assistant-Panel und kein Lovelace-Dashboard (Issue #6); er wurde nur gegen die Panel-Registrierung der Testumgebung geprüft, nicht in einer echten Seitenleiste.
- **Neu in 1.2.1, Teststand:** Netzwerk-Knopf, Entitäts- und Geräte-Links, ausgegraute fehlende Geräte und der Namens-Optionsdialog sind gegen simulierte Daten geprüft, **nicht an echter Hardware oder einer echten Home-Assistant-Installation**. Die serbische Karte ist nur teilweise übersetzt.
- **Teststand 1.3.0:** Geprüft wurden die Aufbereitung der Netzwerkkarte (Auswertung von Knoten und Verbindungen, Baumaufbau, defekte Antworten) mit einem Testprogramm und die Karte in einem Headless-Browser (Chromium) mit simulierten Daten (10 Router, 40 Endgeräte, Router ohne Verbindung): alle Reiter, das Geräte-Popup mit dem Schalter, Akkordeons, Zwei-Klick-Bestätigung, Ladezustand und Nur-lesen-Modus in allen sieben Sprachen. **Nicht geprüft:** an echter Hardware und mit der echten Antwort von Zigbee2MQTT (Format, Dauer, Belastung des Netzes), mit sehr großen Netzen, in der iOS-/Android-Companion-App. Der Python-Teil (Abfrage der Netzwerkkarte, Speicherung, Offline ignorieren, Einrichtung, **externer Broker**, **Z2M-Update-Prüfung**) wurde nur mit `py_compile` und `pyflakes` auf Syntaxfehler und unbekannte Namen geprüft und **nicht in Home Assistant ausgeführt**; ebenso der Notification-Center-Teil des Schalters. Die Netzwerkzeichnung ist eine Näherung der echten Routen. Die serbische Karte ist nur teilweise übersetzt. Außerdem geprüft: Titel-Symbol (an/aus, kaputte Bilddatei, leerer oder ausgeschalteter Titel, Titel mit Sonderzeichen) und der Karteneditor in allen Sprachen wurden im Headless-Browser geprüft; die Seite des Editors in einer echten Home-Assistant-Installation (echtes `ha-form`) ist **nicht** geprüft. Außerdem im Headless-Browser mit simulierten Daten geprüft: Ziehen der Netzwerkkarte mit der Maus (waagerecht und senkrecht, Klick nach dem Ziehen unterdrückt, normaler Klick öffnet das Popup), Beschreibung in Liste und Popup (auch mit einem alten `show_comment: false` in der Konfiguration), Karteneditor und alle Reiter in allen acht Sprachvarianten. **Nicht geprüft:** der Options-Dialog mit Regler und Eingabefeld in Home Assistant, das Ziehen auf echten Geräten und mit Touch, und das Lesen der Beschreibung aus `bridge/devices` gegen ein echtes Zigbee2MQTT.
- **Teststand 1.3.1:** Das Springen der Liste ließ sich in Chromium nur nachstellen, indem `focus()` wie in Firefox/Safari zum Scrollen gebracht wurde (1.3.0 sprang, 1.3.1 nicht). In Firefox, Safari, der Companion-App und an einer echten Home-Assistant-Installation mit 97 Geräten ist es **nicht geprüft**. Rückmeldung ausdrücklich erwünscht (bitte Browser bzw. App angeben).
- **Teststand 1.5.1:** Statistik-Hinweis, Kameraablauf (eigene Ansicht auf einem simulierten Touch-Gerät, Rückfall auf das Dateifeld) und Expose-Darstellung im Headless-Browser geprüft. **Nicht** auf einem echten Android-Gerät, nicht in der Companion-App (dort hängt die Kamera von der Erlaubnis der App ab).
- **Teststand 1.5.0:** siehe oben unter „Neu in 1.5.0“. **Nicht geprüft:** echte Hardware, die echte Kamera (Rechte, Hoch-/Querformat), Firefox, Safari, Companion-App, die Netzwerkkarte mit den echten Daten aus Issue #31. **Serbisch in der Karte** und die **rumänische README** sind nicht von Muttersprachlern geprüft; `sr-Latn` entsteht automatisch aus `sr`.
- **Teststand 1.4.0:** Backend (Zahlenprüfung, Hauptschalter, Schalter je Funktion, Stillhalten bei „aus“) mit 50 Testfällen in einer echten Home-Assistant-Testumgebung; Karte in Chrome (Headless) mit vom Backend erzeugten Daten: alle sieben Reiter, Popup, alle neun Sprachvarianten, Spaltenzahl bei sieben Breiten, Zahlenfeld (ungültig, gültig, Enter, Kommazahl), Editor, ohne JavaScript-Fehler. **Nicht geprüft:** echte Hardware (Annahme der Zahlenwerte durch Zigbee2MQTT), laufende Home-Assistant-Installation (Optionsdialog mit neuem Schalter, echtes `ha-form` im Editor), Firefox, Safari, Companion-App. **Italienisch und Serbisch** (Karte, Integration, Notification Center) sind **nicht von Muttersprachlern geprüft**; die italienische README ist gekürzt, eine rumänische README fehlt weiterhin. Das Notification Center wurde nicht gegen ein echtes Notification Center getestet. Die Datei `frontend/zigbee2mqtt-manager-card.js` ist ein Überbleibsel von Version 0.0.1 und wird nicht geladen.

## Fehlerbehebung

- **Karte nicht gefunden:** Browser-Cache leeren; unter Einstellungen → Dashboards → Ressourcen prüfen, ob `/zigbee2mqtt_manager_files/…` vorhanden ist (im YAML-Modus manuell eintragen).
- **Gerät wird offline angezeigt, ist aber erreichbar:** Zigbee2MQTT selbst meldet den Status (`<base_topic>/<Gerät>/availability`). Prüfe dort den Wert, z. B. mit dem MQTT-Explorer (Einstellungen → Geräte & Dienste → MQTT → Konfigurieren). Sende bitte bei Problemen den Diagnose-Download und nenne die Z2M-Einstellung `availability` (z. B. `timeout`) und das Gerätemodell. Bei Batteriegeräten setzt Z2M „offline“ erst nach Stunden ohne Nachricht.
- **Kein Online/Offline-Status:** in Zigbee2MQTT `availability: true` aktivieren. Ohne Verfügbarkeit zeigt der Punkt am Symbol den Zustand aus „zuletzt gesehen“: halbtransparentes Grün = innerhalb von 25 Stunden gehört, Orange = länger nichts gehört, Grau = noch keine Nachricht. Ein Tooltip am Punkt erklärt die Herkunft. Rot („offline“) gibt es nur mit aktivierter Z2M-Verfügbarkeit.
- **Gerätebilder:** Die Karte lädt die Bilder direkt im Browser von `www.zigbee2mqtt.io` (dieselbe Quelle wie das Z2M-Frontend, Datei nach Modellname). Ein in Z2M beim Gerät gesetztes `icon` hat Vorrang. Gibt es kein Bild oder ist die Seite nicht erreichbar (z. B. ohne Internet), erscheint das Symbol. Mit `show_images: false` werden keine externen Anfragen gestellt.
- **„Zuletzt gesehen“ fehlt:** `advanced.last_seen: ISO_8601` setzen oder die Bridge-Option in der Bridge-Kategorie ändern.
- **„Keine Verbindung zur Integration“:** Ist die Integration geladen? Stimmen `base_topic` bzw. `entry_id`?
- **Funktionen (Expose) fehlen oder zeigen „noch kein Wert“:** Der Wert erscheint, sobald das Gerät das erste Mal gesendet hat (Zigbee2MQTT hält Gerätezustände nicht vor). Der Abschnitt wird nur für Geräte mit Zigbee2MQTT-Definition angezeigt. Das Laden der Details ist Administratoren vorbehalten.
- **Popup oder Funktionen (Expose) lassen sich nicht bedienen (nur Version 1.0.4):** Auf 1.0.5 aktualisieren, Home Assistant neu starten, Browser-Cache leeren (Strg+F5) bzw. die Companion-App neu laden.
- **Bridge-Banner „Version nicht unterstützt“:** Zigbee2MQTT 1.x wird nicht unterstützt.
- **Kopieren funktioniert nicht:** Der Browser erlaubt die Zwischenablage nur über HTTPS (oder `localhost`). Sonst erscheint der Text markiert in einem Feld im Popup: mit Strg+C kopieren.
- **Ein Schalter in den Funktionen bewirkt nichts:** Der Befehl geht an `<base_topic>/<Gerät>/set`. Prüfe in Zigbee2MQTT, ob das Gerät erreichbar ist; die Karte zeigt den Wert, den das Gerät zurückmeldet.
- **Nichts kommt im Notification Center an:** Ist die Integration Notification Center installiert und geladen? Sind Hauptschalter und die Meldungsart eingeschaltet (Karte: Bridge → Notification Center)? Nach dem Start wartet der Manager etwa 20 Sekunden, bevor er den Ausgangszustand sendet.
- Logs: `custom_components.zigbee2mqtt_manager` auf `debug` stellen.

## Versionshistorie

| Version | Änderungen |
|---|---|
| **1.6.2** | Alle Funktionen geprüft; Spalten der Geräteliste unter „Einstellungen“ wählbar, auch im Seitenleisten-Eintrag (Wunsch aus den Rückmeldungen). |
| **1.6.1** | Fünf Funktionen geprüft, drei weiter experimentell; Badge verschwindet nach Rückmeldung (Issue #32). |
| **1.6.0** | Experimentelle Funktionen immer sichtbar, Haken und Kreuz zur Rückmeldung, Reiter „Einstellungen“, `show_statistics`, Bestätigung beim Setzen von Zahlenwerten. |
| **1.5.1** | Behoben: Statistik zeigt **Unbekannt** und einen Hinweis zur Verfügbarkeit statt nur „0 Online, 0 Offline“; **Foto aufnehmen** öffnet auf Android die Kameraansicht; **Funktionen (Expose)** ohne zweiten Scrollbalken und mit lesbarer Beschriftung bei Zahlenfeldern. |
| **1.5.0** | Behoben: **Netzwerkkarte** folgt den gemeldeten Eltern-Knoten (Issue #31). Zahlenwerte mit **Regler und Direkteingabe**, auch negativ (Issue #26). Neu (experimentell): **Statistik**-Reiter, **eigene Gerätebilder** (Upload oder Kamera). Neu: Symbol **`zmm:logo`**. Übernommen: Serbisch in der Karte (PR #29), rumänische README (PR #30). |
| **1.4.0** | Neu (experimentell, standardmäßig aus): **Zahlenwerte** schreibbarer Funktionen im Popup setzen (Issue #26) und **Geräteliste in mehreren Spalten** (Issue #24), schaltbar über Hauptschalter, Kartenschlüssel `show_experimental` und Schalter je Funktion (siehe `EXPERIMENTELL.md`). Neu: Sprache **Italienisch** (PR #25, Salvatore Scalzi), **Serbisch** im Notification Center (PR #28, Brano). |
| **1.3.1** | Behoben: Die **Geräteliste sprang beim Scrollen immer wieder nach oben** (bei 97 Geräten kaum bedienbar). Vermutete Ursache: Beim Neuzeichnen gab die Karte dem zuletzt benutzten Feld (Suche, Sortierung, Gruppieren, Filter) den Fokus mit `focus()` zurück; Firefox, Safari und die Companion-App scrollen dabei das Feld ins Bild, also nach oben. Jetzt bleibt ein noch fokussiertes Feld unangetastet, ein ersetztes bekommt den Fokus ohne Scrollen zurück, und die Karte stellt die Scrollposition nach jedem Neuzeichnen wieder her. |
| **1.3.0** | Neu: **Netzwerkkarte** in der Kategorie Netzwerk (Coordinator, Router und Endgeräte-Wolken als Zeichnung, darunter je Router ein Akkordeon mit den Verbindungen; Abfrage per „Netz neu einlesen“), mit **Zoom** (Zoombalken, Zwei-Finger-Geste, Strg + Mausrad) und **Verschieben mit gedrückter Maustaste** in alle Richtungen. Neu: **Beschreibung** aus Zigbee2MQTT in der Geräteliste und oben im Geräte-Popup (Issue #16; Karteneinstellung jetzt `show_description`, der Herstellertext heißt **Produktbeschreibung**). Neu: **Zahlenfelder im Options-Dialog mit Eingabefeld neben dem Regler** (Issue #17); `max_rows` und `zoom` im Karteneditor als Eingabefeld. Neu: **verlorene Geräte** (seit Tagen keine Nachricht) gelten als offline, Einstellung „Verloren“ nach (Tagen). Neu: **Offline-Status ignorieren** je Gerät (Issue #15). Neu: optionaler **externer MQTT-Broker** (Issue #14, experimentell). Neu: **Zigbee2MQTT-Update-Prüfung mit Hinweis und Benachrichtigung** (PR #18, @seebaer1976). Neu: **Symbol der Integration neben dem Kartentitel** (`show_title_icon`). Neu: **Karteneditor mehrsprachig** (Issue #22). Neu: Sprache **Rumänisch** (PR #21, Dank an @robex2005). Die Issues #12 und #13 waren schon mit 1.2.2 behoben. |
| **1.2.2** | Neu: eigene Kategorie **Netzwerk** in der Kartenleiste (mit Hinweis, wie die Adresse der Netzwerkkarte einzutragen ist, `show_network`). Behoben: Bei Home-Assistant-Sprache **Serbisch (lateinisch, `sr-Latn`)** zeigten Karte, Willkommensmeldung und Versionshinweis Kyrillisch, weil nur der Sprachteil „sr“ ausgewertet wurde; es gibt jetzt einen lateinischen Textblock. |
| **1.2.1** | Neu: Knopf **Netzwerk** (Zigbee2MQTT-Netzwerkkarte), Links von Entitäten und Gerät zu Home Assistant, einstellbarer **Name in der Seitenleiste**, **fehlende Geräte** bleiben ausgegraut sichtbar (Chip, Filter, Sensor, Ereignis, Notification Center, „Vergessen“), Sprache **Српски**, README mit Flaggen-Sprachleiste, Blog-Link und Bildern. Behoben: fehlende Bilder bei Modellen mit Leerzeichen (z. B. innr-Steckdosen). |
| **1.2.0** | Neu: Der **Kommentar** eines Geräts lässt sich im Popup **bearbeiten** (Abschnitt „Kommentar“, wird über Zigbee2MQTT in `description` gespeichert, nicht im Nur-lesen-Modus). Neu: Chip **Deaktiviert** und Sensor **Deaktivierte Geräte** (Zähler und Namensliste). Neu: **Eintrag in der Seitenleiste** (Home-Assistant-Panel, nur Administratoren, abschaltbar unter Konfigurieren), der die Karte als ganze Seite zeigt (Issue #6). Neu: **Anbindung an das Notification Center** (optional, Schnittstelle Schema 1) mit sieben Meldungsarten (Bridge offline, Batterie kritisch, Gerät offline, Batterie niedrig, Firmware-Update, neues Gerät, Gerät hat das Netz verlassen), Hauptschalter und Schalter je Art in der Karte und im Konfigurieren-Dialog. Neu: **Sammelstörung** als Binärsensor (Geräteklasse `problem`) mit allen Zählern und Gerätelisten als Attribute; **Raum**, **HA-Gerät** und **Kommentar** in Liste, Popup und Suche, Gruppieren nach **Raum**; **„Lange nichts gehört“** (Chip, Filter, Abzeichen, einstellbare Stunden); Einrichtungshilfen (my.home-assistant.io-Links, einmaliger Hinweis nach der Einrichtung, Dashboard-Vorlage in `examples`). Behoben (Issue #7): in Zigbee2MQTT **deaktivierte Geräte** gelten nicht mehr als offline (eigener Status „Deaktiviert“, nicht in Zählern, Sensoren und Notification Center). Behoben (Issue #5): Die Karte **flackerte und sprang beim Scrollen nach oben**, weil sie bei jedem Datenupdate komplett neu gezeichnet wurde; jetzt werden nur geänderte Teile aktualisiert (Bilder, Zeilen, Akkordeons und Eingabefokus bleiben stehen, datengetriebenes Neuzeichnen höchstens alle 2 Sekunden). Behoben: Beim **Tippen in Suche und Feldern am Desktop** lösten Home-Assistant-Kurzbefehle aus (z. B. öffnete „e“ die Entitätssuche). Behoben (Issue #4): Zuordnung der HA-Geräte ohne die veraltete `device_registry.devices`-Abbildung. Änderungen an den Notification-Center-Schaltern laden die Integration nicht mehr neu. Englische Reste in den deutschen Texten (`strings.json`) korrigiert. **Französisch** (Dank an @Locodice67, PR #3; übernommen und angepasst: Du-Form, neue Texte) und **Spanisch** ergänzt. |
| **1.1.0** | Neu: Listen nach Hersteller oder Geräteklasse **gruppieren** (Akkordeon) und **filtern** (Status online/offline, Stromversorgung, Signal, Netzwerk-Rolle, Firmware, zuletzt gesehen, ohne Zigbee-Gruppe, Hersteller, Geräteklasse; aktive Filter als Chips). Schreibbare **Schalter** unter „Funktionen (Expose)“ lassen sich direkt umlegen. Neuer Popup-Abschnitt **Entitäten (für Automationen)** und Kopieren-Knöpfe für die Entitäts-Namen. Editor: `show_group_by`, `default_group_by`, `show_filters`. Backend: neue Aktion `set_expose` (nur Administratoren, Werte werden geprüft) und Geräteklasse je Gerät. |
| 1.0.5 | Behoben: Popup und Abschnitt „Funktionen (Expose)“ ließen sich nicht bedienen (Endlosschleife beim Neuzeichnen, Gerätebild flackerte). Offline-Anzeige gegen veraltete Meldungen abgesichert. Niederländisch ergänzt (Karte, Integration, README), LICENSE und `examples/` hinzugefügt. Dank an @pr0xyzer (PR #2): Zuordnung der HA-Entitäten über MQTT-Identifier mit mehr als zwei Werten (Liste beim Umbenennen). |
| 1.0.4 | Alle Expose-Funktionen im Geräte-Popup, mehrere Sticks (mehrere Instanzen), Korrektur bei den Geräteoptionen. |
| 1.0.3 | Erste offizielle Version. |

## Datei-Integrität

Jede `.py`-, `.js`- und `.yaml`-Datei trägt in der ersten Zeile einen SHA-256-Hash über den Inhalt ab Zeile 2. Prüfen: `tail -n +2 datei.py | sha256sum`. JSON-Dateien können keine Kommentare enthalten, ihre Hashes (SHA-256 über die komplette Datei) stehen hier:

| Datei | SHA-256 |
|---|---|
| `custom_components/zigbee2mqtt_manager/manifest.json` | `37881992bdad5573649f51e7d0922056653f2cff380818527a2a2969117fd5e6` |
| `custom_components/zigbee2mqtt_manager/strings.json` | `54e0e39e27ea1339e1b6c548aa1a1c819e85b07b655fc0730468cf0aa0ba197e` |
| `custom_components/zigbee2mqtt_manager/icons.json` | `7edb380606df1bfbae5954235fcab84bed87d0b0d5a1c40834653dbd1a7c3d7e` |
| `custom_components/zigbee2mqtt_manager/translations/de.json` | `54e0e39e27ea1339e1b6c548aa1a1c819e85b07b655fc0730468cf0aa0ba197e` |
| `custom_components/zigbee2mqtt_manager/translations/en.json` | `908406c27dc634be8e5032a2723f20d93a70e4e146dcc475b64a8af7686ebb0b` |
| `custom_components/zigbee2mqtt_manager/translations/nl.json` | `8958ed4c0344c295b0111c963e945b869ff1fef07ce25b22b1b7406a4ed4fb99` |
| `custom_components/zigbee2mqtt_manager/translations/fr.json` | `00d6d115422f47705000ecb7a1609c9f9508f1a7f89ce64cb63efc58918a5021` |
| `custom_components/zigbee2mqtt_manager/translations/es.json` | `b0e716331073eda4032896aceb95883ae4befb72a345c6ef37d90020a539331f` |
| `custom_components/zigbee2mqtt_manager/translations/sr.json` | `4ba3af6b2f2a2c18a58d37ea7fee88703891126248817eec9c58e897395ad742` |
| `custom_components/zigbee2mqtt_manager/translations/ro.json` | `8106600448920acafa23c33d076049eae53cd647bab315d419742732d237f75d` |
| `custom_components/zigbee2mqtt_manager/translations/it.json` | `1689fed6bd9d127f01e7e147dc76086592379d2f0bac4adcba1ffb4d301f1612` |
| `custom_components/zigbee2mqtt_manager/translations/sr-Latn.json` | `5cc912f410e10eee2c32c669f642038e9444c744cdf6ee6707dffda4e2f73694` |
| `hacs.json` | `8939982e245783f7a41fb7f76e3da661b7250b5cec9385085ab68f19cea5cfda` |

## Datenschutz und Rückmeldung

Ohne Klick wird nichts gesendet. Der Haken zeigt vorher, was übertragen wird (Projekt, Version, Funktion, Home-Assistant-Version), und sendet es an https://feedback.meinesmartewelt.de/. Das Popup für Fehler, Rückmeldung und Wunsch lädt erst nach einem Klick die Seite auf feedback.meinesmartewelt.de; Projekt, Version, Funktion und Home-Assistant-Version stehen dabei in der Adresse. Individuelle Hilfe: [meine Tickets](https://meinesmartewelt.de/meine-tickets).

## Meine smarte Welt

Folgen unterstützt meine Arbeit: [YouTube](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1) · [Facebook](https://www.facebook.com/meinesmartewelt) · [Instagram](https://www.instagram.com/meinesmartewelt) · [TikTok](https://www.tiktok.com/@meinesmartewelt) · [GitHub](https://github.com/meine-smarte-welt) · [Blog](https://meinesmartewelt.de)

## Lizenz

MIT
