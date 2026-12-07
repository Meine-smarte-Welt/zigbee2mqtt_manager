# Experimentelle Funktionen – Zigbee2MQTT Manager

Stand: 07.12.2026 · Version: 1.6.0

Diese Funktionen sind **noch nicht bestätigt**. Sie sind aktiv und mit dem Badge „Experimentell“ gekennzeichnet; es gibt keinen Schalter mehr, der sie versteckt.
Funktioniert eine davon bei dir (oder nicht)? Nutze Haken oder Kreuz am Badge, oder öffne ein Issue: https://github.com/Meine-smarte-Welt/zigbee2mqtt_manager/issues

## Offen (noch zu prüfen)

| Funktion | Schlüssel | Seit | Warum experimentell | Was zu prüfen ist | Community-Rückmeldungen | Status |
|---|---|---|---|---|---|---|
| Zahlenwerte direkt setzen | `expose_numeric_edit` | 1.4.0 | nicht an echter Hardware geprüft; neu: zweiter Klick vor dem Senden | Helligkeit setzen, zweimal klicken, Lampe prüfen; Wert außerhalb des Bereichs; negativer Offset | Issue #26 (Wunsch) | offen |
| Eigene Gerätebilder | `device_images` | 1.5.0 | nur mit simulierten Daten und Kamera geprüft | Foto hochladen, Foto am Smartphone aufnehmen, Bild entfernen | – | offen |
| Mehrspaltige Geräteliste | `list_columns` | 1.4.0 | nur im Headless-Browser geprüft; neu: ohne Schalter aktiv | Seitenleiste am Desktop und Smartphone; `list_columns: 1` und `4` | Issue #24 (Wunsch) | offen |
| Statistik-Reiter | `statistics_tab` | 1.5.0 | nur mit simulierten Daten geprüft | Summen mit der Geräteliste vergleichen; `show_statistics: false` | – | offen |
| Netzwerkbaum nach Eltern-Knoten | `network_parents` | 1.5.0 | nicht mit den echten Daten aus Issue #31 geprüft | Netzwerkkarte laden, Zuordnung mit Zigbee2MQTT vergleichen | – | offen |
| Kategorien in den Einstellungen ausblenden | `category_toggles` | 1.6.0 | neu | Einstellungen → Kategorien, Reiter aus- und einschalten, Seite neu laden | – | offen |
| Anbindung an das Notification Center | `notification_center` | 1.1.1 | keine Bestätigung gegen ein echtes Notification Center hinterlegt | Gerät offline nehmen: Meldung kommt an und wird wieder aufgehoben | – | offen |
| Externer MQTT-Broker | `external_broker` | 1.3.0 | nie gegen einen echten externen Broker geprüft | Neu konfigurieren mit externem Broker, Geräte erscheinen, Neustart | – | offen |

## Details

### Zahlenwerte direkt setzen (`expose_numeric_edit`)
- **Was:** Im Popup unter „Funktionen (Expose)“ erscheint für schreibbare Zahlen ein Eingabefeld mit **Setzen** (Enter geht auch).
- **Testschritte:** (2) Popup einer Lampe öffnen, Helligkeit eintippen, Setzen. (3) Wert außerhalb des Bereichs eintippen: es muss eine Fehlermeldung kommen und nichts gesendet werden. (4) Prüfen, ob die Lampe den Wert annimmt und die Karte ihn danach anzeigt. (5) Eine nur lesbare Zahl (zum Beispiel Signalstärke) darf kein Feld haben.
- **Neu in 1.5.0:** Neben dem Feld steht ein **Regler**; beide führen sich gegenseitig nach. **Negative Werte** sind erlaubt (zum Beispiel Offset), auch in den **Geräteoptionen** (Popup → Optionen). Ohne Grenzen von Zigbee2MQTT bleibt das Feld frei, der Regler hat einen weichen Bereich.
- **Zusätzliche Testschritte 1.5.0:** (6) Regler ziehen: das Feld folgt, gesendet wird erst mit **Setzen**. (7) Einen negativen Wert tippen (zum Beispiel `-3.5`): er muss ankommen. (8) In den Optionen eine Kalibrierung auf einen negativen Wert stellen und speichern. (9) Ein Wert außerhalb von Min/Max muss abgelehnt werden.
- **Grenzen:** nur Administratoren, nicht im Nur-lesen-Modus, keine verschachtelten Funktionen (Farbe), keine Auswahlfelder oder Texte.

### Geräteliste in mehreren Spalten (`list_columns`)
- **Was:** Die Zeilen der Liste (auch gruppiert) stehen nebeneinander; die Spaltenzahl richtet sich nach der **Breite der Karte**.
- **Testschritte:** (1) Kartenschlüssel `list_columns: auto`. (2) Karte breit und schmal ziehen (Fenster, Wandtablet, Smartphone): ab 640 px zwei, ab 960 px drei Spalten. (3) `list_columns: 4` bei schmaler Karte: es werden weniger Spalten gezeigt.

### Statistik-Reiter (`statistics_tab`)
- **Was:** Eigener Reiter **Statistik** mit Kacheln und Balken: Gerätearten, Stromversorgung, Hersteller und Modelle, Signalqualität (gut ab 100, mittel ab 50, darunter schwach), Batterie, zuletzt gesehen, Firmware-Stand und Netzdaten (Meldungen). Die Auswertung läuft im Backend.
- **Testschritte:** (1) Karte neu laden. (2) Reiter öffnen: Summen und Balken mit der eigenen Geräteliste vergleichen (Anzahl Router, Endgeräte, Batteriegeräte). (3) Ein Gerät ohne Signalwert oder ohne Batterie darf die Zahlen nicht verfälschen. (4) `show_statistics: false`: Reiter verschwindet, das Backend liefert keine Statistik. (5) **Seit 1.5.1:** Meldet Zigbee2MQTT keine Verfügbarkeit, zeigt die Karte eine Kachel **Unbekannt** und den Hinweis auf `availability: true`.
- **Grenzen:** reine Anzeige; die Werte stammen aus dem Zwischenspeicher der Karte, nicht aus einer Langzeitaufzeichnung.

### Eigene Gerätebilder (`device_images`)
- **Was:** Im Popup eines Geräts unter **Bild**: **Hochladen** oder **Foto aufnehmen**. Das Bild wird im Browser verkleinert (höchstens 640 Pixel, Vorschau 160 Pixel, JPEG), das Backend prüft Format, Größe und Dateikopf und speichert es getrennt von den Einstellungen. Es ersetzt in Liste und Popup das Standardbild. **Bild entfernen** (mit Zwei-Klick-Bestätigung) stellt das Standardbild wieder her.
- **Testschritte:** (1) Popup öffnen, **Bild** aufklappen. (2) Ein großes Foto hochladen: Vorschau im Popup und Miniatur in der Liste müssen erscheinen. (3) Smartphone: **Foto aufnehmen** muss die Kamera-App öffnen. Desktop mit HTTPS: Kameraansicht mit **Aufnehmen**; ohne HTTPS oder ohne Erlaubnis kommt ein Hinweis. (4) Home Assistant neu starten: das Bild muss bleiben. (5) Bild entfernen. (6) Eine Datei, die kein Bild ist (umbenannte Textdatei), muss abgelehnt werden. (7) **Seit 1.5.1:** Auf Android mit HTTPS öffnet **Foto aufnehmen** zuerst die Kameraansicht der Karte; verweigerst du die Kamera, kommt ein Hinweis; ohne HTTPS oder ohne Kamerazugriff der App öffnet sich das Dateifeld mit Kamera-Auswahl.
- **Grenzen:** nur Administratoren, nicht im Nur-lesen-Modus; begrenzte Gesamtgröße aller Bilder. Das Bild bleibt in Home Assistant und wird nicht an Zigbee2MQTT oder Dritte gesendet. **Nicht geprüft:** echte Kamera, Hoch-/Querformat auf dem Smartphone, Firefox, Safari, Companion-App.

## Nicht experimentell, aber nicht von Muttersprachlern geprüft
- Italienisch (PR #25) und Serbisch im Notification Center (PR #28): Texte aus den Pull Requests, Texte der neuen Funktionen von mir ergänzt.
- Serbisch in der Karte (PR #29) und rumänische README (PR #30): aus den Pull Requests übernommen, nicht von Muttersprachlern geprüft. `sr-Latn` entsteht automatisch aus `sr`; die neuen Texte (Statistik, Bilder) sind von mir ergänzt.

## Geprüft (Historie)

Noch keine Funktion aus dieser Liste ist als geprüft eingetragen.
