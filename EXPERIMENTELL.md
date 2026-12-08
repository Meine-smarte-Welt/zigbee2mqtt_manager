# Experimentelle Funktionen – Zigbee2MQTT Manager

Stand: 08.12.2026 · Version: 1.6.1

Diese Funktionen sind **noch nicht bestätigt**. Sie sind aktiv und mit dem Badge „Experimentell“ gekennzeichnet.
Funktioniert eine davon bei dir (oder nicht)? Nutze Haken oder Kreuz am Badge, oder öffne ein Issue: https://github.com/Meine-smarte-Welt/zigbee2mqtt_manager/issues

## Offen (noch zu prüfen)

| Funktion | Schlüssel | Seit | Warum experimentell | Was zu prüfen ist | Community-Rückmeldungen | Status |
|---|---|---|---|---|---|---|
| Kategorien in den Einstellungen ausblenden | `category_toggles` | 1.6.0 | neu | Einstellungen → Kategorien, Reiter aus- und einschalten, Seite neu laden | – | offen |
| Anbindung an das Notification Center | `notification_center` | 1.1.1 | keine Bestätigung gegen ein echtes Notification Center hinterlegt | Gerät offline nehmen: Meldung kommt an und wird wieder aufgehoben | – | offen |
| Externer MQTT-Broker | `external_broker` | 1.3.0 | nie gegen einen echten externen Broker geprüft | Neu konfigurieren mit externem Broker, Geräte erscheinen, Neustart | – | offen |

## Nicht experimentell, aber nicht von Muttersprachlern geprüft
- Italienisch (PR #25) und Serbisch im Notification Center (PR #28): Texte aus den Pull Requests, Texte der neuen Funktionen von mir ergänzt.
- Serbisch in der Karte (PR #29) und rumänische README (PR #30): aus den Pull Requests übernommen, nicht von Muttersprachlern geprüft. `sr-Latn` entsteht automatisch aus `sr`; die neuen Texte (Statistik, Bilder) sind von mir ergänzt.

## Geprüft (Historie)

| Funktion | Geprüft am | In Version | Bestätigt von |
|---|---|---|---|
| Zahlenwerte direkt setzen (`expose_numeric_edit`) | 08.12.2026 | 1.6.1 | Rückmeldung „funktioniert“ aus der Karte, kein Fehler (Regel 0.12) |
| Eigene Gerätebilder (`device_images`) | 08.12.2026 | 1.6.1 | Rückmeldung „funktioniert“ aus der Karte, kein Fehler (Regel 0.12) |
| Mehrspaltige Geräteliste (`list_columns`) | 08.12.2026 | 1.6.1 | Rückmeldung „funktioniert“ aus der Karte, kein Fehler (Regel 0.12) |
| Statistik-Reiter (`statistics_tab`) | 08.12.2026 | 1.6.1 | Rückmeldung „funktioniert“ aus der Karte, kein Fehler (Regel 0.12) |
| Netzwerkbaum nach Eltern-Knoten (`network_parents`) | 08.12.2026 | 1.6.1 | Rückmeldung „funktioniert“ aus der Karte, kein Fehler (Regel 0.12) |
