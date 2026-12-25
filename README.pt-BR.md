<p align="center"><img src="docs/assets/logo.png" width="64" height="64" alt=""></p>

<h1 align="center">Bot Avatar Lab</h1>

<p align="center">
  <strong>Crie seu próprio avatar de bot.</strong>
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

Bot Avatar Lab é uma skill para agentes de IA que permite a designers e desenvolvedores animar personagens a partir de um SVG ou de uma forma pronta. Descreva para onde o personagem deve olhar, quando deve confirmar com a cabeça e quanto tempo deve durar cada pausa. Confira os ajustes no navegador.

Exporte uma imagem ou um vídeo ou integre o personagem ao app com React ou o SDK para web. Um assistente de voz pode mudar de expressão ao ouvir, pensar e responder.

![Bot Avatar Lab em ação](docs/examples/bot-avatar-lab.webp)

## Recursos

### Personalize o visual

Escolha uma das quatro formas na barra de ferramentas ou importe seu SVG. Selecione uma cor e arraste o personagem para vê-lo de outros ângulos.

![Gota laranja, quadrado roxo, triângulo amarelo e círculo azul.](docs/assets/guide/shapes.png)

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

Salve uma imagem transparente, compartilhe uma figurinha animada ou controle o personagem pelo app. Baixe os exemplos abaixo.

| Imagem | Animação |
| :---: | :---: |
| <img src="docs/examples/sprout.png" width="240" alt="Sprout"> | <img src="docs/examples/bounce.gif" width="240" alt="Bounce"> |
| [PNG](docs/examples/sprout.png) · [SVG](docs/examples/sprout.svg) | [GIF](docs/examples/bounce.gif) |

#### Código exportado

**React** · `Avatar/Persona.jsx` · [React ZIP](docs/examples/sprout-react.zip)

```jsx
  useEffect(() => {
    const bot = mountPersona(canvas.current, project)
    player.current = bot
    bot.ready.catch(console.error)
    return () => { bot.destroy(); player.current = null }
  }, [project])
```

**Web SDK** · `Avatar/persona-player.d.mts` · [Web SDK ZIP](docs/examples/sprout-web.zip)

```ts
export interface PersonaPlayer {
  readonly ready: Promise<void>
  readonly motions: string[]
  exportPNG(size?: number): Promise<Blob>
  play(name?: string, options?: {loop?: boolean, speed?: number}): void
  stop(): void
  seek(name: string, ms: number): void
  lookAt(x: number, y: number): void
  lookAt(): void
  setExpression(name?: string): void
  setMaterial(material: 'flat' | 'plush', furLength?: number): void
  destroy(): void
}
```

Descompacte o pacote e abra `Avatar/index.html` offline. Para React, copie a pasta `Avatar` para `src`.

## Casos de uso

### Notas de voz · Mostre a vez de falar

A mascote ouve a nota sobre a reunião de sexta, pensa após o envio e fala quando o áudio começa.

![Notas de voz · Mostre a vez de falar](docs/examples/voice.webp)

`listen` → `think` → `talk` → `idle`

> **Experimente este prompt** · Conecte a gravação e a reprodução. Aguarde o áudio mesmo se o texto já chegou. Volte ao repouso quando terminar ou houver interrupção.

<details>
<summary>Exemplo de código · React</summary>

```jsx
import Persona from './Avatar/Persona.jsx'

export function VoiceNote({ recording, pending, playing }) {
  const motion = recording ? 'listen' : playing ? 'talk' : pending ? 'think' : 'idle'
  return <Persona size={160} motion={motion} />
}
```

</details>

### Upload · Facilite uma nova tentativa

A conexão cai em 60%. A mascote fica confusa, e a tela mostra o erro e a opção de tentar de novo. Ela sorri após o envio.

![Upload · Facilite uma nova tentativa](docs/examples/upload.webp)

`work` → `puzzle` → `work` → `happy`

> **Experimente este prompt** · Repita Working durante o envio. Se falhar, mantenha o arquivo e permita tentar novamente. Toque Happy após a confirmação do servidor.

<details>
<summary>Exemplo de código · Web SDK</summary>

```html
<canvas id="mascot" width="180" height="180" style="width:180px;height:180px"></canvas>
```

```js
import { mountPersona } from './Avatar/persona-player.mjs'

const project = await fetch('./Avatar/bot.persona.json').then(r => r.json())
const bot = mountPersona(document.querySelector('#mascot'), project)
await bot.ready
document.querySelector('#mascot').addEventListener('personaend', () => bot.play('idle'))

async function submit(file, upload, showRetry) {
  bot.play('work')
  try {
    await upload(file)
    bot.play('happy')
  } catch (error) {
    bot.play('puzzle')
    showRetry(error, () => submit(file, upload, showRetry))
  }
}
```

</details>

### Inglês · Dê uma dica

Com “stone”, a mascote inclina a cabeça e dá uma dica. Com “sprout”, ela sorri e a frase aparece completa.

![Inglês · Dê uma dica](docs/examples/quiz.webp)

`idle` → `curious` → `happy`

> **Experimente este prompt** · Dê uma dica no primeiro erro e explique a resposta no segundo. Sorria no acerto.

<details>
<summary>Exemplo de código · Web SDK</summary>

```html
<canvas id="mascot" width="180" height="180" style="width:180px;height:180px"></canvas>
```

```js
import { mountPersona } from './Avatar/persona-player.mjs'

const project = await fetch('./Avatar/bot.persona.json').then(r => r.json())
const bot = mountPersona(document.querySelector('#mascot'), project)
await bot.ready
document.querySelector('#mascot').addEventListener('personaend', () => bot.play('idle'))

function answer(word, attempt) {
  if (word === 'sprout') {
    bot.play('happy')
    return 'A tiny green sprout grew from the seed.'
  }
  bot.play(attempt === 1 ? 'curious' : 'nod')
  return attempt === 1 ? 'It just started to grow.' : 'A sprout is a young plant.'
}
```

</details>

### Figurinhas · Quatro reações para a equipe

Mantenha a forma e a cor. Escolha cada gesto em **Export → GIF**. Clique para salvar o GIF de 320 × 320.

| Entendi | Deixa comigo | Pronto | Não entendi |
| :---: | :---: | :---: | :---: |
| [![Entendi](docs/examples/nod.gif)](docs/examples/nod.gif) | [![Deixa comigo](docs/examples/wink.gif)](docs/examples/wink.gif) | [![Pronto](docs/examples/happy.gif)](docs/examples/happy.gif) | [![Não entendi](docs/examples/puzzle.gif)](docs/examples/puzzle.gif) |
| Nod | Wink | Happy | Confused |

## Primeiros passos

Você precisa de [Node.js 22+](https://nodejs.org/), um navegador moderno e um agente de IA que execute comandos locais.

**1. Instale a skill na pasta do projeto**

```bash
npx skills add javaon0120/bot-avatar-lab
```

No terminal, escolha **Project** ou **Global**. **Universal** inclui Codex, Cursor, OpenCode e Gemini CLI. Use a barra de espaço para selecionar outros agentes, como Claude Code, e confirme com Enter.

[Baixar v1.9.0](https://github.com/javaon0120/bot-avatar-lab/releases/tag/v1.9.0) · [OpenCode ZIP](https://github.com/javaon0120/bot-avatar-lab/releases/download/v1.9.0/Bot-Avatar-Lab-v1.9.0.zip) · [Plugin ZIP](https://github.com/javaon0120/bot-avatar-lab/releases/download/v1.9.0/avatar-animator-plugin-v1.9.0.zip)

**2. Abra a tela de edição em uma nova sessão do agente nesse projeto**

> Abra o Bot Avatar Lab e mostre a tela de edição.

Se o navegador não abrir, acesse a URL local fornecida pelo agente.

**3. Crie o primeiro gesto na mesma sessão**

> Faça a gota laranja olhar para cima, piscar duas vezes e dar um pulinho de alegria. Salve como Hello e reproduza em loop.

## Documentação

[Referência em inglês](skills/avatar-animator/SKILL.md) · [Guia em chinês](skills/avatar-animator/README.md) · [skills.sh](https://skills.sh/javaon0120/bot-avatar-lab/avatar-animator) · [Relatar problema](https://github.com/javaon0120/bot-avatar-lab/issues)

<details>
<summary>Clientes compatíveis e configuração local</summary>

O agente precisa carregar a skill e executar comandos Node.js no computador do navegador. Com o servidor MCP `persona`, ele pode chamar as ferramentas diretamente. O plugin do OpenCode também oferece `/avatar`. Crie ou alterne projetos no menu superior esquerdo. As alterações são salvas automaticamente no computador. As configurações e prévias solicitadas pelo agente podem entrar na conversa.

</details>

<details>
<summary>Formatos de exportação e suporte do navegador</summary>

| Objetivo | Opção em Export |
| --- | --- |
| Imagem | **PNG** para o quadro atual transparente ou **SVG** para os caminhos editáveis da pose atual. |
| Animação | **GIF** em loop e **MP4** têm fundo branco. **WebM** mantém a transparência. |
| App | Com **Web SDK** ou **React**, abra `index.html` offline e associe estados a `idle`, `think` e `nod`. |
| Backup | **JSON** salva configurações e movimentos personalizados. |

A exportação de vídeo depende dos codificadores disponíveis no navegador.

</details>

<details>
<summary>Posso experimentar sem IA?</summary>

```bash
git clone https://github.com/javaon0120/bot-avatar-lab.git
cd bot-avatar-lab
node skills/avatar-animator/persona-mcp/server.mjs --ensure
```

Abra a URL exibida no terminal e selecione **Thinking** abaixo da tela de edição.

</details>

<details>
<summary>Que tipo de SVG funciona melhor?</summary>

Use uma silhueta única com fundo transparente e deixe espaço no centro para os olhos, como em [sprout.svg](docs/assets/guide/sprout.svg).

</details>

**Licença** — O repositório ainda não declara uma licença geral para o projeto. Consulte os [avisos de terceiros](skills/avatar-animator/persona-mcp/THIRD-PARTY.txt) para as dependências.
