"use strict";
const $=id=>document.getElementById(id), put=(id,v)=>$(id).textContent=v;
const icons={
upload:"M3 5H9L11 8H21V19H3ZM12 17V10M9 13L12 10L15 13",
camera:"M3 7H7L9 4H15L17 7H21Q22 7 22 8V19Q22 20 21 20H3Q2 20 2 19V8Q2 7 3 7ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13",
merge:"M3 4H21V20H3ZM3 13H21M7 8H12M7 16H15",
code:"M8 6L2 12L8 18M16 6L22 12L16 18M14 3L10 21",
pair:"M3 5H10V19H3ZM14 5H21V19H14Z",

structure:"M3 3V21M3 6H9M3 17H9M9 3H21V10H9ZM9 14H21V21H9Z",
dots:"M4 12h.1M12 12h.1M20 12h.1",
sidebar:"M2 4H22V20H2ZM9 4V20",
panel:"M2 4H22V20H2ZM2 14H22",
stop:"M5 5H19V19H5Z",
search:"M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M16 16L22 22",
python:"M6 8V5Q6 2 12 2T18 5V9Q18 12 15 12H9Q6 12 6 15V19Q6 22 12 22T18 19V16M12 7H5Q2 7 2 12T6 17M12 17H19Q22 17 22 12T18 7M9 5h.1M15 19h.1",
fileplus:"M12 21H4V3H14L20 9V12M14 3V9H20M18 14V22M14 18H22",
box:"M11 21L3 16V7L12 2L21 7V11M3 7L12 12L21 7M12 12V17M18 13V22M15 19L18 22L21 19",
services:"M2 12L7 3H17L22 12L17 21H7ZM10 8L16 12L10 16Z",
branch:"M5 7A2.5 2.5 0 1 1 5.1 7M5 7V22M19 7A2.5 2.5 0 1 1 19.1 7M19 7Q19 14 12 14T5 20",
wrap:"M3 4H18M3 10H17Q22 10 22 14T17 18H11M15 14L11 18L15 22M3 18H6",
bell:"M4 18Q3 18 5 15L6 12V9A6 6 0 1 1 18 9V12L19 15Q21 18 20 18ZM10 21Q12 23 14 21",
trash:"M4 6H20M9 3H15M6 6L7 21H17L18 6M10 10V17M14 10V17",

folder:"M2 6Q2 4 4 4H9L12 7H20Q22 7 22 9V18Q22 20 20 20H4Q2 20 2 18Z",
menu:"M3 5H21M3 12H21M3 19H21",add:"M5 12H19M12 5V19",minus:"M4 12H20",
down:"M7 10L12 15L17 10",right:"M10 7L15 12L10 17",play:"M6 3L20 12L6 21Z",
gear:"M10 2H14L15 5L18 6L21 6L23 10L20 12L21 15L22 17L19 20L16 19L14 22H10L9 19L6 18L4 19L1 15L3 12L1 9L4 5L7 6L9 5Z M16 12 A4 4 0 1 1 8 12 A4 4 0 1 1 16 12",
full:"M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15",save:"M12 3V15M7 10L12 15L17 10M3 15V20H21V15",
more:"M12 5h.1M12 12h.1M12 19h.1",copy:"M8 8H21V21H8ZM16 5V3H3V16H5",term:"M2 4H22V20H2ZM6 9L9 12L6 15M12 15H17",
help:"M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12 M9 9A3 3 0 1 1 14 11Q12 12 12 14 M12 17h.1",
books:"M2 7H7V20H2ZM8 4H13V20H8ZM14 6L18 5L22 19L18 20Z",
stack:"M4 5H15M4 10H14M4 15H12M4 20H9M17 12V20M13 16H21",
up:"M12 21V4M6 10L12 4L18 10",arrow:"M12 3V20M6 14L12 20L18 14",
pen:"M4 15L16 3L21 8L9 20L3 21Z M13 6L18 11",replay:"M19 9A8 8 0 1 0 11 20M19 4V9H14M15 13L22 17L15 21Z"
};
function icon(n){
const py='<path fill="#5795e5" d="M12 1Q6 1 6 4V7H12V8H4Q1 8 1 13T5 18V15Q5 11 9 11H15Q18 11 18 8V4Q18 1 12 1"/><circle cx="9" cy="4" r="1" fill="#182639"/>';
return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none">'+(n==='py'?py+'<g transform="rotate(180 12 12)">'+py.replace('#5795e5','#f5c451')+'</g>':'<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+(['more','dots'].includes(n)?3:1.65)+'" d="'+icons[n]+'"/>')+'</svg>'
}
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)));
const item=(name,src='',out='',exit=0)=>({name,src,out,exit,tone:'auto',start:1});
let data={project:'ScoreLab',dir:'D:\\Demo',exe:'python',font:14,index:0,files:[
item('scores.py',"scores = [58, 76, 90, 96]\naverage = sum(scores) / len(scores)\npassed = 0\n\nfor score in scores:\n    if score >= 60:\n        passed += 1\n\nprint(\"人数\", len(scores))\nprint(\"平均分\", average)\nprint(\"及格人数\", passed)",'人数 4\n平均分 80.0\n及格人数 3')
]};
const aiMode=document.body.dataset.mcp==='yes';
if(aiMode){data.files=[item('main.py')];data.project='AI-Workspace';data.dir='Demo';data.exe='python'}
const key=aiMode?'pydesksnap.ai.v1':'pydesksnap.draft.v1';
try{const d=JSON.parse((aiMode?sessionStorage:localStorage).getItem(key));if(d?.files?.[d.index])data=d}catch{}
const file=()=>data.files[data.index];
let timer,loading=false,treeOpen=innerWidth>670,runOpen=true;
function status(message){clearTimeout(timer);put('status',message);timer=setTimeout(()=>put('status',''),2800)}
function persist(){try{(aiMode?sessionStorage:localStorage).setItem(key,JSON.stringify(data));status(aiMode?'已保留在本标签页':'草稿已保存')}catch{status('浏览器无法保存草稿')}}
const cm=CodeMirror($('editor'),{lineNumbers:true,mode:'python',theme:'idea',indentUnit:4,tabSize:4,styleActiveLine:true,extraKeys:{Tab:c=>c.somethingSelected()?c.indentSelection('add'):c.execCommand('insertSoftTab')}});
cm.addOverlay({token(s){if(s.match(/self\b/))return 'pyself';if(s.match(/[A-Z]\w*\b/))return 'pyclass';s.match(/\w+/)||s.next();return null}});
cm.on('cursorActivity',()=>{let c=cm.getCursor();put('pos',(c.line+file().start)+':'+(c.ch+1))});
cm.on('change',()=>{if(!loading){file().src=cm.getValue();persist()}});
function fit(){let o=$('out');o.style.height='0px';o.style.height=o.scrollHeight+'px'}
$('out').oninput=()=>{file().out=$('out').value;fit();persist()};
function panels(){
document.querySelector('aside').hidden=$('vbar').hidden=!treeOpen;
$('hbar').hidden=$('run').hidden=!runOpen;
$('treeToggle').classList.toggle('on',treeOpen);$('runToggle').classList.toggle('on',runOpen);
cm.refresh();fit()
}
function draw(){
if(!busy&&lastFile&&file()!==lastFile){if(!$('log').textContent&&$('result').textContent.startsWith('点击上方'))lastFile=file();else showLive(false)}
const f=file(),base=f.name.replace(/\.py$/i,''),dir=data.dir.replace(/[\\/]+$/,'')+'\\'+data.project;
document.documentElement.style.setProperty('--size',data.font+'px');
for(const id of ['project','root','crumb'])put(id,data.project);
put('tag',((data.project.match(/[A-Z0-9]/g)||[]).length>1?data.project.match(/[A-Z0-9]/g).join(''):data.project).slice(0,2).toUpperCase());put('path',dir);$('path').title=dir;put('leaf',f.name);put('config',base);put('runname',base);
put('cmd',data.exe+' '+dir+'\\'+f.name);
put('end','进程已结束，退出代码为 '+f.exit);
$('out').value=f.out;
$('out').classList.toggle('error',f.tone==='err'||f.tone==='auto'&&f.exit!==0);
for(const id of ['tree','tabs']){
const panel=$(id);panel.replaceChildren();
data.files.forEach((e,i)=>{
const b=document.createElement('button');
b.className=(id==='tree'?'item':'tab')+(i===data.index?' selected':'');
b.innerHTML=icon('py');b.append(document.createTextNode(e.name));b.title=e.name+' · 双击重命名';
b.onclick=()=>{e.closed=false;if(innerWidth<=670)treeOpen=false;if(data.index===i){panels();return}data.index=i;draw();persist()};
if(id==='tabs'){
 if(e.closed&&i!==data.index)return;
 const x=document.createElement('span');x.className='close';x.textContent='×';x.title='关闭标签页，文件保留在项目中';
 x.onclick=ev=>{
  ev.stopPropagation();
  const open=data.files.map((f,j)=>j).filter(j=>j!==i&&!data.files[j].closed);
  if(!open.length)return status('需保留一个打开的文件');
  e.closed=true;
  if(i===data.index)data.index=open.find(j=>j>i)??open[open.length-1];
  draw();persist()
 };b.append(x)
}
b.ondblclick=prefs;panel.append(b)
})}
loading=true;cm.setOption('firstLineNumber',f.start);
if(cm.getValue()!==f.src||cm._active!==f){$('find').hidden=true;cm.setValue(f.src);cm.clearHistory();cm.scrollTo(0,0);cm._active=f}
loading=false;
panels();$('console').scrollTop=0;
if(busy||!$('live').hidden)showLive(true);
$('tabs').querySelector('.selected').scrollIntoView({block:'nearest',inline:'nearest'});
let cursor=cm.getCursor();put('pos',(cursor.line+f.start)+':'+(cursor.ch+1))
}
function prefs(){
const f=file();
for(let [k,v] of Object.entries({pr:data.project,dir:data.dir,exe:data.exe,font:data.font,fn:f.name,exit:f.exit,start:f.start,tone:f.tone}))$(k).value=v;
$('fn').setCustomValidity('');$('settings').showModal();$('fn').select()
}
$('fn').oninput=()=>$('fn').setCustomValidity('');
$('form').onsubmit=ev=>{
ev.preventDefault();
const val=id=>$(id).value.trim();let name=val('fn');
if(!name||/[\\/:*?"<>|]/.test(name))return warn('请输入有效的 Python 文件名');
if(!/\.py$/i.test(name))name+='.py';
if(!validPyName(name))return warn('请使用有效的 .py 文件名，最长 75 个字符');
if(data.files.some(f=>f!==file()&&f.name.toLowerCase()===name.toLowerCase()))return warn('这个文件名已存在');
function warn(t){$('fn').setCustomValidity(t);$('fn').reportValidity()}
Object.assign(data,{project:val('pr')||data.project,dir:val('dir')||data.dir,exe:val('exe')||data.exe,font:+val('font')});
Object.assign(file(),{name,start:+val('start'),tone:val('tone'),exit:+val('exit')});
$('settings').close();draw();persist()
};
function outline(){
 const list=$('symbolsList');list.replaceChildren();
 cm.eachLine(line=>{
  const found=line.text.match(/^\s*(?:async\s+)?(class|def)\s+([^\s(:]+)/u);
  if(!found)return;
  const row=document.createElement('button'),num=document.createElement('span'),label=document.createElement('b');
  const n=cm.getLineNumber(line);num.textContent=n+file().start;label.textContent=found[1]+' '+found[2];
  row.append(num,label);
  row.onclick=()=>{$('symbols').close();cm.focus();cm.setCursor(n,line.text.indexOf(found[2]));cm.scrollIntoView(cm.getCursor(),55)};
  list.append(row)
 });
 if(!list.children.length)list.textContent='当前文件还没有类或函数。';
 put('symbolfile',file().name);$('symbols').showModal()
}
let lastMatch=null;
function search(){
 $('find').hidden=false;
 if(cm.somethingSelected()&&!cm.getSelection().includes('\n'))$('query').value=cm.getSelection();
 $('query').focus();$('query').select();findNext(0)
}
function findNext(dir){
 const q=$('query').value.toLowerCase(),txt=cm.getValue().toLowerCase();
 if(!q){put('count','');return}
 const hits=[];let start=0,pos=0;
 while((pos=txt.indexOf(q,start))!==-1){hits.push(pos);start=pos+q.length}
 if(!hits.length){put('count','无匹配');return}
 let idx=hits.findIndex(p=>p>=cm.indexFromPos(cm.getCursor('from')));
 if(idx===-1)idx=0;
 if(dir&&lastMatch===hits[idx])idx=(idx+dir+hits.length)%hits.length;
 lastMatch=hits[idx];cm.setSelection(cm.posFromIndex(lastMatch),cm.posFromIndex(lastMatch+q.length));put('count',(idx+1)+' / '+hits.length)
}
$('query').oninput=()=>findNext(0);
$('query').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();findNext(e.shiftKey?-1:1)}if(e.key==='Escape')closeSearch()};
function closeSearch(){$('find').hidden=true;cm.focus()}
