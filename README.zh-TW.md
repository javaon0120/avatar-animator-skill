<p align="center"><img src="skills/avatar-animator/persona-mcp/assets/drop.svg" width="64" height="64" alt=""></p>

<h1 align="center">Avatar Animator</h1>

<p align="center">
  <strong>用 AI 讓你的 SVG 角色動起來。</strong>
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

Avatar Animator 是為設計師和開發者打造的 AI 動畫創作技能。匯入 SVG 或選擇內建造型，就能在瀏覽器中設計角色的表情與動作。直接告訴 AI 角色要看向哪裡、何時點頭、停頓多久，邊預覽邊調整。

完成後可以匯出圖片或影片，也能透過 React 或 Web SDK 整合到產品中。例如，讓語音助理在聆聽、思考與回答時展現不同的神情。

https://github.com/user-attachments/assets/efe16f76-83d3-45d9-9676-c7d6b15fa777

## 核心功能

### 設計角色造型

從工具列的五種造型中選一個，或匯入自己的 SVG。選好顏色，拖曳角色就能從不同角度觀察它。

![橙色水滴、紫色方塊、黃色三角形、藍色圓形和粉色八邊形。](docs/assets/guide/shapes.png)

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

可以匯出循環動畫用於原型，也可以透過 **React** 或 **Web SDK** 整合至應用程式。兩種下載套件都包含離線預覽和可獨立執行的播放器。

<p align="center"><img src="docs/assets/guide/export.png" width="740" alt="匯出面板選中了 1024 × 1024 的透明 PNG。"></p>

## 應用情境

**讓人看出語音助理正在聽。** 將應用程式的對話狀態連結至播放器。麥克風開啟時播放 `listen`，使用者說完後切換到 `think`，播報回覆時播放 `talk`，結束後回到 `idle`。

| 場景 | 試試這樣做 |
| --- | --- |
| 互動網站 | 開啟幫助面板時讓角色探頭，提交問題後點頭。 |
| 操作回饋 | 上傳時播放 **Working**，成功後播放 **Happy**，需要重試時配上 **Confused**。 |
| 貼圖和社群媒體 | 將眨眼匯出為循環 GIF，或在產品公告裡加入一段 MP4。 |

## 快速開始

需要 [Node.js 22+](https://nodejs.org/)、現代瀏覽器和能執行本機指令的 AI 助理。

**1. 在專案目錄下安裝技能**

```bash
npx skills add javaon0120/avatar-animator-skill --skill avatar-animator
```

**2. 在該專案中建立對話，開啟畫布**

> 開啟 Avatar Animator，讓我看到畫布。

如果瀏覽器沒有自動開啟，請開啟 AI 提供的本機網址。

**3. 在同一對話裡創作第一個動作**

> 讓橙色水滴抬頭看，眨兩次眼，然後開心地輕輕跳一下。把動作儲存為 Hello，循環播放。

## 文件

[技能說明（英文）](skills/avatar-animator/SKILL.md) · [中文使用指南](skills/avatar-animator/README.md) · [skills.sh](https://skills.sh/javaon0120/avatar-animator-skill/avatar-animator) · [報告問題](https://github.com/javaon0120/avatar-animator-skill/issues)

<details>
<summary>相容的用戶端與本機設定</summary>

AI 助理需要能載入技能，並在瀏覽器所在的電腦上執行 Node.js 指令。連接 `persona` MCP 服務後可直接呼叫工具。OpenCode 的獨立外掛還提供 `/avatar` 指令。草稿儲存在瀏覽器裡，AI 請求的畫布設定和預覽可能會進入目前的對話。

</details>

<details>
<summary>匯出格式與瀏覽器支援</summary>

| 用途 | 在 Export 中選擇 |
| --- | --- |
| 靜態圖 | **PNG** 儲存透明背景的目前的影格，**SVG** 保留原始輪廓。 |
| 動畫 | **GIF** 循環播放，**MP4** 匯出影片，兩者均為白底。**WebM** 保留透明背景。 |
| 互動角色 | 選擇 **Web SDK** 或 **React**，開啟 `index.html` 離線預覽，再將應用程式狀態連結至 `idle`、`think`、`nod` 等動作。 |
| 專案備份 | **JSON** 儲存角色設定和自訂動作。 |

影片匯出取決於瀏覽器可用的編碼器。

</details>

<details>
<summary>可以不用 AI 試用嗎？</summary>

```bash
git clone https://github.com/javaon0120/avatar-animator-skill.git
cd avatar-animator-skill
node skills/avatar-animator/persona-mcp/server.mjs --ensure
```

開啟終端機顯示的網址，在畫布下方選擇 **Thinking**。

</details>

<details>
<summary>什麼樣的 SVG 效果最好？</summary>

使用透明背景的單一輪廓，在中心附近留出放眼睛的空間。可以參考 [sprout.svg](docs/assets/guide/sprout.svg)。

</details>

**授權條款** — 儲存庫目前未聲明適用於整個專案的授權條款。相依套件請參閱[第三方聲明](skills/avatar-animator/persona-mcp/THIRD-PARTY.txt)。
