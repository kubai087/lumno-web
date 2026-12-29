Até agora, para pesquisar no GitHub, era preciso abrir o GitHub e depois usar a caixa de pesquisa do site. No Lumno, você pode pular a página inicial: digite o atalho do site, pressione `Tab`, digite sua pesquisa e pressione Enter para ir direto aos resultados. Perguntas à IA funcionam da mesma forma.

## Como usar a pesquisa em sites {#how}

1. Pressione `⌘ ⇧ K` em qualquer página.
2. Digite um atalho de site, por exemplo `gh`.
3. Pressione `Tab`. O GitHub aparece à esquerda da caixa.
4. Digite sua pesquisa e pressione Enter.

![A caixa mostra o GitHub à esquerda; ao digitar command palette, aparece a opção de pesquisar command palette no GitHub](sitesearch "Digitar gh e pressionar Tab para pesquisar diretamente no GitHub")

Para voltar à pesquisa normal, pressione `Esc`.

## Entrar na pesquisa no site com Espaço {#space-key}

Se `Tab` não for confortável para você, mude "Site search key" para "Space" em General → Shortcut Settings nas configurações do Lumno. Com Espaço:

- Digite um atalho de site e pressione a barra de espaço para iniciar a pesquisa no site; `Tab` passa a servir só para completar sugestões.
- Pressione `⌫` logo depois para recuperar o que você digitou e continuar uma frase comum que comece com um atalho.
- Com um escopo de pesquisa escolhido, a barra de espaço na caixa vazia abre o painel de escopo de pesquisa. Se já houver texto, ela digita um espaço, e `Tab` abre o painel.
- Um espaço pressionado enquanto você escolhe caracteres em um método de entrada não é afetado.

## Começar com um mecanismo já escolhido {#prefill}

Se você usa sempre o mesmo mecanismo de pesquisa ou uma das suas pesquisas personalizadas, escolha-o em "Search engine set in the search box", em General → Search Result Settings nas configurações do Lumno. Novas guias e a barra de comandos abrem com ele já à esquerda da caixa, pronto para digitar. O padrão é "None (default search engine)".

![A caixa de pesquisa da nova guia abre com uma etiqueta do Google já à esquerda, sem nada digitado](nt-prefill "Um mecanismo já escolhido na caixa de pesquisa")

- Pressione `⌫` na caixa vazia para removê-lo e usar o seu mecanismo padrão.
- Um endereço da web completo digitado com o mecanismo escolhido abre direto; a pesquisa com esse mecanismo fica na segunda linha.
- Ative "Reopen the search box with the last site search" no mesmo lugar e, depois de pesquisar com uma pesquisa no site ou uma pesquisa combinada, a próxima caixa de pesquisa abrirá com ela. Entrar em uma pesquisa no site sem pesquisar não é lembrado; remova-a da caixa ou desative a opção para que ela seja esquecida. Esta opção tem prioridade sobre o mecanismo escolhido para a caixa.

## Atalhos de sites {#shortcuts}

O Lumno inclui 53 atalhos de pesquisa; alguns deles aparecem na tabela a seguir. Se não se lembrar de um atalho, você também pode digitar o nome do site, como `github` ou `youtube`.

| Site | Atalho |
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
| Google Acadêmico | `gs` |
| Google Maps | `maps` |

## Fazer perguntas à IA {#ai}

Digite o atalho da IA, pressione `Tab`, escreva sua pergunta e pressione Enter. O Lumno abre o app da web dessa IA e envia a pergunta para você.

| IA | Atalho |
| --- | --- |
| ChatGPT | `gpt` |
| Gemini | `gm` |
| Perplexity | `pplx` |
| DeepSeek | `ds` |
| Kimi | `kimi` |
| Ant Afu | `af` |

![A caixa mostra o ChatGPT à esquerda com uma pergunta sobre alternativas à barra de comandos do Arc, pronta para abrir o ChatGPT](ai "Digitar gpt e pressionar Tab para enviar a pergunta ao ChatGPT")

## Perguntar à central de ajuda {#help-center}

Não sabe como algo funciona? Pergunte pela caixa de pesquisa: digite `lm` ou `lumno`, pressione `Tab` e escreva sua pergunta. Aparecem até seis páginas de ajuda relacionadas, cada uma com o trecho correspondente. Escolha uma e pressione Enter para abrir a página nesse ponto. Já a primeira linha pesquisa no site da central de ajuda.

Como o Lumno aparece em inglês, ele procura nas páginas de ajuda em inglês; por isso, pergunte em inglês, por exemplo "change a shortcut". Sua pergunta é comparada apenas no navegador; o Lumno só baixa o índice das páginas de ajuda.

## Escolher no painel de escopo de pesquisa {#scope-panel}

Com a caixa vazia, pressione `Tab` duas vezes para abrir o painel de escopo de pesquisa. Os mecanismos de pesquisa, as pesquisas em sites e as IAs ficam agrupados por categoria. Use as teclas de seta para escolher ou digite para filtrar a lista.

![O painel de escopo de pesquisa, com mecanismos de pesquisa e pesquisa em sites agrupados](modemenu "O painel de escopo de pesquisa")

## Reordenar as fontes de pesquisa {#order}

Você pode colocar primeiro as fontes que mais usa:

- No painel de escopo de pesquisa, arraste um ícone para movê-lo dentro do grupo. Passe o ponteiro sobre o título de um grupo e clique no botão de mover para cima ou para baixo para mover o grupo inteiro.
- Nas configurações do Lumno, em Search sources, arraste as etiquetas no topo para mudar a ordem dos grupos no painel, e os itens das listas abaixo para mudar a ordem dentro de cada grupo. As opções de Visible Result Types também podem ser arrastadas para ordenar guias abertas, favoritos, histórico e outros resultados.

Se errar, pressione `⌘ Z` para desfazer e `⌘ ⇧ Z` para refazer. A ordem é sincronizada pelo navegador.

## Adicionar uma pesquisa personalizada {#custom}

Você pode adicionar a intranet da sua empresa ou sites de documentação que consulta com frequência como pesquisas personalizadas nas configurações do Lumno, cada uma com um atalho fácil de lembrar.

Você também pode combinar de 2 a 10 fontes em uma pesquisa combinada: basta digitar a pesquisa uma vez para que os resultados sejam abertos ao mesmo tempo em várias guias, reunidas em um mesmo grupo de guias.
