<p align="center"><img src="docs/assets/logo.png" width="64" height="64" alt=""></p>

<h1 align="center">Bot Avatar Lab</h1>

<p align="center">
  <strong>自分だけのボットアバターを作ろう。</strong>
</p>

<p align="center"><sub><a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <strong>日本語</strong> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a></sub></p>

<p align="center">
  <a href="#はじめに">はじめに</a> ·
  <a href="#主な機能">主な機能</a> ·
  <a href="#活用例">活用例</a> ·
  <a href="#ドキュメント">ドキュメント</a>
</p>

![紫の四角がウインクし、緑の芽が跳ね、オレンジのしずくが首をかしげる。](docs/assets/guide/hello.webp)

## プロジェクト概要

Bot Avatar Lab は、デザイナーや開発者が SVG から動くキャラクターを作れる AI エージェント用のスキルです。自分の SVG や標準の図形を使い、視線の向きやうなずくタイミング、間の長さを言葉で伝え、ブラウザで確認しながら調整できます。

画像や動画として書き出すほか、React や Web SDK でアプリに組み込めます。例えば、音声アシスタントが聞くとき、考えるとき、話すときで表情を切り替えられます。

![Bot Avatar Lab のデモ](docs/examples/bot-avatar-lab.webp)

## 主な機能

### 好きな形と色を選ぶ

ツールバーの4種類の形から選ぶか、自分の SVG を読み込みます。色を選んだら、キャラクターをドラッグして角度を変えてみましょう。

![オレンジのしずく、紫の四角、黄色の三角、青い丸。](docs/assets/guide/shapes.png)

芽を試すには [sprout.svg](docs/assets/guide/sprout.svg) を保存し、**+** から開きます。色を `#25BD88` に設定し、**Happy** を再生してください。

![芽の輪郭に目が付き、笑顔になるまで。](docs/assets/guide/import.png)

### ワンクリックで個性が伝わる、17種類の動きと表情

首をかしげて耳を傾けたり、いたずらっぽくウインクしたり、喜んで跳ねたり。視線と表情、体の動きを組み合わせたプリセットを選ぶだけで、SVG キャラクターが動き出します。

![Listening, Thinking, Speaking](docs/assets/guide/presets-listen-think-talk.webp)

![Idle, Working, Look Around](docs/assets/guide/presets-idle-work-look.webp)

![Blink, Wink, Nod](docs/assets/guide/presets-blink-wink-nod.webp)

![Curious, Skeptical, Confused](docs/assets/guide/presets-curious-doubt-puzzle.webp)

![Bounce, Spin, Happy](docs/assets/guide/presets-jump-spin-happy.webp)

![Shake Head, Surprised](docs/assets/guide/presets-shake-surprise.webp)

### 欲しい動きがない？ AI で作ってみよう。

左のチャットに動きを書くと、右のキャンバスで確認できます。「左を向く時間を0.5秒延ばして」と続けて、しぐさの違いを見てみましょう。

![OpenCode のチャットとキャンバスのイメージ — 視線を左に移してから顔を向けて。正面に戻って軽くうなずいて。 左を向く時間を0.5秒延ばして。](docs/assets/guide/agent-ja.webp)

<p align="center"><sub>OpenCode のチャットとキャンバスのイメージ</sub></p>

<details>
<summary>2つのプロンプトをコピーして試す</summary>

**01 · Quick glance**

> Quick glance という名前で2秒のループを作って。まず目だけ左に向け、次に顔を左に向けて。正面に戻って一度うなずいて。今のキャラクターで再生して。

**02 · Long glance**

> 2つ目は Long glance として保存して。左を向いたまま0.5秒長く待って。うなずく速さは変えず、最後の間を短くして。

同じ動きを再現するには、[Quick glance](docs/assets/guide/quick-glance.json) と [Long glance](docs/assets/guide/long-glance.json) のキーフレームをエージェントに渡し、それぞれ `save_motion` で保存するよう頼みます。

</details>

#### 対応する AI エージェント

- **[OpenCode](https://opencode.ai/docs/skills/)** — デスクトップ版で動作確認済み。専用プラグインの `/avatar` でキャンバスを開けます。
- **[Codex](https://developers.openai.com/codex/skills/) · [Claude Code](https://code.claude.com/docs/en/skills) · [Cursor](https://cursor.com/docs/context/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/)** — スキルをインストールし、ローカルでの Node.js コマンド実行を許可してください。

### 書き出して使う

透過画像、ループするスタンプ、アプリに反応するキャラクター。下のファイル名からサンプルをダウンロードできます。

| 透過画像 | ループ動画 |
| :---: | :---: |
| <img src="docs/examples/sprout.png" width="240" alt="Sprout"> | <img src="docs/examples/bounce.gif" width="240" alt="Bounce"> |
| [PNG](docs/examples/sprout.png) · [SVG](docs/examples/sprout.svg) | [GIF](docs/examples/bounce.gif) |

#### 書き出したコード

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

展開後に `Avatar/index.html` を開くとオフラインで確認できます。React では `Avatar` フォルダごと `src` にコピーします。

## 活用例

### 音声メモ · 話すタイミングを伝える

金曜の会議をメモする間は聞き役に。送信後は考え、音声が流れ始めてから話し出します。

![音声メモ · 話すタイミングを伝える](docs/examples/voice.webp)

`listen` → `think` → `talk` → `idle`

> **プロンプト例** · 録音と再生のイベントに連動させて。テキスト受信後も考え続け、再生終了や中断で待機に戻して。

<details>
<summary>実装例 · React</summary>

```jsx
import Persona from './Avatar/Persona.jsx'

export function VoiceNote({ recording, pending, playing }) {
  const motion = recording ? 'listen' : playing ? 'talk' : pending ? 'think' : 'idle'
  return <Persona size={160} motion={motion} />
}
```

</details>

### アップロード · 再試行を案内する

60%で接続が切れると、困った顔と一緒に原因と再試行ボタンを表示。成功したら笑顔になります。

![アップロード · 再試行を案内する](docs/examples/upload.webp)

`work` → `puzzle` → `work` → `happy`

> **プロンプト例** · 送信中は Working。失敗時はファイルを保持して再試行を促し、サーバーが成功を返したら Happy を再生して。

<details>
<summary>実装例 · Web SDK</summary>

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

### 英語学習 · 正解の前にヒントを出す

stone を選ぶと首をかしげてヒントを出します。sprout を選ぶと笑顔になり、例文が完成します。

![英語学習 · 正解の前にヒントを出す](docs/examples/quiz.webp)

`idle` → `curious` → `happy`

> **プロンプト例** · 最初の間違いではヒントだけ、2回目は解説を表示して。正解したら笑顔にして。

<details>
<summary>実装例 · Web SDK</summary>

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

### スタンプ · 仕事で使える4つの返事

色と形をそろえて **Export → GIF** で各動作を選びます。スタンプをクリックして 320 × 320 の GIF を保存できます。

| 了解 | 任せて | 完了 | どういうこと？ |
| :---: | :---: | :---: | :---: |
| [![了解](docs/examples/nod.gif)](docs/examples/nod.gif) | [![任せて](docs/examples/wink.gif)](docs/examples/wink.gif) | [![完了](docs/examples/happy.gif)](docs/examples/happy.gif) | [![どういうこと？](docs/examples/puzzle.gif)](docs/examples/puzzle.gif) |
| Nod | Wink | Happy | Confused |

## はじめに

[Node.js 22+](https://nodejs.org/)、最新のブラウザ、ローカルコマンドを実行できる AI エージェントが必要です。

**1. プロジェクトのディレクトリでスキルをインストール**

```bash
npx skills add javaon0120/bot-avatar-lab
```

ターミナルで **Project**（現在のプロジェクト）または **Global**（全体）を選びます。**Universal** には Codex、Cursor、OpenCode、Gemini CLI が含まれます。Claude Code などはスペースキーで選択し、Enter で確定します。

[ダウンロード v1.9.0](https://github.com/javaon0120/bot-avatar-lab/releases/tag/v1.9.0) · [OpenCode ZIP](https://github.com/javaon0120/bot-avatar-lab/releases/download/v1.9.0/Bot-Avatar-Lab-v1.9.0.zip) · [Plugin ZIP](https://github.com/javaon0120/bot-avatar-lab/releases/download/v1.9.0/avatar-animator-plugin-v1.9.0.zip)

**2. 同じプロジェクトで新しい会話を始め、キャンバスを開く**

> Bot Avatar Lab を開いてキャンバスを見せて。

ブラウザが自動で開かない場合は、エージェントが返したローカル URL を開いてください。

**3. 同じ会話で最初のしぐさを作る**

> オレンジのしずくに上を向かせて、2回まばたきしてから、うれしそうに軽く跳ねさせて。Hello という名前で保存し、ループ再生して。

## ドキュメント

[スキル仕様（英語）](skills/avatar-animator/SKILL.md) · [操作ガイド（中国語）](skills/avatar-animator/README.md) · [skills.sh](https://skills.sh/javaon0120/bot-avatar-lab/avatar-animator) · [問題を報告](https://github.com/javaon0120/bot-avatar-lab/issues)

<details>
<summary>対応クライアントとローカル設定</summary>

ブラウザと同じ端末でスキルを読み込み、Node.js コマンドを実行できるエージェントを使います。`persona` MCP サーバーに接続すればツールを直接呼び出せます。OpenCode の専用プラグインでは `/avatar` も使えます。左上のメニューでプロジェクトを作成・切り替えできます。変更は端末に自動保存されます。エージェントが取得した設定やプレビューは会話に含まれる場合があります。

</details>

<details>
<summary>書き出し形式とブラウザの対応状況</summary>

| 用途 | Export での選択 |
| --- | --- |
| 静止画 | 透過した現在のフレームは **PNG**、現在のポーズの編集可能なパスは **SVG**。 |
| 動画 | ループ用の **GIF** と動画用の **MP4** は白背景。**WebM** は透過に対応。 |
| アプリ連携 | **Web SDK** または **React** の `index.html` でオフライン確認後、状態を `idle`、`think`、`nod` などに割り当てます。 |
| バックアップ | **JSON** に設定と独自モーションを保存します。 |

動画の書き出しはブラウザで利用できるエンコーダーに依存します。

</details>

<details>
<summary>AI なしでも試せますか？</summary>

```bash
git clone https://github.com/javaon0120/bot-avatar-lab.git
cd bot-avatar-lab
node skills/avatar-animator/persona-mcp/server.mjs --ensure
```

表示された URL を開き、キャンバス下の **Thinking** を選びます。

</details>

<details>
<summary>どんな SVG が適していますか？</summary>

背景が透明なひとつのシルエットを使い、中央に目を置く余白を残します。[sprout.svg](docs/assets/guide/sprout.svg) を参考にしてください。

</details>

**ライセンス** — 現在、リポジトリ全体のライセンスは明示されていません。依存関係については[第三者のライセンス表記](skills/avatar-animator/persona-mcp/THIRD-PARTY.txt)をご覧ください。
