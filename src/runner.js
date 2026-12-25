const local=location.protocol==='http:'&&location.hostname==='127.0.0.1';
let secret='',jobId=null,busy=false,stopping=false,connected=false,lastFile=null;
if(local){
  secret=location.hash.slice(1)||sessionStorage.getItem('local-key')||'';
  if(secret)sessionStorage.setItem('local-key',secret);
  history.replaceState(null,'','/');
}
async function api(route,body={}){
  const res=await fetch('/'+route,{method:'POST',headers:{'Content-Type':'application/json','X-Local-Key':secret},body:JSON.stringify(body)});
  if(!res.ok)throw Error((await res.text())||'无法连接，请重新启动。');
  return res
}
function showLive(live){
  $('console').hidden=!live?false:true;
  $('live').hidden=!live;
  $('editOut').hidden=busy;
  $('stop').hidden=!busy;$('halt').disabled=!busy;
  $('launch').disabled=busy;
  $('stdin').hidden=!busy||!jobId;
  $('back').hidden=live||!lastFile||busy;
  put('mode',live?'本机运行':'模拟输出');
  put('runname',(live&&lastFile?lastFile.name:file().name).replace(/\.py$/i,''));
  if(!live)fit();
}
function consoleBox(){return $('live').hidden?$('console'):$('live')}
function append(text,style=''){
  const log=$('log'),span=document.createElement('span');
  span.className=style;span.textContent=text;log.append(span);
  $('live').scrollTop=$('live').scrollHeight
}
async function launch(){
  if(!connected||busy)return;
  aiState.signature=projectVersion();aiState.phase='running';aiState.exit=null;
  runOpen=true;busy=true;stopping=false;lastFile=file();jobId=null;
  $('log').replaceChildren();put('actual','正在启动…');put('result','');$('line').value='';
  panels();showLive(true);
  try{
    const files=Object.fromEntries(data.files.map(f=>[f.name,f.src]));
    const response=await api('run',{name:file().name,files});
    const id=await response.text();
    let ended=false,red=false;
    while(!ended){
      await new Promise(resolve=>setTimeout(resolve,80));
      const events=await (await api('poll',{id})).json();
      for(const event of events){
        if(event.error)throw Error(event.error);
        if(event.id){
          jobId=event.id;put('actual',event.cmd);showLive(true);
          if($('vm').hidden&&$('ide').hidden)$('line').focus({preventScroll:true});
          if(stopping)stopRun();
        }
        if(event.text){
          if(event.text.includes('Traceback (most recent call last)'))red=true;
          append(event.text.replace(/\r\n/g,'\n'),red?'bad':'')
        }
        if('code' in event){
          aiState.exit=event.code;aiState.phase=stopping?'stopped':'finished';
          ended=true;
          if(event.code!==0&&!red&&!stopping)$('log').classList.add('bad');
          put('result',stopping?'已手动停止':event.note||'进程已结束，退出代码为 '+event.code);
        }
      }
    }
    if(!ended)throw Error('运行连接中断')
  }catch(err){
    aiState.phase='failed';put('result','运行失败，'+(err instanceof TypeError?'请重新双击 Start-Python.cmd。':err.message))
  }finally{
    jobId=null;busy=false;showLive(true);$('live').scrollTop=$('live').scrollHeight
  }
}
async function stopRun(){
  if(!busy)return;
  stopping=true;
  if(jobId)try{await api('stop',{id:jobId})}catch(e){status('程序已结束或连接中断')}
}
$('stdin').onsubmit=async ev=>{
  ev.preventDefault();
  if(!jobId)return;
  const text=$('line').value;
  $('line').value='';append(text+'\n','typed');
  try{await api('input',{id:jobId,text})}catch(err){status(err.message)}
  if(busy&&$('vm').hidden&&$('ide').hidden)$('line').focus()
};
$('denyRun').onclick=()=>$('review').close('no');
$('allowRun').onclick=()=>$('review').close('yes');
$('launch').onclick=()=>{if(aiMode){try{reviewRun()}catch(e){status(e.message)}return}$('log').classList.remove('bad');launch()};
$('stop').onclick=$('halt').onclick=stopRun;
$('back').onclick=()=>showLive(true);
async function connect(){
  if(!local)return;
  try{
    const ver=await (await api('hello')).text();
    if(!connected){
      connected=true;
      $('launch').hidden=false;$('mock').hidden=true;
      put('version','Python '+ver);
      put('guide','运行当前文件');
      $('rerun').title='重新运行（Shift + F10）';
      $('rerun').setAttribute('aria-label',$('rerun').title);
      $('rerun').onclick=()=>$('launch').click();
      if(!lastFile){
        lastFile=file();
        put('actual','Python '+ver+'　·　本机已连接');
        put('result','点击上方绿色三角形或按 Shift + F10。仅运行可信代码。');
        showLive(true)
      }
    }
  }catch{
    connected=false;$('launch').hidden=true;$('mock').hidden=false;
    put('version','已断开');status('双击 Start-Python.cmd 重新连接')
  }
}
