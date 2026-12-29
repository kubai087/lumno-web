Vous êtes au milieu d'un article, ou vous tombez sur un lien à lire quand vous aurez le temps ? Enregistrez-le dans Read later. La liste s'ouvre dans le panneau latéral du navigateur, pour lire sans quitter la page où vous êtes.

## Enregistrer une page {#save}

- Faites un clic droit sur une zone vide d'une page et choisissez « Read this page later », ou faites un clic droit sur un lien et choisissez « Read this link later ».
- Cliquez sur l'icône Lumno dans la barre d'outils et choisissez « Add to Read later » dans la [fenêtre contextuelle](../install/#toolbar-popup).
- Ouvrez la barre de commande sur une page, saisissez `/later` et appuyez sur `↩`. Si la page est déjà dans la liste, la même commande la retire.
- Cliquez sur « Add this page » en haut de la liste dans le panneau latéral.

Vous pouvez enregistrer les pages dont l'adresse commence par `http://` ou `https://`, jusqu'à 500 ; une fois la liste pleine, retirez-en d'abord quelques-unes. Si vous n'avez pas besoin de cet élément dans le menu contextuel, désactivez « Show “Read later” in the page context menu » sous General → New Tab Settings dans les réglages de Lumno.

## Ouvrir la liste {#open}

- Cliquez sur l'icône Lumno dans la barre d'outils et choisissez « Open Read later » dans la fenêtre contextuelle.
- Saisissez `/list` dans la barre de commande ou dans le champ de recherche du nouvel onglet, puis appuyez sur `↩`.

La liste s'ouvre dans le panneau latéral du navigateur (dans la barre latérale avec Firefox), pour la trier pendant que vous lisez.

![La liste Read later dans le panneau latéral du navigateur, groupée en Today, Yesterday et Previous 7 days, avec « Open all » et « Add this page » en haut](rl-panel "La liste Read later dans le panneau latéral")

## Lire et faire le tri {#manage}

- Les pages sont groupées selon leur date d'enregistrement : Today, Yesterday, Previous 7 days, Previous 30 days et Earlier, des plus récentes aux plus anciennes.
- Cliquez sur une page pour l'ouvrir. Si elle est déjà ouverte dans un onglet, Lumno bascule vers cet onglet. Si l'onglet actuel est un nouvel onglet ou affiche une autre page de la liste, la page s'ouvre dedans ; sinon, dans un nouvel onglet.
- Une page ouverte est marquée comme lue mais reste dans la liste jusqu'à ce que vous la retiriez. Quand vous avez terminé, cliquez sur « Done, remove » à droite de la page.
- Si vous retirez une page par erreur, appuyez sur `⌘ Z` pour la rétablir, autant de fois que nécessaire ; `⌘ ⇧ Z` la retire de nouveau.
- Cliquez sur « More » à droite d'une page pour l'ouvrir en arrière-plan, l'ajouter à vos favoris ou à vos raccourcis. Une page déjà ouverte peut aussi être marquée comme non lue.
- Cliquez sur « Open all » en haut pour ouvrir toutes les pages non lues dans des onglets en arrière-plan, regroupés. Au-delà de 10 pages non lues, le bouton devient « Open 10 » et en ouvre 10 à la fois.

## Dans le nouvel onglet {#newtab}

Dès que la liste contient des pages, « Read later » apparaît parmi les choix du titre des cartes de sites, en bas du nouvel onglet. Choisissez-le : les cartes affichent vos dernières pages enregistrées, et « Show all » ouvre toute la liste dans le panneau latéral.

![Les cartes de sites en bas du nouvel onglet passées sur « Read later », avec les dernières pages enregistrées et « Show all » à côté du titre](rl-newtab "Read later dans le nouvel onglet")

Quand la liste est vide, les cartes reviennent à vos visites récentes jusqu'au prochain enregistrement. Pour changer d'affichage, consultez [Sites fréquents et cartes de progression](../newtab-frequent-sites/#frequent).

## Animation de retrait {#removal-effect}

Retirer une page de la liste joue une courte animation. Sous Appearance → Read later list dans les réglages de Lumno, faites passer « Animation when removing a page » de « Peel » (par défaut) à « Burn ». Si « Motion effects » est désactivé dans Lumno, une page retirée s'efface simplement.

![La section Read later list sous Appearance dans les réglages de Lumno, où l'animation de retrait peut être réglée sur « Peel » ou « Burn »](rl-settings "Choisir l'animation de retrait")

## Utiliser sur d'autres appareils {#sync}

Votre liste Read later est enregistrée sur cet ordinateur et ne passe pas par la synchronisation du navigateur. Avec la [synchronisation WebDAV](../sync/#webdav) activée, les listes de vos appareils sont fusionnées. Les [réglages exportés](../sync/#export) contiennent aussi la liste, et l'importation la fusionne avec celle déjà présente.
