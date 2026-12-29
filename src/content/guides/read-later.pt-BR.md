Se você está no meio de um artigo ou encontrou um link para ler quando tiver tempo, salve no Read later. A lista abre no painel lateral do navegador, então você lê sem sair da página em que está.

## Salvar uma página {#save}

- Clique com o botão direito em uma área vazia de uma página e escolha "Read this page later", ou clique com o botão direito em um link e escolha "Read this link later".
- Clique no ícone do Lumno na barra de ferramentas e escolha "Add to Read later" no [pop-up](../install/#toolbar-popup).
- Abra a barra de comandos em uma página, digite `/later` e pressione `↩`. Se a página já estiver na lista, o mesmo comando a remove.
- Clique em "Add this page" no topo da lista no painel lateral.

Você pode salvar páginas cujo endereço comece com `http://` ou `https://`, até 500; quando a lista estiver cheia, remova algumas primeiro. Se não precisar dessa opção no menu de contexto, desative "Show “Read later” in the page context menu" em General → New Tab Settings nas configurações do Lumno.

## Abrir a lista {#open}

- Clique no ícone do Lumno na barra de ferramentas e escolha "Open Read later" no pop-up.
- Digite `/list` na barra de comandos ou na caixa de pesquisa da nova guia e pressione `↩`.

A lista abre no painel lateral do navegador (na barra lateral, no Firefox), para você organizá-la enquanto lê.

![A lista do Read later no painel lateral do navegador, agrupada em Today, Yesterday e Previous 7 days, com "Open all" e "Add this page" no topo](rl-panel "A lista do Read later no painel lateral")

## Ler e organizar {#manage}

- As páginas são agrupadas por quando você as salvou: Today, Yesterday, Previous 7 days, Previous 30 days e Earlier, das mais recentes para as mais antigas.
- Clique em uma página para abri-la. Se ela já estiver aberta em uma guia, o Lumno muda para essa guia. Se a guia atual for uma nova guia ou estiver mostrando outra página da lista, a página abre nela; caso contrário, em uma guia nova.
- Uma página aberta é marcada como lida, mas continua na lista até você removê-la. Quando terminar, clique em "Done, remove" à direita da página.
- Se remover uma página sem querer, pressione `⌘ Z` para recuperá-la, quantas vezes precisar; `⌘ ⇧ Z` remove de novo.
- Clique em "More" à direita de uma página para abri-la em segundo plano ou adicioná-la aos favoritos ou aos atalhos. Uma página que você já abriu também pode ser marcada como não lida.
- Clique em "Open all" no topo para abrir todas as páginas não lidas em guias em segundo plano, reunidas em um grupo de guias. Com mais de 10 páginas não lidas, o botão vira "Open 10" e abre 10 por vez.

## Na nova guia {#newtab}

Quando a lista tem páginas, "Read later" aparece entre as opções do título dos cartões de sites, na parte de baixo da nova guia. Mude para essa opção e os cartões mostram as páginas que você salvou por último; "Show all" abre a lista inteira no painel lateral.

![Os cartões de sites na parte de baixo da nova guia trocados para "Read later", com as últimas páginas salvas e "Show all" ao lado do título](rl-newtab "Read later na nova guia")

Quando a lista fica vazia, os cartões voltam para as visitas recentes até você salvar outra página. Para trocar a visualização, veja [Sites frequentes e cartões de progresso](../newtab-frequent-sites/#frequent).

## Animação ao remover {#removal-effect}

Remover uma página da lista mostra uma animação curta. Em Appearance → Read later list nas configurações do Lumno, mude "Animation when removing a page" de "Peel" (padrão) para "Burn". Se "Motion effects" estiver desativado no Lumno, a página removida só desaparece aos poucos.

![A seção Read later list em Appearance nas configurações do Lumno, onde a animação ao remover pode ser "Peel" ou "Burn"](rl-settings "Escolher a animação ao remover")

## Usar em outros dispositivos {#sync}

A sua lista do Read later fica salva neste computador e não vai pela sincronização do navegador. Com a [sincronização WebDAV](../sync/#webdav) ativada, as listas dos seus dispositivos são combinadas. As [configurações exportadas](../sync/#export) também incluem a lista, e a importação a combina com a que já existe.
