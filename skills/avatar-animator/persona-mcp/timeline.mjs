import { motions } from './catalog.mjs'

// Shared by the editor, the renderer and the MCP schema. Angles are in degrees.
export const eyeRanges = {
  wide: [-1, 1.5], smile: [0, 1], squint: [0, 1], blink: [0, 1],
  ...Object.fromEntries(['L', 'R'].flatMap(side => Object.entries({
    tilt: [-90, 90], bend: [-.9, .9], width: [.35, 1.6], length: [.15, 1.7],
    close: [0, 1], up: [-.12, .12], out: [-.08, .08]
  }).map(([name, limits]) => [name + side, limits])))
}
export const ranges = {
  yaw: [-1080, 1080], pitch: [-90, 90], roll: [-360, 360], turn: [-1080,1080],
  scale: [.25, 1.18], stretch: [-.32, .32], lift: [-150, 150], shift: [-150, 150],
  lookX: [-1, 1], lookY: [-1, 1], ...eyeRanges
}
export const easing = {
  smooth: t => t*t*(3-2*t), linear: t => t, in: t => t*t*t,
  out: t => 1-(1-t)**3, hold: t => t < 1 ? 0 : 1
}
export const idPattern = /^user_[a-z0-9_]{1,48}$/
const poseKey = key => ({yaw:'a',pitch:'b',roll:'c'})[key] ?? key
const factor = key => ['yaw','pitch','roll','turn'].includes(key) ? Math.PI/180 : key.startsWith('tilt') ? 1/90 : 1
export function toPose(values) {
  return Object.fromEntries(Object.entries(values).map(([key,v]) => [poseKey(key),v*factor(key)]))
}
export function check(test, message) { if (!test) throw Error(message) }
function fields(object, allowed) {
  check(object && typeof object==='object' && !Array.isArray(object), '需要一个对象')
  for (const k of Object.keys(object)) check(allowed.includes(k), `不支持属性 ${k}`)
}
function identity(item) {
  check(typeof item.id==='string' && idPattern.test(item.id), '自定义 ID 需要以 user_ 开头，后面使用小写字母、数字或下划线')
  check(typeof item.label==='string' && item.label.trim() && item.label.length<=40, '请填写 1–40 字的名称')
}
function checkValues(values, limits) {
  fields(values,Object.keys(limits))
  for (const [key,value] of Object.entries(values)) {
    const [low,high]=limits[key]
    check(Number.isFinite(value) && value>=low && value<=high, `${key} 需在 ${low} 到 ${high} 之间`)
  }
}
export function validateExpression(item) {
  fields(item,['id','label','values'])
  identity(item)
  checkValues(item.values,eyeRanges)
  check(Object.keys(item.values).length>0,'请至少填写一项眼睛参数')
}
export function validateMotion(item,expressions) {
  fields(item,['id','label','durationMs','loop','keyframes','clips'])
  identity(item)
  const {durationMs,loop,keyframes=[],clips=[]}=item
  check(Number.isInteger(durationMs) && durationMs>=100 && durationMs<=60000,'动作时长需为 100–60000 ms')
  check(typeof loop==='boolean','需要指定是否循环')
  check(Array.isArray(keyframes) && keyframes.length<=256 && Array.isArray(clips) && clips.length<=32,'最多允许 256 帧和 32 段动作')
  check(keyframes.length || clips.length,'需要关键帧或动作片段')
  let prev=-1
  for (const frame of keyframes) {
    fields(frame,['atMs','ease','values','expression'])
    check(Number.isInteger(frame.atMs) && frame.atMs>prev && frame.atMs<=durationMs,'关键帧时间需递增且在动作时长内')
    prev=frame.atMs
    check(frame.ease===undefined || (typeof frame.ease==='string' && Object.hasOwn(easing,frame.ease)),'不支持该缓动曲线')
    checkValues(frame.values ?? {},ranges)
    if (frame.expression!==undefined) check(typeof frame.expression==='string' && Object.hasOwn(expressions,frame.expression),`找不到表情 ${frame.expression}`)
    check(frame.expression || Object.keys(frame.values??{}).length,'关键帧需要表情或参数')
  }
  let end=0
  for (const clip of clips) {
    fields(clip,['motion','atMs','durationMs'])
    check(typeof clip.motion==='string' && Object.hasOwn(motions,clip.motion),'片段只能引用内置动作')
    check(Number.isInteger(clip.atMs) && Number.isInteger(clip.durationMs) && clip.durationMs>=100 && clip.atMs>=end && clip.atMs+clip.durationMs<=durationMs,'片段需按时间排列、互不重叠且在动作时长内')
    end=clip.atMs+clip.durationMs
  }
}

// Each channel has its own clock. A missing channel leaves the underlying clip intact.
export function compile(item, expressions, library, neutral) {
  validateMotion(item,expressions)
  const tracks = new Map()
  const clean = Object.fromEntries(Object.keys(eyeRanges).map(k => [poseKey(k),neutral[poseKey(k)]]))
  for(const {atMs,ease='smooth',expression,values={}} of item.keyframes ?? []) {
    const point = expression ? {...clean,...expressions[expression],...toPose(values)} : toPose(values)
    for(const [key,v] of Object.entries(point)) {
      if(!tracks.has(key))tracks.set(key,[])
      tracks.get(key).push({atMs,v,ease:easing[ease]})
    }
  }
  return [item.durationMs,(p,time)=>{
    const clip=item.clips?.find(c=>time>=c.atMs && time<c.atMs+c.durationMs)
    if(clip){
      const [duration,sample]=library[clip.motion]
      const local=time-clip.atMs,base={...p}
      sample(p,local/clip.durationMs*duration)
      const weight=easing.smooth(Math.min(1,Math.min(local,clip.durationMs-local)/Math.min(100,clip.durationMs*.12)))
      for(const k of Object.keys(base)){
        let diff=p[k]-base[k]
        if(k==='a')diff=Math.atan2(Math.sin(diff),Math.cos(diff))
        p[k]=base[k]+diff*weight
      }
    }
    const clipBlink=p.blink
    p.turn=0
    for(const [key,track] of tracks){
      let start=0,from=p[key],to=p[key],end=item.durationMs,curve=easing.smooth
      for(const point of track){
        if(point.atMs>time){end=point.atMs;to=point.v;curve=point.ease;break}
        start=point.atMs;from=point.v
      }
      p[key]=start===end?from:from+(to-from)*curve((time-start)/(end-start))
    }
    p.a+=p.turn
    p.blink=Math.max(clipBlink,p.blink)
    delete p.turn
  }]
}

export function changeFrame(item,edit) {
  const keyframes=structuredClone(item.keyframes??[])
  const i=keyframes.findIndex(f=>f.atMs===edit.atMs)
  if(edit.remove){
    check(i>=0,'找不到要删除的关键帧')
    keyframes.splice(i,1)
  }else{
    const point=i>=0?keyframes.splice(i,1)[0]:{atMs:edit.atMs}
    if(edit.moveToMs!==undefined)point.atMs=edit.moveToMs
    if(edit.ease)point.ease=edit.ease
    if(edit.expression!==undefined){
      if(edit.expression===null)delete point.expression
      else point.expression=edit.expression
    }
    if(edit.values)point.values={...point.values,...edit.values}
    for(const key of edit.clear??[])if(point.values)delete point.values[key]
    keyframes.push(point)
  }
  keyframes.sort((a,b)=>a.atMs-b.atMs)
  return {...item,keyframes}
}
