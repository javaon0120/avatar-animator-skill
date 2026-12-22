<p align="center"><img src="skills/avatar-animator/persona-mcp/assets/drop.svg" width="64" height="64" alt=""></p>

<h1 align="center">Avatar Animator</h1>

<p align="center">
  <strong>Оживите SVG-персонажей с помощью ИИ.</strong>
</p>

<p align="center"><sub><a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português</a> · <strong>Русский</strong></sub></p>

<p align="center">
  <a href="#быстрый-старт">Быстрый старт</a> ·
  <a href="#возможности">Возможности</a> ·
  <a href="#сценарии-использования">Сценарии использования</a> ·
  <a href="#документация">Документация</a>
</p>

![Фиолетовый квадрат подмигивает, зелёный росток прыгает, оранжевая капля наклоняет голову.](docs/assets/guide/hello.webp)

## О проекте

Avatar Animator — навык для ИИ-агентов, с помощью которого дизайнеры и разработчики могут оживить персонажа из SVG или готовой фигуры. Опишите, куда направить взгляд, когда кивнуть и сколько должна длиться пауза. Проверяйте результат в браузере и уточняйте детали в диалоге.

Экспортируйте изображение или видео либо добавьте персонажа в приложение через React или Web SDK. Например, голосовой помощник может менять выражение лица, когда слушает, думает и отвечает.

https://github.com/user-attachments/assets/efe16f76-83d3-45d9-9676-c7d6b15fa777

## Возможности

### Выберите облик

Выберите одну из пяти форм на панели инструментов или импортируйте свой SVG. Задайте цвет и перетащите персонажа мышью, чтобы рассмотреть его с разных сторон.

![Оранжевая капля, фиолетовый квадрат, жёлтый треугольник, синий круг и розовый восьмиугольник.](docs/assets/guide/shapes.png)

Сохраните [sprout.svg](docs/assets/guide/sprout.svg) и откройте файл кнопкой **+**. Задайте цвет `#25BD88` и запустите **Happy**.

![У силуэта ростка появляются глаза, затем он улыбается.](docs/assets/guide/import.png)

### 17 готовых сочетаний движений и мимики

Наклонить голову, чтобы прислушаться, озорно подмигнуть или подпрыгнуть от радости. В каждом варианте взгляд, мимика и движения уже согласованы. Один щелчок — и ваш SVG-персонаж оживает.

![Listening, Thinking, Speaking](docs/assets/guide/presets-listen-think-talk.webp)

![Idle, Working, Look Around](docs/assets/guide/presets-idle-work-look.webp)

![Blink, Wink, Nod](docs/assets/guide/presets-blink-wink-nod.webp)

![Curious, Skeptical, Confused](docs/assets/guide/presets-curious-doubt-puzzle.webp)

![Bounce, Spin, Happy](docs/assets/guide/presets-jump-spin-happy.webp)

![Shake Head, Surprised](docs/assets/guide/presets-shake-surprise.webp)

### Нет подходящего движения? Создайте его с ИИ.

Опишите жест в чате слева и посмотрите на результат справа. Попросите задержать взгляд ещё на полсекунды и сравните движения.

![Пример чата и холста в OpenCode — Взгляни влево, затем поверни голову. Вернись и кивни. Задержись ещё на полсекунды.](docs/assets/guide/agent-ru.webp)

<p align="center"><sub>Пример чата и холста в OpenCode</sub></p>

<details>
<summary>Скопируйте оба запроса и попробуйте сами</summary>

**01 · Quick glance**

> Создай двухсекундный цикл Quick glance. Сначала переведи взгляд влево, затем поверни голову. Вернись в исходное положение и кивни один раз. Покажи движение на текущем персонаже.

**02 · Long glance**

> Сохрани второй вариант под именем Long glance. Задержи поворот головы на полсекунды дольше. Сохрани скорость кивка и сократи паузу в конце.

Для точного повтора передайте агенту ключевые кадры [Quick glance](docs/assets/guide/quick-glance.json) и [Long glance](docs/assets/guide/long-glance.json) и попросите сохранить каждое движение через `save_motion`.

</details>

#### Совместимые ИИ-агенты

- **[OpenCode](https://opencode.ai/docs/skills/)** — Проверено в настольном приложении. С плагином команда `/avatar` открывает холст.
- **[Codex](https://developers.openai.com/codex/skills/) · [Claude Code](https://code.claude.com/docs/en/skills) · [Cursor](https://cursor.com/docs/context/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/)** — Установите навык и разрешите локальное выполнение команд Node.js.

### Экспортируйте результат

Сохраните картинку с прозрачностью, отправьте анимированный стикер или управляйте персонажем из приложения. Примеры можно скачать ниже.

| Изображение | Анимация | Приложение |
| :---: | :---: | :---: |
| ![PNG](docs/examples/sprout.png) | ![Bounce](docs/examples/bounce.gif) | ![listen → think → talk → idle](docs/examples/player.webp) |
| [PNG](docs/examples/sprout.png) · [SVG](docs/assets/guide/sprout.svg) | [GIF](docs/examples/bounce.gif) | [React ZIP](docs/examples/sprout-react.zip) · [Web SDK ZIP](docs/examples/sprout-web.zip) |

Распакуйте архив и откройте `Avatar/index.html` без интернета. Для React скопируйте папку `Avatar` в `src`.

## Сценарии использования

### Голосовые заметки · Чья очередь говорить?

Персонаж слушает заметку о встрече в пятницу, думает после отправки и говорит с началом воспроизведения звука.

![Голосовые заметки · Чья очередь говорить?](docs/examples/voice.webp)

`listen` → `think` → `talk` → `idle`

> **Пример запроса** · Привяжи движения к записи и воспроизведению. Дождись звука даже после получения текста. При остановке вернись в режим ожидания.

<details>
<summary>Пример кода · React</summary>

```jsx
import Persona from './Avatar/Persona.jsx'

export function VoiceNote({ recording, pending, playing }) {
  const motion = recording ? 'listen' : playing ? 'talk' : pending ? 'think' : 'idle'
  return <Persona size={160} motion={motion} />
}
```

</details>

### Портфолио · Следить за выбором

Персонаж между проектами смотрит на карточку под курсором или в фокусе клавиатуры. При выборе он кивает.

![Портфолио · Следить за выбором](docs/examples/portfolio.webp)

`lookAt(-0.9, 0)` → `lookAt(0.9, 0)` → `nod` → `lookAt()`

> **Пример запроса** · Перемещай только взгляд. Реагируй и на касание. При уходе с карточки освободи взгляд.

<details>
<summary>Пример кода · Web SDK</summary>

```html
<canvas id="mascot" width="180" height="180" style="width:180px;height:180px"></canvas>
```

```js
import { mountPersona } from './Avatar/persona-player.mjs'

const project = await fetch('./Avatar/bot.persona.json').then(r => r.json())
const bot = mountPersona(document.querySelector('#mascot'), project)
await bot.ready
document.querySelector('#mascot').addEventListener('personaend', () => bot.play('idle'))

function bindCard(bot, card, x) {
  const follow = () => bot.lookAt(x, 0)
  card.onpointerenter = card.onfocus = follow
  card.onpointerleave = card.onblur = () => bot.lookAt()
  card.onclick = () => { follow(); bot.play('nod') }
}
bindCard(bot, document.querySelector('#brand'), -0.9)
bindCard(bot, document.querySelector('#motion'), 0.9)
```

</details>

### Загрузка · Помочь повторить попытку

На 60 % связь прерывается. Рядом с озадаченным персонажем появляются причина и кнопка повтора. При успехе он улыбается.

![Загрузка · Помочь повторить попытку](docs/examples/upload.webp)

`work` → `puzzle` → `work` → `happy`

> **Пример запроса** · Повторяй Working во время загрузки. При ошибке сохрани файл для повтора. Запусти Happy после подтверждения сервера.

<details>
<summary>Пример кода · Web SDK</summary>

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

### Английский · Сначала подсказка

При выборе «stone» персонаж наклоняет голову и даёт подсказку. При выборе «sprout» он улыбается и показывает полное предложение.

![Английский · Сначала подсказка](docs/examples/quiz.webp)

`idle` → `curious` → `happy`

> **Пример запроса** · При первой ошибке дай подсказку, при второй объясни ответ. Улыбнись при верном выборе.

<details>
<summary>Пример кода · Web SDK</summary>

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

### Стикеры · Четыре реакции для команды

Сохраните форму и цвет. Выберите каждое движение в **Export → GIF**. Нажмите на стикер, чтобы сохранить GIF 320 × 320.

| Понял | Беру на себя | Готово | Не понял |
| :---: | :---: | :---: | :---: |
| [![Понял](docs/examples/nod.gif)](docs/examples/nod.gif) | [![Беру на себя](docs/examples/wink.gif)](docs/examples/wink.gif) | [![Готово](docs/examples/happy.gif)](docs/examples/happy.gif) | [![Не понял](docs/examples/puzzle.gif)](docs/examples/puzzle.gif) |
| Nod | Wink | Happy | Confused |

## Быстрый старт

Понадобятся [Node.js 22+](https://nodejs.org/), современный браузер и ИИ-агент, способный выполнять локальные команды.

**1. Установите навык из папки проекта**

```bash
npx skills add javaon0120/avatar-animator-skill --skill avatar-animator
```

**2. Начните новый диалог с агентом в том же проекте и откройте холст**

> Открой Avatar Animator и покажи мне холст.

Если браузер не откроется автоматически, перейдите по локальному адресу, который вернул агент.

**3. Создайте первый жест в том же диалоге**

> Пусть оранжевая капля посмотрит вверх, дважды моргнёт и слегка подпрыгнет от радости. Сохрани движение под именем Hello и запусти его по кругу.

## Документация

[Справочник на английском](skills/avatar-animator/SKILL.md) · [Руководство на китайском](skills/avatar-animator/README.md) · [skills.sh](https://skills.sh/javaon0120/avatar-animator-skill/avatar-animator) · [Сообщить о проблеме](https://github.com/javaon0120/avatar-animator-skill/issues)

<details>
<summary>Совместимые клиенты и настройка</summary>

Агент должен уметь загружать навык и запускать Node.js на компьютере с браузером. Подключение к MCP-серверу `persona` позволяет вызывать инструменты напрямую. Отдельный плагин OpenCode добавляет команду `/avatar`. Черновики хранятся в браузере. Запрошенные агентом настройки и изображения могут попасть в диалог.

</details>

<details>
<summary>Форматы экспорта и поддержка браузеров</summary>

| Задача | Выбор в Export |
| --- | --- |
| Изображение | **PNG** для текущего кадра с прозрачностью или **SVG** для исходного контура. |
| Анимация | Зацикленный **GIF** и **MP4** имеют белый фон. **WebM** сохраняет прозрачность. |
| Приложение | В пакете **Web SDK** или **React** откройте `index.html` локально и свяжите состояния с `idle`, `think` и `nod`. |
| Резервная копия | **JSON** сохраняет настройки и пользовательские движения. |

Экспорт видео зависит от доступных в браузере кодировщиков.

</details>

<details>
<summary>Можно ли попробовать без ИИ?</summary>

```bash
git clone https://github.com/javaon0120/avatar-animator-skill.git
cd avatar-animator-skill
node skills/avatar-animator/persona-mcp/server.mjs --ensure
```

Откройте адрес из терминала и выберите **Thinking** под холстом.

</details>

<details>
<summary>Какой SVG лучше выбрать?</summary>

Используйте один силуэт на прозрачном фоне. Оставьте место для глаз в центре, как в [sprout.svg](docs/assets/guide/sprout.svg).

</details>

**Лицензия** — Единая лицензия для всего проекта пока не указана. Для зависимостей см. [уведомления о сторонних компонентах](skills/avatar-animator/persona-mcp/THIRD-PARTY.txt).
