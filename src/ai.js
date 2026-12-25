const aiState={phase:'idle',exit:null,signature:null,id:null};
const aiRevs=new WeakMap();
function revision(f){
 const r=aiRevs.get(f);
 if(!r||r.src!==f.src||r.name!==f.name){
  const id=crypto.getRandomValues(new Uint32Array(4)).join('-');
  aiRevs.set(f,{src:f.src,name:f.name,id})
 }
 return aiRevs.get(f).id
}
function projectVersion(){return JSON.stringify([file().name,data.files.map(f=>[f.name,f.src])])}
function aiInfo(){
 return {version:$('help').querySelector('h2').textContent,workspace:$('ide').dataset.ws||($('vm').hidden?'python':'centos'),project:data.project,files:data.files.map(f=>f.name),active:file().name,phase:aiState.phase,view:$('live').hidden?'simulated':'local',temporary:true}
}
function reviewRun(){
 if(busy||!connected||$('review').open)throw Error('编辑器未连接，或已有正在进行的任务。');
 if(document.querySelector('dialog[open]'))throw Error('请先关闭正在编辑的对话框。');
 const sig=projectVersion();
 const box=$('reviewCode');box.replaceChildren();
 for(const f of [file(),...data.files.filter(f=>f!==file())]){
  const title=el('div','reviewTitle',(f===file()?'入口 · ':'')+f.name);
  box.append(title,el('pre','',f.src||'（空文件）'))
 }
 put('reviewName',file().name);
 aiState.phase='pending_approval';aiState.exit=null;
 $('review').showModal();box.scrollTop=0;
 const expire=setTimeout(()=>{if($('review').open)$('review').close('timeout')},120000);
 $('review').onclose=()=>{
  clearTimeout(expire);
  if($('review').returnValue!=='yes'||sig!==projectVersion()||!connected){
   aiState.phase=$('review').returnValue==='timeout'?'expired':'declined';status('本次运行已取消');return
  }
  aiState.signature=sig;
  aiState.phase='running';$('log').classList.remove('bad');launch()
 };
 $('review').returnValue='no'
}
function aiOutput(){
 const phase=aiState.phase;
 if(['pending_approval','declined','expired'].includes(phase))return {phase,kind:'local',text:'',exit_code:null};
 if($('live').hidden)return {kind:'simulated',phase:'simulated',name:file().name,text:file().out,exit_code:file().exit};
 return {kind:'local',name:lastFile?.name,phase,text:$('log').textContent,exit_code:aiState.exit,summary:$('result').textContent,can_send_input:!!jobId&&busy,stale:!!aiState.signature&&aiState.signature!==projectVersion()}
}

let vmBridge;
function trackRevision(){
 let last,id;
 return state=>{
  const serial=JSON.stringify(state);
  if(serial!==last){last=serial;id=crypto.getRandomValues(new Uint32Array(4)).join('-')}
  return id
 }
}
const workspaceToken=trackRevision();
function aiWorkspace(){
 const sel=which=>cm.indexFromPos(cm.getCursor(which)),p=cm.getScrollInfo();
 return {...aiInfo(),workspace_revision:workspaceToken([data,$('log').textContent,$('result').textContent]),
  revision:revision(file()),dir:data.dir,exe:data.exe,font:data.font,start:file().start,tone:file().tone,exit_code:file().exit,
  tabs:data.files.filter(f=>!f.closed).map(f=>f.name),tree:treeOpen,run:runOpen,wrap:!$('run').classList.contains('nowrap'),
  sidebar:document.querySelector('aside').offsetWidth,bottom:$('run').offsetHeight,scale:+shotScale.value,
  line:cm.getCursor().line+file().start,from:sel('from'),to:sel('to'),selection:cm.getSelection(),top:p.top,left:p.left,
  search:$('find').hidden?null:$('count').textContent,console_top:consoleBox().scrollTop}
}
function checkRevision(got,want){
 if(got!==want)throw Error('请先读取最新内容，再传回对应的 revision。')
}
function aiRange(a,length){
 const end=a.to??a.from;
 if(a.from===undefined||end<a.from||end>length)throw Error('选择范围无效。');
 return [a.from,end]
}
function aiClearLog(){
 put('log','');put('actual','');put('result','');lastFile=null;
 Object.assign(aiState,{phase:'idle',exit:null,signature:null});showLive(false)
}
function pythonOperation(name,a,find,select){
 if(name==='configure_python'){
  if(a.name!==undefined){
   checkRevision(a.revision,revision(file()));
   if(!validPyName(a.name)||![data.index,-1].includes(find(a.name)))throw Error('文件名无效或已存在。');
   file().name=a.name
  }
  for(const k of ['project','dir','exe','font'])if(a[k])data[k]=a[k];
  for(const k of ['start','tone'])if(a[k])file()[k]=a[k];
  if(a.exit_code!==undefined)file().exit=a.exit_code;
  if(a.scale)shotScale.value=a.scale;
  draw();persist()
 }else if(name==='import_python'){
  const seen=new Set(),incoming=a.files.map(f=>{
   const n=f.name.toLowerCase(),old=data.files[find(f.name)];
   if(!validPyName(f.name)||seen.has(n)||f.code.includes('\0'))throw Error('导入文件名无效、重复或内容不是纯文本。');
   if(old)checkRevision(f.revision,revision(old));
   seen.add(n);return item(f.name,f.code.replace(/\r\n?/g,'\n'))
  });
  const next=[...incoming,...data.files.filter(f=>!seen.has(f.name.toLowerCase()))];
  if(next.length>100||new Blob([JSON.stringify(next)]).size>maxSize)throw Error('项目上限为 100 个文件、2 MiB。');
  data.files=next;aiClearLog();select(0)
 }else if(name==='python_edit'){
  checkRevision(a.revision,revision(file()));
  if(a.action==='replace'){
   if(a.text===undefined)throw Error('需要 text。');
   if(a.from!==undefined||a.to!==undefined){
    const [i,j]=aiRange(a,cm.getValue().length);
    cm.replaceRange(a.text,cm.posFromIndex(i),cm.posFromIndex(j),'mcp')
   }else cm.replaceSelection(a.text,'end','mcp')
  }else cm.execCommand(a.action);
  cm.scrollIntoView(cm.getCursor())
 }else if(name==='python_view'){
  if(a.console==='clear')checkRevision(a.revision,aiWorkspace().workspace_revision);
  if(a.view==='local'&&!lastFile)throw Error('没有本机运行记录。');
  if(a.action==='close_tab'){
   if(data.files.filter(f=>!f.closed).length<2)throw Error('需保留一个打开的文件。');
   $('tabs').querySelector('.selected .close').click()
  }
  treeOpen=a.tree??treeOpen;runOpen=a.run??runOpen;
  if(a.wrap!==undefined&&a.wrap===$('run').classList.contains('nowrap'))actions.wrap();
  if(a.view){showLive(a.view==='local');if(a.view==='simulated'&&['expired','declined'].includes(aiState.phase))aiState.phase='idle'}
  if(a.console==='clear'){
   if($('live').hidden){file().out='';$('out').value='';persist()}else aiClearLog()
  }
  const style=document.documentElement.style;
  if(a.sidebar)style.setProperty('--sidebar',Math.min(a.sidebar,Math.max(155,$('space').clientWidth-260))+'px');
  if(a.bottom)style.setProperty('--bottom',Math.min(a.bottom,Math.max(100,$('space').clientHeight-115))+'px');
  panels();
  if(['top','bottom'].includes(a.console))actions[a.console]();
  if(a.line)cm.setCursor(Math.max(0,a.line-file().start),0);
  if(a.from!==undefined||a.to!==undefined)cm.setSelection(...aiRange(a,cm.getValue().length).map(n=>cm.posFromIndex(n)));
  if(a.action==='select_all')cm.execCommand('selectAll');
  if(a.query!==undefined){$('find').hidden=false;$('query').value=a.query;lastMatch=null;findNext(0)}
  if(['next','previous'].includes(a.action))findNext(a.action==='next'?1:-1);
  if(a.action==='close_search')closeSearch();
  if(a.top!==undefined||a.left!==undefined)cm.scrollTo(a.left??null,a.top??null);
  if(a.action==='symbols'){
   const symbols=[];cm.eachLine(l=>{
    const m=l.text.match(/^\s*(?:async\s+)?(class|def)\s+([^\s(:]+)/u);
    if(m)symbols.push({type:m[1],name:m[2],line:cm.getLineNumber(l)+file().start})
   });return {...aiWorkspace(),symbols}
  }
 }else if(name==='export_text'){
  if(a.kind==='project')return {kind:a.kind,files:Object.fromEntries(data.files.map(f=>[f.name,f.src]))};
  if(a.kind==='output')return aiOutput();
  return {kind:'code',name:file().name,text:file().src}
 }else if(name==='reset_workspace'){
  checkRevision(a.revision,aiWorkspace().workspace_revision);
  data={project:'AI-Workspace',dir:'Demo',exe:'python',font:14,index:0,files:[item('main.py')]};
  aiClearLog();closeSearch();draw();persist()
 }else throw Error('未识别的操作。');
 return aiWorkspace()
}
async function aiShot(snap,meta){
 if(!snap)throw Error('当前无法导出截图。');
 if(snap.size>32*1024*1024)throw Error('图片过大，请缩小分辨率或分开截取。');
 const base64=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result.split(',')[1]);r.onerror=reject;r.readAsDataURL(snap)});
 return {...meta,base64}
}


let fullOffer;
async function aiDisplay(info,fullscreen){
 if(fullscreen!==undefined){
  fullOffer?.remove();
  if(!fullscreen&&document.fullscreenElement)await document.exitFullscreen();
  if(fullscreen&&!document.fullscreenElement){
   const b=document.createElement('button');
   b.style.cssText='position:fixed;bottom:36px;left:50%;transform:translateX(-50%);z-index:950;padding:8px 16px;background:#245baf;color:white;border-radius:5px';
   b.textContent='AI 请求全屏 · 点击进入（15 秒后自动关闭）';
   b.onclick=()=>{b.remove();if(!document.fullscreenElement)actions.full()};
   document.body.append(b);setTimeout(()=>b.remove(),15000);fullOffer=b
  }
 }
 return {...info,fullscreen:!!document.fullscreenElement,fullscreen_requested:!!fullOffer?.isConnected}
}
async function aiCommand(name,a){
 if(ideHandles(name,a)){
  if(snapping||document.querySelector('dialog[open]'))throw Error('请先关闭对话框或等待截图完成。');
  return ideCommand(name,a)
 }
 const find=n=>data.files.findIndex(f=>f.name.toLowerCase()===n.toLowerCase());
 const select=i=>{if(i<0)throw Error('找不到文件。');data.index=i;file().closed=false;draw();persist()};
 if(name==='list_files'||name==='open_workspace')return aiInfo();
 if(name==='get_workspace'){
  const info=aiWorkspace();
  if(a.help)info.help=[...document.querySelectorAll('#help p,#vmSettings p,#aiHelp p')].map(p=>p.textContent);
  return aiDisplay(info)
 }
 if(name==='get_code'){
  const f=a.name?data.files[find(a.name)]:file();
  if(!f)throw Error('找不到文件。');
  return {name:f.name,code:f.src,revision:revision(f)}
 }
 if(name==='get_output'){
  const start=Date.now(),old=$('log').textContent;
  while((busy||aiState.phase==='pending_approval')&&Date.now()-start<(a.wait_ms||0)&&old===$('log').textContent)await new Promise(r=>setTimeout(r,100));
  return aiOutput()
 }
 if(name==='stop_run'){
  if($('review').open){$('review').close('no');aiState.phase='declined'}
  else if(busy)await stopRun();
  return aiInfo()
 }
 if(name==='send_input'){
  if(!busy||!jobId||aiState.phase!=='running')throw Error('当前没有可接收输入的程序。');
  append(a.text+'\n','typed');await api('input',{id:jobId,text:a.text});return {sent:true}
 }
 if(snapping||document.querySelector('dialog[open]'))throw Error('请先等待当前截图结束或关闭对话框。');
 if(name==='switch_workspace'){
  if(a.workspace==='centos')return aiDisplay(await vmBridge(name,a),a.fullscreen);
  if(!$('vm').hidden||!$('ide').hidden)$('toPy').click();
  return aiDisplay(aiWorkspace(),a.fullscreen)
 }
 if(name==='get_terminal'||name==='configure_terminal'||name.startsWith('terminal_')||a.workspace==='centos'||
    name==='capture'&&['terminal','vm'].includes(a.kind)||name==='export_text'&&['terminal','file'].includes(a.kind))return vmBridge(name,a);
 if(busy)throw Error('请先等待运行结束。');
 if(!$('vm').hidden||!$('ide').hidden)$('toPy').click();

 if(name==='create_file'){
  if(data.files.length>=100||find(a.name)!==-1)throw Error('文件名已存在或项目达到 100 个文件。');
  data.files.push(item(a.name,a.code||''));select(data.files.length-1);return aiInfo()
 }
 if(name==='switch_file'){select(find(a.name));return aiInfo()}
 if(name==='set_code'){
  const i=find(a.name),f=data.files[i];
  if(!f)throw Error('请先创建文件。');
  if((f.src||a.revision!==undefined)&&a.revision!==revision(f))throw Error('请先 get_code 读取最新版并传回 revision。');
  select(i);cm.setValue(a.code);cm.scrollTo(0,0);return {name:f.name,revision:revision(f)}
 }
 if(name==='run_code'){fullOffer?.remove();reviewRun();return {phase:'pending_approval',name:file().name,message:'请用户在浏览器检查代码，并选择是否运行。用 get_output 查询。'}}
 if(name==='set_mock_output'){
  Object.assign(file(),{out:a.text,exit:a.exit_code??0,tone:'auto'});
  if(['declined','expired'].includes(aiState.phase))aiState.phase='idle';
  runOpen=true;showLive(false);draw();persist();return {kind:'simulated',name:file().name}
 }
 if(name==='capture'){
  const view=aiOutput(),kind=a.kind||'both';
  if(kind!=='code'&&view.kind==='local'&&(!['finished','stopped'].includes(view.phase)||view.stale))throw Error('还没有匹配当前代码的本机运行结果。请先运行，或仅导出代码图。');
  const meta={name:file().name,kind,output:kind==='code'?null:view.kind};
  return aiShot(await makeShot(kind,true,a.scale||Number(shotScale.value)),meta)
 }
 return pythonOperation(name,a,find,select)
}
async function aiLoop(){
 let failures=0;
 while(aiMode&&failures<4){
  try{
   const cmd=await (await api('ai-next')).json();failures=0;put('aiBadge','AI · 已连接');
   if(!cmd.id)continue;
   const response={id:cmd.id};
   try{response.result=await aiCommand(cmd.name,cmd.args)}
   catch(e){response.error=e.message||'操作失败'}
   await api('ai-reply',response);
  }catch(e){failures++;put('aiBadge','AI · 重连中');await new Promise(r=>setTimeout(r,800))}
 }
 put('aiBadge','AI · 已断开');if($('review').open)$('review').close('no')
}
if(aiMode){
 $('aiBadge').hidden=false;document.title='PyDesk Snap · AI 临时工作区';
 $('aiBadge').onclick=()=>$('aiHelp').showModal()
}

connect().then(()=>{if(aiMode&&connected)aiLoop()});if(local)setInterval(connect,25000);

draw();
