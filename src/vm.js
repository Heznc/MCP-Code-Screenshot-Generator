// The desktop follows the viewport. PNG exports can also use the reference size.
(()=>{
const el=$('vm'),view=$('vmView'),stage=$('vmStage'),canvas=$('vmScreen'),input=$('vmInput'),settings=$('vmSettings');
const home={x:293,y:199,w:737,h:502}, max={x:2,y:121,w:1280,h:706};
const db=key+'.centos',storage=()=>aiMode?sessionStorage:localStorage;
function initial(){return {user:'admin',host:'bogon',dir:'~',name:'worst_fit.c',theme:'day',font:16,box:{...home},full:false,mode:'shell',files:{},history:[],shell:'',cmd:'',free:'',vim:'',insert:false,shown:true}}
let s=initial(),start=true,zoom=false,scroll=0,drag=null,idx=0,ex=null,layout,stamp='',loading=false,ready=false;
try{const stored=JSON.parse(storage().getItem(db));if(stored?.box&&['vim','free','shell'].includes(stored.mode))s={...s,...stored}}catch{}
const skin=new Image();
function load(){
 if(ready||loading)return;
 loading=true;skin.src='data:image/webp;base64,@@SKIN@@';
 skin.decode().then(()=>{ready=true;loading=false;paint()}).catch(()=>{loading=false;shotToast('桌面资源加载失败')})
}
function keep(){try{storage().setItem(db,JSON.stringify(s))}catch{shotToast('草稿空间不足，请先保存文本')}}
const bound=(n,a,b)=>Math.max(a,Math.min(b,n)),box=()=>s.full?max:s.box;
const title=()=>s.user+'@'+s.host+':'+s.dir;
const prompt=()=>'['+s.user+'@'+s.host+' '+(s.dir.split('/').pop()||'/')+']'+(s.user==='root'?'# ':'$ ');
const fileID=(n=s.name)=>s.dir+'/'+n;
const unsaved=()=>s.vim!==(s.vimBase??s.files[fileID()]??'');
const names=()=>Object.keys(s.files).filter(n=>n.slice(0,n.lastIndexOf('/'))===s.dir).map(n=>n.split('/').pop());
const path=()=>s.dir.replace(/^~/,s.user==='root'?'/root':'/home/'+s.user);
const fname=n=>n&&!/[\\/:*?"<>|\x00-\x1f]/.test(n)&&n!=='.'&&n!=='..';
const value=()=>s.mode==='shell'?'cmd':s.mode;
const prefix=()=>s.mode==='shell'?s.shell+prompt():'';
const text=()=>prefix()+s[value()];
function focus(){if(!el.hidden&&!settings.open&&!document.querySelector("dialog[open]"))input.focus({preventScroll:true})}
function sync(pos){
 input.value=ex!==null?ex:s[value()]; input.readOnly=s.mode==='vim'&&!s.insert&&ex===null;
 const at=pos??(input.readOnly?0:input.value.length);input.setSelectionRange(at,at);scroll=0;
 idx=s.history.length;paint();focus();keep()
}
let active=null,anchor=null;
function dismiss(){
 if(!active)return;
 active.hidden=true;anchor?.setAttribute('aria-expanded','false');active=anchor=null
}
function menu(id,b,x,y){
 const m=$(id),same=active===m&&anchor===b&&b;
 dismiss();if(same)return;
 toggleShots(false);
 if(id==='workspaceList'){
  m.classList.toggle('dark',el.hidden&&(!$('ide').dataset.ws||$('ide').classList.contains('dark')));
  for(const b of m.querySelectorAll('[data-ws]'))b.setAttribute('aria-pressed',b.dataset.ws===$('ide').dataset.ws);
  $('toPy').setAttribute('aria-pressed',el.hidden&&$('ide').hidden);
  $('toVM').setAttribute('aria-pressed',!el.hidden)
 }
 if(b){const r=b.getBoundingClientRect();x=Math.max(3,r.left-2);y=r.bottom+(b.id==='pyApp'?11:1);b.setAttribute('aria-expanded','true')}
 $('vmToggle').textContent=s.shown?'最小化终端':'显示终端';
 el.querySelectorAll('[data-call="vmTerm"]').forEach(t=>t.disabled=!s.shown);
 active=m;anchor=b;m.hidden=false;
 m.style.left=bound(x,4,innerWidth-m.offsetWidth-4)+'px';
 m.style.top=bound(y,4,innerHeight-m.offsetHeight-4)+'px';
 m.querySelector('button:enabled')?.focus({preventScroll:true})
}
window.showSwitcher=b=>menu('workspaceList',b);
for(const id of ['pyApp','vmApp'])$(id).onclick=()=>menu('workspaceList',$(id));
const targets=[
 ['vmApp',0,0,25,24],
 ['文件',3,25,57,34,'vmFileMenu'],['编辑',60,25,55,34,'vmEditMenu'],
 ['查看',115,25,55,34,'vmViewMenu'],['虚拟机',170,25,76,34,'vmModeMenu'],
 ['选项卡',246,25,63,34,'vmTabs'],['帮助',309,25,57,34,'vmHelpMenu'],
 ['截图与文件',477,26,32,31,'vmFileMenu'],['切换全屏',641,25,30,31,'vmFullscreen'],
 ['打开终端',715,25,30,32,'vmToggle'],['调整显示',757,25,46,33,'vmViewMenu'],
 ['窗口缩放',1191,0,42,24,'vmFullscreen']
].map(([name,x,y,w,h,id])=>{
 const t=id?document.createElement('button'):$('vmApp');
 if(id){
  t.className='vmHit';t.title=name;t.setAttribute('aria-label',name);
  if(id.endsWith('Menu')||id==='vmTabs'){t.setAttribute('aria-controls',id);t.setAttribute('aria-expanded','false')}
  t.onclick=()=>id==='vmFullscreen'?$(id).click():id==='vmToggle'?(s.shown?focus():$(id).click()):menu(id,t);
  $('vmBar').append(t)
 }
 return {t,x,y,w,h}
});
function hits(){
 for(const {t,x,y,w,h} of targets){
  Object.assign(t.style,{left:(x>1100?x+W-1284:x)/W*100+'%',top:y/H*100+'%',width:w/W*100+'%',height:h/H*100+'%'})
 }
}
document.addEventListener('pointerdown',e=>{
 if(active&&!active.contains(e.target)&&!e.target.closest('#pyApp,.vmHit,.ixLogo'))dismiss()
},true);
document.addEventListener('keydown',e=>{
 if(!active||e.target.tagName==='SELECT'&&e.key!=='Escape')return;
 if(e.key==='Escape'){
  e.preventDefault();e.stopImmediatePropagation();const a=anchor;dismiss();if(el.hidden)a?.focus();else focus()
 }else if(['ArrowUp','ArrowDown','Home','End'].includes(e.key)){
  e.preventDefault();const items=Array.from(active.querySelectorAll('button:enabled,select'));
  const n=items.indexOf(document.activeElement);
  items[e.key==='Home'?0:e.key==='End'?items.length-1:(n+(e.key==='ArrowDown'?1:-1)+items.length)%items.length]?.focus()
 }
},true);
document.querySelectorAll('.vmMenu').forEach(m=>{
 m.addEventListener('click',e=>{if(e.target.closest('button'))dismiss()},true);
 m.addEventListener('focusout',e=>{if(e.relatedTarget&&!m.contains(e.relatedTarget)&&!e.relatedTarget.closest('.vmHit,#pyApp,.ixLogo')&&active===m)dismiss()})
});
el.querySelectorAll('[data-call]').forEach(t=>t.onclick=()=>$(t.dataset.call).click());
$('vmToggle').onclick=()=>{s.shown=!s.shown;paint();focus();keep()};
$('vmFullscreen').onclick=()=>{actions.full();focus()};
$('vmSelect').onclick=()=>{focus();input.select();paint()};
$('vmCopy').onclick=async()=>{
 const v=input.value.slice(input.selectionStart,input.selectionEnd)||text();
 try{await navigator.clipboard.writeText(v);shotToast('已复制')}catch{shotToast('请选中文字后按 Ctrl + C')};focus()
};
canvas.oncontextmenu=e=>{e.preventDefault();menu('vmQuick',null,e.clientX,e.clientY)};
stage.addEventListener('scroll',dismiss);
window.addEventListener('resize',dismiss);

let W=1284,H=883;
function fitBox(b,fromW,fromH,toW,toH){
 const w=Math.min(b.w,toW-4),h=Math.min(b.h,toH-177);
 const px=(b.x-2)/Math.max(1,fromW-4-b.w),py=(b.y-121)/Math.max(1,fromH-177-b.h);
 return {x:2+Math.round(bound(px,0,1)*(toW-w-4)),y:121+Math.round(bound(py,0,1)*(toH-h-177)),w,h}
}
function resize(){
 const sw=stage.clientWidth,sh=stage.clientHeight;if(!sw||!sh)return;
 // Preserve native font sizes at ordinary desktop resolutions.
 const ratio=Math.min(sw/1284,sh/883);
 const r=zoom==='one'?1:zoom?ratio:Math.min(sw/1000,sh/705,Math.max(1,ratio));
 W=zoom?1284:bound(Math.round(sw/r),1000,4096);
 H=zoom?883:bound(Math.round(sh/r),705,3200);
 max.w=W-4;max.h=H-177;
 if(!s.frame||s.frame[0]!==W||s.frame[1]!==H){
  s.box=fitBox(s.box,...(s.frame||[1284,883]),W,H);s.frame=[W,H]
 }
 $('vmW').max=max.w;$('vmH').max=max.h;
 const vw=zoom==='one'?1284:zoom?Math.round(W*r):sw;
 const vh=zoom==='one'?883:zoom?Math.round(H*r):sh;
 view.style.width=vw+'px';view.style.height=vh+'px';
 // Size the preview backing store to the display. Never resample PNG exports.
 const dpr=Math.min(devicePixelRatio||1,Math.sqrt(24000000/(vw*vh)),8192/Math.max(vw,vh));
 const pw=Math.max(1,Math.round(vw*dpr)),ph=Math.max(1,Math.round(vh*dpr));
 if(canvas.width!==pw)canvas.width=pw;
 if(canvas.height!==ph)canvas.height=ph;
 view.style.setProperty('--vmFont',Math.min(vw/W,vh/H)*13+'px');
 hits();for(const [id,z] of [['vmFit',false],['vmRatio','ratio'],['vmZoom','one']])$(id).setAttribute('aria-pressed',String(zoom===z))
}
for(const [id,z] of [['vmFit',false],['vmRatio','ratio'],['vmZoom','one']]){
 $(id).onclick=()=>{zoom=z;resize();stage.scrollTo(0,0);paint();focus()}
}
function resizePreview(){if(!el.hidden){resize();paint()}}
new ResizeObserver(resizePreview).observe(stage);
function watchDensity(){
 const mq=matchMedia('(resolution: '+window.devicePixelRatio+'dppx)');
 mq.addEventListener('change',()=>{resizePreview();watchDensity()},{once:true})
}
watchDensity();
$('toVM').onclick=()=>{
 if(!$('ide').hidden)ideLeave();
 toggleShots(false);el.hidden=false;document.querySelectorAll('body>header,body>main,body>footer').forEach(n=>n.inert=true);
 resize();load();if(start){start=false;sync()}else{focus();paint()}
};
$('toPy').onclick=()=>{
 if(!$('ide').hidden)ideLeave();
 el.hidden=true;document.querySelectorAll('body>header,body>main,body>footer').forEach(n=>n.inert=false);
 cm.refresh();if(busy&&!$('live').hidden)$('line').focus();else cm.focus()
};

function toggleMax(){if(s.shown)s.full=!s.full;s.shown=true;paint();focus();keep()}
$('vmSize').onclick=toggleMax;
$('vmViewMenu').addEventListener('click',e=>{if(e.target.closest('button'))focus()});
$('vmRestore').onclick=()=>{s.box=fitBox(home,1284,883,W,H);s.full=false;s.shown=true;paint();focus();keep()};
function mode(m){
 if(m==='free'&&!s.free)s.free=s.mode==='vim'?s.vim:s.shell+prompt()+s.cmd;
 if(s.mode==='vim'&&ex!==null)ex=null;
 s.mode=m;s.shown=true;sync()
}
el.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>mode(b.dataset.mode));

function prefs(){
 const cfg={User:s.user,Host:s.host,Dir:s.dir,Name:s.name,Theme:s.theme,Font:s.font,W:box().w,H:box().h};
 for(const [n,v] of Object.entries(cfg))$('vm'+n).value=v;
 settings.showModal()
}
$('vmConfig').onclick=prefs;
$('vmCancel').onclick=()=>settings.close();
settings.onclose=()=>focus();
$('vmForm').onsubmit=e=>{
 e.preventDefault();
 const val=k=>$('vm'+k).value.trim(),w=+val('W'),h=+val('H');
 if(!fname(val('Name'))||!val('User')||!val('Host')||!val('Dir'))return alert('请检查文件名、路径和账号。');
 Object.assign(s,{user:val('User'),host:val('Host'),dir:val('Dir').replace(/\/+$/,'')||'/',name:val('Name'),theme:val('Theme'),font:+val('Font')});
 s.full=w===max.w&&h===max.h;
 if(!s.full)s.box={w,h,x:bound(s.box.x,2,W-2-w),y:bound(s.box.y,121,H-56-h)};
 settings.close();s.shown=true;paint();keep()
};
$('vmReset').onclick=()=>{
 if(!confirm('清除所有模拟终端记录和虚拟文件？Python 草稿会保留。'))return;
 s=initial();resize();ex=null;settings.close();sync()
};
$('vmClear').onclick=()=>{
 if(text().trim()&& !confirm('清空当前模式的显示和输入？已写入的虚拟文件会保留。'))return;
 s[value()]='';if(s.mode==='shell')s.shell='';ex=null;s.shown=true;sync()
};
function download(blob,name){
 const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(blob);a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),15000)
}
$('vmSave').onclick=()=>{download(new Blob([text()],{type:'text/plain;charset=utf-8'}),s.mode==='vim'?s.name:'terminal.txt');focus()};
$('vmRead').onclick=()=>$('vmFile').click();
$('vmFile').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 if(f.size>150000)return shotToast('请选择小于 150 KB 的文本');
 const a=(await f.text()).replace(/\r\n?/g,'\n');
 if(a.includes('\0')||!fname(f.name))return shotToast('需要有效的文本文件');
 const m=/\.(txt|log|md)$/i.test(f.name)?'free':'vim';
 if(s[m]&&!confirm('替换当前的'+(m==='free'?'自定义记录':'编辑内容')+'？'))return;
 s[m]=a;if(m==='vim'){s.name=f.name;s.insert=false;s.vimBase=a;s.files[fileID()]=a}
 s.mode=m;s.shown=true;ex=null;sync(0)
};
function emitLine(a){if(a)s.shell+=a+(a.endsWith('\n')?'':'\n');s.shell=s.shell.slice(-80000)}
function openVim(n){
 if(!fname(n))return emitLine('vim: 文件名无效');
 if(unsaved()&&!confirm('放弃当前未写入的 Vim 内容并打开 '+n+'？'))return;
 s.name=n;s.vim=s.vimBase=s.files[fileID()]??'';s.insert=false;s.mode='vim'
}
function command(){
 const str=s.cmd.trim(),[a,...args]=str.split(/\s+/),b=args[0],n=args.join(' ');
 emitLine(prompt()+s.cmd);s.cmd='';
 if(str){s.history.push(str);s.history=s.history.slice(-200)}
 switch(a){
 case '':break;
 case 'clear':s.shell='';break;
 case 'pwd':emitLine(path());break;
 case 'whoami':emitLine(s.user);break;
 case 'hostname':emitLine(s.host);break;
 case 'date':emitLine(new Date().toLocaleString('zh-CN'));break;
 case 'echo':emitLine(str.slice(4).trim().replace(/^(['"])(.*)\1$/,'$2')||'\n');break;
 case 'history':emitLine(s.history.map((l,i)=>'  '+(i+1)+'  '+l).join('\n'));break;
 case 'cd':{
  const q=(n||'~').replace(/^Desktop$/,'桌面'),parts=/^(~|\/)/.test(q)?[]:s.dir.split('/').filter(Boolean);
  for(const t of q.split('/'))if(t==='..'){if(parts[0]==='~'&&parts.length===1){parts.pop();if(s.user!=='root')parts.push('home')}else parts.pop()}else if(t&&t!=='.')parts.push(t);
  s.dir=(parts[0]==='~'?'':'/')+parts.join('/');break
 }
 case 'ls':emitLine([...(s.dir==='~'?['桌面','文档','下载']:[]),...names()].join('  '));break;
 case 'cat':emitLine(s.files[fileID(n)]??('cat: '+n+': 没有那个文件或目录'));break;
 case 'vi':case 'vim':openVim(n||s.name);break;
 case 'help':emitLine('模拟命令  pwd  cd  ls  echo  cat  vim  whoami  hostname  date  history  clear\n需要其他输出时，切换到“自定义记录”。');break;
 case 'gcc':case 'python':case 'python3':shotToast('这里不执行程序。可切换到自定义记录粘贴输出。');break;
 default:emitLine('bash: '+a+': 未找到命令')
 }
 s.shown=true;sync()
}
let savedPos=0;
function finishEx(){
 const q=ex.slice(1).trim();ex=null;
 if(['w','wq','x'].includes(q)){s.files[fileID()]=s.vimBase=s.vim;shotToast('已写入虚拟文件 '+s.name)}
 if(q==='q'&&unsaved()){shotToast('尚未写入，请用 :wq 或 :q!');return sync(savedPos)}
 if(['q','q!','wq','x'].includes(q)){
  if(q==='q!')s.vim=s.vimBase=s.files[fileID()]??'';
  s.mode='shell';return sync()
 }
 if(q!=='w')shotToast('支持 :w、:wq、:q 和 :q!');
 sync(savedPos)
}
function place(pos){pos=bound(pos,0,input.value.length);input.setSelectionRange(pos,pos);scroll=0;paint()}
input.oninput=()=>{if(ex!==null)ex=input.value;else s[value()]=input.value;scroll=0;paint();keep()};
input.onselect=()=>{if(!el.hidden)paint()};
input.onkeyup=e=>{if(!el.hidden&&/^(Arrow|End|Home|Page)/.test(e.key)){scroll=0;paint()}};
input.onkeydown=e=>{
 if(e.isComposing)return;
 const k=e.key,ctrl=e.ctrlKey||e.metaKey,p=input.selectionStart;
 if(ctrl&&k.toLowerCase()==='s'){e.preventDefault();return $('vmSave').click()}
 if(ctrl&&k.toLowerCase()==='o'){e.preventDefault();return $('vmRead').click()}
 if(!s.shown){e.preventDefault();return}
 if(k==='Tab'&&s.mode==='shell'&&!e.shiftKey){e.preventDefault();return}
 if(s.mode==='shell'){
  if(k==='Enter'&&!e.shiftKey){e.preventDefault();command()}
  else if(k==='ArrowUp'||k==='ArrowDown'){e.preventDefault();const j=bound(idx+(k==='ArrowUp'?-1:1),0,s.history.length);s.cmd=s.history[j]||'';sync();idx=j}
  else if(ctrl&&k==='l'){e.preventDefault();s.shell='';sync()}
  return
 }
 if(s.mode==='vim'){
  if(k==='Escape'){e.preventDefault();let at=ex!==null?savedPos:p;ex=null;s.insert=false;sync(at);return}
  if(ex!==null){if(k==='Enter'){e.preventDefault();finishEx()}return}
  if(!s.insert&&!ctrl){
   if(k===':'){e.preventDefault();savedPos=p;ex=':';sync();return}
   if(['i','a','A','I','o'].includes(k)){
    e.preventDefault();const end=(s.vim+'\n').indexOf('\n',p);
    if(k==='o')s.vim=s.vim.slice(0,end)+'\n'+s.vim.slice(end);
    s.insert=true;sync(k==='a'?Math.min(end,p+1):k==='A'?end:k==='I'?s.vim.slice(0,p).lastIndexOf('\n')+1:k==='o'?end+1:p);return
   }
   if(k==='h'||k==='l'||k==='G'){e.preventDefault();place(k==='G'?s.vim.length:p+(k==='h'?-1:1));return}
   if(k==='j'||k==='k'){e.preventDefault();moveLine(k==='j'?1:-1);return}
   if(k==='x'){e.preventDefault();s.vim=s.vim.slice(0,p)+s.vim.slice(p+1);sync(p);return}
   if(k.length===1)shotToast('按 i 进入插入模式，或粘贴代码')
  }
 }
 if(k==='Tab'&&!input.readOnly){e.preventDefault();input.setRangeText('    ',p,input.selectionEnd,'end');input.oninput()}
 if(['ArrowUp','ArrowDown'].includes(k)&&!e.shiftKey&&!ctrl&&ex===null){
  e.preventDefault();moveLine(k==='ArrowUp'?-1:1)
 }
};
input.onpaste=e=>{
 if(s.mode==='shell'&&/[\r\n]/.test(e.clipboardData.getData('text/plain').trim())){
  e.preventDefault();if(s.free&&!confirm('将多行文本粘贴为自定义记录？会替换原有自定义记录。'))return;
  s.free=e.clipboardData.getData('text/plain').replace(/\r\n?/g,'\n');s.mode='free';sync();return
 }
 if(s.mode==='vim'&&input.readOnly){e.preventDefault();input.readOnly=false;s.insert=true;input.setRangeText(e.clipboardData.getData('text/plain'),input.selectionStart,input.selectionEnd,'end');input.oninput()}
};
function moveLine(d){
 const p=input.selectionStart,a=input.value.split('\n'),l=input.value.slice(0,p).split('\n'),i=l.length-1,j=bound(i+d,0,a.length-1);
 place(a.slice(0,j).reduce((n,b)=>n+b.length+1,0)+Math.min(a[j].length,l[i].length))
}

const fontUI='"Segoe UI","Microsoft YaHei UI",sans-serif';
const fontMono='Consolas,"Cascadia Mono","Microsoft YaHei UI",monospace';
const wide=c=>c.codePointAt(0)>255?2:1;
function clock(){const d=new Date();return '日一二三四五六'[d.getDay()]+'  '+[d.getHours(),d.getMinutes()].map(v=>('0'+v).slice(-2)).join(':')}
function gradient(c,y,h,a,b){const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function label(c,t,x,y,f,color,align='left',maxW=1500){
 const tr=c.getTransform();
 const u=(Math.round(x*tr.a+tr.e)-tr.e)/tr.a,v=(Math.round(y*tr.d+tr.f)-tr.f)/tr.d;
 c.fillStyle=color;c.font=f;c.textAlign=align;c.fillText(t,u,v,maxW);c.textAlign='left'
}
const menus=['文件(F)','编辑(E)','查看(V)','虚拟机(M)','选项卡(T)','帮助(H)'];
targets.slice(1,7).forEach(({t},i)=>{t.textContent=menus[i];t.classList.add('vmNative')});
const termMenus=['文件(F)','编辑(E)','查看(V)','搜索(S)','终端(T)','帮助(H)'];
function desktop(c,width,height){
 const left=width-1284,foot=height-56;
 rect(c,0,0,width,height,'#fff');
 rect(c,0,23,width,1,'#dedede');
 rect(c,0,59,width,2,'#9a9a9a');
 rect(c,0,61,width,32,'#e5e6e7');
 c.drawImage(skin,0,0,18,18,3,3,18,18);
 label(c,'CentOS 7 64 位 - VMware Workstation',37,17,'13px '+fontUI,'#111');
 controls(c,width-120,12,47,'#111',false);
 if(c.canvas!==canvas)menus.forEach((m,i)=>{
  const {x,w}=targets[i+1];
  label(c,m,x+w/2,45,'13px '+fontUI,'#090909','center',w-3)
 });
 c.drawImage(skin,24,0,440,32,370,25,440,32);
 c.fillStyle='#fff';c.strokeStyle='#bcbec0';c.beginPath();c.roundRect(5.5,65.5,135,29,[4,4,0,0]);c.fill();c.stroke();
 c.drawImage(skin,0,22,19,18,9,71,19,18);
 label(c,'CentOS 7 64 位',31,85,'600 12px '+fontUI,'#111','left',88);
 label(c,'×',124,85,'bold 17px '+fontUI,'#b9b9b9');
 rect(c,0,93,width,27,gradient(c,93,27,'#ebebeb','#cacaca'));
 rect(c,0,120,width,1,'#686868');
 c.drawImage(skin,0,43,16,16,7,99,16,16);
 const panel=(t,x)=>label(c,t,x,112,'600 15px '+fontUI,'#484848');
 const arrow=x=>{c.beginPath();c.moveTo(x,104);c.lineTo(x+10,104);c.lineTo(x+5,109);c.fillStyle='#565656';c.fill()};
 panel('应用程序',31);arrow(100);panel('位置',129);arrow(166);
 if(s.shown){
  c.drawImage(skin,275,35,24,22,190,96,24,22);
  panel('终端',216);arrow(252)
 }
 label(c,clock(),1135+left,111,'600 15px '+fontUI,'#4a4a4a','center');
 c.drawImage(skin,28,35,70,21,width-78,96,70,21);
 rect(c,0,121,width,height-177,'#dedede');
 {
  const g=c.createRadialGradient(width*.57,height*.62,0,width*.54,height*.54,width*.62);
  ['#f3faf6','#a5d7db','#81abc8','#4a7e99','#0d425d'].forEach((v,i)=>g.addColorStop(i/4,v));
  rect(c,2,121,width-4,height-177,g)
 }
 rect(c,0,foot,width,35,gradient(c,foot,35,'#eee','#c9c9c9'));
 rect(c,0,foot,width,1,'#767676');
 rect(c,3,foot+2,263,31,s.shown?'#aaa':'#cdcdcd');
 c.drawImage(skin,275,35,24,22,10,foot+7,24,22);
 label(c,title(),38,foot+23,'600 13px '+fontUI,'#404040','left',217);
 label(c,'1 / 4',width-33,foot+23,'600 15px Consolas, monospace','#555','center');
 rect(c,0,foot+34,width,1,'#747474');
 rect(c,0,foot+35,width,21,'#e5e6e7');
 label(c,'要将输入定向到该虚拟机，请将鼠标指针移入其中或按 Ctrl+G。',2,foot+51,'12px '+fontUI,'#141414');
 c.drawImage(skin,108,35,157,17,width-158,foot+37,157,17);
 const sprite=(x,w,h,dy,t)=>{
  if(dy+73>foot)return;
  c.save();c.translate(90-Math.floor(w/2),dy);
  c.clip(new Path2D(x===0?'M7 5H23L27 9H49V13H50V42Q49 46 46 46H9Q5 46 5 42V17L7 15Z':
   x===62?'M6 10Q5 6 16 5L27 1L33 4Q44 4 44 11L39 40Q38 48 25 48Q11 48 10 40Z':
   'M5 5H28L41 17V46Q40 49 37 49H8Q4 49 4 46Z'));
  c.drawImage(skin,x,65,w,h,0,0,w,h);c.restore();
  c.save();c.shadowColor='#000';c.shadowBlur=2;c.shadowOffsetY=1;
  label(c,t,91,dy+68,'14px '+fontUI,'white','center',146);c.restore()
 };
 sprite(0,56,51,141,'home');sprite(62,50,50,242,'Trash');
 Object.keys(s.files).filter(n=>/\/(桌面|Desktop)\/[^/]+$/.test(n)).slice(0,4)
 .forEach((n,i)=>sprite(120,46,52,341+100*i,n.split('/').pop()));
}
function controls(c,x,y,step,ink,bold){
 c.save();c.lineWidth=bold?2:1;c.strokeStyle=ink;
 const pos=v=>bold?Math.round(v):Math.floor(v)+.5;
 const line=(a,b,d,e)=>{c.beginPath();c.moveTo(pos(a),pos(b));c.lineTo(pos(d),pos(e));c.stroke()};
 line(x-3,y+(bold?3:0),x+3,y+(bold?3:0));
 x+=step;c.strokeRect(pos(x-3),pos(y-3),6,6);
 x+=step;line(x-3,y-3,x+3,y+3);line(x-3,y+3,x+3,y-3);
 c.restore()
}
function palette(){
 const dark=s.theme==='night';
 return dark?['#292c30','#e8e8e8','#89b7ff','#a8ce83','#ec8888','#cda4ec','#ffba78']:
 ['#fff','#2e3436','#3465a4','#4e9a06','#ed0808','#85458d','#ce5c00']
}
function measure(w,h){
 const f=s.font,lh=f+2,cw=f*9/16,vim=s.mode==='vim',cols=Math.floor((w-17)/cw),rows=Math.floor((h-68)/lh)-(vim?1:0);
 const pre=prefix(),str=text(),offset=pre.length;
 const cur=offset+(ex!==null?savedPos:input.selectionDirection==='backward'?input.selectionStart:input.selectionEnd);
 let lines=[[]],ri=0,col=0,cy=0,cx=0,ln=1,lc=0,cline=1,ccol=1;
 const wrap=()=>{lines.push([]);ri++;col=0};
 const re=/\/\/[^\n]*|\/\*[\s\S]*?\*\/|^\s*#(?:include|define|ifdef|ifndef|endif|else|pragma)\b[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\b(?:int|void|float|typedef|struct|double|char|short|long|signed|unsigned|const|static|enum|class|def|for|while|do|if|else|return|break|switch|case|continue|import|from|in|True|False|None)\b|\b\d+(?:\.\d+)?\b/gm;
 let i=0;
 function piece(t,k){
  for(const ch of t){
   let n=ch==='\t'?4-col%4:wide(ch);
   if(ch!=='\n'&&col+n>cols)wrap();
   if(i===cur){cy=ri;cx=col;cline=ln;ccol=lc+1}
   if(ch==='\n'){wrap();ln++;lc=0}
   else{lines[ri].push({ch,k,col,n,i});col+=n;lc+=n}
   i+=ch.length
  }
 }
 if(vim)for(const m of str.matchAll(re)){
  piece(str.slice(i,m.index),1);
  const t=m[0],a=t.trim();
  if(a.startsWith('#')){
   for(const seg of t.split(/(\b\d+\b|<[^>\n]+>)/))piece(seg,/^\d|^</.test(seg)?4:5)
  }else piece(t,a.startsWith('/')?2:/^["'\d]/.test(a)?4:/^(for|while|if|else|return|break|continue|switch|case|do)$/.test(a)?6:3)
 }
 piece(str.slice(i),1);
 if(cur===str.length){if(col===cols)wrap();cy=ri;cx=col;cline=ln;ccol=lc+1}
 const maxTop=Math.max(0,lines.length-rows),base=bound(cy-rows+1,0,maxTop);
 scroll=bound(scroll,-base,maxTop-base);const top=base+scroll;
 return {str,offset,lines,maxTop,base,top,cx,cy,cline,ccol,cw,lh,cols,rows,f}
}
function frame(c,x,y,w,h,L){
 const {offset,lines,top,cx,cy,cline,ccol,cw,lh,cols,rows,f}=L;
 const pal=palette(),vim=s.mode==='vim';
 c.save();c.translate(x,y);
 c.save();c.beginPath();c.roundRect(.5,.5,w-1,h-1,s.full?0:[5,5,0,0]);c.fillStyle='#eee';
 if(!s.full){c.shadowBlur=8;c.shadowColor='#0007';c.shadowOffsetY=3}
 c.fill();c.restore();c.save();c.clip();
 rect(c,0,0,w,38,gradient(c,0,38,'#fff','#ebebeb'));
 rect(c,0,37,w,30,'#ececec');
 termMenus.forEach((m,i)=>label(c,m,8+i*66,58,'15px '+fontUI,'#272c30','left',62));
 rect(c,1,66,w-2,1,'#d5d5d5');
 controls(c,w-94,19,37,'#50636a',true);
 label(c,title(),w/2,24,'bold 14px '+fontUI,'#4c626b','center',w-236);
 label(c,'模拟终端',13,23,'12px '+fontUI,'#828c92');
 rect(c,1,67,w-2,h-68,pal[0]);rect(c,w-14,67,13,h-68,s.theme==='day'?'#ececec':'#42454a');
 const track=h-74,thumb=Math.max(20,track*Math.min(1,rows/lines.length)),sy=70+(track-thumb)*top/Math.max(1,lines.length-rows);
 L.track=track;L.thumb=thumb;L.sy=sy;
 c.beginPath();c.roundRect(w-11,sy,7,thumb,3.5);c.fillStyle=s.full?'#8e9394':'#b6b6b6';c.fill();
 const a=input.selectionStart+offset,b=input.selectionEnd+offset;
 const mono=f+'px '+fontMono,base=Math.ceil(f*.85)+1;
 c.font=mono;
 const tr=c.getTransform(),widths=new Map();
 const snapX=u=>(Math.round(u*tr.a+tr.e)-tr.e)/tr.a;
 const snapY=v=>(Math.round(v*tr.d+tr.f)-tr.f)/tr.d;
 for(let j=0;j<rows;j++){
  const row=lines[top+j],yy=68+j*lh;
  if(!row){if(vim)label(c,'~',2,yy+base,mono,pal[2]);continue}
  for(const g of row){
   const x0=2+g.col*cw;
   const caret=g.col===cx&&top+j===cy&&ex===null&&a===b;
   const sel=g.i>=a&&g.i<b&&ex===null;
   if(sel||caret)rect(c,x0,yy,g.n*cw,lh,caret?pal[1]:'#4687cd');
   if(g.ch!=='\t'){c.fillStyle=caret?pal[0]:sel?'white':pal[g.k];if(!widths.has(g.ch))widths.set(g.ch,c.measureText(g.ch).width);
    c.fillText(g.ch,snapX(x0+(g.n*cw-widths.get(g.ch))/2),snapY(yy+base))}
  }
  if(top+j===cy&&ex===null&&a===b&&(!row.length||cx>row[row.length-1].col))rect(c,2+cx*cw,yy,cw,lh,pal[1])
 }
 if(vim){
  const msg=ex!==null?ex:s.insert?'-- 插入 --':'"'+s.name+'" '+(s.files[fileID()]===undefined?'[新文件]':s.vim!==s.files[fileID()]?'[已修改]':'');
  const yy=h-5;
  label(c,msg,2,yy,(s.insert?'bold ':'')+mono,pal[1],'left',w-21*cw);
  if(ex!==null)rect(c,2+input.selectionStart*cw,h-lh-1,cw,lh,pal[1]);
  label(c,s.vim?cline+','+ccol:'0,0-1',w-20*cw,yy,mono,pal[1]);
  label(c,lines.length<=rows?'全部':top===0?'顶端':top===L.maxTop?'底端':Math.round(top/L.maxTop*100)+'%',w-3*cw,yy,mono,pal[1],'right')
 }
 c.restore();if(!s.full){c.strokeStyle='#0003';c.stroke()}c.restore()
}
function render(c,only,width=W,height=H){
 const {x,y,w,h}=s.full?{x:2,y:121,w:width-4,h:height-177}:fitBox(s.box,W,H,width,height);
 if(!only)desktop(c,width,height);
 const result=measure(w,h);
 if(s.shown||only)frame(c,only?0:x,only?0:y,w,h,result);
 return result
}
function paint(){
 if(el.hidden||!ready)return;
 const c=canvas.getContext('2d');
 c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
 c.imageSmoothingQuality='high';
 layout=render(c,false);
 const {x,y,w,h}=box(),L=layout;
 input.style.left=(x+2+L.cx*L.cw)/W*100+'%';
 input.style.top=(y+68+bound(L.cy-L.top,0,L.rows-1)*L.lh)/H*100+'%';
 el.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===s.mode)));
 $('vmSizeText').textContent=!s.shown?'打开终端':s.full?'还原':'最大化';
 $('vmTerm').disabled=!s.shown;
 put('vmGeometry',w+' × '+h+' px  ·  '+L.cols+' 列 × '+L.rows+' 行');
 put('vmHint',!s.shown?'单击左下角任务栏恢复终端':s.mode==='shell'?'模拟终端　输入 help 查看命令　·　拖动标题栏移动，双击最大化，拖动边缘缩放':s.mode==='free'?'自定义记录　直接编辑命令与输出，Ctrl + A 全选替换':s.insert?'Vim 插入　Esc 退出插入，输入 :wq 并回车保存退出':'Vim 普通　按 i 进入插入模式，支持粘贴代码和 :wq');
 stamp=clock()
}
function capture(only,opts=null){
 if(!ready)return;
 const {w,h}=box(),r=opts?.scale??+$('vmScale').value;
 const temp=document.createElement('canvas');
 const standard=!only&&(opts?.layout??$('vmLayout').value)==='standard',width=standard?1284:W,height=standard?883:H;
 temp.width=r*(only?w:width);temp.height=r*(only?h:height);
 const ctx=temp.getContext('2d');ctx.scale(r,r);const oldScroll=scroll;render(ctx,only,width,height);scroll=oldScroll;
 if(opts)return new Promise((resolve,reject)=>temp.toBlob(b=>b?resolve(b):reject(Error('导出失败'))));
 temp.toBlob(b=>{if(!b)return shotToast('导出失败');download(b,'CentOS7-'+(only?'Terminal':'VM')+'-'+s.mode+'.png');shotToast('已导出 '+temp.width+' × '+temp.height+' PNG')});
 focus()
}
$('vmTerm').onclick=()=>capture(true);$('vmAll').onclick=()=>capture(false);
setInterval(()=>{if(!el.hidden&&stamp!==clock())paint()},10000);
function point(e){
 const r=canvas.getBoundingClientRect();
 return [Math.round((e.clientX-r.left)*W/r.width),Math.round((e.clientY-r.top)*H/r.height)]
}
function hit(X,Y){
 const {x,y,w,h}=box(),u=X-x,v=Y-y;
 if(Y>=H-55&&Y<=H-22&&X<=266||Y>92&&Y<121&&X>187&&X<270||Y>24&&Y<60&&X>710&&X<747)return 'task';
 if(!s.shown||u< -4||v< -4||u>w+4||v>h+4)return 'desk';
 if(!s.full){
  const edge=(v<5?'n':v>h-6?'s':'')+(u<5?'w':u>w-6?'e':'');
  if(edge)return edge
 }
 if(v<36)return u>w-38?'close':u>w-75?'max':u>w-112?'min':'move';
 if(v<67)return u<63?'vmFileMenu':u<130?'vmEditMenu':u<195?'vmViewMenu':u<262?'search':u<327?'vmModeMenu':u<404?'vmHelpMenu':'desk';
 if(u>w-14)return 'scroll';
 return 'text'
}
function position(X,Y){
 const {x,y}=box(),L=layout;
 if(Math.floor((Y-y-68)/L.lh)+L.top>=L.lines.length)return input.value.length;
 const ri=bound(Math.floor((Y-y-68)/L.lh)+L.top,0,L.lines.length-1);
 const row=L.lines[ri],col=(X-x-2)/L.cw;
 const g=row.find(g=>col<g.col+g.n*.5),last=row[row.length-1];
 let n=g?g.i:last?last.i+last.ch.length:ri===0?0:L.str.length;
 if(!row.length&&ri>0){
  n=0;for(let j=ri-1;j>=0;j--){const r=L.lines[j];n++;if(r.length){n+=r[r.length-1].i+r[r.length-1].ch.length;break}}
 }
 return bound(n-L.offset,0,input.value.length)
}
canvas.onpointerdown=e=>{
 if(!ready||e.button!==0)return;e.preventDefault();focus();
 const [X,Y]=point(e),k=hit(X,Y);
 if(k==='task'||k==='close'||k==='min'){s.shown=k==='task'?(Y<H-55||!s.shown):false;paint();keep();return}
 if(k==='max')return toggleMax();
 if(k.endsWith('Menu'))return menu(k,null,e.clientX,e.clientY+6);
 if(k==='search'){
  const q=window.prompt("查找当前编辑内容");if(q){const i=input.value.indexOf(q);if(i<0)return shotToast('当前编辑内容中未找到');input.setSelectionRange(i,i+q.length);scroll=0;paint()}return
 }
 if(k==='desk'||k==='move'&&s.full)return;
 if(k==='text'&&ex!==null)return;
 drag={X,Y,k,box:{...box()},at:position(X,Y),top:layout.top};
 if(k==='text'){input.setSelectionRange(drag.at,drag.at);paint()}
 if(k==='scroll'&&(Y-box().y<layout.sy||Y-box().y>layout.sy+layout.thumb)){
  scroll+=Math.sign(Y-box().y-layout.sy)*layout.rows;paint();drag.top=layout.top
 }
 canvas.setPointerCapture(e.pointerId)
};
canvas.onpointermove=e=>{
 if(!ready)return;
 const [X,Y]=point(e);
 if(!drag){
  const k=hit(X,Y);canvas.style.cursor=k.length<=2?k+'-resize':k==='move'?'move':k==='text'?'text':k==='desk'?'default':'pointer';return
 }
 const {k,box:b}=drag,dx=X-drag.X,dy=Y-drag.Y;
 if(k==='text'){
  const n=position(X,Y);input.setSelectionRange(Math.min(n,drag.at),Math.max(n,drag.at),n<drag.at?'backward':'forward')
 }else if(k==='scroll')scroll=drag.top-layout.base+Math.round(dy*layout.maxTop/Math.max(1,layout.track-layout.thumb));
 else if(k==='move'){s.box.x=bound(b.x+dx,2,W-2-b.w);s.box.y=bound(b.y+dy,121,H-56-b.h)}
 else{
  if(k.includes('e'))s.box.w=bound(b.w+dx,410,W-2-b.x);
  if(k.includes('s'))s.box.h=bound(b.h+dy,164,H-56-b.y);
  if(k.includes('w')){s.box.x=bound(b.x+dx,2,b.x+b.w-410);s.box.w=b.w+b.x-s.box.x}
  if(k.includes('n')){s.box.y=bound(b.y+dy,121,b.y+b.h-164);s.box.h=b.h+b.y-s.box.y}
 }
 paint()
};
canvas.onlostpointercapture=()=>{drag=null;keep()};
canvas.ondblclick=e=>{
 const [x,y]=point(e);
 if(hit(x,y)==='move')toggleMax();
 else if(hit(x,y)==='desk'&&x>50&&x<132&&y>=336&&y<736){
  const file=Object.keys(s.files).filter(n=>/\/(桌面|Desktop)\/[^/]+$/.test(n))[Math.floor((y-336)/100)];
  if(file){s.dir=file.slice(0,file.lastIndexOf('/'));s.shown=true;openVim(file.split('/').pop());sync()}
 }
};
canvas.onwheel=e=>{if(s.shown&&layout&&layout.maxTop&&['text','scroll'].includes(hit(...point(e)))){e.preventDefault();scroll+=Math.sign(e.deltaY)*3;paint()}};

const vmToken=trackRevision(),vmRevision=()=>vmToken([s,ex]);
function vmInfo(verbose=false){
 const i=input.selectionStart,j=input.selectionEnd,b=box();
 return {workspace:'centos',simulated:true,revision:vmRevision(),mode:s.mode,insert:s.mode==='vim'&&s.insert,
  user:s.user,host:s.host,dir:s.dir,filename:s.name,theme:s.theme,font:s.font,prompt:prompt(),
  shown:s.shown,maximized:s.full,x:b.x,y:b.y,width:b.w,height:b.h,desktop:[W,H],zoom:zoom||'follow',
  scale:+$('vmScale').value,layout:$('vmLayout').value,rows:layout.rows,cols:layout.cols,top:layout.top,max_top:layout.maxTop,
  from:i,to:j,selection:input.value.slice(i,j),ex,files:names(),dirty:unsaved(),
  ...(verbose?{text:text(),buffer:input.value,history:s.history,all_files:Object.keys(s.files)}:{})}
}
function vmKey(key){input.onkeydown({key,preventDefault(){}})}
vmBridge=async(name,a)=>{
 dismiss();
 if(el.hidden)$('toVM').click();
 for(let i=0;!ready&&loading&&i<150;i++)await new Promise(r=>setTimeout(r,40));
 if(!ready||el.hidden||drag||document.querySelector('dialog[open]'))throw Error('请等待桌面加载、松开鼠标或关闭窗口设置。');
 const fresh=()=>checkRevision(a.revision,vmRevision());
 if(a.revision!==undefined)fresh();
 const n=a.filename??s.name,id=fileID(n),has=Object.prototype.hasOwnProperty.call(s.files,id);
 if(a.filename!==undefined&&!fname(n))throw Error('虚拟文件名无效。');
 const dirty=unsaved();
 if(name==='capture'){
  const only=a.kind==='terminal';
  if(only&&!s.shown)throw Error('终端已最小化，请先用 terminal_window 显示。');
  const meta={kind:a.kind,output:'simulated',mode:s.mode,name:s.name};
  return aiShot(await capture(only,a),meta)
 }
 if(name==='export_text'||name==='terminal_file'&&a.action==='read'){
  if(a.kind==='terminal')return {kind:a.kind,simulated:true,name:s.mode==='vim'?s.name:'terminal.txt',text:text()};
  if(!has)throw Error('当前目录没有该虚拟文件。');
  return {kind:'file',simulated:true,name:n,text:s.files[id],revision:vmRevision()}
 }
 if(name==='get_terminal')return vmInfo(true);
 if(name==='switch_workspace')return vmInfo();
 if(name==='reset_workspace'){
  fresh();s=initial();ex=null;zoom=false;resize();sync();return vmInfo()
 }
 if(ex!==null&&!(name==='terminal_vim'&&a.key==='Escape'))throw Error('正在输入 Vim 命令，请先用 Escape 退出。');
 if(name==='configure_terminal'){
  for(const k of ['user','host','dir','filename'])if(a[k]!==undefined&&!a[k].trim())throw Error('账号、路径和文件名不能为空。');
  for(const k of ['user','host','dir','theme','font'])if(a[k]!==undefined)s[k]=a[k];
  s.dir=s.dir.replace(/\/+$/,'')||'/';s.name=n;s.shown=true
 }else if(name==='terminal_window'){
  if(a.zoom){zoom=a.zoom==='follow'?false:a.zoom;resize();stage.scrollTo(0,0)}
  if(a.scale)$('vmScale').value=a.scale;
  if(a.layout)$('vmLayout').value=a.layout;
  if(a.action==='reset')$('vmRestore').click();
  if(['x','y','width','height'].some(k=>a[k]!==undefined)){
   const w=bound(a.width??s.box.w,410,max.w),h=bound(a.height??s.box.h,164,max.h);
   s.box={w,h,x:bound(a.x??s.box.x,2,W-2-w),y:bound(a.y??s.box.y,121,H-56-h)};
   s.full=false;s.shown=true
  }
  if(a.action)s.shown=a.action!=='minimize';
  if(['maximize','restore'].includes(a.action))s.full=a.action==='maximize'
 }else if(name==='terminal_command'){
  const line=a.command??s.cmd;
  if(/[\r\n]/.test(line))throw Error('请每次输入一条命令。');
  if(s.cmd&&line!==s.cmd)fresh();
  if(dirty&&/^vi[m]?(\s|$)/.test(line.trim()))throw Error('请先保存或放弃 Vim 草稿。');
  s.mode='shell';s.cmd=line;command();
  const info=vmInfo(true);
  if(/^(gcc|python|python3)(\s|$)/.test(line.trim()))info.notice='模拟终端不执行编译器或程序。';
  return info
 }else if(name==='terminal_edit'){
  const m=a.mode??s.mode,k=m==='shell'?'cmd':m,act=a.action??(a.text!==undefined?'replace':null);
  if(a.insert!==undefined&&m!=='vim')throw Error('insert 仅适用于 Vim。');
  if(act&&act!=='clear'&&a.text===undefined)throw Error('需要 text。');
  if((act==='replace'||act==='clear')&&(s[k]||m==='shell'&&act==='clear'&&s.shell)||act==='insert'&&m===s.mode&&input.selectionStart!==input.selectionEnd)fresh();
  if(s.mode!==m)mode(m);
  let pos=input.selectionStart;
  if(act){
   const t=(a.text??'').replace(/\r\n?/g,'\n'),old=s[k];
   const start=act==='append'?old.length:act==='insert'?input.selectionStart:0;
   const end=act==='insert'?input.selectionEnd:old.length;
   s[k]=act==='clear'?'':old.slice(0,start)+t+old.slice(end);
   if(act==='clear'&&m==='shell')s.shell='';
   pos=act==='clear'?0:start+t.length
  }
  if(a.insert!==undefined)s.insert=a.insert;
  s.shown=true;sync(pos)
 }else if(name==='terminal_file'||name==='terminal_vim'){
  if(a.action==='list')return vmInfo();
  if(a.action==='write'){
   if(a.text===undefined||a.text.includes('\0'))throw Error('请传入纯文本。');
   if(has)fresh();
   s.files[id]=a.text.replace(/\r\n?/g,'\n')
   if(n===s.name&&!dirty){s.vim=s.vimBase=s.files[id];if(s.mode==='vim')sync(0)}
  }else if(a.action==='open'||a.key==='open'){
   if(dirty)throw Error('请先用 :w 或 :q! 处理 Vim 草稿。');
   s.shown=true;openVim(n);sync()
  }else{
   if(s.mode!=='vim')throw Error('请先打开 Vim。');
   const key=a.key;
   if(key===':q'&&dirty)throw Error('尚未保存，请用 :wq 或 :q!。');
   if(key===':q!'&&dirty||[':w',':wq',':x'].includes(key)&&s.files[fileID()]!==undefined&&s.files[fileID()]!==s.vim||key==='x'||key==='o')fresh();
   if(s.insert&&key!=='Escape')vmKey('Escape');
   s.shown=true;
   if(key.startsWith(':')){savedPos=input.selectionStart;ex=key;finishEx()}else vmKey(key)
  }
 }else if(name==='terminal_view'){
  const t=input.value;
  if(a.action==='history_up'||a.action==='history_down'){
   if(s.mode!=='shell')throw Error('请先进入 Shell。');
   s.shown=true;vmKey(a.action==='history_up'?'ArrowUp':'ArrowDown')
  }
  if(a.action==='select_all')input.select();
  if(a.from!==undefined||a.to!==undefined)input.setSelectionRange(...aiRange(a,t.length));
  if(a.query){
   const i=t.indexOf(a.query,a.from??0);
   if(i<0)throw Error('当前编辑区没有匹配内容。');
   input.setSelectionRange(i,i+a.query.length)
  }
  scroll=0;paint();
  const top=a.action==='top'?0:a.action==='bottom'?layout.maxTop:a.top;
  if(top!==undefined)scroll=top-layout.base
 }else throw Error('无效的终端操作。');
 paint();keep();focus();return vmInfo()
};


})()
