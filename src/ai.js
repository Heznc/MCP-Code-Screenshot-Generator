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
 return {project:data.project,files:data.files.map(f=>f.name),active:file().name,phase:aiState.phase,view:$('live').hidden?'simulated':'local',temporary:true}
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
async function aiCommand(name,a){
 const find=n=>data.files.findIndex(f=>f.name.toLowerCase()===n.toLowerCase());
 const select=i=>{if(i<0)throw Error('找不到文件。');data.index=i;file().closed=false;draw();persist()};
 if(name==='list_files'||name==='open_workspace')return aiInfo();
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
 if(busy||document.querySelector('dialog[open]'))throw Error('请先等待当前运行结束或关闭对话框。');
 if(name==='create_file'){
  if(data.files.length>=100||find(a.name)!==-1)throw Error('文件名已存在或项目达到 100 个文件。');
  data.files.push(item(a.name,a.code||''));select(data.files.length-1);return aiInfo()
 }
 if(name==='switch_file'){select(find(a.name));return aiInfo()}
 if(name==='set_code'){
  const i=find(a.name),f=data.files[i];
  if(!f)throw Error('请先创建文件。');
  if((f.src||a.revision!==undefined)&&a.revision!==revision(f))throw Error('请先 get_code 读取最新版并传回 revision。');
  f.src=a.code;select(i);return {name:f.name,revision:revision(f)}
 }
 if(name==='run_code'){reviewRun();return {phase:'pending_approval',name:file().name,message:'请用户在浏览器检查代码，并选择是否运行。用 get_output 查询。'}}
 if(name==='set_mock_output'){
  Object.assign(file(),{out:a.text,exit:a.exit_code??0,tone:'auto'});
  aiState.phase='simulated';runOpen=true;showLive(false);draw();persist();return {kind:'simulated',name:file().name}
 }
 if(name==='capture'){
  const view=aiOutput(),kind=a.kind||'both';
  if(kind!=='code'&&view.kind==='local'&&(!['finished','stopped'].includes(view.phase)||view.stale))throw Error('还没有匹配当前代码的本机运行结果。请先运行，或仅导出代码图。');
  const snap=await makeShot(kind,true,a.scale||1);
  if(!snap)throw Error('当前无法导出截图。');
  if(snap.size>32*1024*1024)throw Error('图片过大，请缩小分辨率或分开截取。');
  const base64=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result.split(',')[1]);r.onerror=reject;r.readAsDataURL(snap)});
  return {name:file().name,kind,output:kind==='code'?null:view.kind,base64}
 }
 throw Error('未识别的操作。')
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
