O [Arc](https://arc.net/) foi encerrado em 22 de dezembro de 2026, e o Arc para Mac e Windows não funciona mais. Se o Arc ainda estiver instalado no seu computador, você ainda pode importar seus dados para o Dia ou exportá-los. Não desinstale o Arc antes de terminar. O Lumno se inspira em vários recursos do Arc, como a barra de comandos, a alternância entre guias recentes, a restauração de guias fixadas após reiniciar e o picture-in-picture automático para vídeos. Instale-o no Chrome, no Dia ou no Edge para continuar usando esses recursos.

O Lumno é um projeto independente de código aberto, sem vínculo com o Arc nem com a The Browser Company.

## Cronograma do encerramento do Arc {#timeline}

- **22 de outubro**: o Arc anunciou o encerramento. Não é mais possível criar contas do Arc.
- **23 de novembro**: o Arc Search para iOS e Android perdeu os recursos de IA e deixou de permitir login e sincronização.
- **15 de dezembro**: último dia para pedir uma cópia dos dados pessoais da sua conta do Arc ou solicitar a exclusão deles. O prazo já terminou.
- **22 de dezembro**: o Arc para Mac e Windows parou de funcionar, sem login nem atualizações. Todas as contas foram desativadas, e os dados pessoais associados são excluídos em até 30 dias. O Arc Search para Android foi encerrado no mesmo dia; o app para iOS continua funcionando como navegador básico.

O encerramento não apaga os dados do Arc salvos no seu computador. Veja todos os detalhes em [arc.net](https://arc.net/) e no artigo do Arc [Arc Sunset: Key Dates and What to Expect](https://resources.arc.net/hc/en-us/articles/44412972248471).

## Exporte seus dados depois do encerramento {#export}

- **Indo para o Dia**: não é preciso exportar nada. Instale o Dia e escolha importar do Arc. Seus espaços, guias fixadas, pastas, favoritos, histórico, senhas e extensões vão junto, e os espaços viram perfis do Dia. Mantenha o Arc instalado até a importação terminar. Veja [Move from Arc to Dia](https://resources.arc.net/hc/en-us/articles/44413129117591).
- **Indo para outro navegador**: abra o Arc. Na tela sem login, ainda é possível exportar seus dados. Você recebe uma lista de links, não um arquivo de favoritos, então você mesmo abre ou adiciona aos favoritos do novo navegador os que quiser manter. Veja [arc.net](https://arc.net/).

Easels e Boosts não podem ser exportados e não vão para o Dia.

## Usava o Lumno no Arc? {#lumno-settings}

O Lumno guarda as configurações no navegador em que está instalado, e não é mais possível exportá-las do Arc. Se você já tinha [exportado suas configurações](../sync/#export), importe o arquivo depois de instalar o Lumno no novo navegador. Se a [sincronização WebDAV](../sync/) estava ativada, conecte-se ao mesmo servidor para recuperar configurações, ícones e papéis de parede. Caso contrário, será preciso configurar o Lumno de novo.

O Dia leva a extensão junto, mas talvez não as configurações do Lumno. Confira-as depois da importação.

## Escolha seu próximo navegador {#choose}

| Navegador | O que tem em comum com o Arc | Com o Lumno |
| --- | --- | --- |
| Dia | Feito pela mesma equipe, com barra lateral, guias fixadas e alternador de guias; importa direto do Arc | A barra de comandos funciona; a nova guia ainda não está disponível |
| Chrome, Edge | Sem barra lateral nem espaços, mas com a maior variedade de extensões | Tudo funciona |
| [Zen Browser](https://zen-browser.app/) | Baseado no Firefox, com barra lateral, espaços de trabalho e tela dividida, muito parecido com o Arc | Instale pelos Complementos do Firefox; alguns recursos são limitados |
| [Vivaldi](https://vivaldi.com/) | Barra lateral, espaços de trabalho e tela dividida | Tudo funciona |

Para ver os detalhes de cada navegador, consulte [Compatibilidade com navegadores](../browser-compatibility/).

## Correspondência entre o Arc e o Lumno {#mapping}

| Arc | Lumno |
| --- | --- |
| `⌘ T` abre a barra de comandos | `⌘ ⇧ K` abre a barra de comandos; você pode alterá-lo para `⌘ T` |
| Alternar para uma guia aberta pela barra de comandos | Selecionar um resultado marcado como "Opened" e pressionar Enter |
| `⌃ Tab` alterna entre as guias recentes | `⌥ Q` abre o alternador de guias recentes |
| `⌘ ⇧ C` copia a URL | Atribuir um atalho a "Copy Current Page URL" na página de extensões |
| As guias fixadas são mantidas após reiniciar | Ativar "Restore Pinned Tabs After Restart" nas configurações do Lumno |
| Os vídeos entram em picture-in-picture ao trocar de guia | [Picture-in-picture automático](../auto-pip/), ativado por padrão |
| Tela dividida ao lado da página atual | Pressionar `⌥ ↩` na barra de comandos ou clicar em "Abrir em tela dividida" na [prévia de links](../link-preview/) (Chrome 155 ou mais recente) |
| Nova guia | A nova guia do Lumno (ainda não disponível no Dia) |

## Etapas para migrar {#steps}

1. [Instale o Lumno](../install/): pela Chrome Web Store no Chrome e no Dia, ou pelos complementos do Edge no Edge.
2. Abra `chrome://extensions/shortcuts` e atribua `⌘ T` a "Open command bar", como no Arc e no [Zen](https://zen-browser.app/). Para saber mais, consulte [Atalhos de teclado](../keyboard-shortcuts/#change). No Dia, libere `⌘ T` primeiro (veja abaixo).
3. Pressione `⌘ T` e experimente [pesquisar suas guias, favoritos e histórico](../search-tabs-bookmarks-history/).
4. Para alternar entre suas últimas páginas, pressione `⌥ Q` e abra o [alternador de guias recentes](../tab-switcher/).

Os atalhos do próprio Dia têm prioridade, então no Dia abra primeiro Settings → Shortcuts e altere o `⌘ T` de "New Tab" para outra tecla. Para saber mais, consulte [Compatibilidade com navegadores](../browser-compatibility/#dia). Se o atalho não funcionar no Dia, altere o escopo de "In Dia" para "Global" na página de extensões.

## Recursos do Arc que o Lumno não pode oferecer {#limits}

A barra lateral e os espaços dependem do próprio navegador, por isso uma extensão não pode adicioná-los. A tela dividida também vem do navegador: onde ela existe (por enquanto, no Chrome 155 ou mais recente), o Lumno pode abrir resultados da barra de comandos e prévias de links em tela dividida. Consulte [Compatibilidade com navegadores](../browser-compatibility/#split-view). Se você depende da barra lateral e dos espaços, escolha o Dia, o Zen ou o Vivaldi na tabela acima. Para saber mais, consulte [O que o Lumno não faz](../limitations/).
