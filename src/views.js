// Workspace-specific rendering shares the existing picker, menus and PNG pipeline.
const isNotebook=()=>id==='jupyter';
const nbCell=(name,src='',out='',cellType='code',count=null)=>({...empty(name,src,out),cellType,count});
let nbEditors=[],nbActive=null;
function newWorkspace(k){
 const state={project:'ScoreLab',dir:'D:\\Projects',index:0,files:[],font:14,tree:innerWidth>660,run:true,outline:false,scale:2,sidebar:0,bottom:0};
 if(k==='sublime'){
  state.files=[empty('main.py','from statistics import mean\n\n\ndef summarize(scores):\n    return {\n        "average": mean(scores),\n        "highest": max(scores),\n        "lowest": min(scores),\n    }\n\n\nif __name__ == "__main__":\n    scores = [86, 92, 78, 96]\n    for key, value in summarize(scores).items():\n        print(f"{key}: {value}")','average: 88\nhighest: 96\nlowest: 78')];
 }else if(k==='navicat'){
  Object.assign(state,{project:'school',dir:'localhost',font:15,files:[empty('学生成绩.sql',"SELECT id, name, class_name, score\nFROM students\nWHERE score >= 80\nORDER BY score DESC;",'id\tname\tclass_name\tscore\n1004\t陈昕\t计算机 2 班\t96\n1002\t李明\t计算机 1 班\t92\n1005\t周航\t计算机 2 班\t89\n1001\t王宁\t计算机 1 班\t86\n1006\t林欣\t计算机 2 班\t82')]})
 }else{
  state.tree=false;
  state.files=[nbCell('cell1.py','scores = [86, 92, 78, 96]\nlen(scores)','4','code',1),
   nbCell('cell2.py','average = sum(scores) / len(scores)\nprint(f"Average: {average:.1f}")','Average: 88.0','code',2),
   nbCell('cell3.py','[score for score in scores if score >= 90]','[92, 96]','code',3),
   nbCell('cell4.py')];
 }
 return state
}
function dbIcon(kind){
 const db='<path fill="#6aba85" stroke="#307f5b" d="M3 6v12c0 5 18 5 18 0V6"/><ellipse cx="12" cy="6" rx="9" ry="3.7" fill="#b6e8c9" stroke="#307f5b"/><path fill="none" stroke="#398c64" d="M3 12c0 5 18 5 18 0"/>';
 const grid='<rect x="2" y="3" width="20" height="18" rx="1" fill="#e0effa" stroke="#388cc4"/><path fill="#4ea4db" d="M2 3h20v5H2z"/><path stroke="#398cbd" d="M2 12h20M2 16h20M9 7v14m6-14v14"/>';
 const query='<path fill="#fffbe1" stroke="#ae8941" d="M4 2h12l4 4v15H4z"/><path stroke="#b88930" stroke-width="1.6" d="M7 7h9M7 11h9M7 15h7"/><path fill="#299555" d="M15 12l8 5-8 5z"/>';
 const client='<rect x="2" y="3" width="20" height="15" rx="2" fill="#6eb4db" stroke="#2e719c"/><path stroke="#44637e" stroke-width="2" d="M12 18v3M6 21h12"/><path stroke="#ffe46f" stroke-width="2.5" fill="none" d="M13 4l-4 6h6l-4 6"/>';
 return vector(({db,grid,query,client})[kind]||grid)
}
function extraTop(menus,n,p,gear,shot,play){
 const sub=id==='sublime';
 let title=sub?esc(path())+'\\'+n+' ('+p+') - Sublime Text':n+' @ '+p+' - Navicat Premium';
 const row='<div class="ixTitle">'+logoButton()+'<span class="ixCaption">'+title+'</span>'+grow+(sub?play+shot+gear+tool('more','menu'):'')+win()+'</div>';
 if(sub)return row+'<div class="ixMenus">'+menus('File|Edit|Selection|Find|View|Goto|Tools|Project|Preferences|Help')+'</div>';
 const items=[['gear','client','连接'],['new','query','新建查询'],['tree','db','数据库'],['tree','grid','表'],['outline','split','视图'],['outline','box','函数'],['show','query','查询'],['open','folder','导入'],['save','save','导出']];
 return row+'<div class="ixMenus">'+menus('文件|编辑|查看|查询|工具|窗口|帮助')+grow+tool('more','more')+shot+gear+'</div><div class="dbBar">'+items.map(([act,ic,title],i)=>(i===2?sep:'')+btn(act,(['grid','client','db','query'].includes(ic)?dbIcon(ic):icon(ic))+'<span>'+title+'</span>',titles[act],i===6?'dbOn':'')).join('')+grow+'</div>'
}
function extraTree(){
 const caret=icon(s.folded?'right':'down'),p=esc(s.project);
 const line=(indent,html,op='collapse',chosen=false)=>btn(op,html,op==='collapse'?titles.collapse:'选择文件','ixNode depth'+indent+(chosen?' ixChosen':''));
 const files=(level,openOnly=false)=>s.files.map((f,i)=>openOnly&&f.closed?'':line(level,(id==='sublime'?(openOnly?'×　':''):mark(f.name))+esc(f.name),'file:'+i,i===s.index)).join('');
 if(id==='sublime')return '<div class="ixTreeHead">OPEN FILES'+grow+tool('new','add')+'</div>'+files(1,true)+'<div class="ixTreeHead">FOLDERS'+grow+tool('open','folder')+'</div>'+line(0,caret+icon('folder')+p)+(s.folded?'':files(2));
 return '<div class="ixTreeHead">连接'+grow+tool('gear','gear')+tool('tree','close')+'</div>'+line(0,caret+dbIcon('client')+esc(s.dir))+(s.folded?'':line(1,icon('down')+dbIcon('db')+p)+line(2,icon('down')+dbIcon('grid')+'表')+line(3,dbIcon('grid')+'students','show')+line(3,dbIcon('grid')+'courses','show')+line(2,icon('right')+icon('split')+'视图','outline')+line(2,icon('right')+icon('box')+'函数','outline')+line(2,icon('down')+dbIcon('query')+'查询')+files(3)+line(2,icon('right')+folder()+'备份','save'))
}
function queryBar(){
 return '<div class="dbQuery">'+btn('gear',dbIcon('client')+esc(s.dir)+icon('down'))+btn('gear',dbIcon('db')+esc(s.project)+icon('down'))+sep+btn('show',icon('play')+'运行','预览模拟结果','dbRun')+tool('out','stop')+tool('save','save')+tool('search','search')+grow+tool('new','fileplus')+'</div>'
}
function extraFoot(){
 const sub=id==='sublime';
 return '<div class="ixFoot">'+(sub?'<span class="ixPos"></span>':dbIcon('client')+esc(s.dir)+'　'+esc(s.project)+grow+'<span class="ixPos"></span>')+grow+btn('edit','模拟输出','编辑结果','ixSim')+'<span class="ixOptional">'+(sub?'Tab Size: 4　　 '+type(fileNow().name)[1]:'UTF-8　 MySQL')+'</span>'+tool('gear','gear')+'</div>'
}
function gridRows(str){
 const lines=str.replace(/\r\n?/g,'\n').replace(/\n+$/,'').split('\n');
 const sep=lines[0].includes('\t')?'\t':',';
 return lines.map(l=>l.split(sep))
}
function resultTable(str,editable){
 const rows=gridRows(str),table=el('table','dbGrid'),width=Math.max(...rows.map(r=>r.length));
 const head=el('thead'),body=el('tbody');table.append(head,body);
 rows.forEach((r,i)=>{
  const tr=el('tr');tr.append(el('th','dbIdx',i?String(i):''));
  for(let j=0;j<width;j++){
   const t=el(i?'td':'th','',r[j]??'');
   if(editable){
    t.contentEditable='plaintext-only';t.spellcheck=false;
    t.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();t.blur()}};
    t.onpaste=e=>{const paste=e.clipboardData.getData('text/plain');if(/[\t\n\r]/.test(paste)){e.preventDefault();shotToast('请切到“文本”粘贴多行或多列结果')}};
    t.oninput=()=>{
     r[j]=t.textContent.replace(/[\t\n\r]/g,' ');
     fileNow().out=rows.map(row=>row.join('\t')).join('\n');q('.ixOut').value=fileNow().out;save()
    }
   }
   tr.append(t)
  }
  (i?body:head).append(tr)
 });
 return table
}
function gridOK(text){
 if(!text||text.length>150000)return false;
 const rows=gridRows(text);return rows.length>1&&rows.length<=1001&&rows.every(t=>t.length<=80)
}
function drawGrid(){
 const pane=q('.ixBottom'),f=fileNow(),t=s.tab||standard();
 pane.innerHTML=consoleView();
 const o=q('.ixOut'),sc=q('.ixScroll');
 o.value=f.out;
 const show=t==='结果 1'&&!f.exit&&gridOK(f.out);
 o.hidden=t==='信息'||show;
 if(show)sc.append(resultTable(f.out,true));
 if(t==='信息')q('.ixCmd').textContent=f.command||'当前为模拟结果，未连接数据库。';
 o.classList.toggle('ixError',!!f.exit);
 o.oninput=()=>{f.out=o.value;fitOut();save()};
 const status=el('div','dbStatus',show?'记录 1 至 '+(gridRows(f.out).length-1)+'　共 '+(gridRows(f.out).length-1)+' 条':'首行填列名，每行一条记录，列之间用 Tab 或英文逗号分隔。');
 pane.append(status);fitOut()
}

function safeNotebookName(){return s.project.replace(/[^\w\u4e00-\u9fff-]/g,'_').replace(/^(con|nul|prn|aux|com[1-9]|lpt[1-9])$/i,'_$1').slice(0,58)||'Notebook'}
function notebookJSON(){
 const cells=s.files.map(f=>{
  const kind=f.cellType||'code',c={cell_type:kind,metadata:{},source:f.src};
  if(kind==='code'){
   c.execution_count=f.count??null;
   c.outputs=f.out?[{output_type:'stream',name:'stdout',text:f.out}]:[];
  }
  return c
 });
 return JSON.stringify({nbformat:4,nbformat_minor:4,metadata:{kernelspec:{display_name:'Python 3 (ipykernel)',language:'python',name:'python3'},pydesksnap:{simulated:true}},cells},null,2)
}
function importNotebook(raw,n){
 const d=JSON.parse(raw.replace(/^\ufeff/,''));
 if(d.nbformat!==4||!Array.isArray(d.cells)||!d.cells.length||d.cells.length>100)throw Error('支持含 1 至 100 个单元格的 nbformat 4 笔记本');
 const str=v=>Array.isArray(v)?v.join(''):typeof v==='string'?v:'';
 const files=d.cells.map((c,i)=>{
  const code=c.cell_type==='code';
  const out=(c.outputs||[]).map(o=>str(o.text)||str(o.data?.['text/plain'])||str(o.evalue)).join('');
  return nbCell('cell'+(i+1)+(code?'.py':'.md'),str(c.source),out,code?'code':'markdown',Number.isInteger(c.execution_count)?c.execution_count:null)
 });
 if(!confirm('导入代码、Markdown 和纯文本输出，替换当前笔记本草稿？图片、富媒体和扩展元数据不会导入。原文件保持不变。'))return;
 s.files=files;s.index=0;s.project=stem(n);s.run=true;s.tree=false;render()
}
function nbHeader(){
 const menus=['File','Edit','View','Insert','Cell','Kernel','Help'].map(t=>btn('menu:'+t,t,t,'ixMenuItem')).join('');
 return '<div class="nbHead"><div class="nbWidth">'+logoButton()+'<b class="nbWord">jupyter</b>'+btn('gear',esc(s.project),'笔记本设置','nbTitle')+'<span class="ixWeak">.ipynb</span>'+grow+btn('gear','模拟输出','单元格设置','nbTrust')+tool('shot','camera')+tool('gear','gear')+'</div></div>'+
 '<div class="nbMenu"><div class="nbWidth">'+menus+tool('more','menu')+grow+icon('py')+'<span class="nbKernel">Python 3 (ipykernel)</span> ◯ </div></div>'+
 '<div class="nbTools"><div class="nbWidth">'+tool('save','save','','保存笔记本 · Ctrl+S')+tool('open','folder')+sep+tool('new','add','','在下方插入单元格')+tool('duplicate','copy','','复制单元格')+tool('remove','trash','','删除单元格')+sep+tool('move_up','up','','上移')+tool('move_down','down','','下移')+sep+btn('show',icon('play')+' Run','模拟预览 · Shift+Enter')+tool('edit','pen')+tool('clear','stop','','清除当前输出')+sep+'<select aria-label="单元格类型"><option value="code">Code</option><option value="markdown">Markdown</option></select>'+grow+tool('tree','list','','显示目录')+tool('search','search')+'</div></div>'
}
function activeCell(i,move=false){
 if(!nbEditors[i]||!isNotebook())return;
 const changed=i!==s.index;
 s.index=i;editor=nbEditors[i];nbActive=q('.nbCell[data-cell="'+i+'"]');
 root.querySelectorAll('.nbCell').forEach(c=>c.classList.toggle('nbCurrent',c===nbActive));
 q('.nbTools select').value=fileNow().cellType||'code';
 if(changed)save();
 if(move){nbActive.scrollIntoView({block:'nearest'});editor.focus()}
}
function notebookLayout(){
 root.style.setProperty('--ixSize',s.font+'px');
 q('.nbSide').hidden=!s.tree;
 nbEditors.forEach((ed,i)=>{
  ed.refresh();
  const area=q('.nbCell[data-cell="'+i+'"] textarea.nbOutput');
  const wrap=area.parentNode;
  wrap.hidden=!s.run||s.files[i].cellType==='markdown'||(!s.files[i].out&&!wrap.classList.contains('nbEditing'));
  if(!wrap.hidden){area.style.height='1px';area.style.height=Math.max(24,area.scrollHeight)+'px'}
 })
}
function renderNotebook(){
 const old=isNotebook()&&root.dataset.ws==='jupyter'?q('.nbScroll')?.scrollTop||0:0;
 root.className='ix jupyter';root.dataset.ws=id;
 root.innerHTML=nbHeader()+'<div class="nbBody"><div class="nbSide" hidden></div><div class="nbScroll"><div class="nbPage"></div></div></div><div class="ixFind" hidden><input placeholder="查找当前单元格"><span></span>'+tool('prev','up','','上一个')+tool('next','down','','下一个')+tool('endSearch','close','','关闭查找')+'</div>';
 const page=q('.nbPage');
 nbEditors=s.files.map((f,i)=>{
  const md=f.cellType==='markdown';
  const cell=el('div','nbCell'+(md?' nbMD':''));
  cell.dataset.cell=i;
  const n=f.count??' ';
  const prompt=md?'':'In ['+n+']:';
  const label=md||!f.out||/^\s*print\s*\(/m.test(f.src)?'':'Out['+n+']:';
  cell.innerHTML='<div class="nbInput"><div class="nbPrompt">'+prompt+'</div><div class="nbCode"></div></div><div class="nbResult"><div class="nbPrompt">'+label+'</div><textarea class="nbOutput" aria-label="单元格 '+(i+1)+' 模拟输出" placeholder="填写模拟输出" spellcheck="false"></textarea></div>';
  page.append(cell);
  const ed=CodeMirror(cell.querySelector('.nbCode'),{value:f.src,mode:md?'text/plain':'python',theme:'demo',lineWrapping:true,viewportMargin:Infinity,indentUnit:4,tabSize:4,extraKeys:{Tab:c=>c.execCommand('insertSoftTab')}});
  ed._file=f;
  const syncLabel=()=>{cell.querySelector('.nbResult .nbPrompt').textContent=!f.out||/^\s*print\s*\(/m.test(f.src)?'':'Out['+n+']:'};
  ed.on('change',()=>{f.src=ed.getValue();syncLabel();save()});
  ed.on('focus',()=>activeCell(i));
  const area=cell.querySelector('.nbOutput');area.value=f.out;
  area.onfocus=()=>activeCell(i);
  area.oninput=()=>{f.out=area.value;syncLabel();area.style.height='1px';area.style.height=Math.max(24,area.scrollHeight)+'px';save()};
  cell.onpointerdown=()=>activeCell(i);
  q('.nbSide').insertAdjacentHTML('beforeend',btn('file:'+i,esc((i+1)+'   '+f.name),'定位单元格'));
  return ed
 });
 activeCell(s.index);notebookLayout();
 q('.nbScroll').scrollTop=old;
 q('.ixFind input').oninput=()=>search(0);
 q('.nbTools select').onchange=e=>{fileNow().cellType=e.target.value;renderNotebook();activeCell(s.index,true)};
 save()
}
function insertCell(n,src='',out='',type='code',count=null){
 if(s.files.length>=100)throw Error('最多 100 个单元格');
 if(!n){let x=1;do{n='cell'+x+++(type==='markdown'?'.md':'.py')}while(s.files.some(t=>t.name.toLowerCase()===n.toLowerCase()))}
 checkName(n);
 s.files.splice(++s.index,0,nbCell(n,src,out,type,count));s.run=true;renderNotebook();activeCell(s.index,true)
}
function notebookAction(op,arg,b,byAI=false){
 const i=s.index,f=fileNow();
 switch(op){
 case 'file':activeCell(+arg,true);return true;
 case 'new':insertCell();return true;
 case 'duplicate':insertCell('',f.src,f.out,f.cellType,f.count);return true;
 case 'remove':case 'close':
  if(!byAI&&!confirm('删除当前单元格及其输出？'))return true;
  s.files.splice(i,1);if(!s.files.length)s.files.push(nbCell('cell1.py'));
  s.index=Math.min(i,s.files.length-1);break;
 case 'move_up':case 'move_down':{
  const j=i+(op==='move_up'?-1:1);if(!s.files[j])return true;
  [s.files[i],s.files[j]]=[s.files[j],s.files[i]];s.index=j;break
 }
 case 'show':
  s.run=true;
  if(f.cellType!=='markdown')f.count=1+Math.max(0,...s.files.map(c=>c.count||0));
  renderNotebook();activeCell(Math.min(i+1,s.files.length-1),true);shotToast('模拟预览 · 未连接 Python 内核');return true;
 case 'edit':
  if(f.cellType==='markdown'){editor.focus();return true}
  s.run=true;nbActive.querySelector('.nbResult').classList.add('nbEditing');notebookLayout();nbActive.querySelector('.nbOutput').focus();save();return true;
 case 'clear':if(!f.out||confirm('清空当前模拟输出？'))f.out='';break;
 case 'save':saveBlob(new Blob([notebookJSON()],{type:'application/x-ipynb+json'}),safeNotebookName()+'.ipynb');return true;
 case 'tree':case 'outline':s.tree=!s.tree;notebookLayout();save();return true;
 case 'out':s.run=!s.run;notebookLayout();save();return true;
 case 'reset':s.tree=false;s.run=true;break;
 case 'back':case 'forward':activeCell(i+(op==='back'?-1:1),true);return true;
 default:return false
 }
 renderNotebook();activeCell(s.index,true);return true
}
function notebookShot(kind){
 const whole=kind==='whole',lh=Math.round(s.font*1.5),base=el('div','shotRoot ix jupyter nbExport');
 base.style.setProperty('--ixSize',s.font+'px');base.style.setProperty('--lh',lh+'px');
 if(whole){
  for(const name of ['.nbHead','.nbMenu','.nbTools'])base.append(q(name).cloneNode(true));
  const select=base.querySelector('select');select.replaceWith(el('div','nbChoice',fileNow().cellType==='markdown'?'Markdown  ▾':'Code   ▾'))
 }
 const page=el('div','nbPage');base.append(page);
 if(whole)page.style.minHeight=Math.max(0,innerHeight-q('.nbHead').offsetHeight-q('.nbMenu').offsetHeight-q('.nbTools').offsetHeight-24)+'px';
 s.files.forEach((f,i)=>{
  if(kind==='out'&&(!f.out||f.cellType==='markdown'))return;
  const cell=q('.nbCell[data-cell="'+i+'"]').cloneNode(true);
  if(kind==='out')cell.querySelector('.nbInput').remove();
  else{
   const code=sourceBlock(nbEditors[i],1);code.className='shotCode cm-s-demo';
   cell.querySelector('.nbCode').replaceChildren(code)
  }
  const res=cell.querySelector('.nbResult');
  if(kind==='code'||!f.out||f.cellType==='markdown')res.remove();
  else{res.hidden=false;res.querySelector('textarea').replaceWith(el('div','nbOutput',f.out))}
  page.append(cell)
 });
 if(!whole&&kind!=='code')base.append(el('div','ixLabel','模拟输出'));
 if(!whole)base.style.width='860px';
 return freezeShot(base,whole,kind,lh,true)
}

function vcBuild(d=s){
 const f=d.files[d.index];
 return f.build??('Compiling...\n'+f.name+'\n'+(f.exit?'':'Linking...\n')+'\n'+d.project+'.exe - '+(f.exit?1:0)+' error(s), 0 warning(s)')
}
function vcTop(p,n,menus,tools,shot,gear){
 const title='<div class="ixTitle">'+logoButton()+'<span class="ixCaption">'+p+' - Microsoft Visual C++ - ['+n+']</span>'+grow+win()+'</div>';
 const menu='<div class="ixMenus">'+menus('File|Edit|View|Insert|Project|Build|Tools|Window|Help')+btn('more','»','更多','ixCompact')+grow+shot+gear+'</div>';
 const combo=(txt,op='gear')=>btn(op,txt+grow+'▾',titles[op],'ixDropBox');
 const build=btn('pane:Build',icon('build'),'模拟编译 · F7','ixTool ink-build');
 const bar='<div class="ixBar">'+tools('fileplus:new folder:open save copy | undo redo | search | files:tree list:outline term:out |')+combo('','search')+tools('back forward |')+build+tool('pane:Build','replay','','重新预览编译日志')+tools('play:show bug:show stop:out')+'</div>';
 return title+menu+bar+'<div class="ixBar vcBar">'+combo(p)+combo('Win32 Debug')+sep+tools('folder:open files:tree | search list:outline')+sep+combo(n,'more')+'</div>'
}
function vcTree(){
 const p=esc(s.project),node=(depth,content,op='collapse',cls='')=>btn(op,content,'项目文件','ixNode depth'+depth+' '+cls);
 const box=t=>'<i class="vcBox">'+t+'</i>';
 let h='<div class="ixTreeHead">Workspace'+grow+tool('tree','close')+'</div>';
 h+=node(0,box('−')+logo(id)+'Workspace \''+p+'\'');
 h+=node(1,box(s.folded?'+':'−')+logo(id)+'<b>'+p+' files</b>');
 if(!s.folded){
  h+=node(2,box('−')+folder()+'Source Files');
  h+=s.files.map((f,i)=>node(3,mark(f.name)+esc(f.name),'file:'+i,i===s.index?'ixChosen':'')).join('');
  h+=node(2,folder()+'Header Files','open')+node(2,folder()+'Resource Files','more')
 }
 return h+grow+'<div class="ixPanels">'+btn('outline','ClassView')+btn('collapse','FileView','展开或收起项目','selected')+'</div>'
}
