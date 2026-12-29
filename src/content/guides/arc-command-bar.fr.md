[Arc](https://arc.net/) s'est arrêté le 22 décembre 2026 : Arc pour Mac et Windows ne fonctionne plus. Si Arc est encore installé sur votre ordinateur, vous pouvez toujours importer vos données dans Dia ou les exporter. Ne désinstallez pas Arc avant d'avoir terminé. Lumno reprend plusieurs principes d'Arc : la barre de commande, le passage d'un onglet récent à l'autre, la restauration des onglets épinglés après un redémarrage et l'image dans l'image automatique pour les vidéos. Installez Lumno dans Chrome, Dia ou Edge pour continuer à les utiliser.

Lumno est un projet open source indépendant, sans lien avec Arc ni avec The Browser Company.

## Calendrier de l'arrêt d'Arc {#timeline}

- **22 octobre** : Arc a annoncé son arrêt. Il n'est plus possible de créer de compte Arc.
- **23 novembre** : Arc Search pour iOS et Android a perdu ses fonctions d'IA et ne permet plus de se connecter ni de synchroniser.
- **15 décembre** : dernier jour pour demander une copie des données personnelles de votre compte Arc, ou leur suppression. Ce délai est passé.
- **22 décembre** : Arc pour Mac et Windows s'est arrêté, sans connexion ni mise à jour possibles. Tous les comptes ont été désactivés et les données personnelles associées sont supprimées sous 30 jours. Arc Search pour Android s'est arrêté le même jour ; l'app iOS reste utilisable comme simple navigateur.

Les données d'Arc enregistrées sur votre ordinateur ne sont pas supprimées par l'arrêt. Pour tous les détails, consultez [arc.net](https://arc.net/) et l'article d'Arc [Arc Sunset: Key Dates and What to Expect](https://resources.arc.net/hc/en-us/articles/44412972248471).

## Exporter vos données après l'arrêt {#export}

- **Vers Dia** : aucun export nécessaire. Installez Dia et choisissez d'importer depuis Arc. Vos espaces, onglets épinglés, dossiers, favoris, historique, mots de passe et extensions sont repris, et les espaces deviennent des profils Dia. Gardez Arc installé jusqu'à la fin de l'import. Voir [Move from Arc to Dia](https://resources.arc.net/hc/en-us/articles/44413129117591).
- **Vers un autre navigateur** : ouvrez Arc. Depuis l'écran déconnecté, vous pouvez toujours exporter vos données. Vous obtenez une liste de liens et non un fichier de favoris : ouvrez ou ajoutez vous-même aux favoris ceux que vous voulez garder dans votre nouveau navigateur. Voir [arc.net](https://arc.net/).

Les Easels et les Boosts ne peuvent pas être exportés et ne sont pas repris dans Dia.

## Vous utilisiez Lumno dans Arc ? {#lumno-settings}

Lumno enregistre ses réglages dans le navigateur où il est installé, et il n'est plus possible de les exporter depuis Arc. Si vous aviez [exporté vos réglages](../sync/#export), importez le fichier après avoir installé Lumno dans votre nouveau navigateur. Si la [synchronisation WebDAV](../sync/) était activée, connectez-vous au même serveur pour récupérer vos réglages, icônes et fonds d'écran. Sinon, il faudra configurer Lumno à nouveau.

Dia reprend l'extension, mais pas forcément les réglages de Lumno : vérifiez-les après l'import.

## Choisir votre prochain navigateur {#choose}

| Navigateur | Points communs avec Arc | Avec Lumno |
| --- | --- | --- |
| Dia | Conçu par la même équipe, avec barre latérale, onglets épinglés et sélecteur d'onglets ; importe directement depuis Arc | Barre de commande disponible, nouvel onglet pas encore |
| Chrome, Edge | Ni barre latérale ni espaces, mais le plus grand choix d'extensions | Tout fonctionne |
| [Zen Browser](https://zen-browser.app/) | Basé sur Firefox, avec barre latérale, espaces de travail et écran partagé, très proche d'Arc | À installer depuis les modules complémentaires Firefox, quelques fonctions limitées |
| [Vivaldi](https://vivaldi.com/) | Barre latérale, espaces de travail et écran partagé | Tout fonctionne |

Pour le détail par navigateur, consultez [Compatibilité des navigateurs](../browser-compatibility/).

## Correspondances entre Arc et Lumno {#mapping}

| Arc | Lumno |
| --- | --- |
| `⌘ T` ouvre la barre de commande | `⌘ ⇧ K` ouvre la barre de commande ; vous pouvez le remplacer par `⌘ T` |
| Basculer vers un onglet ouvert depuis la barre de commande | Sélectionner un résultat marqué « Opened » et appuyer sur Entrée |
| `⌃ Tab` passe d'un onglet récent à l'autre | `⌥ Q` ouvre le sélecteur d'onglets récents |
| `⌘ ⇧ C` copie l'URL | Attribuer un raccourci à « Copy Current Page URL » sur la page des extensions |
| Les onglets épinglés sont conservés après un redémarrage | Activer « Restore Pinned Tabs After Restart » dans les réglages de Lumno |
| Les vidéos passent en image dans l'image quand vous changez d'onglet | [Image dans l'image automatique](../auto-pip/), activée par défaut |
| Écran partagé à côté de la page actuelle | Appuyer sur `⌥ ↩` dans la barre de commande, ou cliquer sur « Ouvrir en écran partagé » dans un [aperçu de lien](../link-preview/) (Chrome 155 ou version ultérieure) |
| Nouvel onglet | Le nouvel onglet de Lumno (pas encore disponible dans Dia) |

## Étapes de la migration {#steps}

1. [Installez Lumno](../install/) : depuis le Chrome Web Store pour Chrome et Dia, ou depuis les modules complémentaires Edge pour Edge.
2. Ouvrez `chrome://extensions/shortcuts` et attribuez `⌘ T` à « Open command bar », comme dans Arc et [Zen](https://zen-browser.app/). Pour en savoir plus, consultez [Raccourcis clavier](../keyboard-shortcuts/#change). Dans Dia, libérez d'abord `⌘ T` (voir ci-dessous).
3. Appuyez sur `⌘ T` et essayez de [chercher dans vos onglets, favoris et historique](../search-tabs-bookmarks-history/).
4. Pour passer d'une page récente à l'autre, appuyez sur `⌥ Q` afin d'ouvrir le [sélecteur d'onglets récents](../tab-switcher/).

Les raccourcis de Dia sont prioritaires : dans Dia, ouvrez d'abord Settings → Shortcuts et remplacez le raccourci `⌘ T` de « New Tab » par une autre touche. Pour en savoir plus, consultez [Compatibilité des navigateurs](../browser-compatibility/#dia). Si le raccourci ne fonctionne pas dans Dia, remplacez sa portée « In Dia » par « Global » sur la page des extensions.

## Fonctions d'Arc que Lumno ne peut pas proposer {#limits}

La barre latérale et les espaces dépendent du navigateur lui-même ; une extension ne peut pas les ajouter. L'écran partagé est lui aussi une fonction du navigateur : là où il existe (pour l'instant Chrome 155 ou version ultérieure), Lumno peut ouvrir les résultats de la barre de commande et les aperçus de liens en écran partagé. Consultez [Compatibilité des navigateurs](../browser-compatibility/#split-view). Si la barre latérale et les espaces vous sont indispensables, choisissez Dia, Zen ou Vivaldi dans le tableau ci-dessus. Pour en savoir plus, consultez [Ce que Lumno ne fait pas](../limitations/).
