<p align="center"><img src="docs/assets/logo.png" width="64" height="64" alt=""></p>

<h1 align="center">Bot Avatar Lab</h1>

<p align="center">
  <strong>建立專屬的機器人頭像。</strong>
</p>

<p align="center"><sub><a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <strong>繁體中文</strong> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a></sub></p>

<p align="center">
  <a href="#快速開始">快速開始</a> ·
  <a href="#核心功能">核心功能</a> ·
  <a href="#應用情境">應用情境</a> ·
  <a href="#文件">文件</a>
</p>

![紫色方塊眨眼，綠色芽苗跳起，橙色水滴歪頭。](docs/assets/guide/hello.webp)

## 專案介紹

Bot Avatar Lab 是為設計師和開發者打造的 AI 動畫創作技能。匯入 SVG 或選擇內建造型，就能在瀏覽器中設計角色的表情與動作。直接告訴 AI 角色要看向哪裡、何時點頭、停頓多久，邊預覽邊調整。

完成後可以匯出圖片或影片，也能透過 React 或 Web SDK 整合到產品中。例如，讓語音助理在聆聽、思考與回答時展現不同的神情。

![Bot Avatar Lab 功能展示](docs/examples/bot-avatar-lab.webp)

## 核心功能

### 設計角色造型

從工具列的四種造型中選一個，或匯入自己的 SVG。選好顏色，拖曳角色就能從不同角度觀察它。

![橙色水滴、紫色方塊、黃色三角形和藍色圓形。](docs/assets/guide/shapes.png)

想試試這株芽苗？儲存 [sprout.svg](docs/assets/guide/sprout.svg)，點選 **+** 開啟檔案，將顏色設為 `#25BD88`，再播放 **Happy**。

![芽苗從 SVG 輪廓變成有眼睛的角色，最後笑彎了眼。](docs/assets/guide/import.png)

### 17 種動作與表情預設，一鍵賦予角色個性

歪頭聆聽、俏皮地眨眼，或是開心地跳起來。每個預設都搭配好眼神、表情與肢體動作，選一個就能讓你的 SVG 角色演起來。

![Listening, Thinking, Speaking](docs/assets/guide/presets-listen-think-talk.webp)

![Idle, Working, Look Around](docs/assets/guide/presets-idle-work-look.webp)

![Blink, Wink, Nod](docs/assets/guide/presets-blink-wink-nod.webp)

![Curious, Skeptical, Confused](docs/assets/guide/presets-curious-doubt-puzzle.webp)

![Bounce, Spin, Happy](docs/assets/guide/presets-jump-spin-happy.webp)

![Shake Head, Surprised](docs/assets/guide/presets-shake-surprise.webp)

### 找不到想要的動作？用 AI 自己創作。

在左側對話中描述動作，右側畫布就能預覽效果。想讓角色多看一眼？接著說「轉頭後多停半秒」，看看反應有什麼不同。

![OpenCode 對話與畫布示意 — 先向左看，再轉頭。回到正面，輕輕點一下頭。 轉頭後多停半秒，再點頭。](docs/assets/guide/agent-zh-TW.webp)

<p align="center"><sub>OpenCode 對話與畫布示意</sub></p>

<details>
<summary>複製兩輪提示詞，試試相同的動作</summary>

**01 · Quick glance**

> 建立一個名為 Quick glance 的兩秒循環動作。先向左看，再把頭轉過去。回到正面，點一下頭。在目前的角色上播放。

**02 · Long glance**

> 把第二版儲存為 Long glance。轉頭後多停半秒，保持點頭速度不變，縮短結尾的停頓。

要重現圖中的動作，把 [Quick glance](docs/assets/guide/quick-glance.json) 和 [Long glance](docs/assets/guide/long-glance.json) 的關鍵影格交給 AI，讓它分別呼叫 `save_motion` 儲存。

</details>

#### 支援哪些 AI 助理？

- **[OpenCode](https://opencode.ai/docs/skills/)** — 桌面版已實測，安裝外掛後可用 `/avatar` 開啟畫布。
- **[Codex](https://developers.openai.com/codex/skills/) · [Claude Code](https://code.claude.com/docs/en/skills) · [Cursor](https://cursor.com/docs/context/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/)** — 可透過 Skill 整合，需允許執行本機 Node.js 指令。

### 匯出與整合

同一個角色，三種用法。儲存透明圖片、製作循環貼圖，或讓角色隨應用程式狀態切換動作。點選檔名下載範例。

| 透明圖片 | 循環動畫 |
| :---: | :---: |
| <img src="docs/examples/sprout.png" width="240" alt="Sprout"> | <img src="docs/examples/bounce.gif" width="240" alt="Bounce"> |
| [PNG](docs/examples/sprout.png) · [SVG](docs/examples/sprout.svg) | [GIF](docs/examples/bounce.gif) |

#### 匯出的程式碼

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

解壓縮後開啟 `Avatar/index.html` 即可離線預覽。React 專案可將整個 `Avatar` 資料夾複製到 `src`。

## 應用情境

### 語音筆記 · 讓使用者知道何時可以開口

使用者說「記下週五下午三點的會議」時，角色側耳傾聽。送出錄音後開始思考，等音訊播放才回答。

![語音筆記 · 讓使用者知道何時可以開口](docs/examples/voice.webp)

`listen` → `think` → `talk` → `idle`

> **試著對 AI 說** · 連結錄音和播放事件。收到文字時繼續思考，播報結束或中斷時回到待機。

<details>
<summary>查看整合範例 · React</summary>

```jsx
import Persona from './Avatar/Persona.jsx'

export function VoiceNote({ recording, pending, playing }) {
  const motion = recording ? 'listen' : playing ? 'talk' : pending ? 'think' : 'idle'
  return <Persona size={160} motion={motion} />
}
```

</details>

### 檔案上傳 · 失敗後輕鬆重試

上傳到 60% 時網路中斷，角色露出困惑的表情。畫面顯示錯誤原因和重試按鈕，成功後角色才笑起來。

![檔案上傳 · 失敗後輕鬆重試](docs/examples/upload.webp)

`work` → `puzzle` → `work` → `happy`

> **試著對 AI 說** · 上傳時循環播放 Working，失敗時保留檔案並提供重試，伺服器確認成功才播放 Happy。

<details>
<summary>查看整合範例 · Web SDK</summary>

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

### 英文練習 · 先給提示，再給答案

選了 stone，角色歪頭給線索。改選 sprout，它就微笑並顯示完整例句。

![英文練習 · 先給提示，再給答案](docs/examples/quiz.webp)

`idle` → `curious` → `happy`

> **試著對 AI 說** · 第一次答錯時先提示，第二次答錯再顯示解析。答對時讓角色微笑。

<details>
<summary>查看整合範例 · Web SDK</summary>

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

### 品牌貼圖 · 團隊常用的四句話

保留造型與配色，在 **Export → GIF** 依序選擇動作。點選貼圖可開啟並儲存 320 × 320 的循環 GIF。

| 收到 | 交給我 | 搞定 | 看不懂 |
| :---: | :---: | :---: | :---: |
| [![收到](docs/examples/nod.gif)](docs/examples/nod.gif) | [![交給我](docs/examples/wink.gif)](docs/examples/wink.gif) | [![搞定](docs/examples/happy.gif)](docs/examples/happy.gif) | [![看不懂](docs/examples/puzzle.gif)](docs/examples/puzzle.gif) |
| Nod | Wink | Happy | Confused |

## 快速開始

需要 [Node.js 22+](https://nodejs.org/)、現代瀏覽器和能執行本機指令的 AI 助理。

**1. 在專案目錄下安裝技能**

```bash
npx skills add javaon0120/bot-avatar-lab
```

在終端機依提示選擇 **Project**（目前專案）或 **Global**（全域）。**Universal** 已包含 Codex、Cursor、OpenCode 和 Gemini CLI。按空白鍵勾選 Claude Code 等其他工具，再按 Enter 確認。

[下載 v1.9.0](https://github.com/javaon0120/bot-avatar-lab/releases/tag/v1.9.0) · [OpenCode ZIP](https://github.com/javaon0120/bot-avatar-lab/releases/download/v1.9.0/Bot-Avatar-Lab-v1.9.0.zip) · [Plugin ZIP](https://github.com/javaon0120/bot-avatar-lab/releases/download/v1.9.0/avatar-animator-plugin-v1.9.0.zip)

**2. 在該專案中建立對話，開啟畫布**

> 開啟 Bot Avatar Lab，讓我看到畫布。

如果瀏覽器沒有自動開啟，請開啟 AI 提供的本機網址。

**3. 在同一對話裡創作第一個動作**

> 讓橙色水滴抬頭看，眨兩次眼，然後開心地輕輕跳一下。把動作儲存為 Hello，循環播放。

## 文件

[技能說明（英文）](skills/avatar-animator/SKILL.md) · [中文使用指南](skills/avatar-animator/README.md) · [skills.sh](https://skills.sh/javaon0120/bot-avatar-lab/avatar-animator) · [報告問題](https://github.com/javaon0120/bot-avatar-lab/issues)

<details>
<summary>相容的用戶端與本機設定</summary>

AI 助理需要能載入技能，並在瀏覽器所在的電腦上執行 Node.js 指令。連接 `persona` MCP 服務後可直接呼叫工具。OpenCode 的獨立外掛還提供 `/avatar` 指令。從左上角新增或切換專案，變更會自動儲存到本機。AI 請求的畫布設定和預覽可能會進入目前的對話。

</details>

<details>
<summary>匯出格式與瀏覽器支援</summary>

| 用途 | 在 Export 中選擇 |
| --- | --- |
| 靜態圖 | **PNG** 儲存透明背景的目前的影格，**SVG** 將目前姿勢匯出為可編輯路徑。 |
| 動畫 | **GIF** 循環播放，**MP4** 匯出影片，兩者均為白底。**WebM** 保留透明背景。 |
| 互動角色 | 選擇 **Web SDK** 或 **React**，開啟 `index.html` 離線預覽，再將應用程式狀態連結至 `idle`、`think`、`nod` 等動作。 |
| 專案備份 | **JSON** 儲存角色設定和自訂動作。 |

影片匯出取決於瀏覽器可用的編碼器。

</details>

<details>
<summary>可以不用 AI 試用嗎？</summary>

```bash
git clone https://github.com/javaon0120/bot-avatar-lab.git
cd bot-avatar-lab
node skills/avatar-animator/persona-mcp/server.mjs --ensure
```

開啟終端機顯示的網址，在畫布下方選擇 **Thinking**。

</details>

<details>
<summary>什麼樣的 SVG 效果最好？</summary>

使用透明背景的單一輪廓，在中心附近留出放眼睛的空間。可以參考 [sprout.svg](docs/assets/guide/sprout.svg)。

</details>

**授權條款** — 儲存庫目前未聲明適用於整個專案的授權條款。相依套件請參閱[第三方聲明](skills/avatar-animator/persona-mcp/THIRD-PARTY.txt)。
