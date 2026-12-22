<p align="center"><img src="skills/avatar-animator/persona-mcp/assets/drop.svg" width="64" height="64" alt=""></p>

<h1 align="center">Avatar Animator</h1>

<p align="center">
  <strong>Dê vida aos seus personagens SVG com IA.</strong>
</p>

<p align="center"><sub><a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <strong>Português</strong> · <a href="README.ru.md">Русский</a></sub></p>

<p align="center">
  <a href="#primeiros-passos">Primeiros passos</a> ·
  <a href="#recursos">Recursos</a> ·
  <a href="#casos-de-uso">Casos de uso</a> ·
  <a href="#documentação">Documentação</a>
</p>

![Um quadrado roxo pisca, um broto verde pula e uma gota laranja inclina a cabeça.](docs/assets/guide/hello.webp)

## Visão geral

Avatar Animator é uma skill para agentes de IA que permite a designers e desenvolvedores animar personagens a partir de um SVG ou de uma forma pronta. Descreva para onde o personagem deve olhar, quando deve confirmar com a cabeça e quanto tempo deve durar cada pausa. Confira os ajustes no navegador.

Exporte uma imagem ou um vídeo ou integre o personagem ao app com React ou o SDK para web. Um assistente de voz pode mudar de expressão ao ouvir, pensar e responder.

https://github.com/user-attachments/assets/efe16f76-83d3-45d9-9676-c7d6b15fa777

## Recursos

### Personalize o visual

Escolha uma das cinco formas na barra de ferramentas ou importe seu SVG. Selecione uma cor e arraste o personagem para vê-lo de outros ângulos.

![Gota laranja, quadrado roxo, triângulo amarelo, círculo azul e octógono rosa.](docs/assets/guide/shapes.png)

Salve [sprout.svg](docs/assets/guide/sprout.svg) e abra o arquivo pelo botão **+**. Defina a cor como `#25BD88` e reproduza **Happy**.

![O contorno do broto ganha olhos e um sorriso.](docs/assets/guide/import.png)

### 17 opções de movimentos e expressões a um clique

Uma leve inclinação da cabeça para ouvir, uma piscadinha ou um pulo de alegria. Cada animação combina olhar, expressão e movimento corporal para dar vida ao seu personagem SVG.

![Listening, Thinking, Speaking](docs/assets/guide/presets-listen-think-talk.webp)

![Idle, Working, Look Around](docs/assets/guide/presets-idle-work-look.webp)

![Blink, Wink, Nod](docs/assets/guide/presets-blink-wink-nod.webp)

![Curious, Skeptical, Confused](docs/assets/guide/presets-curious-doubt-puzzle.webp)

![Bounce, Spin, Happy](docs/assets/guide/presets-jump-spin-happy.webp)

![Shake Head, Surprised](docs/assets/guide/presets-shake-surprise.webp)

### Não encontrou o movimento ideal? Crie com IA.

Descreva o gesto no chat à esquerda e confira o resultado na tela à direita. Peça para manter o olhar por mais meio segundo e veja a diferença.

![Exemplo de chat e tela no OpenCode — Olhe para a esquerda, olhos primeiro. Volte ao centro e faça que sim. Espere mais meio segundo.](docs/assets/guide/agent-pt-BR.webp)

<p align="center"><sub>Exemplo de chat e tela no OpenCode</sub></p>

<details>
<summary>Copie os dois prompts e experimente</summary>

**01 · Quick glance**

> Crie um ciclo de dois segundos chamado Quick glance. Olhe para a esquerda primeiro com os olhos e depois vire a cabeça. Volte ao centro e faça um gesto de sim com a cabeça uma vez. Reproduza no personagem atual.

**02 · Long glance**

> Salve a segunda versão como Long glance. Mantenha a cabeça virada por mais meio segundo. Preserve a velocidade do gesto de confirmação e encurte a pausa final.

Para reproduzir o exemplo, envie ao agente os quadros-chave de [Quick glance](docs/assets/guide/quick-glance.json) e [Long glance](docs/assets/guide/long-glance.json) e peça que salve cada movimento com `save_motion`.

</details>

#### Agentes de IA compatíveis

- **[OpenCode](https://opencode.ai/docs/skills/)** — Testado no desktop. O plugin permite abrir a tela com `/avatar`.
- **[Codex](https://developers.openai.com/codex/skills/) · [Claude Code](https://code.claude.com/docs/en/skills) · [Cursor](https://cursor.com/docs/context/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/)** — Instale a skill e permita a execução de comandos locais do Node.js.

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
