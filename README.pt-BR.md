<p align="center"><img src="skills/avatar-animator/persona-mcp/assets/drop.svg" width="64" height="64" alt=""></p>

<h1 align="center">Avatar Animator</h1>

<p align="center">
  <a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a><br>
  <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <strong>Português (BR)</strong> · <a href="README.ru.md">Русский</a>
</p>

<p align="center">
  <strong>Dê vida aos seus personagens SVG com IA.</strong><br>
  Uma skill para agentes de IA voltada a designers e desenvolvedores. Descreva o movimento, confira no navegador e leve o personagem ao seu app com React ou o SDK para web.
</p>

<p align="center">
  <a href="#primeiros-passos">Primeiros passos</a> ·
  <a href="https://cdn.jsdelivr.net/gh/javaon0120/avatar-animator-skill@643a5f366acdf8422a11bea714b095e6e94e6bf6/docs/assets/avatar-animator-demo.mp4">Ver demonstração</a> ·
  <a href="#recursos">Recursos</a> ·
  <a href="#casos-de-uso">Casos de uso</a> ·
  <a href="#documentação">Documentação</a>
</p>

![Um quadrado roxo pisca, um broto verde pula e uma gota laranja inclina a cabeça.](docs/assets/guide/hello.webp)

## Galeria

[**Ver demonstração · 0:43**](https://cdn.jsdelivr.net/gh/javaon0120/avatar-animator-skill@643a5f366acdf8422a11bea714b095e6e94e6bf6/docs/assets/avatar-animator-demo.mp4) — Acompanhe a criação da mascote, da escolha do formato ao gesto personalizado em uma conversa.

Um broto, três reações. Ele pula quando chega uma mensagem, gira durante a atualização e sorri ao concluir a tarefa.

![O mesmo broto pula, gira e sorri.](docs/assets/guide/motions.webp)

## Recursos

### Personalize o visual

Escolha uma das cinco formas na barra de ferramentas ou importe seu SVG. Selecione uma cor e arraste o personagem para vê-lo de outros ângulos.

![Gota laranja, quadrado roxo, triângulo amarelo, círculo azul e octógono rosa.](docs/assets/guide/shapes.png)

Salve [sprout.svg](docs/assets/guide/sprout.svg) e abra o arquivo pelo botão **+**. Defina a cor como `#25BD88` e reproduza **Happy**.

![O contorno do broto ganha olhos e um sorriso.](docs/assets/guide/import.png)

### Dê personalidade à mascote

Experimente **Listening**, **Thinking** e **Speaking**. O olhar e os movimentos da cabeça indicam de quem é a vez de falar. Há **17 movimentos prontos** abaixo da tela de edição e três exemplos editáveis — **Peek**, **Acknowledge** e **Doze**.

### Crie movimentos com IA

Imagine um assistente que lê uma mensagem à esquerda e confirma com a cabeça. Mover os olhos primeiro ajuda a mostrar o que chamou a atenção dele.

> Crie um ciclo de dois segundos chamado Quick glance. Olhe para a esquerda primeiro com os olhos e depois vire a cabeça. Volte ao centro e faça um gesto de sim com a cabeça uma vez. Reproduza no personagem atual.

### Ajuste o ritmo na conversa

Se faltar tempo para ler a mensagem, peça outra versão e mantenha a primeira para comparar.

> Salve a segunda versão como Long glance. Mantenha a cabeça virada por mais meio segundo. Preserve a velocidade do gesto de confirmação e encurte a pausa final.

![O broto da direita acena com a cabeça meio segundo depois do outro.](docs/assets/guide/timing.webp)

Quando o broto da esquerda confirma, o outro ainda está lendo. Os dois ciclos terminam juntos.

Para reproduzir o exemplo, envie ao agente os quadros-chave de [Quick glance](docs/assets/guide/quick-glance.json) e [Long glance](docs/assets/guide/long-glance.json) e peça que salve cada movimento com `save_motion`.

### Exporte para outros projetos

Exporte uma animação em loop para o protótipo ou use **React** ou **Web SDK** no app. Ambos os pacotes incluem uma prévia offline e um player independente do editor.

<p align="center"><img src="docs/assets/guide/export.png" width="740" alt="Painel de exportação com PNG transparente de 1024 × 1024 selecionado."></p>

## Casos de uso

**Mostre quando o assistente de voz está ouvindo.** Conecte o player aos estados da conversa. Use `listen` com o microfone aberto, `think` quando a pessoa terminar de falar, `talk` durante a resposta e `idle` ao final.

| Contexto | Sugestão |
| --- | --- |
| Site interativo | A mascote aparece ao abrir a ajuda e confirma com a cabeça ao receber uma pergunta. |
| Status da tarefa | Use **Working** durante o envio, **Happy** no sucesso e **Confused** ao sugerir nova tentativa. |
| Redes sociais | Exporte uma piscadinha em GIF ou adicione um MP4 curto ao anúncio de um produto. |

## Primeiros passos

Você precisa de [Node.js 22+](https://nodejs.org/), um navegador moderno e um agente de IA que execute comandos locais.

**1. Instale a skill na pasta do projeto**

```bash
npx skills add javaon0120/avatar-animator-skill --skill avatar-animator
```

**2. Abra a tela de edição em uma nova sessão do agente nesse projeto**

> Abra o Avatar Animator e mostre a tela de edição.

Se o navegador não abrir, acesse a URL local fornecida pelo agente.

**3. Crie o primeiro gesto na mesma sessão**

> Faça a gota laranja olhar para cima, piscar duas vezes e dar um pulinho de alegria. Salve como Hello e reproduza em loop.

## Documentação

[Referência em inglês](skills/avatar-animator/SKILL.md) · [Guia em chinês](skills/avatar-animator/README.md) · [skills.sh](https://skills.sh/javaon0120/avatar-animator-skill/avatar-animator) · [Relatar problema](https://github.com/javaon0120/avatar-animator-skill/issues)

<details>
<summary>Clientes compatíveis e configuração local</summary>

O agente precisa carregar a skill e executar comandos Node.js no computador do navegador. Com o servidor MCP `persona`, ele pode chamar as ferramentas diretamente. O plugin do OpenCode também oferece `/avatar`. Os rascunhos ficam no navegador. As configurações e prévias solicitadas pelo agente podem entrar na conversa.

</details>

<details>
<summary>Formatos de exportação e suporte do navegador</summary>

| Objetivo | Opção em Export |
| --- | --- |
| Imagem | **PNG** para o quadro atual transparente ou **SVG** para o contorno original. |
| Animação | **GIF** em loop e **MP4** têm fundo branco. **WebM** mantém a transparência. |
| App | Com **Web SDK** ou **React**, abra `index.html` offline e associe estados a `idle`, `think` e `nod`. |
| Backup | **JSON** salva configurações e movimentos personalizados. |

A exportação de vídeo depende dos codificadores disponíveis no navegador.

</details>

<details>
<summary>Posso experimentar sem IA?</summary>

```bash
git clone https://github.com/javaon0120/avatar-animator-skill.git
cd avatar-animator-skill
node skills/avatar-animator/persona-mcp/server.mjs --ensure
```

Abra a URL exibida no terminal e selecione **Thinking** abaixo da tela de edição.

</details>

<details>
<summary>Que tipo de SVG funciona melhor?</summary>

Use uma silhueta única com fundo transparente e deixe espaço no centro para os olhos, como em [sprout.svg](docs/assets/guide/sprout.svg).

</details>

**Licença** — O repositório ainda não declara uma licença geral para o projeto. Consulte os [avisos de terceiros](skills/avatar-animator/persona-mcp/THIRD-PARTY.txt) para as dependências.
