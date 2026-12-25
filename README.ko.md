<p align="center"><img src="docs/assets/logo.png" width="64" height="64" alt=""></p>

<h1 align="center">Bot Avatar Lab</h1>

<p align="center">
  <strong>나만의 봇 아바타를 만들어 보세요.</strong>
</p>

<p align="center"><sub><a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <strong>한국어</strong> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a></sub></p>

<p align="center">
  <a href="#시작하기">시작하기</a> ·
  <a href="#주요-기능">주요 기능</a> ·
  <a href="#활용-사례">활용 사례</a> ·
  <a href="#문서">문서</a>
</p>

![보라색 사각형이 윙크하고 초록 새싹이 뛰고 주황 물방울이 고개를 기울입니다.](docs/assets/guide/hello.webp)

## 프로젝트 소개

Bot Avatar Lab은 디자이너와 개발자가 SVG로 움직이는 캐릭터를 만들 수 있는 AI 에이전트 스킬입니다. SVG를 불러오거나 기본 도형을 고른 뒤 시선의 방향, 끄덕이는 시점, 멈추는 시간을 말로 설명하고 브라우저에서 확인하며 조정하세요.

이미지나 영상으로 내보내거나 React 또는 Web SDK로 앱에 연결할 수 있습니다. 예를 들어 음성 도우미가 듣고 생각하고 답할 때마다 다른 표정을 보여 줄 수 있습니다.

![Bot Avatar Lab 기능 시연](docs/examples/bot-avatar-lab.webp)

## 주요 기능

### 모양과 색상 고르기

도구 모음의 네 가지 모양 중 하나를 고르거나 SVG를 불러오세요. 색상을 선택하고 캐릭터를 드래그하면 여러 각도에서 볼 수 있습니다.

![주황 물방울, 보라 사각형, 노란 삼각형, 파란 원.](docs/assets/guide/shapes.png)

[sprout.svg](docs/assets/guide/sprout.svg) 를 저장한 뒤 **+** 를 눌러 파일을 여세요. 색상을 `#25BD88` 로 설정하고 **Happy** 를 재생하세요.

![새싹 윤곽에 눈이 생기고 웃는 모습으로 변합니다.](docs/assets/guide/import.png)

### 클릭 한 번으로 개성을 살리는 동작과 표정 프리셋 17가지

고개를 기울여 귀를 기울이고, 장난스럽게 윙크하고, 기뻐서 폴짝 뛰어오릅니다. 시선과 표정, 몸짓을 조합한 프리셋을 선택하면 SVG 캐릭터가 바로 움직입니다.

![Listening, Thinking, Speaking](docs/assets/guide/presets-listen-think-talk.webp)

![Idle, Working, Look Around](docs/assets/guide/presets-idle-work-look.webp)

![Blink, Wink, Nod](docs/assets/guide/presets-blink-wink-nod.webp)

![Curious, Skeptical, Confused](docs/assets/guide/presets-curious-doubt-puzzle.webp)

![Bounce, Spin, Happy](docs/assets/guide/presets-jump-spin-happy.webp)

![Shake Head, Surprised](docs/assets/guide/presets-shake-surprise.webp)

### 원하는 동작이 없나요? AI로 직접 만들어 보세요.

왼쪽 채팅에서 동작을 설명하고 오른쪽 캔버스에서 확인하세요. 왼쪽을 0.5초 더 보게 해 달라고 요청하면 느낌이 어떻게 달라질까요?

![OpenCode 채팅 및 캔버스 예시 — 눈부터 왼쪽을 보고 고개를 돌려 줘. 정면을 보고 살짝 끄덕여 줘. 왼쪽을 0.5초 더 바라봐 줘.](docs/assets/guide/agent-ko.webp)

<p align="center"><sub>OpenCode 채팅 및 캔버스 예시</sub></p>

<details>
<summary>프롬프트 두 개 복사해서 따라 하기</summary>

**01 · Quick glance**

> Quick glance라는 이름으로 2초짜리 반복 동작을 만들어 줘. 눈으로 먼저 왼쪽을 보고 고개를 돌린 다음 정면으로 돌아와 한 번 끄덕여 줘. 지금 캐릭터에 적용해서 재생해 줘.

**02 · Long glance**

> 두 번째 버전은 Long glance로 저장해 줘. 왼쪽을 보는 시간을 0.5초 늘려 줘. 끄덕이는 속도는 유지하고 마지막에 쉬는 시간을 줄여 줘.

예시를 그대로 재현하려면 [Quick glance](docs/assets/guide/quick-glance.json) 와 [Long glance](docs/assets/guide/long-glance.json) 의 키프레임을 에이전트에 전달하고 각각 `save_motion` 으로 저장해 달라고 하세요.

</details>

#### 지원하는 AI 에이전트

- **[OpenCode](https://opencode.ai/docs/skills/)** — 데스크톱 버전에서 검증했습니다. 별도 플러그인을 설치하면 `/avatar` 로 캔버스를 열 수 있습니다.
- **[Codex](https://developers.openai.com/codex/skills/) · [Claude Code](https://code.claude.com/docs/en/skills) · [Cursor](https://cursor.com/docs/context/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/)** — 스킬을 설치하고 로컬 Node.js 명령 실행을 허용하세요.

### 내보내기

투명 이미지, 반복 스티커, 앱 상태에 반응하는 캐릭터를 만들 수 있습니다. 아래 파일명을 눌러 예제를 받으세요.

| 투명 이미지 | 반복 애니메이션 |
| :---: | :---: |
| <img src="docs/examples/sprout.png" width="240" alt="Sprout"> | <img src="docs/examples/bounce.gif" width="240" alt="Bounce"> |
| [PNG](docs/examples/sprout.png) · [SVG](docs/examples/sprout.svg) | [GIF](docs/examples/bounce.gif) |

#### 내보낸 코드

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

압축을 풀고 `Avatar/index.html` 을 열면 오프라인으로 볼 수 있습니다. React에서는 `Avatar` 폴더를 `src` 에 복사하세요.

## 활용 사례

### 음성 메모 · 말할 차례 알려 주기

금요일 회의를 기록하는 동안 귀를 기울이고 전송 후 생각합니다. 음성 재생이 시작돼야 말합니다.

![음성 메모 · 말할 차례 알려 주기](docs/examples/voice.webp)

`listen` → `think` → `talk` → `idle`

> **프롬프트 예시** · 녹음 및 재생 이벤트에 연결해 줘. 텍스트만 받으면 계속 생각하고 재생이 끝나거나 중단되면 대기해 줘.

<details>
<summary>연동 예제 · React</summary>

```jsx
import Persona from './Avatar/Persona.jsx'

export function VoiceNote({ recording, pending, playing }) {
  const motion = recording ? 'listen' : playing ? 'talk' : pending ? 'think' : 'idle'
  return <Persona size={160} motion={motion} />
}
```

</details>

### 파일 전송 · 다시 시도하기

60%에서 연결이 끊기면 당황한 표정과 오류 이유, 재시도 버튼을 보여 줍니다. 성공하면 웃습니다.

![파일 전송 · 다시 시도하기](docs/examples/upload.webp)

`work` → `puzzle` → `work` → `happy`

> **프롬프트 예시** · 전송 중에는 Working을 반복하고 실패하면 파일을 유지해 줘. 재시도 후 서버가 성공을 확인하면 Happy를 재생해 줘.

<details>
<summary>연동 예제 · Web SDK</summary>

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

### 영어 연습 · 답보다 힌트 먼저

stone을 선택하면 고개를 기울이며 힌트를 줍니다. sprout을 고르면 웃으며 완성된 문장을 보여 줍니다.

![영어 연습 · 답보다 힌트 먼저](docs/examples/quiz.webp)

`idle` → `curious` → `happy`

> **프롬프트 예시** · 처음 틀리면 힌트만 주고 두 번째는 해설을 보여 줘. 정답이면 웃어 줘.

<details>
<summary>연동 예제 · Web SDK</summary>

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

### 스티커 · 자주 쓰는 네 가지 반응

모양과 색상을 유지하고 **Export → GIF** 에서 동작을 선택하세요. 스티커를 클릭해 320 × 320 GIF를 저장하세요.

| 알겠어요 | 맡겨 줘요 | 완료 | 무슨 뜻이죠? |
| :---: | :---: | :---: | :---: |
| [![알겠어요](docs/examples/nod.gif)](docs/examples/nod.gif) | [![맡겨 줘요](docs/examples/wink.gif)](docs/examples/wink.gif) | [![완료](docs/examples/happy.gif)](docs/examples/happy.gif) | [![무슨 뜻이죠?](docs/examples/puzzle.gif)](docs/examples/puzzle.gif) |
| Nod | Wink | Happy | Confused |

## 시작하기

[Node.js 22+](https://nodejs.org/) 버전, 최신 브라우저, 로컬 명령을 실행할 수 있는 AI 에이전트가 필요합니다.

**1. 프로젝트 폴더에서 스킬 설치하기**

```bash
npx skills add javaon0120/bot-avatar-lab
```

터미널에서 **Project**(현재 프로젝트) 또는 **Global**(전역)을 선택하세요. **Universal**에는 Codex, Cursor, OpenCode, Gemini CLI가 포함됩니다. Claude Code 등은 스페이스바로 선택하고 Enter로 확인하세요.

[다운로드 v1.9.0](https://github.com/javaon0120/bot-avatar-lab/releases/tag/v1.9.0) · [OpenCode ZIP](https://github.com/javaon0120/bot-avatar-lab/releases/download/v1.9.0/Bot-Avatar-Lab-v1.9.0.zip) · [Plugin ZIP](https://github.com/javaon0120/bot-avatar-lab/releases/download/v1.9.0/avatar-animator-plugin-v1.9.0.zip)

**2. 같은 프로젝트에서 새 대화를 열고 캔버스 실행하기**

> Bot Avatar Lab을 열고 캔버스를 보여 줘.

브라우저가 자동으로 열리지 않으면 에이전트가 알려 준 로컬 URL을 여세요.

**3. 같은 대화에서 첫 동작 만들기**

> 주황 물방울이 위를 보고 두 번 깜빡인 다음 신나게 살짝 뛰도록 해 줘. Hello로 저장하고 반복 재생해 줘.

## 문서

[스킬 설명서(영어)](skills/avatar-animator/SKILL.md) · [사용 안내서(중국어)](skills/avatar-animator/README.md) · [skills.sh](https://skills.sh/javaon0120/bot-avatar-lab/avatar-animator) · [문제 신고](https://github.com/javaon0120/bot-avatar-lab/issues)

<details>
<summary>지원 클라이언트와 로컬 설정</summary>

브라우저와 같은 컴퓨터에서 스킬을 불러오고 Node.js 명령을 실행할 수 있어야 합니다. `persona` MCP 서버에 연결하면 도구를 직접 호출할 수 있습니다. OpenCode의 별도 플러그인은 `/avatar` 명령도 제공합니다. 왼쪽 위 메뉴에서 프로젝트를 만들거나 전환하세요. 변경 사항은 컴퓨터에 자동 저장됩니다. 에이전트가 요청한 설정과 미리 보기는 대화에 포함될 수 있습니다.

</details>

<details>
<summary>내보내기 형식과 브라우저 지원</summary>

| 용도 | Export에서 선택 |
| --- | --- |
| 이미지 | 투명한 현재 프레임은 **PNG**, 현재 자세의 편집 가능한 경로은 **SVG**. |
| 영상 | 반복 **GIF** 와 **MP4** 는 흰 배경이며 **WebM** 은 투명도를 유지합니다. |
| 앱 연동 | **Web SDK** 또는 **React** 의 `index.html` 을 오프라인으로 확인하고 앱 상태를 `idle`, `think`, `nod` 등에 연결하세요. |
| 백업 | **JSON** 으로 캐릭터 설정과 사용자 지정 동작을 저장하세요. |

영상 내보내기는 브라우저에서 지원하는 인코더에 따라 달라집니다.

</details>

<details>
<summary>AI 없이도 사용할 수 있나요?</summary>

```bash
git clone https://github.com/javaon0120/bot-avatar-lab.git
cd bot-avatar-lab
node skills/avatar-animator/persona-mcp/server.mjs --ensure
```

출력된 URL을 열고 캔버스 아래의 **Thinking** 을 선택하세요.

</details>

<details>
<summary>어떤 SVG가 적합한가요?</summary>

투명 배경에 하나의 윤곽을 사용하고 중앙에 눈을 넣을 공간을 남겨 두세요. [sprout.svg](docs/assets/guide/sprout.svg) 를 참고하세요.

</details>

**라이선스** — 현재 저장소 전체에 적용되는 라이선스는 명시되어 있지 않습니다. 의존성은 [서드 파티 고지 사항](skills/avatar-animator/persona-mcp/THIRD-PARTY.txt)을 확인하세요.
