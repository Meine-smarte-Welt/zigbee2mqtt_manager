| [🇩🇪<br>**Deutsch**](README.md) | [🇬🇧<br>**English**](README.en.md) | [🇳🇱<br>**Nederlands**](README.nl.md) | 🇫🇷<br>**Français** | [🇪🇸<br>**Español**](README.es.md) | [🇮🇹<br>**Italiano**](README.it.md) | [🇷🇸<br>**Српски**](README.sr.md) | [🇷🇴<br>**Română**](README.ro.md) |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|

[![S'abonner sur YouTube](https://img.shields.io/badge/YouTube-S%27abonner-FF0000?logo=youtube&logoColor=white)](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1)
[![Facebook](https://img.shields.io/badge/Facebook-Suivre-1877F2?logo=facebook&logoColor=white)](https://www.facebook.com/meinesmartewelt)
[![Instagram](https://img.shields.io/badge/Instagram-Suivre-E4405F?logo=instagram&logoColor=white)](https://www.instagram.com/meinesmartewelt)
[![TikTok](https://img.shields.io/badge/TikTok-Suivre-000000?logo=tiktok&logoColor=white)](https://www.tiktok.com/@meinesmartewelt)
[![Blog](https://img.shields.io/badge/Blog-Lire-3b6642)](https://meinesmartewelt.de)
[![Soutenir](https://img.shields.io/badge/Soutenir-Linktree-ed8c2a)](https://meinesmartewelt.de/linktree)

![Zigbee2MQTT Manager – bannière](docs/images/zigbee2mqtt_manager.webp)

# Zigbee2MQTT Manager pour Home Assistant

📖 **Guide détaillé avec contexte (en allemand) :** [Zigbee2MQTT Manager pour Home Assistant sur meinesmartewelt.de](https://meinesmartewelt.de/zigbee2mqtt-manager-home-assistant/)

Gérer Zigbee2MQTT sans quitter Home Assistant : appareils, batteries, mises à jour du firmware, groupes, bindings et bridge dans une seule carte de tableau de bord – en tant qu'intégration HACS. La structure et le design s'inspirent de la carte de [FRITZ!Box Anrufe](https://github.com/Meine-smarte-Welt/fritzbox_anrufe) : catégories à icônes, listes de lignes, fenêtre de détails, sections en accordéon, éditeur graphique et couleurs librement réglables.

## Sommaire

- [Fonctionnalités](#fonctionnalités)
- [Nouveau dans la 1.6.2](#nouveau-dans-la-162)
- [Nouveau dans la 1.6.1](#nouveau-dans-la-161)
- [Nouveau dans la 1.6.0](#nouveau-dans-la-160)
- [Nouveau dans la 1.5.1](#nouveau-dans-la-151)
- [Nouveau dans la 1.5.0](#nouveau-dans-la-150)
- [Nouveau dans la 1.4.0](#nouveau-dans-la-140)
- [Nouveau dans la 1.3.0](#nouveau-dans-la-130)
- [Nouveau dans la 1.2.1](#nouveau-dans-la-121)
- [Captures d'écran](#captures-décran)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [La carte](#la-carte)
- [Couleurs](#couleurs)
- [Plusieurs instances (plusieurs clés)](#plusieurs-instances-plusieurs-clés)
- [Services](#services)
- [Événements pour les automatisations](#événements-pour-les-automatisations)
- [Capteurs](#capteurs)
- [Affichage de la version et avis de mise à jour](#affichage-de-la-version-et-avis-de-mise-à-jour)
- [Notification Center (optionnel)](#notification-center-optionnel)
- [Paramètres de l'intégration](#paramètres-de-lintégration)
- [Sécurité](#sécurité)
- [Limitations connues](#limitations-connues)
- [Dépannage](#dépannage)
- [Historique des versions](#historique-des-versions)
- [Intégrité des fichiers](#intégrité-des-fichiers)

## Fonctionnalités

La carte comporte sept catégories dans une barre d'icônes (en dessous d'environ 480 px de largeur, seules les icônes sont affichées). Chaque catégorie peut être affichée ou masquée séparément.

| Catégorie | Fonctions |
|---|---|
| **Appareils** | Liste avec joignabilité, modèle, signal, batterie, « dernière activité » ; puces de statistiques servant de filtres (hors ligne / batterie faible / mises à jour) ; recherche ; tri ; **regroupement** par fabricant ou classe d'appareil ; **filtres** (état, alimentation, signal, …) |
| **Batterie** | Appareils sur pile, niveau le plus bas en premier ; couleurs selon les seuils faible et critique |
| **Mises à jour** | Firmware installé et disponible ; « Tout vérifier » et « Tout installer l'un après l'autre » comme tâche de fond avec progression et annulation |
| **Groupes** | Créer, renommer, supprimer ; ajouter et retirer des membres |
| **Bindings** | Vue d'ensemble de tous les liens entre appareils ; suppression ; nouveau lien dans la fenêtre de l'appareil |
| **Réseau** | **Carte du réseau** à partir des tables de voisins des routeurs : en haut coordinateur, routeurs et nuages d'appareils terminaux, en dessous un accordéon par routeur avec ses connexions ; bouton vers l'interface Zigbee2MQTT |
| **Bridge** (roue dentée) | **Versions de l'application et de Zigbee2MQTT** (vérification automatique, lien de version et notification HA persistante), état, coordinateur, appairage, options du bridge, redémarrage, journal des événements, **Notification Center** |

**Fenêtre de l'appareil** (toucher une ligne) avec sections en accordéon : Informations · **Fonctions (expose)** · **Entités (pour les automatisations)** · Renommer (avec la liste des entités HA concernées) · Options de l'appareil (formulaire issu du schéma d'options Z2M) · Firmware · Bindings · Groupes · Supprimer.

La section **Fonctions (expose)** affiche toutes les fonctions que Zigbee2MQTT fournit pour l'appareil (p. ex. interrupteur, luminosité, couleur, température, qualité de liaison) : avec nom, propriété, **valeur actuelle** et unité, accès (lecture / écriture / interrogation), plage de valeurs ou valeurs au choix, description et indication de configuration ou de diagnostic. Les fonctions composées (p. ex. couleur x/y) et les groupes comme lumière ou interrupteur sont décomposés et regroupés ; à partir de neuf fonctions, un champ de filtre est proposé. Tant que la section est ouverte, les valeurs se mettent à jour dès que l'appareil envoie quelque chose (au plus toutes les 3 secondes). Les **interrupteurs modifiables** (fonctions oui/non, p. ex. l'état d'une prise ou d'une lumière) se basculent directement : la nouvelle valeur s'affiche aussitôt et est confirmée peu après par l'appareil. Si la valeur est encore inconnue, les boutons « Marche » et « Arrêt » s'affichent à la place. Toutes les autres fonctions sont uniquement affichées ; l'appareil se commande comme avant via ses entités Home Assistant. Avec `read_only: true`, les interrupteurs disparaissent.

**Regrouper et filtrer** (Appareils, Batterie et Mises à jour) : la sélection **Regrouper** présente la liste en accordéon par **fabricant** ou **classe d'appareil** (lampes, prises et interrupteurs, chauffage et climat, volets et stores, serrures, ventilateurs, boutons et télécommandes, capteurs, autres). Chaque groupe indique le nombre d'appareils et, le cas échéant, ceux hors ligne ; les deux icônes à côté de la sélection déplient ou replient tous les groupes. La zone repliable **Filtres** restreint la liste : état (en ligne / hors ligne), alimentation (pile uniquement / secteur uniquement / batterie faible), signal (bon / moyen / faible), rôle réseau (routeur / appareil terminal), firmware (mise à jour disponible), dernière activité (il y a plus de 24 heures / 7 jours), dans aucun groupe Zigbee, fabricant et classe d'appareil. Plusieurs filtres s'appliquent en même temps ; les filtres actifs apparaissent sous forme de petites puces que l'on retire d'un toucher. L'intégration déduit la classe d'appareil des fonctions de l'appareil (Zigbee2MQTT ne fournit pas de classe fixe) ; les appareils sans fonctions connues vont dans « Autres ». Sans disponibilité Z2M active, « en ligne/hors ligne » est déduit de « dernière activité », comme pour le point d'état. `max_rows` ne s'applique pas lorsque le regroupement est actif.

**Pièce, appareil HA et description (depuis 1.2.0) :** la liste des appareils affiche après le modèle la **pièce** de Home Assistant (déterminée via l'appareil MQTT correspondant ; option `show_area`). La fenêtre contextuelle indique aussi le nom de l'**appareil Home Assistant** et, s'il est défini dans Zigbee2MQTT, la **description** de l'appareil (réglage Z2M `description`). Avec `show_description: true` (par défaut), elle apparaît sur une deuxième ligne dans la liste et mise en évidence en haut de la fenêtre. La recherche couvre la pièce, l'appareil HA et la description, et **Regrouper** propose en plus **Pièce**. Si une pièce ou un nom d'appareil change dans Home Assistant, la carte suit. La description peut être modifiée dans la fenêtre sous **Description** (champ de texte, 500 caractères maximum ; **Enregistrer** l'écrit via Zigbee2MQTT dans le paramètre d'appareil `description`, un champ vide le supprime ; pas en mode lecture seule).

**Appareils désactivés (depuis 1.2.0, issue #7) :** les appareils désactivés dans Zigbee2MQTT (`disabled: true`) ne comptent plus comme hors ligne. Ils sont exclus de « Hors ligne », des capteurs, du capteur de problème et des messages vers le Notification Center, et ont leur propre état « Désactivé » (badge, filtre **État → Désactivé**, compteur `disabled`). La pastille **Désactivés** (visible seulement si de tels appareils existent) filtre la liste, et le capteur **Appareils désactivés** les compte et porte les noms en attribut.

**Silencieux depuis longtemps (depuis 1.2.0) :** si Zigbee2MQTT signale un appareil en ligne mais qu'il n'envoie plus rien depuis plus de N heures (24 par défaut, réglable sous **Configurer**, 0 = désactivé), il reçoit le badge orange « silencieux », un point d'état orange et le temps écoulé depuis son dernier message en orange. Il y a aussi la puce **Silencieux** (visible seulement si de tels appareils existent) et le filtre **État → Silencieux depuis longtemps**. Le temps écoulé depuis le dernier message (« il y a 5 secondes », « il y a 3 minutes ») figure dans chaque ligne ; le tri **Dernière activité (la plus ancienne d'abord)** place les appareils les plus muets en haut. Nécessite `advanced.last_seen: ISO_8601` dans Zigbee2MQTT. L'affichage est informatif ; il ne déclenche le capteur de problème que si tu l'actives.

**Copier des entités :** la section de la fenêtre **Entités (pour les automatisations)** liste les entités Home Assistant de l'appareil, avec une icône de copie par ligne. L'icône de copie dans l'en-tête de la fenêtre écrit tous les noms d'entités (un par ligne) dans le presse-papiers, par exemple pour les coller dans des automatisations et des scripts. Si le navigateur n'autorise pas le presse-papiers (il exige HTTPS), le texte s'affiche sélectionné dans un champ pour le copier avec Ctrl+C.

Autres points :

- **Cache :** batterie, signal, état OTA et « dernière activité » survivent à un redémarrage de Home Assistant (Z2M n'envoie pas les états des appareils en retained).
- **Les groupes ne sont plus des appareils :** les topics de groupe n'apparaissent plus comme appareil fantôme dans la liste.
- **Confirmation en deux clics** au lieu d'une boîte de dialogue du navigateur pour les actions risquées (supprimer, mettre à jour, redémarrer, délier, effacer).
- **Lecture seule :** `read_only: true` masque tous les éléments de commande de modification (tablettes murales).
- **Zoom :** `zoom` met toute la carte à l'échelle.
- **Langues :** allemand, anglais, néerlandais, français et espagnol (selon la langue de Home Assistant).
- **Téléchargement de diagnostic** avec noms et adresses IEEE anonymisés.

## Nouveau dans la 1.6.2

- **Toutes les fonctions sont désormais vérifiées :** masquer les catégories, Notification Center et broker MQTT externe (retours « fonctionne » depuis la carte). Badges, coche et croix disparaissent, les fonctions restent.
- **Liste multicolonne désactivable (souhait issu des retours) :** Sous **Paramètres → Catégories**, tu choisis maintenant les **colonnes de la liste d'appareils** (Comme dans l'éditeur, Automatique, 1 à 4). « 1 » désactive les colonnes. Valable pour ce navigateur et aussi dans l'entrée de la barre latérale.
- **Meine smarte Welt :** Les **Paramètres** proposent aussi « Soutenir » (Linktree) ; le lien YouTube ouvre directement l'abonnement. Toutes les fonctions restent utilisables sans abonnement ni don.

## Nouveau dans la 1.6.1

- **Cinq fonctions sont désormais vérifiées :** saisie de valeurs numériques, images d'appareils, liste en plusieurs colonnes, statistiques, arbre du réseau. **Toujours expérimentales :** masquage des catégories, Notification Center, courtier MQTT externe.
- **Masquer la mention après un retour (issue #32) :** pour les fonctions expérimentales, le badge disparaît après ton retour, par utilisateur Home Assistant et par version. Elles restent listées dans les **Paramètres**.

## Nouveau dans la 1.6.0

- **Les fonctions expérimentales sont toujours visibles et actives.** L'interrupteur principal, `show_experimental` et les interrupteurs par fonction disparaissent ; les valeurs enregistrées sont ignorées. Ceci remplace la description de la 1.4.0.
- **Badge « Expérimental »** avec coche (fonctionne) et croix (problème) ; la liste complète figure dans **Paramètres** et dans [EXPERIMENTELL.md](EXPERIMENTELL.md) (en allemand).
- L'onglet **Bridge** s'appelle désormais **Paramètres**, avec retours, souhaits, catégories et « Meine smarte Welt ».
- **Statistiques** est un onglet normal (`show_statistics`). Les cartes larges affichent plusieurs colonnes (`list_columns: 1` pour désactiver).
- **La saisie de valeurs numériques** demande maintenant une confirmation.

## Nouveau dans la 1.5.1

- **Statistiques, en ligne/hors ligne (rapport d'erreur) :** Si Zigbee2MQTT ne signale pas la disponibilité, l'onglet affichait « 0 en ligne, 0 hors ligne » et les appareils n'apparaissaient que comme « inconnu » dans la barre. Il y a maintenant une tuile **Inconnu** et, tant qu'aucun appareil ne signale en ligne ou hors ligne, une indication pour activer `availability: true` dans Zigbee2MQTT.
- **Prendre une photo sur Android (rapport d'erreur) :** Le bouton ouvrait la même boîte de fichier que « Téléverser ». Désormais la **vue caméra propre** s'ouvre d'abord, aussi sur smartphone et tablette (HTTPS uniquement). Sans HTTPS ou sans accès à la caméra, la carte se rabat sur l'application photo de l'appareil via le champ de fichier. Si la caméra est explicitement refusée, une indication s'affiche.
- **Fonctions (Expose) dans la fenêtre (rapport d'erreur) :** La deuxième barre de défilement a disparu (la liste ne défile plus à part) et, pour les champs numériques, l'étiquette est maintenant **au-dessus** du curseur. Avant, elle était écrasée à côté du curseur (par exemple « ti  mer » au lieu de `timer`).
- Entièrement rétrocompatible ; seule nouveauté : une clé de traduction de la carte (`st_avail_hint`).

## Nouveau dans la 1.5.0

> **État des tests :** Backend (construction du réseau, statistiques, contrôle des images) avec des programmes de test ; carte dans Chrome (headless) avec des données simulées : tous les onglets, curseur et saisie directe (valeurs négatives comprises), statistiques, envoi d'image (grand JPEG et PNG, réduit à 640 pixels au maximum), photo avec une caméra simulée, suppression de l'image, les neuf variantes de langue, sans erreur JavaScript. **Pas** sur du matériel réel, pas dans une installation Home Assistant en fonctionnement, pas avec une vraie caméra et pas dans l'application compagnon.

- **La carte du réseau suit les parents signalés (issue #31) :** L'arbre des routeurs est désormais construit à partir du champ `relationship` des tables de voisins (0 = parent) ; l'estimation LQI ne sert plus que de solution de repli pour les routeurs sans parent signalé. Les cycles sont résolus. L'accordéon du routeur sous la carte indique l'origine du parent (signalé ou estimé) et, s'il diffère, le chemin le moins coûteux. **Cela remplace l'ancien comportement, sans interrupteur.**
- **Nombres avec curseur et saisie directe, aussi négatifs (issue #26, toujours expérimental `expose_numeric_edit`) :** Les nombres modifiables ont un curseur et un champ de saisie qui se suivent. Les valeurs négatives fonctionnent (par exemple décalage ou calibrage), aussi dans les options de l'appareil. Sans limites de Zigbee2MQTT, le champ reste libre et le curseur utilise une plage souple.
- **Statistiques (nouveau, expérimental `statistics_tab`) :** Un onglet avec tuiles et barres : types d'appareils, alimentation, fabricants et modèles, qualité du signal (bonne/moyenne/faible), batterie, vu en dernier, état du firmware et données du réseau. Le calcul se fait dans le backend.
- **Images d'appareils personnalisées (nouveau, expérimental `device_images`) :** Dans la fenêtre, sous **Image**, **téléverser** une image ou **prendre une photo** avec la caméra. Elle est réduite dans le navigateur avant l'envoi (640 pixels au maximum, miniature 160 pixels) ; le backend revérifie le format et la taille. L'image personnalisée remplace l'image par défaut dans la liste et la fenêtre. Sur un téléphone, l'application photo s'ouvre ; sur un ordinateur, une vue caméra (HTTPS uniquement).
- **Logo comme icône :** Le logo est disponible dans Home Assistant comme icône `zmm:logo` (par exemple dans des tuiles et des boutons). Une intégration ne peut pas compléter le préfixe `mdi:` ; d'où un jeu d'icônes à part.
- **Serbe dans la carte (merci à Brano, PR #29)** et **README roumain (merci à l'auteur de la PR #30)** repris.
- **1.4.0 → 1.5.0 est entièrement rétrocompatible :** rien n'a été supprimé ni renommé ; nouveaux : les actions `set_image` et `remove_image`, la commande WebSocket `zigbee2mqtt_manager/images`, les fonctions expérimentales `device_images` et `statistics_tab` et l'icône `zmm:logo`.

## Nouveau dans la 1.4.0

> **État des tests :** Vérifié avec des programmes de test (backend Python dans un vrai environnement de test Home Assistant) et dans Chrome (headless) avec des données produites par le backend. **Pas** sur du matériel réel, pas dans une installation Home Assistant en fonctionnement, pas dans l'application compagnon (voir [Limitations connues](#limitations-connues)).

- **Fonctions expérimentales (nouveau) :** Les nouvelles fonctions sont désormais d'abord **expérimentales** et **masquées par défaut**. Trois niveaux : (1) l'**interrupteur principal** *Fonctions expérimentales* sous **Configurer** (par défaut : désactivé), (2) la clé de carte `show_experimental` (par défaut : désactivée ; dans l'éditeur sous **Expérimental** ; le panneau latéral l'active toujours), (3) un **interrupteur par fonction** dans la carte sous **Bridge → Expérimental** (par défaut : désactivé). Si l'un des trois est désactivé, rien ne change par rapport à la 1.3.1. La liste des fonctions figure dans `EXPERIMENTELL.md`.
- **Définir directement des valeurs numériques (issue #26, expérimental `expose_numeric_edit`) :** Dans la fenêtre, sous **Fonctions (expose)**, les nombres modifiables obtiennent un champ avec un bouton **Définir** (Entrée fonctionne aussi). Min, max et pas viennent de Zigbee2MQTT ; le backend revérifie nombre, plage et pas. Administrateurs uniquement, pas en lecture seule ; les fonctions imbriquées (p. ex. la couleur) sont exclues.
- **Liste des appareils sur plusieurs colonnes (issue #24, expérimental `list_columns`) :** Nouvelle clé `list_columns` (`auto`, `1`, `2`, `3`, `4` ; par défaut `auto`), active seulement si la fonction est activée. Le nombre de colonnes suit la **largeur de la carte** : 2 colonnes dès 640 px, 3 dès 960 px. Vaut aussi pour les listes groupées.
- **Italien (merci à Salvatore Scalzi, PR #25) :** Nouvelle langue `it` pour l'intégration, la carte et le Notification Center. Le README italien est abrégé. Les textes des nouvelles fonctions ont été ajoutés par moi sans locuteur natif.
- **Serbe, textes du Notification Center et noms d'entités (merci à Brano, PR #28) :** `sr` et `sr-Latn` dans le Notification Center, noms d'entités corrigés (hors ligne). La partie « carte » de la pull request n'a pas été reprise car elle ne concernait que le fichier obsolète `frontend/zigbee2mqtt-manager-card.js`.
- **1.3.1 → 1.4.0 est entièrement rétrocompatible :** rien n'a été supprimé ni renommé.

## Nouveau dans la 1.3.0

> **État des tests :** Tout ce qui est décrit ici a été testé avec des données simulées, **pas sur du matériel réel** (détails sous [Limitations connues](#limitations-connues)).

- **Icône de l'intégration à côté du titre (demande) :** l'icône de l'intégration apparaît à gauche du titre de la carte. Dans l'éditeur de carte, sous **Apparence**, l'interrupteur **Afficher l'icône de l'intégration à côté du titre** (`show_title_icon`, par défaut : activé) l'active ou la désactive ; en YAML : `show_title_icon: false`. Elle n'agit que si le titre est affiché. Le fichier (`zigbee2mqtt-manager-icon.png`) se trouve dans le dossier `www` de l'intégration ; s'il ne se charge pas, le titre s'affiche simplement sans icône.
- **Éditeur de carte en plusieurs langues (issue #22, merci à @robex2005) :** libellés, textes d'aide, titres de section, champs de couleur et affichage de la version dans l'éditeur suivent la langue de Home Assistant : allemand (inchangé), anglais, néerlandais, français, espagnol et roumain. Le serbe (`sr`, `sr-Latn`) et les autres langues retombent sur l'anglais dans l'éditeur. Les textes d'éditeur néerlandais, français, espagnols et roumains sont de moi et **non vérifiés par des locuteurs natifs**.
- **Roumain (merci à @robex2005, PR #21) :** nouvelle langue `ro` pour l'intégration (configuration, options, noms d'entités, services), la carte, le message de bienvenue et les textes du Notification Center. Les textes proviennent de la pull request ; les dix textes des nouvelles fonctions (zoom, appareils perdus), les textes de la description, l'astuce pour déplacer la carte et les deux textes d'options sont ajoutés par moi sans locuteur natif. Il n'y a pas encore de README roumain. Les nouveaux textes de cette version sont eux aussi ajoutés sans locuteur natif.
- **Issues #19 et #20 :** d'après les commentaires, elles concernent l'intégration *FRITZ!Box Netzwerk*, pas celle-ci ; rien n'a été modifié ici.
- **Carte du réseau dans la carte (catégorie Réseau) :** En haut se trouve un dessin inspiré de [FRITZ!Box Réseau](https://github.com/Meine-smarte-Welt/fritzbox_netzwerk) : à gauche le **coordinateur**, vers la droite les **routeurs** (une colonne par saut) et, à chaque routeur, un **nuage** en pointillés avec le nombre de ses appareils terminaux. Le nombre sur une ligne est la qualité de liaison (LQI). Toucher un routeur ouvre la fenêtre de l'appareil, toucher un nuage déplie l'accordéon correspondant. En dessous, il y a **un accordéon par coordinateur et par routeur** avec les **connexions vers des routeurs** (nom, relation parent / enfant / voisin, signal) et les **appareils terminaux** (nom, signal) ; les appareils terminaux sans connexion connue ont leur propre accordéon. Le bouton **Relire le réseau** (confirmation en deux clics, administrateurs uniquement, pas en mode lecture seule) demande la carte du réseau à Zigbee2MQTT. Pour cela, Zigbee2MQTT interroge **chaque appareil un par un** ; selon le réseau, cela prend plusieurs minutes et charge le réseau Zigbee (l'intégration abandonne après 10 minutes). Le résultat est enregistré et survit aux redémarrages ; « Mis à jour il y a … » indique son âge. Le bouton **Ouvrir l'interface Zigbee2MQTT** reste (adresse comme en 1.2.1). *Non testé sur du matériel réel :* le format et la durée de la réponse de Zigbee2MQTT. **À propos de la précision :** Zigbee2MQTT fournit des tables de voisins, pas des routes fixes. La carte rattache chaque routeur au chemin vers le coordinateur au moindre coût (liaisons fortes, peu de sauts) et chaque appareil terminal au routeur qui le liste comme enfant (sinon à la meilleure liaison). C'est une **approximation** ; les routes réelles peuvent différer. Le dessin est affiché en taille réelle et défile horizontalement dans les cartes étroites. **Zoom :** Au-dessus du dessin se trouve une **barre de zoom** avec des boutons pour dézoomer, zoomer, **Ajuster** et 100 % ; sur smartphone, tu zoomes avec **deux doigts** (écarter / rapprocher), sur ordinateur aussi avec **Ctrl + molette**. Le zoom va de 15 à 300 % et est mémorisé dans le navigateur. **Déplacer :** maintiens le bouton gauche de la souris enfoncé et fais glisser pour déplacer le dessin vers la gauche, la droite, le haut et le bas (souris uniquement ; sur smartphone, tu balaies comme d'habitude). Sur ordinateur, le dessin a une hauteur maximale fixe (78 % de la hauteur de la fenêtre, 760 px au plus) et défile alors aussi verticalement, ce qui est nécessaire avec un zoom élevé. Un simple clic sur un routeur ouvre toujours la fenêtre ; après un glissement, le clic est supprimé. *Le glissement n'a été testé qu'avec des événements de souris simulés dans un navigateur headless (Chromium), pas dans une vraie installation Home Assistant.* *Le geste à deux doigts n'a été testé qu'avec des événements tactiles simulés dans un navigateur headless, pas sur un vrai smartphone ni dans l'application compagnon.* Les routeurs sans chemin connu apparaissent en orange et en pointillés sous le coordinateur.
- **Ignorer l'état hors ligne (issue #15) :** La fenêtre de l'appareil a une section **Surveillance** avec l'interrupteur **Ignorer l'état hors ligne** (administrateurs uniquement). Un appareil ainsi marqué ne compte pas comme hors ligne : pas de capteur de problème, pas d'événement, pas de message au Notification Center, pas d'entrée sous « Hors ligne ». Son état est **Hors ligne, ignoré** (badge et filtre **État → Hors ligne ignoré**). Utile par ex. pour des lampes derrière un interrupteur mural. Le choix est propre à chaque appareil et survit aux redémarrages.
- **Afficher la description (issue #16) :** le champ **Description** de Zigbee2MQTT (réglage Z2M `description`, par exemple pour l'emplacement et la date du changement de pile) apparaît désormais à trois endroits : comme **ligne en italique dans la liste des appareils**, **mis en évidence en haut de la fenêtre de l'appareil** et, pour la modifier, dans la section **Description** de la fenêtre (administrateurs uniquement). Jusqu'ici, ton propre texte s'appelait *Commentaire* dans la carte, tandis que *Description* était le texte du fabricant ; c'est maintenant l'inverse : ton texte s'appelle **Description**, le texte du fabricant **Description du produit**. L'option de la carte s'appelle désormais `show_description` (par défaut : activée ; dans l'éditeur **Afficher la description de Zigbee2MQTT dans la liste**). L'ancienne clé `show_comment` est ignorée : elle était désactivée par défaut jusqu'à la 1.2.2 et l'éditeur de carte l'a écrite comme `false` dans de nombreuses cartes, si bien que la description restait invisible malgré le nouveau réglage par défaut. Pour masquer la ligne, mets `show_description: false`. L'intégration lit le texte dans les réglages de Zigbee2MQTT (`bridge/info`) ; si l'appareil n'y figure pas, elle utilise le champ `description` de la liste des appareils (`bridge/devices`).
- **Saisir des nombres au lieu de seulement glisser (issue #17) :** sous **Paramètres → Appareils et services → Zigbee2MQTT Manager → Configurer**, les curseurs (batterie faible et critique en %, « Silencieux depuis longtemps » en heures, « Perdu » en jours, le seuil de batterie lors de la configuration) ont désormais **un champ de saisie à côté** : saisis la valeur exacte ou continue de glisser. Dans l'éditeur graphique de la carte, `max_rows` et `zoom` sont aussi des **champs de saisie**. *Non testé :* la boîte de dialogue des options n'a pas été ouverte dans une installation Home Assistant en fonctionnement. *Remarque :* la partie de l'issue concernant le *Matter Manager* relève d'un autre projet et n'a pas été modifiée ici.
- **Broker MQTT externe (issue #14, expérimental) :** À la configuration et sous **Reconfigurer**, tu peux indiquer en option l'adresse, le port, le nom d'utilisateur, le mot de passe et le TLS d'un **broker MQTT personnel**. Si l'adresse est vide (par défaut), l'intégration utilise comme avant l'intégration MQTT de Home Assistant. Avec une adresse, elle se connecte elle-même (paho-mqtt) à ce broker, par ex. pour Zigbee2MQTT sur un second site via VPN ; la configuration teste la connexion. Sans l'intégration MQTT de Home Assistant pour ce broker, Home Assistant ne connaît pas ces appareils : **pièce, appareil HA et liste des entités restent vides**, seules les données Zigbee2MQTT apparaissent. Une seule entrée par broker et base topic est possible. Le mot de passe est stocké dans l'entrée de configuration de Home Assistant (pas dans le téléchargement de diagnostic). *Non testé* avec un vrai broker externe.
- **Vérification des mises à jour de Zigbee2MQTT (merci à @seebaer1976, PR #18) :** Au démarrage puis toutes les 12 heures, l'intégration demande à GitHub (Koenkk/zigbee2mqtt) s'il existe une version plus récente de Zigbee2MQTT. Sous **Bridge → État**, la version Z2M est suivie de **À jour** en vert ou de **Mise à jour disponible : {version}** en orange, avec un lien vers les notes de version ; **Vérifier maintenant** lance la requête immédiatement (pas en mode lecture seule). S'il y a une mise à jour, une notification persistante de Home Assistant par instance apparaît aussi et disparaît dès qu'une vérification n'en montre plus. Zigbee2MQTT n'est pas installé automatiquement ; mets-le à jour manuellement sur le serveur Z2M ou dans le conteneur Docker. Si GitHub est injoignable, « Vérification impossible » s'affiche. Textes ajoutés dans toutes les langues. *Non testé :* la requête vers GitHub et la notification dans une vraie installation Home Assistant.
- **Détecter les appareils perdus :** Zigbee2MQTT ne signale un appareil disparu que si la disponibilité (`availability`) est active, et pour les appareils sur pile seulement après des heures ; sinon il garde ses dernières valeurs. Nouveau sous **Configurer** : **« Perdu » après (jours)** (par défaut 7, 0 = désactivé). Un appareil sans message depuis plus longtemps est considéré **hors ligne** : point rouge, badge **perdu**, indication « dernier message … ». Il compte sous « Hors ligne », dans le capteur de problème, dans les événements et dans le Notification Center, et se filtre avec **État → Perdu**. L'interrupteur **Ignorer l'état hors ligne** (par appareil) le désactive, utile pour des boutons ou contacts qui n'envoient rien pendant des semaines. Les valeurs conservées (retained) du broker ne comptent plus comme nouveau message. L'heure provient de `last_seen` de Zigbee2MQTT (`advanced.last_seen: ISO_8601`), sinon du dernier message reçu. *Non testé dans Home Assistant et sur du matériel réel ; seuls le calcul du délai et l'affichage ont été vérifiés avec des données simulées. Les appareils qui émettent rarement par nature peuvent être pris à tort pour perdus : augmente le délai ou ignore l'état hors ligne.*
- **Déjà corrigé en 1.2.2 :** les issues #12 et #13 ont été réglées avec la 1.2.2 (voir l'historique des versions).

## Nouveau dans la 1.2.1

- **Réseau depuis la vue principale :** La carte a sa propre catégorie **Réseau** (icône dans la barre, désactivable avec `show_network`) ; sans adresse connue, elle explique comment la saisir. la liste des appareils et **Bridge → État** ont un bouton **Réseau** qui ouvre la carte du réseau Zigbee2MQTT. L'adresse vient (1) de la clé de carte `network_url`, (2) de l'option d'intégration **Adresse de la carte du réseau**, (3) du réglage Z2M `frontend.url` (avec `/#/network` ajouté) ou (4) de l'app Zigbee2MQTT dans la barre latérale (add-on avec ingress). Sans adresse trouvée, le bouton n'apparaît pas ; `show_network_link: false` le masque aussi. *Non vérifié :* que le chemin `/#/network` convienne à chaque version de Z2M et que la détection de l'add-on dans la barre latérale fonctionne partout – sinon renseigne `network_url` (p. ex. `/a0d7b954_zigbee2mqtt`).
- **Liens vers l'entité et l'appareil :** dans la fenêtre, un appui sur un nom d'entité (section **Entités**) ouvre directement la boîte de dialogue de cette entité dans Home Assistant ; l'icône de copie reste. **Ouvrir l'appareil** (icône dans l'en-tête et bouton dans la section) mène à la page de l'appareil dans Home Assistant avec toutes ses entités. Il faut que Home Assistant connaisse l'appareil MQTT.
- **Nom dans la barre latérale :** sous **Configurer**, tu peux définir le **nom dans la barre latérale** (par défaut « Zigbee2MQTT Manager », 40 caractères maximum). C'est aussi le titre du panneau, qui se distingue ainsi de l'app Zigbee2MQTT. L'icône reste la même. Le changement s'applique tout de suite, sans redémarrage.
- **Appareils absents :** l'intégration retient chaque appareil que Zigbee2MQTT a déjà signalé (nom, fabricant, modèle, image, dernières valeurs ; survit aux redémarrages). Si un appareil disparaît de la liste Z2M, il reste visible **grisé** avec le badge **absent**. S'y ajoutent la pastille **Absents**, le filtre **État → Absent de Zigbee2MQTT**, le capteur **Appareils manquants** (noms en attribut), l'événement `zigbee2mqtt_manager_device_missing`, une ligne dans le journal et – si activé – le type `device_missing` du Notification Center. Quand l'appareil revient, le repère disparaît de lui-même. **Oublier** (dans la fenêtre, ou **Oublier tous les absents** dans le filtre « Absents ») le retire définitivement de la mémoire ; réservé aux administrateurs. Ne comptent pas comme absents : les appareils que tu retires via la carte ou que Zigbee2MQTT signale comme partis (10 minutes de délai) et une liste vide (p. ex. au démarrage du bridge). Les appareils absents ne comptent pas dans « Appareils » et ne déclenchent pas de panne.
- **Prises innr sans image (corrigé) :** pour les modèles avec une espace dans le nom (p. ex. `SP 120`), l'image manquait car la carte construisait l'adresse autrement que le frontend Z2M. Elle remplace désormais `:`, espaces et `/` par `-` comme Z2M et utilise aussi une image signalée par Zigbee2MQTT (`definition.icon`). *Non vérifié* sur les prises concernées ; sans image sur zigbee2mqtt.io, le symbole reste.
- **Base topic :** l'option affiche maintenant le base topic utilisé dans sa description. Pourquoi le topic par défaut `zigbee2mqtt` a pu s'appliquer après une mise à jour n'a pas pu être retracé dans le code ; l'intégration ne modifie pas elle-même le base topic. Vérifie-le sous **Configurer** si aucun appareil n'apparaît après une mise à jour.
- **Langues :** nouveau, **Српски (cyrillique)** – README et carte. La carte a les termes principaux traduits en serbe ; les autres textes s'affichent en anglais.

## Captures d'écran

Les captures montrent la version 1.1.0 ; les nouveautés de 1.2.x (bouton réseau, liens, appareils absents) n'y figurent pas encore.

![Liste des appareils dans la carte](docs/images/zigbee2mqtt_manager_karte.webp)

![Fonctions (expose) dans la fenêtre d'un appareil](docs/images/zigbee2mqtt_manager_expose.webp)

![Regrouper et filtrer](docs/images/zigbee2mqtt_manager_gruppierung.webp)

![Éditeur graphique de la carte](docs/images/zigbee2mqtt_manager_ui.webp)

## Prérequis

- Home Assistant **2025.6** ou plus récent
- **Intégration MQTT** configurée
- **Zigbee2MQTT 2.x** (la version 1.x est détectée et signalée comme non prise en charge dans la carte)
- Recommandé : définir `availability: true` dans Zigbee2MQTT, sinon il n'y a pas d'état en ligne/hors ligne. Pour « dernière activité », ajouter `advanced.last_seen: ISO_8601`.

## Installation

1. HACS → ⋮ → **Dépôts personnalisés** → URL de ce dépôt, catégorie **Intégration**
2. Installer « Zigbee2MQTT Manager », redémarrer Home Assistant
3. **Paramètres → Appareils et services → Ajouter une intégration → Zigbee2MQTT Manager**
4. Saisir le base topic (par défaut `zigbee2mqtt`) et choisir le seuil « batterie faible »

Manuellement : copier le dossier `custom_components/zigbee2mqtt_manager` dans `<config>/custom_components/`.

**Liens rapides (depuis 1.2.0) :** [Ajouter le dépôt dans HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=Meine-smarte-Welt&repository=zigbee2mqtt_manager&category=integration) · [Configurer l'intégration](https://my.home-assistant.io/redirect/config_flow_start/?domain=zigbee2mqtt_manager). Après la configuration, Home Assistant affiche un message unique, et l'intégration ajoute dans la barre latérale l'entrée **Zigbee2MQTT** (un panneau Home Assistant, réservé aux administrateurs) qui affiche la carte en pleine page – sans avoir à construire de tableau de bord. Désactivable sous **Configurer → Entrée dans la barre latérale**. Une intégration ne peut pas créer elle-même un vrai tableau de bord Lovelace (Home Assistant n'offre aucune interface publique pour cela) ; un modèle prêt à l'emploi se trouve dans `examples/dashboard-zigbee.yaml`.

## La carte

L'intégration fournit la carte et l'enregistre comme ressource Lovelace (persistante, avec `?v=<version>` contre les caches de navigateur obsolètes). Il n'y a rien à ajouter manuellement. Si Lovelace fonctionne en mode YAML, ajoute `/zigbee2mqtt_manager_files/zigbee2mqtt-manager-card.js` comme ressource de type `module`.

Ajouter la carte : **Modifier le tableau de bord → Ajouter une carte → « Zigbee2MQTT Manager »**. L'éditeur graphique regroupe tous les réglages en sections repliables (catégories, affichage avec colonnes, édition, réseau, couleurs). Le YAML n'est pas nécessaire, mais possible :

```yaml
type: custom:zigbee2mqtt-manager-card
title: Zigbee2MQTT Manager   # vide ("") = pas de titre
show_title_icon: true        # icône de l'intégration à côté du titre
# entry_id: abc123            # seulement avec plusieurs instances Z2M
show_devices: true
show_battery: true
show_updates: true
show_groups: true
show_bindings: true
show_bridge: true
default_tab: devices
max_rows: 0                   # 0 = tout, sinon « afficher plus »
zoom: 1
show_stats: true
show_images: true             # images des appareils depuis zigbee2mqtt.io
show_search: true
show_filter_bar: true         # sélection du tri
default_sort: name_asc        # name_asc | name_desc | battery_asc | lqi_asc | last_seen_desc | last_seen_asc | ota
show_group_by: true           # sélection « Regrouper »
default_group_by: none        # none | vendor | class
show_filters: true            # zone de filtres
show_model: true
show_vendor: true
show_ieee: false
show_lqi: true
show_description: true      # description de Zigbee2MQTT dans la liste
show_battery_value: true
show_last_seen: true
read_only: false
show_pairing: true
```

D'autres exemples : [`examples/`](examples/).

## Couleurs

Dans l'éditeur sous **Couleurs** (ou via les clés `color_*`). Chaque valeur peut être en hexadécimal (`#ff9800`), `rgb()`, `hsl()` ou `var(--...)`. Vide signifie la valeur par défaut du thème. Les valeurs invalides sont ignorées. L'échantillon ouvre le sélecteur de couleur, le champ de texte accepte n'importe quelle valeur CSS, « Réinitialiser toutes les couleurs » efface tout.

| Clé | Effet |
|---|---|
| `color_tab_active` | Onglet actif, boutons principaux |
| `color_success` | Bon : en ligne, bon signal, batterie pleine, à jour |
| `color_warning` | Avertissement : batterie faible, signal moyen, mise à jour en cours |
| `color_error` | Erreur : hors ligne, batterie critique, signal faible |
| `color_info` | Mise à jour disponible (firmware, application ou Zigbee2MQTT) |
| `color_row_icon` | Toutes les icônes de liste (remplace les couleurs des catégories) |
| `color_live_banner` | Fond de la bannière (appairage, tâche de firmware) |
| `color_icon_devices`, `_battery`, `_updates`, `_groups`, `_bindings`, `_bridge` | Icône de la catégorie – colore l'icône de l'onglet et les icônes de ligne |

Si `color_row_icon` est défini, cette couleur uniforme l'emporte.

## Plusieurs instances (plusieurs clés)

Si plus d'une instance Zigbee2MQTT fonctionne (p. ex. trois clés coordinateur avec chacune son propre Z2M), chacune est configurée comme entrée distincte : **Paramètres → Appareils et services → Ajouter une intégration → Zigbee2MQTT Manager**, à chaque fois avec le **base topic** correspondant (`mqtt.base_topic` de l'instance Z2M concernée, p. ex. `zigbee2mqtt`, `zigbee2mqtt2`, `zigbee2mqtt3`). Les base topics doivent être différents et ne pas être imbriqués (pas `zigbee2mqtt` et `zigbee2mqtt/stick2`), sinon la configuration les refuse. Chaque instance obtient ses propres capteurs, événements (avec `base_topic` dans les données) et son propre cache.

Dans la carte, deux possibilités :

- **Sélecteur (par défaut) :** s'il y a plus d'une instance et qu'aucune n'est définie, une sélection des clés apparaît en haut de la carte. Le choix est mémorisé dans le navigateur.
- **Une carte par clé :** dans l'éditeur de carte, choisir l'instance sous **Instance (clé)**, ou en YAML :

```yaml
type: custom:zigbee2mqtt-manager-card
base_topic: zigbee2mqtt2     # ou : entry_id: abc123
```

`base_topic` est la variante la plus simple, car l'`entry_id` n'est visible nulle part ailleurs. Si les deux sont définis, `entry_id` l'emporte.

## Services

Les deux services sont destinés aux automatisations. Avec plusieurs instances, `base_topic` (ou `entry_id`) choisit l'instance. Sans précision, `check_updates` vérifie **toutes** les instances ; `permit_join` exige une précision avec plusieurs instances, afin que l'appairage ne s'ouvre jamais par erreur sur toutes les clés à la fois.

```yaml
action: zigbee2mqtt_manager.permit_join
data:
  base_topic: zigbee2mqtt2   # seulement avec plusieurs instances
  enabled: true
  duration: 120      # secondes, 10–254, facultatif
```

```yaml
action: zigbee2mqtt_manager.check_updates
```

`check_updates` vérifie en arrière-plan tous les appareils compatibles OTA, l'un après l'autre avec un intervalle.

## Événements pour les automatisations

Désactivables dans les options de l'intégration (« Déclencher des événements Home Assistant »). Au démarrage, seul l'état initial est relevé ; il n'y a donc pas de déluge d'événements.

| Événement | Données |
|---|---|
| `zigbee2mqtt_manager_device_offline` / `_device_online` | `name`, `ieee`, `base_topic` |
| `zigbee2mqtt_manager_battery_low` | `name`, `ieee`, `battery` – au passage sous le seuil |
| `zigbee2mqtt_manager_update_available` | `name`, `ieee`, `installed`, `latest` |
| `zigbee2mqtt_manager_device_joined` / `_device_left` | `name`, `ieee` |
| `zigbee2mqtt_manager_device_missing` | `name`, `ieee` – un appareil connu manque dans la liste Z2M (depuis la 1.2.1) |

```yaml
triggers:
  - trigger: event
    event_type: zigbee2mqtt_manager_battery_low
actions:
  - action: notify.mobile_app_handy
    data:
      message: "{{ trigger.event.data.name }} : batterie {{ trigger.event.data.battery }} %"
```

## Capteurs

`Appareils`, `Appareils hors ligne`, `Appareils à batterie faible`, `Appareils à batterie critique`, `Mises à jour du firmware disponibles`, `Appareils désactivés` et `Groupes`. Les capteurs pour hors ligne, batterie, mises à jour et appareils désactivés portent la liste des appareils comme attribut. Depuis la 1.2.1, il y a aussi le capteur `Appareils manquants` (noms en attribut).

### Problème global (capteur binaire « Problème », depuis 1.2.0)

Un capteur binaire (classe d'appareil `problem`) résume le réseau en un seul état. Il est **actif** dès que le bridge est hors ligne, qu'un appareil actif est hors ligne, qu'une batterie est faible ou critique, ou (désactivable) qu'une mise à jour du firmware est disponible, resp. (activable) qu'un appareil est silencieux depuis longtemps. Les appareils désactivés ne comptent pas. Il est prévu pour une petite tuile sur ta page d'accueil qui devient rouge et ouvre le tableau de bord Zigbee d'un appui (`examples/kachel-leitseite.yaml`).

Attributs : `reasons` (`bridge_offline`, `offline`, `battery_low`, `battery_critical`, `update_available`, `stale`), `bridge_online`, `devices`, `offline`, `low_battery`, `critical_battery`, `updates_available`, `stale`, `disabled`, `stale_hours` ainsi que les listes de noms `offline_devices`, `low_battery_devices`, `critical_battery_devices`, `update_devices`, `stale_devices`, `disabled_devices`.

Sous **Configurer**, tu choisis si les mises à jour du firmware (par défaut : oui) et « silencieux depuis longtemps » (par défaut : non) déclenchent le problème. L'ID d'entité dépend de la langue (avec une interface anglaise, par ex. `binary_sensor.zigbee2mqtt_manager_zigbee2mqtt_problem`) ; elle figure sous Paramètres → Appareils et services. Une automatisation avec la liste des appareils se trouve dans `examples/sensor-stoerung-automation.yaml`. Les capteurs-compteurs ci-dessus excluent aussi les appareils désactivés.

## Affichage de la version et avis de mise à jour

La version de l'application figure dans la carte, l'éditeur et la boîte de dialogue **Configurer**. Au démarrage, puis toutes les 12 heures, l'intégration vérifie sur GitHub les nouvelles versions de l'application et de Zigbee2MQTT. Sous **Bridge → État**, la version Z2M installée affiche **À jour** en vert ou **Mise à jour disponible : {version}** en orange. L'avis orange mène directement aux notes de version. Une notification persistante Home Assistant est également créée par instance et supprimée lorsqu'une vérification réussie confirme que la version installée est à jour. **Vérifier maintenant** lance une vérification immédiate. Zigbee2MQTT doit être mis à jour manuellement sur le serveur ou dans le conteneur Docker, pas via HACS. Si GitHub est inaccessible, « Vérification impossible » s'affiche et la carte continue de fonctionner.

Si les versions de la carte et de l'intégration diffèrent (cache de navigateur obsolète), c'est aussi signalé en orange.

## Notification Center (optionnel)

**Nouveau dans 1.2.0.** Si l'intégration **Notification Center** est installée, Zigbee2MQTT Manager peut y envoyer ses notifications. Le Notification Center rassemble les notifications de toutes les intégrations connectées et les redistribue (push, voix, etc.). Sans Notification Center, rien ne change : le gestionnaire fonctionne comme avant, rien n'est envoyé et les interrupteurs restent sans effet.

La liaison suit l'interface commune (schéma 1) via le bus d'événements de Home Assistant. Le gestionnaire s'enregistre lui-même au démarrage et sur demande, et synchronise son état initial. Elle est **activée** par défaut et se commande à deux endroits :

- **Carte :** Bridge (roue dentée) → section **Notification Center** avec un interrupteur principal et un interrupteur par type de notification (administrateurs uniquement, pas en mode lecture seule). La modification est immédiate, sans recharger l'intégration.
- **Configurer** l'intégration : « Envoyer les notifications au Notification Center » et le choix des types de notification.

| Type de notification | Urgence | Quand |
|---|---|---|
| Bridge hors ligne | critique | Zigbee2MQTT signale le bridge hors ligne ; fermée dès qu'il est de nouveau en ligne |
| Batterie critique | critique | Niveau de batterie sous le seuil « batterie critique » |
| Appareil hors ligne | avertissement | Zigbee2MQTT signale l'appareil hors ligne |
| Batterie faible | avertissement | Niveau de batterie sous le seuil « batterie faible », mais pas sous « critique » |
| Mise à jour du firmware disponible | info | Une mise à jour du firmware est disponible pour l'appareil |
| Nouvel appareil | info | Un appareil a rejoint le réseau (une seule fois) |
| Appareil sorti du réseau | info | Un appareil a quitté le réseau (une seule fois) |

Les seuils existants des options de l'intégration s'appliquent ; il n'y a pas de nouveaux seuils. Un appareil sous le seuil critique apparaît uniquement comme « batterie critique », pas en plus comme « faible ». Une notification est créée exactement une fois par changement ; lorsque l'état disparaît (appareil de nouveau en ligne, batterie remplacée), la notification est fermée automatiquement. Après le démarrage, le gestionnaire attend environ 20 secondes après la liste des appareils avant de signaler l'état initial ; celui-ci est envoyé au Notification Center comme « initial » et ne provoque pas de déluge de notifications push. Les textes existent en allemand, anglais, néerlandais, français et espagnol.

Confidentialité : les notifications contiennent des noms d'appareils et des niveaux de batterie et restent dans Home Assistant. Le diagnostic et les journaux ne contiennent que des compteurs par type de notification, aucun contenu.

## Paramètres de l'intégration

Sous **Configurer** (avec affichage de la version installée) : seuil « batterie faible », seuil « batterie critique » (doit être inférieur ou égal), événements activés/désactivés, notifications vers le Notification Center activées/désactivées et choix des types de notification. **Reconfigurer** permet de modifier le base topic. Depuis 1.2.0 aussi : « Silencieux depuis … heures » (0 = désactivé), « Les mises à jour du firmware déclenchent le problème » et « Silencieux depuis longtemps déclenche le problème ». En plus : « Entrée dans la barre latérale » (par défaut : activée). Nouveau dans la 1.3.0 : **broker MQTT externe** en option (adresse, port, nom d'utilisateur, mot de passe, TLS ; expérimental). Nouveau dans la 1.3.0 : **« Perdu » après (jours)** (par défaut 7, 0 = désactivé). Les champs numériques (batterie, heures, jours) ont un curseur avec champ de saisie.

## Sécurité

Toutes les actions en écriture (renommer, options, commuter des fonctions, supprimer, firmware, groupes, bindings, appairage, redémarrage, vérification de version, réglages du Notification Center) et le chargement des détails des appareils sont réservés aux **administrateurs** via WebSocket. Le backend vérifie les saisies (noms en double, options inconnues, valeurs de bridge autorisées). Lors de la commutation d'une fonction, le backend vérifie en outre qu'elle existe, qu'elle est modifiable et que la valeur correspond exactement à sa valeur d'activation ou de désactivation. La carte échappe tous les textes ; les valeurs de couleur passent par une liste d'autorisation.

## Limitations connues

- **Payloads Z2M non vérifiés :** `device/options`, la structure des bindings dans `bridge/devices` et les options du bridge (`log_level`, `last_seen`). Si ta version de Z2M diffère, la fonction concernée reste sans effet ou signale une erreur.
- Les options d'appareil prennent en charge des types simples (nombre, interrupteur, choix, texte), pas d'options imbriquées.
- L'aperçu des entités lors du renommage trouve les appareils via les identifiants MQTT et peut rester vide avec une configuration de découverte inhabituelle.
- « Tout installer » attend jusqu'à deux heures par appareil la fin de la mise à jour.
- Batterie, signal et état OTA apparaissent d'abord depuis le cache après un redémarrage et sont actualisés au prochain message de l'appareil.
- **Affichage hors ligne (depuis 1.0.5) et état des tests :** la carte reprend la disponibilité de Zigbee2MQTT. Si un appareil a émis en direct après un message hors ligne, la carte l'affiche comme joignable. Cela a été vérifié avec des données simulées, **pas sur du matériel réel**. On ne sait pas encore si les faux affichages hors ligne signalés dans 1.0.4 (capteurs, prise) disparaissent : les retours sont expressément bienvenus.
- La fenêtre et la section « Fonctions (expose) » ont été corrigées dans 1.0.5 (boucle infinie lors du redessin), mais pas non plus testées sur du matériel réel ni dans l'application compagnon iOS/Android.
- **Nouveau dans 1.1.0, état des tests :** le regroupement, les filtres, les interrupteurs dans les fonctions et la copie ont été vérifiés avec des données simulées et dans un navigateur sans interface, **pas sur du matériel réel** ni dans l'application compagnon iOS/Android. On ne sait pas encore si Zigbee2MQTT accepte chaque interrupteur comme prévu (p. ex. pour les appareils à plusieurs endpoints).
- La classe d'appareil est une approximation à partir des fonctions de l'appareil ; des cas particuliers peuvent atterrir dans « Autres » ou « Capteurs ».
- Les interrupteurs agissent immédiatement et sans confirmation (y compris les interrupteurs de configuration comme la sécurité enfants). Le presse-papiers exige HTTPS.
- **Nouveau dans 1.2.0, état des tests :** la liaison avec le Notification Center, le capteur de problème, le capteur « Appareils désactivés », l'association pièce/appareil HA, le commentaire (affichage et modification), les appareils désactivés avec leur pastille, « silencieux depuis longtemps » et l'entrée de la barre latérale ont été vérifiés avec des messages MQTT et des registres simulés (pytest avec l'environnement de test de Home Assistant) et dans un navigateur simulé (jsdom), **pas sur du vrai matériel, pas avec un vrai Notification Center, pas dans Safari, Chrome, Firefox ni dans l'application compagnon, et pas avec 75 vrais appareils**. Cela vaut aussi pour les corrections du clignotement et du saut de défilement (issue #5) ; les valeurs affichées comme « dernière activité » et le signal ne se mettent donc à jour qu'au plus toutes les 2 secondes. Si le bridge redémarre, des appareils peuvent être brièvement signalés hors ligne puis refermés, selon le réglage de disponibilité de Zigbee2MQTT. L'association à l'appareil HA reconnaît l'adresse IEEE dans les identifiants MQTT ; avec une découverte inhabituelle, pièce et appareil HA restent vides. Le commentaire provient de la configuration d'appareil Z2M (`description`) et est défini via `bridge/request/device/options` à l'enregistrement ; on ignore si ta version de Z2M le fournit dans `bridge/info` et accepte l'enregistrement comme prévu. « Silencieux depuis longtemps » est informatif et ne constitue pas un type de notification propre dans le Notification Center. L'entrée de la barre latérale est un panneau Home Assistant et non un tableau de bord Lovelace (issue #6) ; elle n'a été vérifiée que contre l'enregistrement de panneau de l'environnement de test, pas dans une vraie barre latérale.
- **Nouveau dans la 1.2.1, état des tests :** bouton réseau, liens d'entité et d'appareil, appareils absents grisés et boîte de dialogue du nom ont été vérifiés avec des données simulées, **pas sur du matériel réel ni sur une vraie installation Home Assistant**. La carte serbe n'est que partiellement traduite.
- **État des tests 1.3.0 :** Ont été testés le traitement de la carte du réseau (lecture des nœuds et liaisons, construction de l'arbre, réponses défectueuses) avec un programme de test, et la carte dans un navigateur headless (Chromium) avec des données simulées (10 routeurs, 40 appareils terminaux, un routeur sans connexion) : tous les onglets, la fenêtre de l'appareil avec l'interrupteur, les accordéons, la confirmation en deux clics, l'état de chargement et le mode lecture seule dans les sept langues. **Non testé :** sur du matériel réel et avec la vraie réponse de Zigbee2MQTT (format, durée, charge du réseau), avec de très grands réseaux, dans l'application compagnon iOS/Android. La partie Python (demande de la carte du réseau, stockage, ignorer hors ligne, configuration, **broker externe**, **vérification des mises à jour Z2M**) n'a été contrôlée qu'avec `py_compile` et `pyflakes` (erreurs de syntaxe, noms inconnus) et **n'a pas été exécutée dans Home Assistant** ; il en va de même pour la partie Notification Center de l'interrupteur. Le dessin du réseau est une approximation des routes réelles. La carte serbe n'est traduite que partiellement. Également testé : l'icône du titre (activée/désactivée, fichier image défectueux, titre vide ou masqué, titre avec caractères spéciaux) et l'éditeur de carte dans toutes les langues ont été vérifiés dans un navigateur headless ; l'éditeur dans une vraie installation Home Assistant (vrai `ha-form`) n'est **pas** testé. Également testé dans un navigateur headless avec des données simulées : le glissement de la carte du réseau à la souris (horizontal et vertical, clic supprimé après le glissement, un clic normal ouvre la fenêtre), la description dans la liste et la fenêtre (aussi avec un ancien `show_comment: false` dans la configuration), l'éditeur de carte et tous les onglets dans les huit variantes de langue. **Non testé :** la boîte de dialogue des options avec curseur et champ de saisie dans Home Assistant, le glissement sur de vrais appareils et au toucher, et la lecture de la description depuis `bridge/devices` avec un vrai Zigbee2MQTT.
- **État des tests 1.3.1 :** Dans Chromium, le saut de la liste n'a pu être reproduit qu'en faisant défiler `focus()` comme dans Firefox/Safari (la 1.3.0 sautait, la 1.3.1 non). Ce n'est **pas testé** dans Firefox, Safari, l'application compagnon ni sur une vraie installation Home Assistant avec 97 appareils. Vos retours sont les bienvenus (indiquez le navigateur ou l'application).
- **État des tests 1.5.1 :** indication des statistiques, déroulement de la caméra (vue propre sur un appareil tactile simulé, repli sur le champ de fichier) et affichage Expose vérifiés dans un navigateur headless. **Pas** sur un vrai appareil Android, pas dans l'application compagnon (la caméra y dépend de l'autorisation de l'application).
- **État des tests 1.5.0 :** voir plus haut sous « Nouveau dans la 1.5.0 ». **Non testé :** matériel réel, la vraie caméra (autorisations, portrait/paysage), Firefox, Safari, application compagnon, la carte du réseau avec les données réelles de l'issue #31. Le **serbe dans la carte** et le **README roumain** n'ont pas été vérifiés par des locuteurs natifs ; `sr-Latn` est généré automatiquement à partir de `sr`.
- **État des tests 1.4.0 :** Backend avec 50 cas de test dans un vrai environnement de test Home Assistant ; carte dans Chrome (headless) : les sept onglets, la fenêtre, les neuf variantes de langue, le nombre de colonnes à sept largeurs, le champ numérique, l'éditeur, sans erreur JavaScript. **Non vérifié :** matériel réel, installation Home Assistant en fonctionnement, Firefox, Safari, application compagnon. **L'italien et le serbe** ne sont **pas vérifiés par des locuteurs natifs**.

## Dépannage

- **Carte introuvable :** vider le cache du navigateur ; sous Paramètres → Tableaux de bord → Ressources, vérifier que `/zigbee2mqtt_manager_files/…` existe (en mode YAML, l'ajouter manuellement).
- **Un appareil est affiché hors ligne alors qu'il est joignable :** c'est Zigbee2MQTT lui-même qui signale l'état (`<base_topic>/<appareil>/availability`). Vérifie la valeur à cet endroit, p. ex. avec MQTT Explorer (Paramètres → Appareils et services → MQTT → Configurer). En cas de problème, envoie le téléchargement de diagnostic et indique le réglage Z2M `availability` (p. ex. `timeout`) et le modèle de l'appareil. Pour les appareils sur pile, Z2M ne passe à « offline » qu'après des heures sans message.
- **Pas d'état en ligne/hors ligne :** activer `availability: true` dans Zigbee2MQTT. Sans disponibilité, le point sur l'icône indique l'état déduit de « dernière activité » : vert semi-transparent = entendu dans les 25 dernières heures, orange = rien entendu depuis plus longtemps, gris = aucun message pour l'instant. Une infobulle sur le point explique l'origine. Le rouge (« hors ligne ») n'existe qu'avec la disponibilité Z2M activée.
- **Images des appareils :** la carte charge les images directement dans le navigateur depuis `www.zigbee2mqtt.io` (même source que l'interface Z2M, fichier selon le nom du modèle). Un `icon` défini dans Z2M pour l'appareil est prioritaire. S'il n'y a pas d'image ou si le site est injoignable (p. ex. sans internet), l'icône s'affiche. Avec `show_images: false`, aucune requête externe n'est émise.
- **« Dernière activité » manque :** définir `advanced.last_seen: ISO_8601` ou modifier l'option du bridge dans la catégorie Bridge.
- **« Pas de connexion à l'intégration » :** l'intégration est-elle chargée ? `base_topic` ou `entry_id` sont-ils corrects ?
- **Les fonctions (expose) manquent ou affichent « pas encore de valeur » :** la valeur apparaît dès que l'appareil a envoyé pour la première fois (Zigbee2MQTT ne conserve pas les états des appareils). La section n'est affichée que pour les appareils ayant une définition Zigbee2MQTT. Le chargement des détails est réservé aux administrateurs.
- **La fenêtre ou les fonctions (expose) ne répondent pas (version 1.0.4 uniquement) :** passer à 1.0.5, redémarrer Home Assistant, vider le cache du navigateur (Ctrl+F5) ou recharger l'application compagnon.
- **Bannière du bridge « Version non prise en charge » :** Zigbee2MQTT 1.x n'est pas pris en charge.
- **La copie ne fonctionne pas :** le navigateur n'autorise le presse-papiers que via HTTPS (ou `localhost`). Sinon le texte s'affiche sélectionné dans un champ de la fenêtre : copier avec Ctrl+C.
- **Un interrupteur dans les fonctions ne fait rien :** la commande part vers `<base_topic>/<appareil>/set`. Vérifie dans Zigbee2MQTT que l'appareil est joignable ; la carte affiche la valeur que l'appareil renvoie.
- **Rien n'arrive dans le Notification Center :** l'intégration Notification Center est-elle installée et chargée ? L'interrupteur principal et le type concerné sont-ils activés (carte : Bridge → Notification Center) ? Après le démarrage, le gestionnaire attend environ 20 secondes avant d'envoyer l'état initial.
- Journaux : régler `custom_components.zigbee2mqtt_manager` sur `debug`.

## Historique des versions

| Version | Modifications |
|---|---|
| **1.6.2** | Toutes les fonctions vérifiées ; colonnes de la liste réglables dans « Paramètres », aussi dans la barre latérale (souhait issu des retours). |
| **1.6.1** | Cinq fonctions vérifiées, trois encore expérimentales ; le badge disparaît après un retour (issue #32). |
| **1.6.0** | Fonctions expérimentales toujours visibles, coche et croix pour les retours, onglet « Paramètres », `show_statistics`, confirmation des valeurs numériques. |
| **1.5.1** | Corrigé : les statistiques affichent **Inconnu** et une indication sur la disponibilité au lieu de seulement « 0 en ligne, 0 hors ligne » ; **Prendre une photo** ouvre la vue caméra sur Android ; **Fonctions (Expose)** sans deuxième barre de défilement et avec une étiquette lisible pour les champs numériques. |
| **1.5.0** | Corrigé : la **carte du réseau** suit les parents signalés (issue #31). Nombres avec **curseur et saisie directe**, aussi négatifs (issue #26). Nouveau (expérimental) : onglet **Statistiques**, **images d'appareils personnalisées** (envoi ou caméra). Nouveau : icône **`zmm:logo`**. Repris : serbe dans la carte (PR #29), README roumain (PR #30). |
| **1.4.0** | Nouveau (expérimental, désactivé par défaut) : définir les **valeurs numériques** des fonctions modifiables dans la fenêtre (issue #26) et **liste des appareils sur plusieurs colonnes** (issue #24) ; interrupteur principal, clé `show_experimental` et interrupteur par fonction (voir `EXPERIMENTELL.md`). Nouveau : langue **italien** (PR #25, Salvatore Scalzi), **serbe** dans le Notification Center (PR #28, Brano). |
| **1.3.1** | Corrigé : la **liste des appareils remontait sans cesse en haut pendant le défilement** (peu utilisable avec 97 appareils). Cause supposée : à chaque redessin, la carte redonnait le focus au dernier champ utilisé (recherche, tri, regroupement, filtre) avec `focus()` ; Firefox, Safari et l'application compagnon font alors défiler ce champ dans la vue, donc vers le haut. Un champ qui a encore le focus n'est désormais plus touché, un champ remplacé retrouve le focus sans défilement, et la carte rétablit la position de défilement après chaque redessin. |
| **1.3.0** | Nouveau : **carte du réseau** dans la catégorie Réseau (coordinateur, routeurs et nuages d'appareils terminaux en dessin, en dessous un accordéon par routeur avec les connexions ; lecture via « Relire le réseau »), avec **zoom** (barre de zoom, geste à deux doigts, Ctrl + molette) et **déplacement en maintenant le bouton de la souris** dans toutes les directions. Nouveau : la **description** de Zigbee2MQTT dans la liste des appareils et en haut de la fenêtre de l'appareil (issue #16 ; option de carte désormais `show_description`, le texte du fabricant s'appelle **Description du produit**). Nouveau : **champs numériques dans la boîte de dialogue des options avec un champ de saisie à côté du curseur** (issue #17) ; `max_rows` et `zoom` sont des champs de saisie dans l'éditeur de carte. Nouveau : **appareils perdus** (aucun message depuis des jours) considérés hors ligne, réglage « Perdu » après (jours). Nouveau : **ignorer l'état hors ligne** par appareil (issue #15). Nouveau : **broker MQTT externe** en option (issue #14, expérimental). Nouveau : **vérification des mises à jour de Zigbee2MQTT avec avis et notification** (PR #18, @seebaer1976). Nouveau : **icône de l'intégration à côté du titre de la carte** (`show_title_icon`). Nouveau : **éditeur de carte en plusieurs langues** (issue #22). Nouveau : langue **roumain** (PR #21, merci à @robex2005). Les issues #12 et #13 étaient déjà corrigées en 1.2.2. |
| **1.2.2** | Nouveau : catégorie **Réseau** dans la barre de la carte (explique comment saisir l'adresse de la carte du réseau, `show_network`). Corrigé : avec la langue Home Assistant **serbe (latin, `sr-Latn`)**, la carte, le message de bienvenue et l'avis de version s'affichaient en cyrillique car seule la partie « sr » était évaluée ; il existe maintenant un bloc de textes latin. |
| **1.2.1** | Nouveau : bouton **Réseau** (carte du réseau Zigbee2MQTT), liens des entités et de l'appareil vers Home Assistant, **nom dans la barre latérale** réglable, **appareils absents** visibles en grisé (pastille, filtre, capteur, événement, Notification Center, « Oublier »), langue **Српски**, README avec barre de langues à drapeaux, lien du blog et images. Corrigé : images manquantes pour les modèles avec espaces (p. ex. prises innr). |
| **1.2.0** | Nouveau : le **commentaire** d'un appareil peut être **modifié** dans la fenêtre (section « Commentaire », enregistré via Zigbee2MQTT dans `description`, pas en mode lecture seule). Nouveau : pastille **Désactivés** et capteur **Appareils désactivés** (compteur et liste des noms). Nouveau : **entrée dans la barre latérale** (panneau Home Assistant, administrateurs uniquement, désactivable sous Configurer) qui affiche la carte en pleine page (issue #6). Nouveau : **liaison avec le Notification Center** (optionnelle, interface schéma 1) avec sept types de notification (bridge hors ligne, batterie critique, appareil hors ligne, batterie faible, mise à jour du firmware, nouvel appareil, appareil ayant quitté le réseau), interrupteur principal et interrupteur par type dans la carte et dans la boîte de dialogue Configurer. Nouveau : **problème global** sous forme de capteur binaire (classe d'appareil `problem`) avec tous les compteurs et listes d'appareils en attributs ; **pièce**, **appareil HA** et **commentaire** dans la liste, la fenêtre et la recherche, regroupement par **pièce** ; **« silencieux depuis longtemps »** (pastille, filtre, badge, heures réglables) ; aides à l'installation (liens my.home-assistant.io, message unique après la configuration, modèle de tableau de bord dans `examples`). Corrigé (issue #7) : les appareils **désactivés** dans Zigbee2MQTT ne comptent plus comme hors ligne (état propre « Désactivé », exclus des compteurs, capteurs et du Notification Center). Corrigé (issue #5) : la carte **clignotait et remontait en haut pendant le défilement**, car elle était entièrement redessinée à chaque mise à jour des données ; seules les parties modifiées sont désormais mises à jour (images, lignes, accordéons et focus de saisie restent en place, redessin piloté par les données au plus toutes les 2 secondes). Corrigé : **la saisie dans la recherche et les champs sur ordinateur** déclenchait des raccourcis clavier de Home Assistant (p. ex. « e » ouvrait la recherche d'entités). Corrigé (issue #4) : association des appareils HA sans la correspondance obsolète `device_registry.devices`. Les modifications des interrupteurs du Notification Center ne rechargent plus l'intégration. Restes d'anglais dans les textes allemands (`strings.json`) corrigés. **Français** (merci à @Locodice67, PR #3 ; repris et adapté : tutoiement, nouveaux textes) et **espagnol** ajoutés. |
| **1.1.0** | Nouveau : **regrouper** les listes par fabricant ou classe d'appareil (accordéon) et les **filtrer** (état en ligne/hors ligne, alimentation, signal, rôle réseau, firmware, dernière activité, sans groupe Zigbee, fabricant, classe d'appareil ; filtres actifs sous forme de puces). Les **interrupteurs** modifiables sous « Fonctions (expose) » se basculent directement. Nouvelle section de fenêtre **Entités (pour les automatisations)** et boutons de copie pour les noms d'entités. Éditeur : `show_group_by`, `default_group_by`, `show_filters`. Backend : nouvelle action `set_expose` (administrateurs uniquement, valeurs vérifiées) et classe d'appareil par appareil. |
| 1.0.5 | Corrigé : la fenêtre et la section « Fonctions (expose) » ne répondaient pas (boucle infinie lors du redessin, l'image de l'appareil clignotait). Affichage hors ligne protégé contre les messages périmés. Néerlandais ajouté (carte, intégration, README), LICENSE et `examples/` ajoutés. Merci à @pr0xyzer (PR #2) : association des entités HA via des identifiants MQTT à plus de deux valeurs (liste lors du renommage). |
| 1.0.4 | Toutes les fonctions expose dans la fenêtre de l'appareil, plusieurs clés (plusieurs instances), correction des options d'appareil. |
| 1.0.3 | Première version officielle. |

## Intégrité des fichiers

Chaque fichier `.py`, `.js` et `.yaml` porte en première ligne un hash SHA-256 du contenu à partir de la ligne 2. Vérification : `tail -n +2 fichier.py | sha256sum`. Les fichiers JSON ne peuvent pas contenir de commentaires ; leurs hashes (SHA-256 du fichier complet) figurent ici :

| Fichier | SHA-256 |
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

## Confidentialité et retours

Rien n'est envoyé sans clic. La coche montre d'abord ce qui est transmis (projet, version, fonction, version de Home Assistant) puis l'envoie à https://feedback.meinesmartewelt.de/. La fenêtre des problèmes, retours et souhaits ne charge la page de feedback.meinesmartewelt.de qu'après un clic ; ces informations figurent dans l'adresse. Aide individuelle : [mes tickets](https://meinesmartewelt.de/meine-tickets).

## Meine smarte Welt

Vous abonner soutient mon travail: [YouTube](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1) · [Facebook](https://www.facebook.com/meinesmartewelt) · [Instagram](https://www.instagram.com/meinesmartewelt) · [TikTok](https://www.tiktok.com/@meinesmartewelt) · [GitHub](https://github.com/meine-smarte-welt) · [Blog](https://meinesmartewelt.de)

## Licence

MIT
