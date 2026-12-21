const formats={
 PNG:'当前帧，透明背景', SVG:'原始矢量轮廓，不含眼睛和材质',
 GIF:'循环动图，白色背景', MP4:'H.264 视频，白色背景', WebM:'VP9 视频，透明背景',
 'Web SDK':'网页播放器、角色数据和离线预览 · ZIP', React:'React 组件、播放器和离线预览 · ZIP', JSON:'角色、表情和动作数据'
}
const groups={Image:['PNG','SVG'],Animation:['GIF','MP4','WebM'],Developer:['Web SDK','React','JSON']}

export function setupExports(serialize,readState){
 async function download(format,id,size,fps,signal,progress){
  const data=JSON.parse(serialize())
  let file=data.name.replace(/\.svg$/i,'').replace(/[\\/:*?"<>|\x00-\x1f]/g,'-').slice(0,80)||'avatar',blob
  if(format==='PNG'){blob=await exportPNG(size);file+=`-${size}.png`}
  else if(format==='SVG'){blob=new Blob([data.svg],{type:'image/svg+xml'});file+='.svg'}
  else if(format==='JSON'){blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});file+='.persona.json'}
  else{
   const {developer,animation}=await import('./encoders.mjs')
   signal.throwIfAborted()
   if(groups.Animation.includes(format)){
    blob=await animation(data,id,library[id][0],format,size,fps,signal,n=>progress(`正在生成 ${format} · ${n}%`))
    file+=`-${id}.${format.toLowerCase()}`
   }else{blob=developer(data,format);file+=format==='React'?'-react.zip':'-web.zip'}
  }
  signal.throwIfAborted()
  const a=document.createElement('a');a.download=file;a.href=URL.createObjectURL(blob);a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)
  return file
 }
 AvatarPanels.setupExports({readState,download,groups,formats})
}
