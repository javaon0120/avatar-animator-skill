// Only the loopback page loads this module. It uses the same controls and animation clock as the editor.
import { shapes, eyes } from './catalog.mjs'
import { createEditor } from './editor.mjs'
import { check } from './timeline.mjs'

const slider = { puff: $('#puff'), depth: $('#depth'), bevel: $('#bevel'), eyeSize: $('#eyes'), furLength: $('#furLength') }
const degrees = r => Math.round(r * 1800 / Math.PI) / 10
const radians = n => n * Math.PI / 180
const nameOf = el => el.dataset.motion
const autoLoop = name => moves.some(el => nameOf(el) === name && el.hasAttribute('data-loop'))

const panel = document.createElement('section')
panel.innerHTML = `<style>
 #connection {display:flex;align-items:center;gap:6px;font:13px system-ui;color:#61616b;margin:0 0 14px}
 #connection::before {content:'';width:7px;height:7px;background:#aaa;border-radius:50%}
 #connection[data-active=true]::before {background:#00ad77}
 #eyeMode {font:14px system-ui;color:inherit;border:1px solid #ddd;border-radius:8px;background:white;padding:5px 8px}
 #eyeControl {display:flex;align-items:center;justify-content:space-between;gap:6px;margin:15px 0 0}
 #eyeControl label {margin:0;display:block;flex:1}#release {padding:4px 8px;font-size:12px}
</style><p id="connection" role="status">正在连接本机…</p>`
$('h1').after(panel)
const status = $('#connection')
const eyeLabel = document.createElement('div')
eyeLabel.id = 'eyeControl'
eyeLabel.innerHTML = `<label for="eyeMode">眼神</label><select id="eyeMode"></select>`
$('#hint').before(eyeLabel)
const select = $('#eyeMode')
for (const [id, label] of Object.entries(eyes)) select.add(new Option(label, id))
const release = document.createElement('button')
release.id = 'release'
release.textContent = '释放视线'
release.hidden = true
eyeLabel.append(release)
function repaint() {
  cancelAnimationFrame(raf)
  draw()
}
select.onchange = () => { expression = select.value; repaint() }
release.onclick = () => { gaze = 'auto'; release.hidden = true; repaint() }

function readState() {
  const motion = action === 'return' ? null : action
  return {
    shape: $('#name').textContent, color: ink, opacity, material: $('#material').value,
    ...Object.fromEntries(Object.entries(slider).map(([k, input]) => [k, Number(input.value)])),
    yaw: degrees(yaw), pitch: degrees(pitch), roll: degrees(roll),
    expression, gaze, motion, timeline:editor.selection(), loop: !!motion && looping, speed: motion ? playSpeed : 1,
    durationMs: motion ? library[motion][0] : 0, warning: $('#error').textContent || undefined
  }
}

function applyControls(args) {
  for (const [key, el] of Object.entries(slider)) {
    if (args[key] === undefined) continue
    el.value = args[key]
    el.previousElementSibling.value = el.value + '%'
  }
  if (args.color || args.opacity !== undefined) setInk(args.color ?? ink,args.opacity)
  if (args.material) {
    $('#material').value = args.material
    $('#pile').hidden = args.material !== 'plush'
  }
  if (args.yaw !== undefined) yaw = radians(args.yaw)
  if (args.pitch !== undefined) pitch = radians(args.pitch)
  if (args.roll !== undefined) roll = radians(args.roll)
  if (args.expression) select.value = expression = args.expression
  if (args.gaze) gaze = args.gaze
  release.hidden = gaze === 'auto'
}
async function update(args) {
  if(args.expression && args.expression!=='auto')check(Object.hasOwn(expressions,args.expression),'未知眼神，请先保存表情')
  if(args.motion && args.motion!=='stop')check(Object.hasOwn(library,args.motion),'未知动作，请先保存时间轴')
  if (args.shape || args.svg) {
    const label = args.shape ? shapes[args.shape] : '自定义 SVG'
    const ok = await load(args.svg ?? shapeSources[args.shape], label, ++token, {preserve:true})
    if (!ok) throw Error($('#error').textContent || '导入被另一次上传取代')
  }
  applyControls(args)
  if (args.motion && args.motion !== 'stop') {
    play(args.motion, args.loop ?? editor.getMotion(args.motion)?.loop ?? autoLoop(args.motion), args.speed ?? 1)
  } else {
    if (args.motion === 'stop') stop()
    repaint()
  }
  editor.persist()
  return readState()
}

function capture({motion, atMs = 0}) {
  if (!motion) return canvas.toDataURL('image/png').split(',')[1]
  check(Object.hasOwn(library,motion),'找不到动作')
  const [duration, sample] = library[motion]
  if (atMs > duration) throw Error(`${motion} 的时长为 ${duration} ms`)
  const pose = rest()
  sample(pose, atMs)
  try {
    render(withEyes(pose))
    return canvas.toDataURL('image/png').split(',')[1]
  } finally {
    render(lastPose || withEyes(rest()))
  }
}
const commands = {
  get_canvas: () => ({...readState(), shapes, expressions:{...eyes,...editor.names()},
    motions: moves.map(el => ({id:nameOf(el), name:el.textContent, durationMs:library[nameOf(el)][0], loop:autoLoop(nameOf(el))}))
      .concat(editor.definitions().motions.map(({id,label,durationMs,loop})=>({id,name:label,durationMs,loop})))}),
  update_canvas: update,
  capture_canvas: capture,
  save_motion: args=>editor.saveMotion(args),
  save_expression: args=>editor.saveExpression(args),
  edit_keyframe: args=>editor.editKeyframe(args),
  get_design: args=>editor.readDesign(args),
  seek_motion: args=>editor.seek(args),
  project: args=>editor.project(args)
}

let queue = Promise.resolve()
function connect() {
  const socket = new WebSocket(`ws://${location.host}/canvas`)
  function focus() { if (socket.readyState === WebSocket.OPEN) socket.send('focus') }
  window.addEventListener('focus', focus)
  document.addEventListener('pointerdown', focus)
  socket.onmessage = event => {
    const {active, focus:bringToFront, id, name, args} = JSON.parse(event.data)
    if (active !== undefined) {
      if (bringToFront) window.focus()
      status.dataset.active = active
      status.textContent = active ? 'AI 控制已连接 · 本机' : '另一画布正在接收指令，点击此页切换'
      return
    }
    queue = queue.then(async () => {
      if (socket.readyState !== WebSocket.OPEN) return
      let result
      try { result = {id, value:await commands[name](args)} }
      catch (err) { result = {id, error:err.message} }
      if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify(result))
    })
  }
  socket.onclose = () => {
    window.removeEventListener('focus', focus)
    document.removeEventListener('pointerdown', focus)
    status.dataset.active = false
    status.textContent = '本机连接断开，正在重连…'
    setTimeout(connect, 1500)
  }
}
await canvasReady
const editor=createEditor({readState,applyControls,select,release})
await editor.init()
connect()
