import { motions, eyes } from './catalog.mjs'
import {setupExports} from './exports.mjs'
import { check, ranges, toPose, validateExpression, compile, changeFrame } from './timeline.mjs'
import { starter } from './example.mjs'

const builtinEyes = {...expressions}
const stripLabels = new Map([
  ['偷看 · 害羞 · 探头 · 转圈','Peek'],
  ['收到 · 微笑点头','Acknowledge'],
  ['打瞌睡 · 惊醒张望','Doze']
])
const channelNames = {
  yaw:'转头 °',pitch:'抬头 °',roll:'歪头 °',turn:'额外旋转 °',scale:'整体缩放',stretch:'拉伸',lift:'上移',shift:'右移',
  lookX:'视线 X',lookY:'视线 Y',wide:'睁大',smile:'笑眼',squint:'眯眼',blink:'闭眼',
  tilt:'倾角 °',bend:'弧度',width:'宽度',length:'长度',close:'闭合',up:'上移',out:'外移'
}
const draftKey='persona-studio:current:1', versionPrefix='persona-studio:version:1:'
const byId = id => document.getElementById(id)
const textTime = ms => (ms/1000).toFixed(2)

export function createEditor({readState,applyControls,select,release}) {
  const style=document.createElement('link')
  style.rel='stylesheet';style.href='/studio.css';document.head.append(style)
  const section=document.createElement('section')
  section.id='studio'
  section.innerHTML=`
    <div><button id="toggle">播放</button><select id="motionList" aria-label="动作时间轴"></select><output id="clock"></output></div>
    <div id="rail"></div><input type="range" min="0" step="1" value="0" id="scrub" aria-label="动作进度（毫秒）">
    <details id="edit"><summary>编辑关键帧</summary>
      <div id="fields">
        <label>时间（毫秒）<input id="moment" type="number" min="0" step="1"></label>
        <label>过渡<select id="ease"><option value="smooth">平滑</option><option value="linear">匀速</option><option value="in">加速</option><option value="out">减速</option><option value="hold">保持</option></select></label>
        <label>眼神<select id="faceList"></select></label>
        <label>属性<select id="channel"></select></label>
        <label>数值<input id="amount" type="number" step="any" placeholder="沿用"></label>
        <label>时间轴名称<input id="clipName" maxlength="40"></label>
      </div>
      <div><button id="applyFrame">保存帧</button><button id="removeFrame">删除帧</button><button id="undoFrame">撤销</button></div>
    </details><p id="report" role="status"></p>`
  $('#hint').before(section)
  const list=byId('motionList'),scrub=byId('scrub'),rail=byId('rail'),channel=byId('channel'),amount=byId('amount'),moment=byId('moment')
  const custom={expressions:new Map(),motions:new Map()}
  const history=[]
  let paused=null,previous=null,timer,applying=false
  const report=(msg,error=false)=>{byId('report').textContent=msg;byId('report').dataset.error=String(error)}
  const run=fn=>async()=>{try{await fn()}catch(e){report(e.message,true)}}
  const getMotion=id=>custom.motions.get(id)
  const names=()=>Object.fromEntries([...custom.expressions.values()].map(e=>[e.id,e.label]))
  const definitions=()=>({expressions:[...custom.expressions.values()],motions:[...custom.motions.values()]})
  function prepare(data){
    const ids=new Set(),faces={...builtinEyes},compiled={}
    check(Array.isArray(data.expressions)&&Array.isArray(data.motions),'项目缺少动作或表情列表')
    for(const item of data.expressions){
      validateExpression(item);check(!ids.has(item.id),'重复的表情 ID');ids.add(item.id)
      faces[item.id]=toPose(item.values)
    }
    for(const item of data.motions){
      const sampler=compile(item,faces,library,rest())
      check(!ids.has(item.id),'动作与表情需要不同的 ID');ids.add(item.id)
      compiled[item.id]=sampler
    }
    return {faces,compiled}
  }
  function install(data,selected,ready=prepare(data)){
    for(const key of custom.expressions.keys())delete expressions[key]
    for(const key of custom.motions.keys())delete library[key]
    Object.assign(expressions,ready.faces);Object.assign(library,ready.compiled)
    custom.expressions=new Map(data.expressions.map(e=>[e.id,e]))
    custom.motions=new Map(data.motions.map(e=>[e.id,e]))
    for(const el of document.querySelectorAll('#moves [data-custom]'))el.remove()
    for(const {id,label,loop} of custom.motions.values()){
      const button=document.createElement('button')
      button.dataset.custom='';button.dataset.motion=id;button.textContent=stripLabels.get(label)??label
      if(loop)button.dataset.loop=''
      $('#moves').append(button)
    }
    selectMotion(action||'idle',false)
    list.replaceChildren()
    for(const [id,label] of [...custom.motions.values()].map(m=>[m.id,m.label]).concat(Object.entries(motions)))list.add(new Option(label,id))
    select.replaceChildren();byId('faceList').replaceChildren(new Option('沿用',''))
    for(const [id,label] of Object.entries({...eyes,...names()})){
      select.add(new Option(label,id))
      if(id!=='auto')byId('faceList').add(new Option(label,id))
    }
    select.value=expression
    choose(Object.hasOwn(library,selected)&&selected!=='return'?selected:list.options[0].value)
  }
  function autoEyes(){expression=select.value='auto';gaze='auto';release.hidden=true}
  $('#moves').addEventListener('autoface',autoEyes)
  function readDesign({id}){
    if(!id)return {expressions:names(),motions:[...custom.motions.keys()],ranges}
    const found=getMotion(id)||custom.expressions.get(id)
    check(found,`找不到自定义作品 ${id}`);return found
  }
  function saveExpression({apply=true,...item}){
    const data=definitions();data.expressions=data.expressions.filter(e=>e.id!==item.id).concat(item)
    install(data,list.value)
    if(apply)expression=select.value=item.id
    cancelAnimationFrame(raf);draw();persist();report(`已保存表情「${item.label}」`)
    return item
  }
  function saveMotion({play:preview=true,loop=false,...spec},remember=true){
    const item={...spec,loop},data=definitions(),old=getMotion(item.id)
    data.motions=data.motions.filter(m=>m.id!==item.id).concat(item)
    install(data,item.id)
    if(remember&&old){history.push(old);if(history.length>30)history.shift()}
    if(preview){autoEyes();play(item.id,loop)}
    else if(action===item.id){stop();draw()}
    byId('undoFrame').disabled=!history.length
    persist();report(`已保存「${item.label}」`)
    return {id:item.id,label:item.label,durationMs:item.durationMs,loop,frameCount:item.keyframes?.length??0,playing:action===item.id}
  }
  function editKeyframe(args){
    const current=getMotion(args.id);check(current,'只能编辑自定义时间轴')
    return saveMotion({...changeFrame(current,args),play:args.play})
  }
  function selection(){return {motion:list.value,atMs:+scrub.value,paused:paused!==null}}
  function seek({motion,atMs}){
    check(Object.hasOwn(library,motion)&&motion!=='return',`找不到动作 ${motion}`)
    const [duration,sample]=library[motion]
    check(atMs>=0&&atMs<=duration,`时间范围为 0–${duration} ms`)
    stop();if(list.value!==motion)choose(motion)
    selectMotion(motion,false)
    const p=rest();sample(p,atMs);showPose(withEyes(p))
    paused=atMs;previous=null;display(atMs);fill();return selection()
  }
  function choose(id){
    list.value=id;paused=null;rail.replaceChildren();scrub.max=library[id][0]
    const item=getMotion(id)
    byId('edit').hidden=!item
    byId('clipName').value=item?.label??''
    byId('undoFrame').disabled=!history.length
    for(const point of item?.keyframes??[]){
      const b=document.createElement('button');b.style.left=`${100*point.atMs/item.durationMs}%`;b.dataset.ms=point.atMs
      b.title=`${point.atMs} ms · ${[point.expression,...Object.keys(point.values??{})].filter(Boolean).join(' / ')}`
      b.setAttribute('aria-label',b.title);b.onclick=()=>seek({motion:id,atMs:point.atMs});rail.append(b)
    }
    display(0);fill()
  }
  function display(at){
    scrub.value=Math.round(at)
    byId('clock').value=`${textTime(at)} / ${textTime(+scrub.max)}s`
    byId('toggle').textContent=action===list.value?'暂停':paused!==null&&paused<+scrub.max?'继续':'播放'
  }
  function currentPoint(){return getMotion(list.value)?.keyframes?.find(f=>f.atMs===+scrub.value)}
  function valueField(){
    const [low,high]=ranges[channel.value];amount.min=low;amount.max=high
    amount.value=currentPoint()?.values?.[channel.value]??'';amount.placeholder=`${low}…${high}`
  }
  function fill(){
    const point=currentPoint();moment.max=scrub.max;moment.value=scrub.value
    byId('ease').value=point?.ease??'smooth';byId('faceList').value=point?.expression??''
    byId('removeFrame').disabled=!point
    for(const btn of rail.children)btn.setAttribute('aria-current',String(btn.dataset.ms===scrub.value))
    const keys=Object.keys(point?.values??{});if(keys.length)channel.value=keys[0]
    valueField()
  }
  for(const key of Object.keys(ranges)){
    const label=channelNames[key]??((key.endsWith('L')?'左眼':'右眼')+channelNames[key.slice(0,-1)])
    channel.add(new Option(label,key))
  }
  channel.onchange=valueField
  byId('edit').ontoggle=()=>{if(byId('edit').open&&action===list.value)seek({motion:action,atMs:+scrub.value})}
  byId('applyFrame').onclick=run(()=>{
    const old=getMotion(list.value),at=moment.valueAsNumber,changed=changeFrame(old,{
      atMs:currentPoint()?.atMs??at,moveToMs:at,ease:byId('ease').value,expression:byId('faceList').value||null,
      ...(amount.value?{values:{[channel.value]:amount.valueAsNumber}}:{clear:[channel.value]})
    })
    saveMotion({...changed,label:byId('clipName').value,play:false});seek({motion:old.id,atMs:at})
  })
  byId('removeFrame').onclick=run(()=>{
    const id=list.value,atMs=+scrub.value
    editKeyframe({id,atMs,remove:true,play:false});seek({motion:id,atMs})
  })
  byId('undoFrame').onclick=run(()=>{
    const old=history.pop();if(old)saveMotion({...old,play:true},false)
  })
  list.onchange=()=>{stop();draw();choose(list.value);selectMotion(list.value);persist()}
  scrub.oninput=()=>seek({motion:list.value,atMs:+scrub.value})
  byId('toggle').onclick=()=>{
    const id=list.value
    if(action===id)return seek({motion:id,atMs:+scrub.value})
    const resume=paused!==null&&paused<+scrub.max?paused:0
    if(getMotion(id)&&!resume)autoEyes()
    play(id,getMotion(id)?.loop??moves.find(b=>b.dataset.motion===id)?.hasAttribute('data-loop'))
    if(resume){cancelAnimationFrame(raf);start-=resume;draw(start+resume)}
  }
  canvas.addEventListener('posechange',()=>{
    paused=null
    if(action&&action!=='return'){
      if(list.value!==action)choose(action)
      const elapsed=Math.max(0,performance.now()-start)*playSpeed
      display(looping?elapsed%(+scrub.max):Math.min(elapsed,+scrub.max))
    }else{display(0);if(previous||byId('edit').open)fill()}
    if(previous!==action)persist()
    previous=action
  })

  function serialize(){
    const {color,opacity,puff,depth,bevel,eyeSize,material,furLength,expression,gaze}=readState()
    return JSON.stringify({version:1,svg:sourceSVG,name:$('#name').textContent,controls:{color,opacity,puff,depth,bevel,eyeSize,material,furLength,yaw:wrap(yaw)*180/Math.PI,pitch:pitch*180/Math.PI,roll:wrap(roll)*180/Math.PI,expression,gaze},selected:list.value,...definitions()})
  }
  function persist(){
    if(applying)return
    clearTimeout(timer)
    timer=setTimeout(()=>{try{localStorage.setItem(draftKey,serialize())}catch{report('自动保存失败，请导出项目。',true)}},180)
  }
  async function restore(raw){
    const data=JSON.parse(raw),c=data.controls
    check(data.version===1 && typeof data.svg==='string' && c && typeof data.name==='string','项目格式不正确')
    const ready=prepare(data)
    check(/^#[a-f\d]{6}$/i.test(c.color),'颜色格式不正确')
    c.opacity ??= 100
    check(Number.isFinite(c.opacity)&&c.opacity>=0&&c.opacity<=100,'无效的不透明度')
    c.material ??= 'flat';c.furLength ??= 55
    check(['flat','plush'].includes(c.material),'无效材质')
    for(const [key,lo,hi] of [['puff',0,100],['depth',0,100],['bevel',0,100],['eyeSize',35,130],['furLength',0,100],['yaw',-180,180],['pitch',-90,90],['roll',-180,180]]){
      check(Number.isFinite(c[key])&&c[key]>=lo&&c[key]<=hi,`无效的 ${key}`)
    }
    check(c.expression==='auto'||(typeof c.expression==='string'&&Object.hasOwn(ready.faces,c.expression)),'未知的眼神')
    check(c.gaze==='auto'||[c.gaze?.x,c.gaze?.y].every(n=>Number.isFinite(n)&&Math.abs(n)<=1),'视线位置不正确')
    applying=true;clearTimeout(timer)
    try{
      check(await load(data.svg,data.name,++token,{preserve:true}),'无法载入项目中的 SVG')
      stop();history.length=0;install(data,data.selected,ready);applyControls(c);draw()
    }finally{applying=false}
    persist();report('项目已载入')
  }
  function listVersions(){
    const labels=Object.keys(localStorage).filter(k=>k.startsWith(versionPrefix)).map(k=>k.slice(versionPrefix.length))
    return labels
  }
  async function project({action:op,label}){
    if(op==='save'){
      localStorage.setItem(versionPrefix+label,serialize());report(`已保存版本「${label}」`)
    }else if(op==='load'){
      const raw=localStorage.getItem(versionPrefix+label);check(raw,'没有找到该版本');await restore(raw)
    }
    return {versions:listVersions(),...readState()}
  }
  setupExports(serialize,readState)
  for(const event of ['input','change','click','pointerup','keyup','dblclick'])document.addEventListener(event,persist)
  new MutationObserver(persist).observe($('#name'),{childList:true})
  window.addEventListener('pagehide',()=>{if(!applying)try{localStorage.setItem(draftKey,serialize())}catch{}})
  install(starter,'idle')
  async function init(){
    try{const raw=localStorage.getItem(draftKey);if(raw)await restore(raw)}catch(e){report(e.message,true)}
  }
  return {init,saveExpression,saveMotion,editKeyframe,readDesign,seek,project,selection,getMotion,names,definitions,persist}
}
