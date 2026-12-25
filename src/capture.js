const shotMenu=$('shotMenu'),shotScale=$('shotScale');
function shotToast(message){const t=$('shotToast');t.textContent=message;t.hidden=false;clearTimeout(shotToast.timer);shotToast.timer=setTimeout(()=>t.hidden=true,3400)}
function saveBlob(blob,name){const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(blob);document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
function sourceBlock(cmOverride,first){
 const editorInstance=cmOverride||cm;
 const block=el('div','shotCode cm-s-idea'),cur=editorInstance.getCursor().line;
 const mode=editorInstance.getMode(),state=CodeMirror.startState(mode);
 editorInstance.eachLine(line=>{
  const index=editorInstance.getLineNumber(line);
  const row=el('div','shotRow'+(cur===index?' active':''));
  const body=el('div','shotText');
  row.append(el('div','shotNum',String((first??file().start)+index)),body);
  const stream=new CodeMirror.StringStream(line.text,4);
  if(stream.eol()&&mode.blankLine)mode.blankLine(state);
  while(!stream.eol()){
   stream.start=stream.pos;
   const type=mode.token(stream,state);
   if(stream.start===stream.pos)stream.next();
   const t=stream.current(),extra=t==='self'?' cm-pyself':/^[A-Z]\w*$/.test(t)?' cm-pyclass':'';
   if(type||extra)body.append(el('span',(type?'cm-'+type.replace(/ /g,' cm-'):'')+extra,t));
   else body.append(t)
  }
  block.append(row);
 });
 return block
}
function resultBlock(live,whole){
 const out=el('div','shotOut');
 out.append(el('div','',$(live?'actual':'cmd').textContent));
 if(live){
  const log=$('log').cloneNode(true);log.removeAttribute('id');out.append(log);
 }else out.append(el('div',$('out').className,$('out').value));
 const finish=el('div','finish',$(live?'result':'end').textContent);
 if(!whole)finish.append(el('span','',live?'本机运行':'模拟输出'));
 out.append(finish);
 return out
}
function workspace(root,code,out){
 for(const selector of ['header','main','footer'])root.append(document.querySelector('body > '+selector).cloneNode(true));
 const q=s=>root.querySelector(s);
 q('#editor').replaceChildren(code);
 q('#live').remove();q('#console').replaceWith(out);
 q('#run').hidden=false;q('#shot').disabled=false;q('#hbar').hidden=false;
 q('#runToggle').classList.add('on');
 q('#find').remove();
 q('#shotMore').setAttribute('aria-expanded','false');
 q('#tabs').style.display='flex';
 const aside=q('aside');
 if(treeOpen)aside.style.width=Math.min(520,document.querySelector('body > main aside').offsetWidth||280)+'px';
 for(const sel of ['#run','#upper','#space','#editor','#right','main','.runbody']){
  const n=q(sel);n.style.height='auto';n.style.flex='none'
 }
 q('#right').style.flex='1';q('#space').style.flex='1';
 code.style.height='auto';
 q('#upper').style.minHeight='248px';
 q('.runbody').style.minHeight='150px';
 q('#editor').style.flex='1 0 auto';
 q('#upper').style.flex='1 0 auto';
 q('main').style.flex='1 0 auto';
 root.style.minHeight=Math.max(540,Math.min(innerHeight,1100))+'px';
 if(runOpen)q('#run').style.minHeight=$('run').offsetHeight+'px';
}
function snapshot(kind){
 const live=!$('live').hidden,whole=kind==='whole';
 const root=el('div','shotRoot'+(whole?' whole':''));
 const lh=Math.round(data.font*1.57);
 root.style.setProperty('--size',data.font+'px');root.style.setProperty('--lh',lh+'px');
 root.style.setProperty('--digits',Math.max(18,String(file().start+cm.lineCount()-1).length*7)+'px');
 root.style.setProperty('--num',Math.max(64,String(file().start+cm.lineCount()-1).length*7+39)+'px');
 const code=kind==='out'?null:sourceBlock(),out=kind==='code'?null:resultBlock(live,whole);
 if(whole)workspace(root,code,out);
 else {
  if(code)root.append(code);
  if(kind==='both'){
   const bar=el('div','shotDivider','运行'),name=el('span');
   name.innerHTML=icon('py');name.append(file().name);bar.append(name);root.append(bar)
  }
  if(out)root.append(out);
 }
 return freezeShot(root,whole,kind,lh)
}
function freezeShot(root,whole,kind,lh,ix=false){
 const wrap=el('div');wrap.style.cssText='position:fixed;left:-50000px;top:0;pointer-events:none;visibility:hidden';
 wrap.setAttribute('aria-hidden','true');wrap.append(root);document.body.append(wrap);
 try{
  let w;
  if(whole){
   w=Math.max(ix?960:730,Math.min(innerWidth,2200));
   root.style.width=w+'px';
   const tabs=root.querySelector(ix?'.ixTabs':'#tabs'),a=tabs?.querySelector('.selected');
   if(a&&a.offsetLeft+a.offsetWidth>tabs.clientWidth){
    const shift=Math.max(0,a.getBoundingClientRect().right-tabs.getBoundingClientRect().right+8);
    if(shift>0)tabs.firstElementChild.style.marginLeft=-shift+'px'
   }
  }else{
   if(!root.style.width)root.style.width='max-content';
   w=Math.ceil(Math.min(1480,Math.max(kind==='code'?320:440,root.getBoundingClientRect().width+10)));
   root.style.width=w+'px'
  }
  const h=Math.ceil(root.getBoundingClientRect().height);
  // Preserve the screen's responsive toolbar while the export expands vertically.
  const y0=root.getBoundingClientRect().top;const lines=Array.from(root.querySelectorAll('.shotRow,.shotDivider,.shotOut>div,.finish,.nbResult,.dbGrid tr')).map(n=>Math.floor(n.getBoundingClientRect().top-y0));
  const css=Array.from(document.styleSheets).flatMap(sheet=>Array.from(sheet.cssRules)).map(rule=>rule.media?(matchMedia(rule.conditionText).matches?Array.from(rule.cssRules,r=>r.cssText).join('\n'):''):rule.cssText).join('\n');
  const style=el('style','',css);root.prepend(style);
  const xml=new XMLSerializer().serializeToString(root).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'�');
  return {w,h,xml,lines,lh}
 }finally{wrap.remove()}
}
async function toPNG(shot,scale,start,end){
 const {w,h,xml}=shot,ph=end-start;
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w*scale+'" height="'+ph*scale+'" viewBox="0 '+start+' '+w+' '+ph+'"><foreignObject width="'+w+'" height="'+h+'">'+xml+'</foreignObject></svg>';
 const image=new Image();
 image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
 await image.decode();
 const canvas=document.createElement('canvas');canvas.width=w*scale;canvas.height=ph*scale;
 const ctx=canvas.getContext('2d');ctx.fillStyle='#1e1f22';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0);
 const blob=await new Promise(res=>canvas.toBlob(res,'image/png'));
 canvas.width=1;canvas.height=1;
 if(!blob)throw Error('图片过大，请改用 1×');
 return blob
}
// Store already compressed PNG files as UTF-8 named ZIP entries.
async function zipShots(files){
 const table=Uint32Array.from({length:256},(_,c)=>{for(let k=0;k<8;k++)c=(c>>>1)^((c&1)?0xedb88320:0);return c});
 const pack=(...nums)=>{const a=[];for(const n of nums)a.push(n&255,(n>>>8)&255);return new Uint8Array(a)};
 const parts=[],directory=[];let offset=0,bytes=0;
 for(const [label,blob] of files){
  const name=new TextEncoder().encode(label),len=blob.size;
  let crc=-1;for(const b of new Uint8Array(await blob.arrayBuffer()))crc=(crc>>>8)^table[(crc^b)&255];crc^=-1;
  const common=pack(20,2048,0,0,33,crc,crc>>>16,len,len>>>16,len,len>>>16,name.length,0);
  parts.push(pack(0x4b50,0x0403),common,name,blob);
  directory.push(pack(0x4b50,0x0201,20),common,pack(0,0,0,0,0,offset,offset>>>16),name);
  offset+=30+name.length+len;bytes+=46+name.length
 }
 return new Blob([...parts,...directory,pack(0x4b50,0x0605,0,0,files.length,files.length,bytes,bytes>>>16,offset,offset>>>16,0)],{type:'application/zip'})
}
function toggleShots(open){
 shotMenu.hidden=!open;$('shotMore').setAttribute('aria-expanded',String(open));
 if(open){
  const r=$('shotMore').getBoundingClientRect();
  shotMenu.style.right=Math.max(6,Math.min(innerWidth-shotMenu.offsetWidth-6,innerWidth-r.right))+'px'
 }
}
let snapping=false;
async function makeShot(kind,forAI=false,scaleHint=0,ix=null){
 toggleShots(false);
 if(snapping)return;
 if(!ix&&!$('live').hidden&&kind!=='code'&&(!aiState.signature||aiState.signature!==projectVersion()||!$('result').textContent)){
   return shotToast('请先运行当前版本的代码，再截取本机结果。')
 }
 if(!ix&&busy&&kind!=='code')return shotToast('程序仍在运行，请等输出完成或先停止。');
 const labels={code:'代码',out:'运行结果',both:'代码与结果',whole:'完整界面',pair:'代码和结果分图'};
 const name=ix?ix.name:file().name.replace(/\.py$/i,'')||'Python',target=scaleHint||Number(shotScale.value);
 const live=!ix&&!$('live').hidden;
 if(live&&kind!=='code'&&kind!=='out'&&lastFile!==file())return shotToast('运行记录来自其他文件，请先切回该文件或运行当前文件。');
 snapping=true;$('shot').disabled=true;shotToast('正在生成截图…');
 try{
  const images=(kind==='pair'?['code','out']:[kind]).map(k=>[k,ix?ix.snapshot(k):snapshot(k)]);
  const files=[];
  let reduced=false;
  for(const [k,shot] of images){
   const scale=target===2&&(shot.h>15000||shot.w*shot.h>10000000)?1:target;
   reduced ||= scale!==target;
   const maxH=Math.min(Math.floor(30000/scale),Math.floor(40000000/(shot.w*scale*scale)));
   let y=0,page=0;
   while(y<shot.h){
    let end=Math.min(shot.h,y+maxH);
    if(end<shot.h){
     const anchor=shot.lines.filter(t=>t<=end).pop()||0;
     end=anchor+Math.floor((end-anchor)/shot.lh)*shot.lh
    }
    const suffix=shot.h>maxH?'-'+String(++page).padStart(3,'0'):'';
    const base=k==='out'&&live&&lastFile?lastFile.name.replace(/\.py$/i,''):name;
    files.push([base+'-'+labels[k]+suffix+'.png',await toPNG(shot,scale,y,end)]);y=end;
   }
  }
  if(forAI){shotToast('AI 截图已生成');return files.length===1?files[0][1]:await zipShots(files)}
  if(files.length===1)saveBlob(files[0][1],files[0][0]);
  else saveBlob(await zipShots(files),name+'-'+labels[kind]+'.zip');
  shotToast((files.length===1?'已生成 '+files[0][0]:'已打包 '+files.length+' 张 PNG 图片')+(reduced?' · 长图自动使用 1×':''))
 }catch(e){console.error(e);shotToast('截图未完成。请用 Chrome 或 Edge 打开并重试。')}
 finally{snapping=false;$('shot').disabled=false}
}
$('shot').onclick=()=>makeShot('both');
$('shotMore').onclick=()=>toggleShots(shotMenu.hidden);
shotMenu.querySelectorAll('[data-shot]').forEach(b=>b.onclick=()=>makeShot(b.dataset.shot));
document.addEventListener('click',e=>{if(!shotMenu.hidden&&!e.target.closest('.cameraBox,#shotMenu'))toggleShots(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!shotMenu.hidden){toggleShots(false);$('shotMore').focus()}});
window.addEventListener('resize',()=>{if(!shotMenu.hidden)toggleShots(true)});
