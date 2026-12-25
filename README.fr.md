<p align="center"><img src="docs/assets/logo.png" width="64" height="64" alt=""></p>

<h1 align="center">Bot Avatar Lab</h1>

<p align="center">
  <strong>Créez votre propre avatar de bot.</strong>
</p>

<p align="center"><sub><a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <strong>Français</strong> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a></sub></p>

<p align="center">
  <a href="#premiers-pas">Premiers pas</a> ·
  <a href="#fonctionnalités">Fonctionnalités</a> ·
  <a href="#cas-pratiques">Cas pratiques</a> ·
  <a href="#documentation">Documentation</a>
</p>

![Un carré violet fait un clin d’œil, une pousse verte bondit et une goutte orange penche la tête.](docs/assets/guide/hello.webp)

## Présentation

Bot Avatar Lab est une compétence pour agents IA qui permet aux designers et aux développeurs d’animer un personnage à partir d’un SVG ou d’une forme prédéfinie. Décrivez la direction du regard, le moment où le personnage doit hocher la tête et la durée des pauses. Ajustez le résultat dans le navigateur.

Exportez une image ou une vidéo, ou intégrez le personnage avec React ou le SDK web. Un assistant vocal peut ainsi changer d’expression selon qu’il écoute, réfléchit ou répond.

![Bot Avatar Lab en action](docs/examples/bot-avatar-lab.webp)

## Fonctionnalités

### Choisissez son apparence

Choisissez une des quatre formes de la barre d’outils ou importez votre SVG. Sélectionnez une couleur et faites glisser le personnage pour le voir sous différents angles.

![Goutte orange, carré violet, triangle jaune et cercle bleu.](docs/assets/guide/shapes.png)

Enregistrez [sprout.svg](docs/assets/guide/sprout.svg) et ouvrez le fichier avec **+**. Réglez la couleur sur `#25BD88` et lancez **Happy**.

![La silhouette de la pousse prend vie avec des yeux puis un sourire.](docs/assets/guide/import.png)

### 17 animations expressives en un clic

Une tête qui penche pour mieux écouter, un clin d’œil complice ou un bond de joie. Chaque animation prédéfinie associe regard, expression et mouvement du corps pour donner vie à votre personnage SVG.

![Listening, Thinking, Speaking](docs/assets/guide/presets-listen-think-talk.webp)

![Idle, Working, Look Around](docs/assets/guide/presets-idle-work-look.webp)

![Blink, Wink, Nod](docs/assets/guide/presets-blink-wink-nod.webp)

![Curious, Skeptical, Confused](docs/assets/guide/presets-curious-doubt-puzzle.webp)

![Bounce, Spin, Happy](docs/assets/guide/presets-jump-spin-happy.webp)

![Shake Head, Surprised](docs/assets/guide/presets-shake-surprise.webp)

### Le geste idéal vous manque ? Créez-le avec l’IA.

Décrivez le geste dans la conversation à gauche et observez le résultat à droite. Demandez ensuite au personnage de garder la tête tournée une demi-seconde de plus pour voir la différence.

![Illustration du chat et du canevas dans OpenCode — Regarde à gauche, les yeux d’abord. Reviens de face et hoche la tête. Garde la pose 0,5 s de plus.](docs/assets/guide/agent-fr.webp)

<p align="center"><sub>Illustration du chat et du canevas dans OpenCode</sub></p>

<details>
<summary>Copier les deux demandes pour essayer</summary>

**01 · Quick glance**

> Crée une boucle de deux secondes appelée Quick glance. Déplace d’abord les yeux vers la gauche, puis tourne la tête. Reviens de face et hoche la tête une fois. Joue cette animation sur le personnage actuel.

**02 · Long glance**

> Enregistre une deuxième version sous le nom Long glance. Garde la tête tournée une demi-seconde de plus. Conserve la vitesse du hochement de tête et raccourcis la pause finale.

Pour reproduire la comparaison, donnez à l’agent les images clés de [Quick glance](docs/assets/guide/quick-glance.json) et [Long glance](docs/assets/guide/long-glance.json) et demandez-lui d’enregistrer chaque mouvement avec `save_motion`.

</details>

#### Agents IA compatibles

- **[OpenCode](https://opencode.ai/docs/skills/)** — Testé sur ordinateur. L’extension ouvre la zone de dessin avec `/avatar`.
- **[Codex](https://developers.openai.com/codex/skills/) · [Claude Code](https://code.claude.com/docs/en/skills) · [Cursor](https://cursor.com/docs/context/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/)** — Installez la compétence et autorisez les commandes Node.js locales.

### Exportez votre création

Enregistrez une image transparente, partagez un autocollant animé ou pilotez le personnage dans votre application. Téléchargez les exemples ci-dessous.

| Image | Animation |
| :---: | :---: |
| <img src="docs/examples/sprout.png" width="240" alt="Sprout"> | <img src="docs/examples/bounce.gif" width="240" alt="Bounce"> |
| [PNG](docs/examples/sprout.png) · [SVG](docs/examples/sprout.svg) | [GIF](docs/examples/bounce.gif) |

#### Code exporté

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

Décompressez le fichier et ouvrez `Avatar/index.html` hors ligne. Pour React, copiez le dossier `Avatar` dans `src`.

## Cas pratiques

### Notes vocales · À qui la parole ?

La mascotte écoute la note sur la réunion de vendredi, réfléchit après l’envoi et parle dès que la lecture audio démarre.

![Notes vocales · À qui la parole ?](docs/examples/voice.webp)

`listen` → `think` → `talk` → `idle`

> **Demande à essayer** · Relie les événements d’enregistrement et de lecture. Attends le son même si le texte arrive avant. Reviens au repos à la fin ou en cas d’interruption.

<details>
<summary>Exemple de code · React</summary>

```jsx
import Persona from './Avatar/Persona.jsx'

export function VoiceNote({ recording, pending, playing }) {
  const motion = recording ? 'listen' : playing ? 'talk' : pending ? 'think' : 'idle'
  return <Persona size={160} motion={motion} />
}
```

</details>

### Envoi · Aider à réessayer

À 60 %, la connexion se coupe. La mascotte paraît perplexe à côté du message et du bouton de reprise. Elle sourit une fois le fichier envoyé.

![Envoi · Aider à réessayer](docs/examples/upload.webp)

`work` → `puzzle` → `work` → `happy`

> **Demande à essayer** · Joue Working en boucle. En cas d’échec, conserve le fichier et propose de réessayer. Lance Happy après confirmation du serveur.

<details>
<summary>Exemple de code · Web SDK</summary>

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

### Anglais · Donner un indice

Avec « stone », le personnage penche la tête et donne un indice. Avec « sprout », il sourit et affiche la phrase complète.

![Anglais · Donner un indice](docs/examples/quiz.webp)

`idle` → `curious` → `happy`

> **Demande à essayer** · Donne un indice à la première erreur et une explication à la seconde. Souris en cas de réussite.

<details>
<summary>Exemple de code · Web SDK</summary>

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

### Autocollants · Quatre réactions pour votre équipe

Gardez la forme et la couleur. Sélectionnez chaque geste dans **Export → GIF**. Cliquez pour enregistrer le GIF de 320 × 320.

| Compris | Je gère | Terminé | Pas compris |
| :---: | :---: | :---: | :---: |
| [![Compris](docs/examples/nod.gif)](docs/examples/nod.gif) | [![Je gère](docs/examples/wink.gif)](docs/examples/wink.gif) | [![Terminé](docs/examples/happy.gif)](docs/examples/happy.gif) | [![Pas compris](docs/examples/puzzle.gif)](docs/examples/puzzle.gif) |
| Nod | Wink | Happy | Confused |

## Premiers pas

Il vous faut [Node.js 22+](https://nodejs.org/), un navigateur récent et un agent IA capable d’exécuter des commandes locales.

**1. Installez la compétence depuis le dossier du projet**

```bash
npx skills add javaon0120/bot-avatar-lab
```

Dans le terminal, choisissez **Project** ou **Global**. **Universal** inclut Codex, Cursor, OpenCode et Gemini CLI. Sélectionnez les autres agents comme Claude Code avec la barre d’espace et confirmez avec Entrée.

[Télécharger v1.9.0](https://github.com/javaon0120/bot-avatar-lab/releases/tag/v1.9.0) · [OpenCode ZIP](https://github.com/javaon0120/bot-avatar-lab/releases/download/v1.9.0/Bot-Avatar-Lab-v1.9.0.zip) · [Plugin ZIP](https://github.com/javaon0120/bot-avatar-lab/releases/download/v1.9.0/avatar-animator-plugin-v1.9.0.zip)

**2. Ouvrez la zone de dessin dans une nouvelle session du même projet**

> Ouvre Bot Avatar Lab et montre-moi la zone de dessin.

Si le navigateur ne s’ouvre pas, suivez l’URL locale fournie par l’agent.

**3. Créez votre premier geste dans cette session**

> Fais lever les yeux à la goutte orange, puis fais-la cligner des yeux deux fois et faire un petit bond de joie. Enregistre le geste sous le nom Hello et joue-le en boucle.

## Documentation

[Référence en anglais](skills/avatar-animator/SKILL.md) · [Guide en chinois](skills/avatar-animator/README.md) · [skills.sh](https://skills.sh/javaon0120/bot-avatar-lab/avatar-animator) · [Signaler un problème](https://github.com/javaon0120/bot-avatar-lab/issues)

<details>
<summary>Clients compatibles et configuration locale</summary>

L’agent doit charger la compétence et exécuter Node.js sur la même machine que le navigateur. Avec le serveur MCP `persona`, il peut appeler les outils directement. L’extension OpenCode ajoute `/avatar`. Créez un projet ou changez de projet en haut à gauche. Vos modifications sont automatiquement enregistrées sur cet ordinateur. Les réglages et aperçus demandés par l’agent peuvent figurer dans la conversation.

</details>

<details>
<summary>Formats d’export et compatibilité</summary>

| Besoin | Option dans Export |
| --- | --- |
| Image fixe | **PNG** pour l’image actuelle avec transparence ou **SVG** pour les tracés modifiables de la pose actuelle. |
| Animation | **GIF** en boucle et **MP4** sur fond blanc. **WebM** conserve la transparence. |
| Application | Avec **Web SDK** ou **React**, ouvrez `index.html` hors ligne puis associez les états à `idle`, `think` et `nod`. |
| Sauvegarde | **JSON** conserve les réglages et les mouvements personnalisés. |

L’export vidéo dépend des encodeurs disponibles dans votre navigateur.

</details>

<details>
<summary>Puis-je essayer le studio sans IA ?</summary>

```bash
git clone https://github.com/javaon0120/bot-avatar-lab.git
cd bot-avatar-lab
node skills/avatar-animator/persona-mcp/server.mjs --ensure
```

Ouvrez l’URL affichée et choisissez **Thinking** sous la zone de dessin.

</details>

<details>
<summary>Quel type de SVG choisir ?</summary>

Privilégiez une silhouette unique sur fond transparent avec de la place au centre pour les yeux, comme dans [sprout.svg](docs/assets/guide/sprout.svg).

</details>

**Licence** — Le dépôt ne précise pas encore de licence pour l’ensemble du projet. Consultez les [mentions relatives aux composants tiers](skills/avatar-animator/persona-mcp/THIRD-PARTY.txt) pour les dépendances.
