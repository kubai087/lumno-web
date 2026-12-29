Chaque nouvel onglet peut afficher un tableau. Lumno propose des peintures classiques et des paysages à l'encre, peut afficher la photo du jour de Bing ou utiliser vos propres images.

## Ouvrir les réglages Appearance {#open}

Cliquez sur le bouton Appearance en bas à droite du nouvel onglet. Les réglages Appearance s'ouvrent à droite ; les fonds d'écran se trouvent dans la section Wallpaper.

![Les réglages Appearance ouverts à droite du nouvel onglet, avec les sources de fonds d'écran et les vignettes des fonds intégrés](nt-appearance "Changer le fond d'écran dans les réglages Appearance")

## Sources de fonds d'écran {#sources}

| Source | Description |
| --- | --- |
| Built-in | Tableaux, paysages à l'encre et illustrations fournis avec Lumno, en version claire et sombre |
| Dynamic | Solar Gradients, Distant Mountains, Leaf Shadows et Tideline, qui changent avec l'heure (voir « Fonds d'écran dynamiques » ci-dessous) |
| Local | Vos propres images JPG, PNG ou WebP, jusqu'à 8 Mo |
| Bing | La photo du jour de Bing, mise à jour chaque jour ou choisie parmi celles de la semaine écoulée |
| Curated | Des photos classées par catégorie (nature, eau, ville, minimal, art) ; Mix peut puiser uniquement dans les catégories que vous cochez, et la photo peut changer chaque jour |

Pour utiliser une image trouvée sur le web, cliquez sur « Add image link » et collez une adresse d'image commençant par `https://`.

Lorsque la mise à jour quotidienne est activée, un fond d'écran que vous choisissez vous-même reste affiché pour la journée ; le lendemain, le fond d'écran du jour revient.

Pour ne voir que certains types de photos, ouvrez l'onglet Mix sous Curated, cliquez sur le menu des catégories à côté du titre de la liste de photos et cochez celles que vous voulez. La liste et la photo du jour ne viennent alors que de ces catégories, et votre choix se synchronise avec votre navigateur.

## Fonds d'écran dynamiques {#dynamic}

Choisissez la source « Dynamic » dans la section Wallpaper pour utiliser l'un des quatre fonds d'écran qui changent avec l'heure : Solar Gradients, Distant Mountains, Leaf Shadows et Tideline. L'image suit votre heure locale, avec une lumière différente de la nuit à l'aube puis au crépuscule.

![La section Wallpaper des réglages Appearance avec « Dynamic » sélectionné ; sous les quatre fonds d'écran dynamiques, une ligne affiche l'heure actuelle, le moment de la journée et un interrupteur « Auto »](nt-dynamic "Fonds d'écran dynamiques")

- Les fonds d'écran dynamiques servent aux modes clair et sombre à la fois : « Dynamic » n'apparaît donc comme source que si Mode est réglé sur « Shared ».
- Une fois un fond d'écran dynamique choisi, une ligne sous les miniatures affiche l'heure actuelle et le moment de la journée. Faites glisser le curseur pour figer l'image à une heure donnée, ou activez « Auto » pour revenir à l'heure locale. L'heure choisie est synchronisée par votre navigateur : elle reste la même sur vos autres appareils et lorsque vous passez à un autre fond d'écran dynamique.
- Si l'option « Réduire les animations » de votre système est activée ou si « Motion effects » est désactivé dans Lumno, l'image reste fixe. Dans les navigateurs sans WebGL, Tideline affiche une image fixe.

## Garder un fond d'écran qui vous plaît {#save-local}

Pour garder un fond d'écran Bing ou Curated, faites un clic droit sur sa miniature dans les réglages Appearance et choisissez Save to local wallpapers. Il rejoint vos fonds d'écran locaux (Local) et ne dépend plus du réseau. Vous pouvez en garder jusqu'à 30 ; lorsque la bibliothèque est pleine, supprimez-en d'abord quelques-uns.

## Fonds d'écran distincts pour les modes clair et sombre {#dark-mode}

Mode, dans la section Wallpaper, est réglé sur « Shared » par défaut : les deux modes utilisent le même fond d'écran. Passez à « Light » ou « Dark » pour choisir un fond d'écran pour chaque mode, par exemple un tableau le jour et un paysage au clair de lune la nuit.

Le mode clair ou sombre se règle en haut du panneau : suivre le système, toujours clair ou toujours sombre, pour toute l'extension ou uniquement pour le nouvel onglet.

## Voile et filtres {#effects}

- Mask effect : si le fond d'écran est chargé et que le champ de recherche est difficile à lire, renforcez le voile ; pour une image plus nette, atténuez-le.
- Wallpaper filter : donne une autre texture à la même image. Certains filtres permettent de régler l'intensité ou la taille.

| Filtre | Effet |
| --- | --- |
| Glass blur | Adoucit l'arrière-plan pour faire ressortir le contenu |
| Grain | Ajoute un bruit fin rappelant la pellicule |
| Blocks | Recompose l'image en blocs de pixels |
| Halftone | Ajoute une trame de points semblable à l'impression |
| Dither | Ajoute un tramage rétro avec une palette limitée |
| ASCII | Redessine les zones sombres ou claires avec des caractères |
| CRT | Ajoute des lignes de balayage, un halo et une courbure d'écran |

## Matière en verre {#glass}

Dans la section Style des réglages Appearance, remplacez Material « Default » par « Acrylic » ou « Liquid glass ». Le champ de recherche, les cartes, les boutons, les menus et le panneau Appearance prennent un aspect de verre qui laisse transparaître le fond d'écran, et le verre adapte sa teinte au fond d'écran.

![Le nouvel onglet en Liquid glass : l'horloge, le champ de recherche, les raccourcis, les favoris et les cartes de sites laissent transparaître le verger impressionniste du fond d'écran](nt-glass "Liquid glass")

| Matière | Effet |
| --- | --- |
| Default | L'apparence habituelle de Lumno |
| Acrylic | Un flou doux sur une teinte translucide |
| Liquid glass | Un verre plus limpide dont les bords courbent le fond d'écran comme un verre épais, avec une douce lumière le long du bord intérieur |

Avec une matière en verre, « Adapt material to wallpaper » est activé par défaut : en mode clair, la matière devient sombre sur les fonds d'écran plus sombres pour que le texte reste lisible. Désactivez-le, et la matière suit toujours le mode clair ou sombre du nouvel onglet.

Avec « Liquid glass », vous pouvez aussi régler « Tint opacity », séparément pour les thèmes clair et sombre, de 0 à 150 % (100 % par défaut). Plus la valeur est basse, plus le verre est limpide, et la lumière du bord s'atténue avec elle ; à 0 %, il ne reste que le flou, le bord et l'ombre. Quel que soit le réglage, Lumno garde sur chaque plaque de verre assez de teinte, selon le fond d'écran derrière elle, pour que le texte reste lisible. Ces deux réglages se trouvent aussi sous Appearance → New Tab dans les réglages de Lumno.

![La section Style des réglages Appearance avec « Liquid glass » choisi, suivie de l'interrupteur « Adapt material to wallpaper » et des curseurs « Tint opacity » clair et sombre](nt-glass-tint "Tint opacity pour Liquid glass")

Les deux matières en verre sont en version bêta et rendent mieux sur un fond d'écran. Firefox affiche l'aspect de verre, sans la déformation sur les bords.

## Utiliser sur d'autres appareils {#sync}

Votre choix de fond d'écran intégré, Bing ou sélectionné, ainsi que vos liens d'images, sont synchronisés par votre navigateur. Les images locales importées restent sur l'ordinateur où vous les avez ajoutées. Pour les utiliser sur d'autres appareils, activez la [synchronisation WebDAV](../sync/#webdav).
