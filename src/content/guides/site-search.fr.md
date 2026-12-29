Jusqu'ici, pour effectuer une recherche sur GitHub, il fallait d'abord ouvrir GitHub, puis utiliser son champ de recherche. Avec Lumno, vous pouvez passer directement aux résultats : saisissez le raccourci du site, appuyez sur `Tab`, saisissez votre recherche, puis appuyez sur Entrée. Les questions à une IA fonctionnent de la même façon.

## Utiliser la recherche sur site {#how}

1. Appuyez sur `⌘ ⇧ K` depuis n'importe quelle page.
2. Saisissez un raccourci de site, par exemple `gh`.
3. Appuyez sur `Tab`. GitHub s'affiche à gauche du champ.
4. Saisissez votre recherche et appuyez sur Entrée.

![Le champ affiche GitHub à gauche ; en tapant command palette, Lumno propose de chercher command palette sur GitHub](sitesearch "Saisir gh puis appuyer sur Tab pour rechercher directement sur GitHub")

Pour revenir à une recherche normale, appuyez sur `Esc`.

## Lancer la recherche sur site avec Espace {#space-key}

Si `Tab` ne vous convient pas, réglez « Site search key » sur « Space » sous General → Shortcut Settings dans les réglages de Lumno. Avec Espace :

- Saisissez un raccourci de site et appuyez sur la barre d'espace pour lancer la recherche sur le site ; `Tab` sert alors seulement à compléter les suggestions.
- Appuyez sur `⌫` juste après pour retrouver le texte saisi, afin de continuer une phrase ordinaire qui commence par un raccourci.
- Avec une portée de recherche choisie, la barre d'espace dans un champ vide ouvre le panneau de portée de recherche. Dès qu'il y a du texte, elle tape une espace, et `Tab` ouvre le panneau.
- Une espace saisie pendant le choix de caractères dans une méthode de saisie n'est pas concernée.

## Démarrer avec un moteur déjà choisi {#prefill}

Si vous utilisez toujours le même moteur de recherche ou l'une de vos recherches personnalisées, choisissez-le pour « Search engine set in the search box » sous General → Search Result Settings dans les réglages de Lumno. Les nouveaux onglets et la barre de commande s'ouvrent alors avec ce moteur déjà affiché à gauche du champ : il ne reste qu'à saisir. Par défaut : « None (default search engine) ».

![Le champ de recherche du nouvel onglet s'ouvre avec une étiquette Google déjà à gauche, sans texte saisi](nt-prefill "Un moteur déjà choisi dans le champ de recherche")

- Appuyez sur `⌫` dans le champ vide pour le retirer et utiliser votre moteur par défaut.
- Une adresse web complète saisie sous le moteur choisi s'ouvre directement ; la recherche correspondante avec ce moteur est la deuxième ligne.
- Activez « Reopen the search box with the last site search » au même endroit : après une recherche avec une recherche sur site ou une recherche groupée, le prochain champ de recherche s'ouvre avec elle. Entrer dans une recherche sur site sans chercher n'est pas mémorisé ; retirez-la du champ ou désactivez l'option pour l'oublier. Cette option passe avant le moteur choisi dans le champ.

## Raccourcis de sites {#shortcuts}

Lumno intègre 53 raccourcis de recherche, dont voici une sélection. Si vous ne vous souvenez plus d'un raccourci, vous pouvez aussi saisir le nom du site, par exemple `github` ou `youtube`.

| Site | Raccourci |
| --- | --- |
| GitHub | `gh` |
| YouTube | `yt` |
| Stack Overflow | `sf` |
| MDN | `mdn` |
| npm | `npm` |
| Hugging Face | `hf` |
| Reddit | `rd` |
| X | `tw` |
| Wikipédia | `wk` |
| Google Scholar | `gs` |
| Google Maps | `maps` |

## Poser une question à une IA {#ai}

Saisissez le raccourci de l'IA, appuyez sur `Tab`, rédigez votre question, puis appuyez sur Entrée. Lumno ouvre l'application web de l'IA et envoie la question pour vous.

| IA | Raccourci |
| --- | --- |
| ChatGPT | `gpt` |
| Gemini | `gm` |
| Perplexity | `pplx` |
| DeepSeek | `ds` |
| Kimi | `kimi` |
| Ant Afu | `af` |

![Le champ affiche ChatGPT à gauche avec une question sur les alternatives à la barre de commande d'Arc, prêt à ouvrir ChatGPT](ai "Saisir gpt puis appuyer sur Tab pour envoyer la question à ChatGPT")

## Poser une question au centre d'aide {#help-center}

Vous ne savez pas comment fonctionne une fonction ? Posez la question depuis le champ de recherche : saisissez `lm` ou `lumno`, appuyez sur `Tab`, puis écrivez votre question. Jusqu'à six pages d'aide correspondantes s'affichent, chacune avec le passage trouvé. Choisissez-en une et appuyez sur Entrée pour ouvrir la page à cet endroit. La première ligne lance plutôt la recherche sur le site du centre d'aide.

Lumno s'affiche chez vous en anglais et cherche donc dans les pages d'aide en anglais : posez plutôt votre question en anglais, par exemple « change a shortcut ». Votre question est comparée uniquement dans votre navigateur ; Lumno ne télécharge que l'index des pages d'aide.

## Choisir dans le panneau de portée de recherche {#scope-panel}

Lorsque le champ est vide, appuyez deux fois sur `Tab` pour ouvrir le panneau de portée de recherche. Les moteurs de recherche, les recherches sur site et les IA y sont classés par catégorie. Utilisez les touches fléchées pour faire votre choix, ou saisissez un terme pour filtrer la liste.

![Le panneau de portée de recherche, avec les moteurs de recherche et la recherche sur site regroupés](modemenu "Le panneau de portée de recherche")

## Réorganiser les sources de recherche {#order}

Vous pouvez placer en tête les sources que vous utilisez le plus :

- Dans le panneau de portée de recherche, faites glisser une icône pour la déplacer dans son groupe. Placez le pointeur sur le titre d'un groupe et cliquez sur le bouton monter ou descendre pour déplacer tout le groupe.
- Dans les réglages de Lumno, sous Search sources, faites glisser les étiquettes en haut pour changer l'ordre des groupes dans le panneau, et les éléments des listes en dessous pour changer l'ordre dans chaque groupe. Les options de Visible Result Types se font aussi glisser, pour changer l'ordre des onglets ouverts, des favoris, de l'historique et des autres résultats.

En cas d'erreur, appuyez sur `⌘ Z` pour annuler et sur `⌘ ⇧ Z` pour rétablir. L'ordre est synchronisé par votre navigateur.

## Ajouter une recherche personnalisée {#custom}

Vous pouvez ajouter l'intranet de votre entreprise ou des sites de documentation que vous consultez souvent comme recherches personnalisées dans les réglages de Lumno, avec un raccourci facile à retenir.

Vous pouvez également regrouper 2 à 10 sources dans une recherche groupée : vous saisissez votre recherche une seule fois, et les résultats s'ouvrent simultanément dans plusieurs onglets, réunis dans un même groupe d'onglets.
