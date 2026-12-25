# Bot Avatar Lab v1.9.0

用透明底 SVG 制作动画角色，直接导出图片、视频或可嵌入网页的代码。需要 [Node.js 22 或更高版本](https://nodejs.org/)。运行依赖已经打包，无需执行 `npm install`。

## 第一次使用

1. 在终端运行 `node -v`，确认版本至少为 `v22`。
2. 完整解压 `Bot-Avatar-Lab-v1.9.0.zip`。用 OpenCode 桌面版（已测试 v2.4.5）打开包含 `opencode.json` 的 `Bot-Avatar-Lab` 文件夹。启动命令、`persona` 服务和配套 Skill 已在项目中配置。
3. 在会话里单独输入 `/avatar` 并回车，等内置浏览器出现橙色水滴。点击底部的 **Thinking** 即可检查播放。启动和手动操作不消耗模型额度。

如果只想用系统浏览器试用，Mac 可双击 `Start.command`，也可以在解压后的 `Bot-Avatar-Lab` 目录运行 `node plugins/avatar-animator/persona-mcp/server.mjs --open`。首次打开时请保留整个目录结构。

## 已有项目或仅安装 Skill

在完整包的 `plugins` 文件夹或 `avatar-animator-plugin-v1.9.0.zip` 中找到 `avatar-animator`，按使用方式选择一个位置，复制整个目录。

- **OpenCode 插件**　放在项目的 `.opencode/plugins/` 下，打开项目后使用 `/avatar`。插件会注册 `persona` 服务。
- **仅使用 Skill**　放在项目的 `.opencode/skills/` 下，确认文件路径为 `.opencode/skills/avatar-animator/SKILL.md`。在会话里输入 `@avatar-animator 打开画布`。此方式通过本机命令运行，需要可执行命令的 AI 客户端和模型连接。`/avatar` 是插件提供的命令。

升级时，同一项目只启用一份插件。若曾配置 `persona-studio`、`mcp.servers.persona` 或 `persona-mcp/launch`，请移除旧的加载配置。旧版草稿按浏览器和端口分开保存，升级前请先在 Export → Code 下载 JSON 备份，并用同一浏览器和端口打开新版。

## 试用

1. 点击顶部造型或加号上传透明底 SVG，选择颜色，拖动角色旋转。底部横向切换动作，点击选中项停止。初始项目有 17 个内置动作和 Peek、Acknowledge、Doze 三个可编辑示例。
2. 在同一项目里直接对 AI 说「把画布上的角色改成紫色短毛绒，保持造型，循环播放 Doze」。也可以说「创建一个先看向左上、停半秒、再笑着点头的动作，命名为 Hello」。使用 AI 需要自己的模型连接。
3. 点击左上角项目名打开列表，选择 Create New One 新建项目。点击项目可切换，点击编辑图标可直接改名，删除需再次确认。停止编辑约 300 毫秒后自动保存到 `~/Documents/Avatar Animator/Projects`。项目文件以唯一 ID 命名，显示名和预览图随 JSON 保存。可用 `PERSONA_PROJECT_DIR` 指定其他存储根目录。
4. 首次打开会迁移该浏览器的旧草稿和命名版本。备份时请复制整个存储目录。手动旋转用于静态预览，每个动作从自身的初始姿态独立播放。

## Export

- Image 的 PNG 和 SVG 都导出当前帧，背景透明。SVG 将可见的身体和双眼导出为可编辑的平面路径，保留颜色、不透明度和姿态，不含毛绒等纹理。要保留原始导入轮廓和动画数据，请导出项目 JSON。
- Animation 可选动作、尺寸和帧率。导出原速一轮动作，GIF 循环播放。GIF 和 MP4 为白底，WebM 保留透明背景。视频导出依赖浏览器支持对应的 WebCodecs 编码器。
- Code 可下载项目 JSON 或 Web SDK、React 压缩包。两个压缩包都附带当前项目、播放器、类型声明和可离线打开的 `index.html`，React 包额外包含 `Persona.jsx` 和 `Persona.d.ts`。接入说明在导出包的 `README.md`。播放无需运行 Bot Avatar Lab，网站的对话和业务逻辑由接入方提供。

点击彩色圆环打开色板。可拖动调色，或输入十六进制色值（如 `#0088FF`）并回车。Last Colors 在本机保留最近的 16 次不同选色，空位用基础色补齐。透明度应用于整个角色和导出的 PNG、SVG。吸管图标来自 [Streamline Core Line](https://www.streamlinehq.com/)。

色板与导出面板复用 Pixel Point Toolcraft 0.0.26 的 React 组件。第三方许可随包保存在 `persona-mcp/THIRD-PARTY.txt` 中。

## 排查

如果看不到 `/avatar`，先检查打开的文件夹层级和内置浏览器是否可用。等项目加载完后，在同一目录用 `opencode plugin list` 检查 `avatar-animator`，用 `opencode mcp list` 检查 `persona`。桌面版找不到 Node 时，可按下方配置把 `node` 改成 `node -p process.execPath` 打印的完整路径。

本地服务仅监听回环地址，发行版默认端口 4388，备用端口 5388。多个画布同时打开时，最后激活的一张接收指令。若自动打开失败，在浏览器里访问启动命令返回的 `url`。

如果使用显式路径加载，可在 `opencode.json` 中配置插件的绝对或相对目录。下面的形式允许自定义端口和 Node 路径。此时将插件放在普通 `plugins/` 文件夹中，避免与自动发现重复。

```json
{
  "plugins": [
    {"package":"./plugins/avatar-animator", "options":{"port":4388,"node":"node"}}
  ]
}
```

卸载时移除项目内对应目录或加载配置即可。画布和渲染在本机运行，通过 AI 获取的状态、图片和设计数据会进入对话。
