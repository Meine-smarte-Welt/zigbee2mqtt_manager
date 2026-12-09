| [🇩🇪<br>**Deutsch**](README.md) | [🇬🇧<br>**English**](README.en.md) | [🇳🇱<br>**Nederlands**](README.nl.md) | [🇫🇷<br>**Français**](README.fr.md) | [🇪🇸<br>**Español**](README.es.md) | 🇮🇹<br>**Italiano** | [🇷🇸<br>**Српски**](README.sr.md) | [🇷🇴<br>**Română**](README.ro.md) |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|

[![Iscriviti su YouTube](https://img.shields.io/badge/YouTube-Iscriviti-FF0000?logo=youtube&logoColor=white)](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1)
[![Facebook](https://img.shields.io/badge/Facebook-Segui-1877F2?logo=facebook&logoColor=white)](https://www.facebook.com/meinesmartewelt)
[![Instagram](https://img.shields.io/badge/Instagram-Segui-E4405F?logo=instagram&logoColor=white)](https://www.instagram.com/meinesmartewelt)
[![TikTok](https://img.shields.io/badge/TikTok-Segui-000000?logo=tiktok&logoColor=white)](https://www.tiktok.com/@meinesmartewelt)
[![Blog](https://img.shields.io/badge/Blog-Leggi-3b6642)](https://meinesmartewelt.de)
[![Sostieni](https://img.shields.io/badge/Sostieni-Linktree-ed8c2a)](https://meinesmartewelt.de/linktree)

![Zigbee2MQTT Manager – Banner](docs/images/zigbee2mqtt_manager.webp)

# Zigbee2MQTT Manager per Home Assistant

> **Nota:** questo README è **abbreviato** e il testo non è stato controllato da un madrelingua. La documentazione completa è in [tedesco](README.md) e [inglese](README.en.md).

Gestisci Zigbee2MQTT senza lasciare Home Assistant: dispositivi, batterie, aggiornamenti firmware, gruppi, binding e bridge in un'unica scheda della dashboard, come integrazione HACS.

[![Apri il repository in Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Meine-smarte-Welt&repository=zigbee2mqtt_manager&category=integration)

## Novità della 1.6.2

- **Tutte le funzioni sono ora verificate:** nascondere le categorie, Notification Center e broker MQTT esterno (riscontri «funziona» dalla scheda). Badge, spunta e croce spariscono, le funzioni restano.
- **Elenco su più colonne disattivabile (desiderio dai riscontri):** In **Impostazioni → Categorie** scegli ora le **colonne dell'elenco dispositivi** (Come nell'editor, Automatico, da 1 a 4). «1» disattiva le colonne. Vale per questo browser e anche nella voce della barra laterale.
- **Meine smarte Welt:** In **Impostazioni** c'è anche «Sostieni» (Linktree); il link YouTube apre direttamente l'iscrizione. Tutte le funzioni restano utilizzabili senza iscrizione o donazione.

## Novità della 1.6.1

- **Cinque funzioni sono ora verificate:** impostazione di valori numerici, immagini personali, elenco a più colonne, statistiche, albero di rete. **Restano sperimentali:** nascondere le categorie, Notification Center, broker MQTT esterno.
- **Nascondere l'etichetta dopo il riscontro (issue #32):** per le funzioni sperimentali il badge sparisce dopo il tuo riscontro, per utente di Home Assistant e versione. Restano elencate nelle **Impostazioni**.

## Novità della 1.6.0

- **Le funzioni sperimentali sono sempre visibili e attive**; gli interruttori precedenti non esistono più.
- **Etichetta «Sperimentale»** con spunta e croce per il riscontro; elenco in **Impostazioni** e in [EXPERIMENTELL.md](EXPERIMENTELL.md).
- La scheda **Bridge** si chiama ora **Impostazioni**; **Statistiche** è una scheda normale (`show_statistics`).
- **Impostare valori numerici** richiede ora una conferma.

## Novità della 1.5.1

- **Statistiche, online/offline:** se Zigbee2MQTT non segnala la disponibilità, ora compare una tessera **Sconosciuto** e un'indicazione per attivare `availability: true` in Zigbee2MQTT.
- **Scattare una foto su Android:** si apre prima la vista fotocamera della scheda (solo con HTTPS); senza HTTPS o accesso alla fotocamera si usa l'app fotocamera del dispositivo.
- **Funzioni (Expose) nella finestra:** niente più seconda barra di scorrimento; nei campi numerici l'etichetta sta sopra il cursore.
- Completamente compatibile; nuova solo una chiave di traduzione della scheda. Le nuove traduzioni non sono state verificate da madrelingua.

## Novità della 1.5.0

- **La mappa di rete segue i genitori segnalati** (issue #31): l'albero dei router è costruito dal campo `relationship` delle tabelle dei vicini; la stima LQI resta solo come ripiego. Sostituisce il comportamento precedente, senza interruttore.
- **Valori numerici con cursore e immissione diretta, anche negativi** (issue #26, ancora sperimentale `expose_numeric_edit`), anche nelle opzioni del dispositivo.
- **Statistiche** (nuovo, sperimentale `statistics_tab`): scheda con tessere e barre (tipi di dispositivo, alimentazione, produttori, qualità del segnale, batteria, ultimo contatto, firmware).
- **Immagini personalizzate dei dispositivi** (nuovo, sperimentale `device_images`): nella finestra, sotto «Immagine», caricare un'immagine o scattare una foto; viene ridotta nel browser prima del caricamento (al massimo 640 pixel).
- **Logo come icona** `zmm:logo` in Home Assistant (il prefisso `mdi:` non può essere esteso da un'integrazione).
- Ripresi: serbo nella scheda (PR #29) e README in rumeno (PR #30). Completamente compatibile con la 1.4.0; nulla è stato rimosso.
- **Stato dei test 1.5.0:** backend con programmi di test, scheda in Chrome (headless) con dati simulati. **Non provato:** hardware reale, fotocamera reale, Firefox, Safari, app companion. Le nuove traduzioni non sono state verificate da madrelingua.

## Novità della 1.4.0

- **Funzioni sperimentali:** le nuove funzioni sono **nascoste per impostazione predefinita**. Interruttore principale in **Configura** (spento), chiave della scheda `show_experimental` (spenta) e un interruttore per funzione in **Bridge → Sperimentale** (spento). Se uno è spento, non cambia nulla rispetto alla 1.3.1 (vedi `EXPERIMENTELL.md`).
- **Impostare direttamente i valori numerici** (issue #26, `expose_numeric_edit`) e **elenco dei dispositivi su più colonne** (issue #24, `list_columns`), entrambi sperimentali.
- **Italiano** (PR #25, Salvatore Scalzi): scheda, integrazione e Notification Center. I testi delle nuove funzioni sono stati aggiunti senza madrelingua.
- Completamente compatibile con la 1.3.1; nulla è stato rimosso.

## Installazione

1. Installa **Zigbee2MQTT Manager** tramite HACS (repository personalizzato, categoria *Integrazione*) e riavvia Home Assistant.
2. **Impostazioni → Dispositivi e servizi → Aggiungi integrazione → Zigbee2MQTT Manager.**
3. Aggiungi la scheda alla dashboard (`type: custom:zigbee2mqtt-manager-card`).

## Limitazioni note

- **Stato dei test 1.4.0:** backend (50 casi di test in un vero ambiente di test di Home Assistant) e scheda in Chrome (headless) con dati generati dal backend. **Non verificato:** hardware reale, un'installazione di Home Assistant in funzione, Firefox, Safari, app companion. L'italiano **non è stato controllato da madrelingua**.

## Cronologia delle versioni

| Versione | Modifiche |
|---|---|
| **1.6.2** | Tutte le funzioni verificate; colonne dell'elenco selezionabili in «Impostazioni», anche nella barra laterale (desiderio dai riscontri). |
| **1.6.1** | Cinque funzioni verificate, tre ancora sperimentali; il badge sparisce dopo il riscontro (issue #32). |
| **1.6.0** | Funzioni sperimentali sempre visibili, spunta e croce, scheda «Impostazioni», conferma per i valori numerici. |
| **1.5.1** | Corretto: statistiche con **Sconosciuto** e indicazione sulla disponibilità; **Scattare una foto** apre la fotocamera su Android; **Funzioni (Expose)** senza seconda barra di scorrimento. |
| **1.5.0** | Corretto: mappa di rete con i genitori segnalati (#31). Valori numerici con cursore e immissione diretta, anche negativi (#26). Nuovo (sperimentale): **Statistiche**, **immagini dei dispositivi** (caricamento o fotocamera). Nuovo: icona `zmm:logo`. Ripresi: serbo nella scheda (#29), README rumeno (#30). |
| **1.4.0** | Nuovo (sperimentale, spento di default): valori numerici nella finestra (#26), elenco su più colonne (#24); lingua italiana (PR #25). |

## Privacy e riscontri

Senza un clic non viene inviato nulla. La spunta mostra prima i dati (progetto, versione, funzione, versione di Home Assistant) e li invia a https://feedback.meinesmartewelt.de/. La finestra per problemi e desideri carica la pagina solo dopo un clic. Aiuto: [i miei ticket](https://meinesmartewelt.de/meine-tickets).

## Meine smarte Welt

Seguirmi sostiene il mio lavoro: [YouTube](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1) · [Facebook](https://www.facebook.com/meinesmartewelt) · [Instagram](https://www.instagram.com/meinesmartewelt) · [TikTok](https://www.tiktok.com/@meinesmartewelt) · [GitHub](https://github.com/meine-smarte-welt) · [Blog](https://meinesmartewelt.de)

## Licenza

Vedi [LICENSE](LICENSE).
