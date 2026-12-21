import { Plugin } from '@opencode/plugin'
import { execFile } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const run = promisify(execFile)
const entry = fileURLToPath(new URL('./server.mjs', import.meta.url))

export default Plugin.define({
  id: 'avatar-animator',
  async setup(ctx) {
    const node = ctx.options?.node || 'node'
    const port = ctx.options?.port
    // Reconnect the managed server when a release adds new canvas resources.
    const environment = { AVATAR_VERSION:'1.8.1', ...(port == null ? {} : { PERSONA_PORT: String(port) }) }
    // The host owns the lifecycle of the local bridge and discovers its tools.
    await ctx.mcp.transform(editor => {
      const existing = editor.get('persona')
      if (existing) throw Error('Avatar Animator 检测到已有的 persona MCP，请移除旧版 persona 配置后再启用插件。')
      editor.set('persona', {type:'local', protocol:'legacy', command:[node, entry], environment})
    })
    const execute = async ({sessionID}) => {
      const tools = await ctx.tool.list()
      const open = tools.find(tool => tool.id === 'browser_tabs_open')
      if (!open) throw Error('请在 OpenCode 桌面版启用内置浏览器')
      const {stdout} = await run(node, [entry,'--ensure'], {
        env:{...process.env,...environment}, timeout:16000, windowsHide:true
      })
      const url = stdout.trim()
      const result = await open.execute({url,focus:true},{sessionID,signal:AbortSignal.timeout(10000)})
      if (result.isError) throw Error(`无法打开内置浏览器，请打开 ${url}`)
    }
    await ctx.command.transform(editor => {
      editor.add({name:'avatar', description:'在内置浏览器打开 Avatar Animator', execute})
    })
  }
})
