<p align="center"><img src="skills/avatar-animator/persona-mcp/assets/drop.svg" width="64" height="64" alt=""></p>

<h1 align="center">Avatar Animator</h1>

<p align="center">
  <strong>Donnez vie à vos personnages SVG avec l’IA.</strong>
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

Avatar Animator est une compétence pour agents IA qui permet aux designers et aux développeurs d’animer un personnage à partir d’un SVG ou d’une forme prédéfinie. Décrivez la direction du regard, le moment où le personnage doit hocher la tête et la durée des pauses. Ajustez le résultat dans le navigateur.

Exportez une image ou une vidéo, ou intégrez le personnage avec React ou le SDK web. Un assistant vocal peut ainsi changer d’expression selon qu’il écoute, réfléchit ou répond.

https://github.com/user-attachments/assets/efe16f76-83d3-45d9-9676-c7d6b15fa777

## Fonctionnalités

### Choisissez son apparence

Choisissez une des cinq formes de la barre d’outils ou importez votre SVG. Sélectionnez une couleur et faites glisser le personnage pour le voir sous différents angles.

![Goutte orange, carré violet, triangle jaune, cercle bleu et octogone rose.](docs/assets/guide/shapes.png)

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

Exportez une boucle pour une maquette ou intégrez le personnage avec **React** ou le **Web SDK**. Les deux options incluent un aperçu hors ligne et un lecteur indépendant du studio.

<p align="center"><img src="docs/assets/guide/export.png" width="740" alt="Export d’un PNG transparent de 1024 × 1024 pixels."></p>

## Cas pratiques

**Montrez quand l’assistant vocal écoute.** Reliez le lecteur aux états de la conversation. Utilisez `listen` quand le micro est ouvert, `think` quand la personne finit de parler, `talk` pendant la réponse et `idle` à la fin.

| Contexte | Exemple |
| --- | --- |
| Site interactif | La mascotte se montre à l’ouverture de l’aide et hoche la tête à l’envoi d’une question. |
| Suivi des actions | Lancez **Working** pendant l’envoi, **Happy** en cas de succès et **Confused** pour inviter à réessayer. |
| Réseaux sociaux | Exportez un clin d’œil en GIF animé ou ajoutez un court MP4 à une annonce. |

## Premiers pas

Il vous faut [Node.js 22+](https://nodejs.org/), un navigateur récent et un agent IA capable d’exécuter des commandes locales.

**1. Installez la compétence depuis le dossier du projet**

```bash
npx skills add javaon0120/avatar-animator-skill --skill avatar-animator
```

**2. Ouvrez la zone de dessin dans une nouvelle session du même projet**

> Ouvre Avatar Animator et montre-moi la zone de dessin.

Si le navigateur ne s’ouvre pas, suivez l’URL locale fournie par l’agent.

**3. Créez votre premier geste dans cette session**

> Fais lever les yeux à la goutte orange, puis fais-la cligner des yeux deux fois et faire un petit bond de joie. Enregistre le geste sous le nom Hello et joue-le en boucle.

## Documentation

[Référence en anglais](skills/avatar-animator/SKILL.md) · [Guide en chinois](skills/avatar-animator/README.md) · [skills.sh](https://skills.sh/javaon0120/avatar-animator-skill/avatar-animator) · [Signaler un problème](https://github.com/javaon0120/avatar-animator-skill/issues)

<details>
<summary>Clients compatibles et configuration locale</summary>

L’agent doit charger la compétence et exécuter Node.js sur la même machine que le navigateur. Avec le serveur MCP `persona`, il peut appeler les outils directement. L’extension OpenCode ajoute `/avatar`. Le navigateur conserve les brouillons. Les réglages et aperçus demandés par l’agent peuvent figurer dans la conversation.

</details>

<details>
<summary>Formats d’export et compatibilité</summary>

| Besoin | Option dans Export |
| --- | --- |
| Image fixe | **PNG** pour l’image actuelle avec transparence ou **SVG** pour le contour d’origine. |
| Animation | **GIF** en boucle et **MP4** sur fond blanc. **WebM** conserve la transparence. |
| Application | Avec **Web SDK** ou **React**, ouvrez `index.html` hors ligne puis associez les états à `idle`, `think` et `nod`. |
| Sauvegarde | **JSON** conserve les réglages et les mouvements personnalisés. |

L’export vidéo dépend des encodeurs disponibles dans votre navigateur.

</details>

<details>
<summary>Puis-je essayer le studio sans IA ?</summary>

```bash
git clone https://github.com/javaon0120/avatar-animator-skill.git
cd avatar-animator-skill
node skills/avatar-animator/persona-mcp/server.mjs --ensure
```

Ouvrez l’URL affichée et choisissez **Thinking** sous la zone de dessin.

</details>

<details>
<summary>Quel type de SVG choisir ?</summary>

Privilégiez une silhouette unique sur fond transparent avec de la place au centre pour les yeux, comme dans [sprout.svg](docs/assets/guide/sprout.svg).

</details>

**Licence** — Le dépôt ne précise pas encore de licence pour l’ensemble du projet. Consultez les [mentions relatives aux composants tiers](skills/avatar-animator/persona-mcp/THIRD-PARTY.txt) pour les dépendances.
