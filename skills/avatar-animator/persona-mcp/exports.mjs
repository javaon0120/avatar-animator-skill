// Clip-free vector contours for the renderer's black-body / white-eye mask.
// Marching squares joins crossings on shared pixel edges, including holes and detached shapes.
function trace({width,height,data},eyes){
 const stride=width+2,field=new Float32Array(stride*(height+2)),level=127.5;
 for(let y=0,k=0;y<height;y++)for(let x=0;x<width;x++,k+=4){
  const alpha=data[k+3];field[(y+1)*stride+x+1]=eyes?data[k]*alpha/255:alpha;
 }
 const vertices=new Map();
 // Corners are TL, TR, BR, BL; edges are top, right, bottom, left.
 const pairs=[[],[0,3],[0,1],[1,3],[1,2],null,[0,2],[2,3],[2,3],[0,2],null,[1,2],[1,3],[0,1],[0,3],[]];
 for(let y=0;y<=height;y++)for(let x=0;x<=width;x++){
  const i=y*stride+x,a=field[i]-level,b=field[i+1]-level,c=field[i+stride+1]-level,d=field[i+stride]-level;
  const kind=(a>0?1:0)|(b>0?2:0)|(c>0?4:0)|(d>0?8:0);
  if(kind===0||kind===15)continue;
  // Resolve the saddle with the bilinear interpolant, not with an arbitrary diagonal.
  const edges=pairs[kind]??(a*c-b*d>0||(a*c===b*d&&kind===10)?[0,1,2,3]:[0,3,1,2]);
  let prev;
  for(let j=0;j<edges.length;j++){
   const edge=edges[j],key=2*(i+(edge===1?1:edge===2?stride:0))+(edge&1);
   let point=vertices.get(key);
   if(!point){
    const f=edge===1?b:edge===2?d:a,g=edge===0?b:edge===3?d:c,t=f/(f-g);
    point={x:x-.5+(edge&1?(edge===1?1:0):t),y:y-.5+(edge&1?t:edge===2?1:0),links:[]};
    vertices.set(key,point);
   }
   if(j&1){prev.links.push(point);point.links.push(prev)}else prev=point;
  }
 }
 const paths=[];
 const coord=({x,y})=>`${Math.round(x*100)/100} ${Math.round(y*100)/100}`;
 for(const first of vertices.values()){
  if(first.seen)continue;
  const loop=[];let point=first,prev;
  do{
   point.seen=true;loop.push(point);
   [point,prev]=[point.links[0]===prev?point.links[1]:point.links[0],point];
  }while(point&&!point.seen);
  if(point!==first||loop.length<3)continue;
  const outline=simplify(loop,eyes ? .35 : .55);
  paths.push(`M${outline.map(coord).join('L')}Z`);
 }
 return paths.join('');
}

// Simplify a closed contour in two spans to keep the seam and sharp corners intact.
function simplify(loop,tolerance){
 const points=[...loop,loop[0]],last=loop.length;
 const from=points[0],dist=({x,y})=>(x-from.x)**2+(y-from.y)**2;
 let split=1;
 for(let i=2;i<last;i++)if(dist(points[i])>dist(points[split]))split=i;
 const keep=new Uint8Array(last+1),stack=[[0,split],[split,last]];
 keep[0]=keep[split]=keep[last]=1;
 while(stack.length){
  const [i,j]=stack.pop(),a=points[i],b=points[j],dx=b.x-a.x,dy=b.y-a.y,len=dx*dx+dy*dy;
  let best=tolerance**2,k=-1;
  for(let t=i+1;t<j;t++){
   const px=points[t].x-a.x,py=points[t].y-a.y;
   const u=len?Math.max(0,Math.min(1,(dx*px+dy*py)/len)):0;
   const d=(px-u*dx)**2+(py-u*dy)**2;
   if(d>best){best=d;k=t}
  }
  if(k!==-1){keep[k]=1;stack.push([i,k],[k,j])}
 }
 const result=loop.filter((_,i)=>keep[i]);
 return result.length>=3?result:loop;
}

// Write only geometry made by the renderer, never copy uploaded SVG markup into a download.
export function frameToSVG(frame,color,opacity=100){
 if(!/^#[a-f\d]{6}$/i.test(color)||!Number.isFinite(opacity)||opacity<0||opacity>100)throw Error('颜色或不透明度不正确');
 const body=trace(frame,false);
 if(!body)throw Error('当前帧没有可导出的角色，请停在角色可见的姿态');
 const eyes=trace(frame,true),{width,height}=frame;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">\n`+
  `  <g opacity="${opacity/100}" fill-rule="evenodd">\n`+
  `    <path id="body" fill="${color}" d="${body}"/>\n`+
  (eyes?`    <path id="eyes" fill="#fff" d="${eyes}"/>\n`:'')+
  `  </g>\n</svg>\n`;
}

const formats={
 PNG:'当前帧，透明背景', SVG:'当前帧的平面矢量，保留颜色、眼睛和姿态，不含纹理',
 GIF:'循环动图，白色背景', MP4:'H.264 视频，白色背景', WebM:'VP9 视频，透明背景',
 'Web SDK':'网页播放器、角色数据和离线预览 · ZIP', React:'React 组件、播放器和离线预览 · ZIP', JSON:'角色、表情和动作数据'
}
const groups={Image:['PNG','SVG'],Animation:['GIF','MP4','WebM'],Developer:['Web SDK','React','JSON']}

export function setupExports(serialize,readState){
 async function download(format,id,size,fps,signal,progress){
  const data=JSON.parse(serialize())
  let file=data.name.replace(/\.svg$/i,'').replace(/[\\/:*?"<>|\x00-\x1f]/g,'-').slice(0,80)||'avatar',blob
  if(format==='PNG'){blob=await exportPNG(size);file+=`-${size}.png`}
  else if(format==='SVG'){
   const {color,opacity}=data.controls
   blob=new Blob([frameToSVG(svgFrame(),color,opacity)],{type:'image/svg+xml'});file+='.svg'
  }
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
