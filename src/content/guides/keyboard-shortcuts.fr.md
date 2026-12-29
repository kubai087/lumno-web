La plupart des fonctions de Lumno s'utilisent au clavier. Cette page présente les raccourcis par défaut, la façon de les modifier et les touches disponibles dans la barre de commande, le nouvel onglet, le sélecteur d'onglets et la capture web. Lorsqu'un clic produit le même effet, il est indiqué à côté de la touche.

## Raccourcis par défaut {#defaults}

| Action | Raccourci |
| --- | --- |
| Ouvrir la barre de commande | `⌘ ⇧ K` |
| Ouvrir le sélecteur d'onglets récents | `⌥ Q` |
| Ouvrir la barre de commande avec l'URL de la page actuelle | Aucun par défaut |
| Copier l'URL de la page actuelle | Aucun par défaut |

Les deux dernières actions peuvent s'afficher comme « Non défini » après l'installation. Pour leur attribuer un raccourci, suivez les étapes ci-dessous. La version Firefox ouvre la barre de commande avec un autre raccourci par défaut : consultez [Compatibilité des navigateurs](../browser-compatibility/#firefox).

## Modifier un raccourci {#change}

Les navigateurs gèrent les raccourcis des extensions sur une page dédiée :

1. Saisissez `chrome://extensions/shortcuts` dans la barre d'adresse (`edge://extensions/shortcuts` dans Edge).
2. Repérez Lumno, puis cliquez sur l'icône en forme de crayon à côté de l'action à modifier.
3. Appuyez sur la nouvelle combinaison de touches.

![La page des raccourcis d'extensions du navigateur : « Open command bar » de Lumno réglé sur ⇧⌘K et « Open recent tab switcher » sur ⌥Q](shortcuts "Modifier les raccourcis sur la page des extensions")

Si vous avez l'habitude d'[Arc](https://arc.net/) ou de [Zen](https://zen-browser.app/), vous pouvez attribuer `⌘ T` à « Open command bar ».

La page des raccourcis n'accepte pas `⌃ Tab`. Pour ouvrir le sélecteur avec cette combinaison, consultez [Ouvrir le sélecteur avec Ctrl+Tab](../tab-switcher/#ctrl-tab).

Les raccourcis de Dia sont prioritaires sur ceux des extensions. Pour utiliser `⌘ T` dans Dia, remplacez d'abord le raccourci de « New Tab » par une autre touche dans Settings → Shortcuts de Dia. Pour en savoir plus, consultez [Compatibilité des navigateurs](../browser-compatibility/#dia).

Si le raccourci ne fonctionne pas dans Dia, remplacez la portée indiquée à côté, « In Dia », par « Global ».

## Touches de la barre de commande {#command-bar-keys}

### Sélectionner un résultat

| Touche | Action |
| --- | --- |
| `↑` `↓` | Déplacer la sélection vers le haut ou le bas |
| Maintenir `⌘`, la relâcher, puis appuyer sur `0`–`9` | Des numéros s'affichent à côté des résultats ; appuyez sur l'un d'eux pour ouvrir le résultat correspondant |

Si vous activez « Single-press Command to show number jump » dans « Labs » (réglages de Lumno), une simple pression sur `⌘` affiche les numéros : maintenez `⌘` et appuyez sur un numéro pour ouvrir le résultat. `⌘` ne sert alors plus à ouvrir en arrière-plan ; le clic du milieu, lui, fonctionne toujours.

Sur macOS, vous pouvez aussi activer « Mac keyboard navigation » dans « Labs » pour sélectionner le résultat suivant et précédent avec `⌃ N | ⌃ N` et `⌃ P | ⌃ P`.

### Ouvrir un résultat

| Touche ou clic | Action |
| --- | --- |
| `↩` ou clic sur un résultat | Ouvrir le résultat ou basculer vers un onglet ouvert |
| `⇧ ↩` ou clic en maintenant `⇧` | Ouvrir dans l'onglet actuel plutôt que dans un nouvel onglet, ou dans un nouvel onglet si les résultats sont réglés pour [s'ouvrir dans l'onglet actuel](../search-tabs-bookmarks-history/#current-tab). Si le résultat est un onglet ouvert, l'ouvrir une seconde fois dans un nouvel onglet |
| `⌥ ↩` ou clic en maintenant `⌥` | Ouvrir à côté de la page actuelle, en écran partagé. Si le navigateur ne propose pas l'écran partagé, ou si la page y est déjà, ouvrir plutôt dans un nouvel onglet. Consultez [Compatibilité des navigateurs](../browser-compatibility/#split-view) |
| `⌘ ↩`, clic en maintenant `⌘` ou clic du milieu | Ouvrir dans un onglet en arrière-plan ; la barre de commande reste ouverte pour enchaîner avec le résultat suivant |

Tant que vous maintenez `⇧`, `⌥` ou `⌘`, l'indication affichée à droite de chaque résultat change en conséquence. Avec `⌥`, par exemple, elle devient « Split View ».

### Saisie et modes de recherche

| Touche | Action |
| --- | --- |
| `Tab` | Compléter une suggestion ; après un raccourci de site, lancer la recherche sur le site ; si le champ est vide, rechercher uniquement dans les onglets ouverts ; après avoir sélectionné une page avec les flèches, placer son adresse dans le champ pour la modifier |
| Barre d'espace | Avec « Site search key » réglé sur « Space », lancer la recherche sur le site après un raccourci ; `Tab` sert alors seulement à compléter. Voir [Lancer la recherche sur site avec Espace](../site-search/#space-key) |
| `Tab` `Tab` | Si le champ est vide, ouvrir le panneau de portée de recherche ; si une portée est déjà choisie, une seule pression suffit |
| `⌥ ↑` `⌥ ↓` | Revenir à la saisie précédente ou suivante |
| `⌘ Z` `⌘ ⇧ Z` | Panneau de portée de recherche ouvert, annuler ou rétablir un changement d'ordre des sources de recherche |
| `⌫` | Si le champ est vide, quitter la recherche sur le site, la portée de recherche ou la recherche dans les onglets ouverts, ou retirer le moteur choisi dans le champ |
| `Esc` | Quitter la recherche sur le site, la portée de recherche ou la recherche dans les onglets ouverts |
| `Esc` ou clic en dehors de la barre de commande | Fermer la barre de commande |

## Touches du nouvel onglet {#newtab-keys}

Le champ de recherche du nouvel onglet utilise les mêmes touches que la barre de commande : `⌥ ↩` y ouvre donc aussi un résultat de recherche en écran partagé. En plus :

| Touche ou clic | Action |
| --- | --- |
| Commencer à taper | Le texte va directement dans le champ de recherche, sans avoir à cliquer dessus |
| Clic sur un résultat, un raccourci, un favori ou une carte de site | Ouvrir dans l'onglet actuel par défaut, ou dans un nouvel onglet si vous le cochez sous General → New Tab Settings → Open in a new tab when clicked |
| Clic en maintenant `⇧`, ou `⇧ ↩` | Ouvrir de l'autre façon : dans un nouvel onglet ce qui s'ouvrirait dans l'onglet actuel, et dans l'onglet actuel ce qui s'ouvrirait dans un nouvel onglet |
| Clic en maintenant `⌘` ou clic du milieu | Ouvrir dans un onglet en arrière-plan |
| `⌥ ←` `⌥ →` | Déplacer d'une position vers l'avant ou l'arrière un raccourci sélectionné avec `Tab` |
| `⌘ Z` | Annuler votre dernière modification des raccourcis ou des favoris : suppression, déplacement, création de dossier, suppression de groupe, etc. |
| `⌘ ⇧ Z` | Rétablir ce que vous venez d'annuler |
| `Esc` | Annuler le glisser-déposer d'un raccourci ou d'un favori |
| Clic sur la page ou n'importe quelle touche | Terminer aussitôt l'animation d'ouverture du nouvel onglet, tout étant en place |

## Touches du sélecteur d'onglets {#switcher-keys}

| Touche ou clic | Action |
| --- | --- |
| Maintenir `⌥` et appuyer plusieurs fois sur `Q` | Parcourir les onglets récents |
| `Tab`, `→` ou `↓` | Sélectionner l'onglet suivant |
| `⇧ Tab`, `←` ou `↑` | Sélectionner l'onglet précédent |
| Relâcher `⌥`, appuyer sur `↩` ou cliquer sur un onglet | Basculer vers l'onglet sélectionné |
| Clic sur le bouton de fermeture dans le coin d'un aperçu | Fermer cet onglet ; le sélecteur reste ouvert |
| `Esc` ou clic en dehors du sélecteur | Fermer le sélecteur et rester sur l'onglet actuel |

Si vous avez modifié le raccourci du sélecteur, maintenez plutôt la touche de modification de votre propre raccourci.

## Touches de la liste Read later {#read-later-keys}

| Touche ou clic | Action |
| --- | --- |
| Clic sur une page | L'ouvrir et la marquer comme lue ; elle reste dans la liste |
| Clic en maintenant `⌘`, ou clic du bouton central | L'ouvrir dans un onglet en arrière-plan |
| `⌘ Z` | Rétablir la page que vous venez de retirer ; appuyez de nouveau pour les précédentes |
| `⌘ ⇧ Z` | Retirer de nouveau la page rétablie |

Pour en savoir plus, consultez [Read later](../read-later/).

## Touches de la capture web {#web-clip-keys}

Pendant que vous choisissez le contenu à capturer :

| Touche ou action | Action |
| --- | --- |
| `[` ou `↑` | Sélectionner l'élément extérieur |
| `]` ou `↓` | Sélectionner l'élément intérieur |
| Faire tourner la molette de la souris | Passer d'un élément extérieur à un élément intérieur |
| `↩` ou clic sur le contenu encadré | L'ouvrir dans une fenêtre flottante |
| `Esc` | Annuler la sélection |

Dans la fenêtre flottante, un clic sur un lien l'ouvre dans un nouvel onglet ; maintenez `⌘` en cliquant pour l'ouvrir en arrière-plan. Pour en savoir plus, consultez [Capture web](../web-clip/).
