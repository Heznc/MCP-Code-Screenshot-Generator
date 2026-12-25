
// Extra language modes are bundled into the standalone page.
CodeMirror.defineMode('desk-batch',()=>({token(stream){
 if(stream.eatSpace())return null;
 if(stream.match(/^(?:rem\b|::).*/i))return 'comment';
 if(stream.match(/^%[^%]+%/))return 'variable-2';
 if(stream.match(/^@?(?:echo|setlocal|endlocal|if|else|exist|set|for|in|do|call|exit|pause|cd|dir|cls|goto|off|on|start|copy|type|title|pushd|popd)\b/i))return 'keyword';
 if(stream.match(/^"[^"]*"/))return 'string';
 stream.match(/^\w+/)||stream.next();return null
}}));
const fileArt={};
for(const [keys,mime,name,sign,color] of [
 ['html htm','text/html','HTML','<>','#e46535'],['css','text/css','CSS','#','#568eea'],['php','application/x-httpd-php','PHP','php','#8c83d5'],
 ['cs','text/x-csharp','C#','C#','#9a5ecd'],['go','text/x-go','Go','GO','#00add8'],['rs','text/x-rustsrc','Rust','R','#d47c55'],['sh bash','text/x-sh','Shell','$_','#56ae78'],
 ['r','text/x-rsrc','R','R','#4386cb'],['m','text/x-octave','MATLAB','M','#e07d36'],['kt kts','text/x-kotlin','Kotlin','K','#955afe'],['lua','text/x-lua','Lua','☾','#616bc2'],
 ['ps1','application/x-powershell','PowerShell','>_','#438acb'],['bat cmd','desk-batch','Batch','>_','#88929a']
])for(const k of keys.split(' ')){types[k]=[mime,name];fileArt[k]=[sign,color]}
function languageIcon(n){const [text,c]=fileArt[ext(n)];return '<b class="fileBadge" style="color:'+c+'">'+esc(text)+'</b>'}
const isTerm=(k=id)=>k==='cmd'||k==='terminal';
const jet=k=>k==='idea'||!!extraIDE[k]?.jb;
const skin=()=>id+(jet(id)&&id!=='idea'?' idea jbExtra':'');
const template=(name,src,out,panes,jb)=>({name,src,out,panes:panes.split('|'),jb});
const pageText='<!DOCTYPE html>\n<html lang="zh-CN">\n<head>\n    <meta charset="UTF-8">\n    <title>成绩查询</title>\n    <link rel="stylesheet" href="style.css">\n</head>\n<body>\n    <main>\n        <h1>本次成绩</h1>\n        <p>平均分 88</p>\n    </main>\n</body>\n</html>';
const styleText='body {\n    margin: 0;\n    background: #f5f7fa;\n    font-family: sans-serif;\n}\n\nmain {\n    max-width: 640px;\n    margin: 40px auto;\n    padding: 24px;\n    background: white;\n}\n\nh1 { color: #304c86; }';
const extraIDE={
 webstorm:template('index.html',pageText,'  VITE  ready in 186 ms\n\n  ➜  Local:   http://localhost:5173/\n  ➜  Network: use --host to expose','Terminal|Run|Problems',['WS','#09d7d2','#007cf6']),
 hbuilderx:template('index.html',pageText,'[浏览器] 正在编译中...\n[浏览器] 编译成功。\n[浏览器] 项目运行地址  http://localhost:8848/ScoreLab/index.html','控制台|搜索结果|问题'),
 phpstorm:template('index.php','<?php\n\n$scores = [86, 92, 78, 96];\n$average = array_sum($scores) / count($scores);\n\necho "Average: $average\\n";','Average: 88','Run|Terminal|Problems',['PS','#ff43ac','#7457fa']),
 goland:template('main.go','package main\n\nimport "fmt"\n\nfunc main() {\n    scores := []int{86, 92, 78, 96}\n    total := 0\n    for _, score := range scores {\n        total += score\n    }\n    fmt.Println("Average:", total / len(scores))\n}','Average: 88','Run|Terminal|Problems',['GO','#00c0ee','#c94dff']),
 rustrover:template('main.rs','fn main() {\n    let scores = [86, 92, 78, 96];\n    let total: i32 = scores.iter().sum();\n    let average = total / scores.len() as i32;\n    println!("Average: {}", average);\n}','    Finished dev profile [unoptimized + debuginfo]\n     Running target\\debug\\scorelab.exe\nAverage: 88','Run|Build|Terminal',['RR','#ff5b45','#a94dff']),
 clion:template('main.cpp',cpp,'Average: 88','Run|Build|Terminal',['CL','#00cbbd','#f33d85']),
 androidstudio:template('MainActivity.kt','package com.example.scorelab\n\nimport android.app.Activity\nimport android.os.Bundle\nimport android.widget.TextView\n\nclass MainActivity : Activity() {\n    override fun onCreate(savedInstanceState: Bundle?) {\n        super.onCreate(savedInstanceState)\n        val scores = listOf(86, 92, 78, 96)\n        setContentView(TextView(this).apply {\n            text = "Average: ${scores.average()}"\n        })\n    }\n}','> Task :app:compileDebugKotlin\n> Task :app:assembleDebug\n\nBUILD SUCCESSFUL in 2s\n32 actionable tasks: 2 executed, 30 up-to-date','Build|Logcat|Run|Terminal',['AS','#39cc84','#4c94fc']),
 visualstudio:template('Program.cs','using System;\nusing System.Linq;\n\nnamespace ScoreLab\n{\n    class Program\n    {\n        static void Main(string[] args)\n        {\n            int[] scores = { 86, 92, 78, 96 };\n            Console.WriteLine($"Average: {scores.Average()}");\n        }\n    }\n}','Average: 88','输出|错误列表|终端'),
 zerobrane:template('main.lua','local scores = {86, 92, 78, 96}\nlocal total = 0\n\nfor _, score in ipairs(scores) do\n    total = total + score\nend\n\nprint("Average: " .. total / #scores)','Average: 88','Output|Local console|Search Results'),
 rstudio:template('scores.R','scores <- c(86, 92, 78, 96)\n\naverage <- mean(scores)\nsummary(scores)\nprint(average)','> scores <- c(86, 92, 78, 96)\n> average <- mean(scores)\n> summary(scores)\n   Min. 1st Qu.  Median    Mean 3rd Qu.    Max.\n   78.0    84.0    89.0    88.0    93.0    96.0\n> print(average)\n[1] 88\n> ','Console|Terminal|Background Jobs'),
 matlab:template('scores.m','scores = [86 92 78 96];\naverage = mean(scores);\nhighest = max(scores);\nlowest = min(scores);\n\nfprintf(\'Average: %.1f\\n\', average);\nfprintf(\'Highest: %d\\n\', highest);\nfprintf(\'Lowest: %d\\n\', lowest);','>> scores\nAverage: 88.0\nHighest: 96\nLowest: 78\n>> ','Command Window|Command History')
};
function extraInitial(k){
 if(isTerm(k))return {project:labels[k],dir:'C:\\Users\\Student',index:0,files:[terminalFile(k==='cmd'?'cmd':'powershell',1)],font:17,tree:false,run:true,outline:false,scale:2};
 const v=extraIDE[k],f=empty(v.name,v.src,v.out),files=[f];
 if(['webstorm','hbuilderx'].includes(k))files.push({...empty('style.css',styleText,v.out),closed:true});
 return {project:'ScoreLab',dir:'D:\\Projects',index:0,files,font:14,tree:innerWidth>=680,run:true,outline:k==='matlab'&&innerWidth>=940,scale:2,sidebar:0,bottom:0}
}
function extraArt(){
 const terminal='<rect x="1" y="3" width="22" height="18" rx="2" fill="#171717" stroke="#999"/><path d="M5 8l4 4-4 4m6 0h7" fill="none" stroke="#fff" stroke-width="2"/>';
 const icons={terminal,cmd:terminal+'<path d="M2 4h20v2H2z" fill="#ccc"/>',
 visualstudio:'<path fill="#a379db" d="M1 7l4-2 12 10V2l6 2v16l-6 2L5 10v5l12-13v6L5 19l-4-2z"/>',
 rstudio:'<circle cx="12" cy="12" r="11" fill="#72aadb"/><path d="M6 5h7c7 0 7 8 0 8H9m0-8v14m-3 0h6m1-6 5 6h2" fill="none" stroke="white" stroke-width="2"/>',
 matlab:'<path fill="#0b77a1" d="M0 14l9-4 7-8-5 16z"/><path fill="#e96524" d="M7 17L16 2l8 19-10-5-4 6z"/><path fill="#f3ae26" d="M7 17l4-6 5-9-6 20z"/>',
 zerobrane:'<circle cx="12" cy="12" r="10" fill="#284b85"/><circle cx="17" cy="7" r="4" fill="#fff"/><path d="M6 18L16 10 19 17z" fill="#7ce4ef"/>'};
 for(const [k,v] of Object.entries(extraIDE))if(v.jb){
  const [name,a,b]=v.jb;
  icons[k]='<path fill="'+a+'" d="M0 6L13 0l11 6-5 18L2 19z"/><path fill="'+b+'" d="M6 0l18 7-4 15L0 24z"/><rect x="4" y="4" width="16" height="16" fill="#080808"/><text x="5" y="13" font-family="Arial" font-weight="bold" font-size="8" fill="white">'+name+'</text><path stroke="white" d="M6 18h7"/>'
 }
 return icons
}
function displayCommand(f){
 const n=f.name,p=s.project,d=path()+'\\'+n;
 return {webstorm:'PS '+path()+'> npm run dev',phpstorm:'C:\\php\\php.exe '+d,goland:'go run '+n,rustrover:'cargo run',clion:path()+'\\cmake-build-debug\\'+p+'.exe',androidstudio:'Executing tasks: [:app:assembleDebug] in project '+path(),visualstudio:'显示输出来源:  调试    ·    '+p+'.exe',zerobrane:'Program starting as \u0027lua '+n+'\u0027.'}[id]||''
}
function extraEnd(){
 const e=fileNow().exit;
 return ['phpstorm','goland','rustrover','clion'].includes(id)?'Process finished with exit code '+e:id==='zerobrane'?'Program completed (code '+e+').':id==='visualstudio'?'程序“'+s.project+'.exe”已退出，返回值为 '+e+'。':''
}

function specialTop(menus,n,p,gear,shot,play,tools){
 const vs=id==='visualstudio',mat=id==='matlab',hb=id==='hbuilderx',r=id==='rstudio';
 const caption=vs?p:mat?'MATLAB':hb?n+' - '+p+' - HBuilderX':r?p+' - RStudio':n+' - ZeroBrane Studio';
 const mt=vs?'文件|编辑|视图|Git|项目|生成|调试|测试|分析|工具|扩展|窗口|帮助':hb?'文件|编辑|选择|查找|跳转|运行|发行|视图|工具|帮助':r?'File|Edit|Code|View|Plots|Session|Build|Debug|Profile|Tools|Help':mat?'HOME|PLOTS|APPS|EDITOR|PUBLISH|VIEW':'File|Edit|Search|View|Project|Help';
 const menu=menus(mt);
 const title='<div class="ixTitle">'+logoButton()+(vs?menu:'')+btn('gear',caption,'工作区设置','ixCaption')+grow+tool('more','menu')+shot+gear+win()+'</div>';
 const bar='<div class="ixMenus">'+menu+grow+(hb?tools('fileplus:new folder:open save | back forward | play:show bug:show | search files:tree term:out'):'')+'</div>';
 if(mat){
  const ribbon=[['new','fileplus','New Script'],['open','folder','Open'],['save','save','Save'],['tree','files','Current Folder'],['search','search','Find'],['outline','list','Workspace'],['show','play','Run'],['out','term','Command Window'],['gear','gear','Preferences']];
  return title+bar+'<div class="mlRibbon">'+ribbon.map(([op,i,t])=>btn(op,(i==='folder'?folder():icon(i))+t)).join('')+'</div><div class="mlPath">'+tool('back','back')+tool('forward','forward')+folder()+esc(path())+'</div>'
 }
 if(hb)return title+bar;
 const list=tools('fileplus:new folder:open save copy | undo redo | search');
 const run=btn('show',icon('play')+(r?'Run':vs?p:'Run'),'模拟运行','ixGreen');
 return title+(vs?'':bar)+'<div class="ixBar">'+list+sep+(vs?btn('gear','Debug　⌄')+btn('gear','Any CPU　⌄'):'')+run+tools('bug:show stop:out | files:tree list:outline term:out')+grow+(r?btn('gear',folder()+p+' ▾'):'')+'</div>'
}
function specialTree(){
 const p=esc(s.project),jb=jet(id),r=id==='rstudio',vs=id==='visualstudio',mat=id==='matlab';
 const header=vs?'解决方案资源管理器':mat?'Current Folder':id==='androidstudio'?'Android':id==='hbuilderx'?'项目管理器':'Project';
 const row=(level,html,op='collapse',sel='')=>btn(op,html,titles[op]||'选择文件','ixNode depth'+level+' '+sel);
 const files=level=>s.files.map((f,i)=>row(level,mark(f.name)+esc(f.name),'file:'+i,s.index===i?'ixChosen':'')).join('');
 const fold=icon(s.folded?'right':'down'),down=icon('down'),right=icon('right');
 const bar='<div class="ixTreeHead">'+header+(jb?icon('down'):'')+grow+tool('new','add')+tool('open','folder')+tool('tree','minus')+'</div>';
 if(r){
  return '<div class="rsEnv"><div class="ixTreeHead">Environment　 History　 Connections</div><div class="rsLine">'+icon('box')+' Global Environment</div><div class="rsLine">▾　Values</div><div class="rsData"></div></div><div class="ixTreeHead">Files　 Plots　 Packages　 Help</div><div class="rsLine">'+folder()+' Home　›　'+p+'</div>'+files(0)+grow+tool('open','folder')
 }
 let h=bar;
 if(vs)h+='<div class="rsLine">搜索解决方案资源管理器　'+icon('search')+'</div>'+row(0,down+logo(id)+'解决方案 “'+p+'”');
 h+=row(vs?1:0,fold+folder()+'<b>'+p+'</b>');
 if(s.folded)return h;
 const folders={webstorm:['.idea','node_modules'],phpstorm:['.idea','vendor'],goland:['.idea'],rustrover:['target'],clion:['cmake-build-debug'],androidstudio:['manifests'],visualstudio:['依赖项'],hbuilderx:['css','img','js']};
 for(const title of folders[id]||[])h+=row(vs?2:1,right+folder()+title,'gear');
 if(id==='androidstudio')h+=row(1,down+folder()+'kotlin + java')+row(2,down+icon('box')+'com.example.scorelab');
 if(id==='rustrover')h+=row(1,down+folder()+'src');
 h+=files(id==='androidstudio'?3:vs||id==='rustrover'?2:1);
 if(id==='androidstudio')h+=row(1,right+folder()+'res','open')+row(0,right+folder()+'Gradle Scripts','gear');
 if(jb)h+=row(0,right+icon('books')+'External Libraries','gear')+row(0,right+icon('list')+'Scratches and Consoles','out');
 return h
}
function specialFoot(){
 const r=id==='rstudio',v=id==='visualstudio';
 return '<div class="ixFoot"><div class="ixLeft">'+(v?'就绪':r?'RStudio':esc(path()))+'</div>'+grow+btn('edit','模拟输出','编辑模拟输出','ixSim')+'<span class="ixPos"></span><span class="ixOptional">UTF-8　'+type(fileNow().name)[1]+'</span>'+tool('gear','gear')+'</div>'
}
function varRows(){
 const vars=fileNow().src.split('\n').map(l=>l.match(/^\s*([a-zA-Z]\w*)\s*(?:<-|=)\s*([^;]+)/)).filter(Boolean).slice(0,24);
 return vars.map(m=>'<div class="rsLine">'+icon('box')+'<b>'+esc(m[1])+'</b><span>'+esc(m[2])+'</span></div>').join('')
}
function matrixOutline(){q('.ixSymbols').innerHTML='<div class="rsLine">Name　　　　 Expression</div>'+varRows()}
function extraArrange(){
 if(['rstudio','visualstudio'].includes(id)){
  const wrap=q('.ixWork');wrap.append(q('.ixV'),q('.ixTree'));
 }
 if(id==='rstudio'){
  q('.rsData').innerHTML=varRows();
  editor.on('change',()=>q('.rsData').innerHTML=varRows());
  q('.ixEditor').before(Object.assign(el('div','rsLine'),{innerHTML:tool('back','back')+tool('forward','forward')+tool('save','save')+grow+btn('show',icon('play')+'Run')+btn('show','Source ▾')}));
 }
 if(id==='matlab')q('.ixOutline .ixTreeHead').innerHTML='Workspace'+grow+tool('outline','close');
 if(id==='androidstudio'||id==='webstorm'){
  const slot=q('.ixTitle [data-ix=show]');
  slot.before(Object.assign(el('span','ixOptional'),{textContent:id==='androidstudio'?'Pixel 7 API 34  ▾':'Chrome  ▾'}))
 }
}

const termNames={cmd:'命令提示符',powershell:'Windows PowerShell',bash:'Bash'};
function promptFor(f){return f.command||({cmd:'C:\\Users\\Student>',powershell:'PS C:\\Users\\Student> ',bash:'student@localhost:~$ '}[f.profile||'cmd'])}
function terminalFile(profile,num){
 const f={...empty(profile+num+'.txt'),profile};
 const hello={cmd:'Microsoft Windows [版本 10.0.19045.4046]\n(c) Microsoft Corporation。保留所有权利。\n\n',powershell:'Windows PowerShell\n版权所有（C） Microsoft Corporation。保留所有权利。\n\n',bash:''};
 f.src=hello[profile]+promptFor(f);
 return f
}
function appendTab(profile){
 if(!isTerm()||!Object.hasOwn(termNames,profile)||s.files.length>=100)throw Error('终端标签上限为 100');
 let i=1,f;do{f=terminalFile(profile,i++)}while(s.files.some(t=>t.name.toLowerCase()===f.name.toLowerCase()));
 s.files.push(f);changeFile(s.files.length-1)
}
function profileTab(profile){
 const i=s.files.findIndex(f=>f.profile===profile&&!f.closed);
 if(i>=0)changeFile(i);else appendTab(profile)
}
function termEnter(ed){
 const f=fileNow(),last=ed.lastLine(),p=ed.getCursor(),line=ed.getLine(last),ps=promptFor(f);
 if(p.line!==last||p.ch!==line.length||ed.somethingSelected()||!line.startsWith(ps))return ed.replaceSelection('\n');
 const cmd=line.slice(ps.length).trim(),echo=cmd.match(/^echo(?:\s+(.*))?$/i);
 if(/^(?:clear|cls)$/i.test(cmd)){ed.setValue(ps);ed.setCursor(0,ps.length);return}
 let response='';
 if(echo)response=echo[1]||'';
 else if(/^(pwd|cd)$/i.test(cmd))response=f.profile==='bash'?'/home/student':s.dir;
 else if(/^whoami$/i.test(cmd))response=f.profile==='bash'?'student':'desktop\\student';
 else if(cmd){shotToast('模拟终端 · 直接填写结果，Ctrl+Enter 插入提示符');ed.replaceSelection('\n');return}
 ed.replaceSelection('\n'+(response?response+'\n':'')+ps)
}
function paintTerminal(){
 nbEditors=[];nbActive=null;
 const f=fileNow(),wt=id==='terminal';
 f.profile ||= wt?'powershell':'cmd';s.tab=f.profile;
 root.className='ix dark deskTerm '+id;root.dataset.ws=id;
 const tabs=s.files.map((v,i)=>v.closed?'':'<div class="ixTab '+(i===s.index?'selected':'')+'">'+btn('file:'+i,logo(v.profile==='cmd'?'cmd':'terminal')+esc(v.title||termNames[v.profile]||v.name),'切换标签，双击设置')+(s.files.filter(t=>!t.closed).length>1?btn('close:'+i,icon('close'),'关闭标签','ixX'):'')+'</div>').join('');
 const title=wt?'<div class="ixTabs">'+tabs+'</div>'+tool('new','add','','新建终端')+tool('profiles','down','','新建其他终端'):'<span class="ixCaption">'+esc(f.title||termNames.cmd)+'</span>';
 root.innerHTML='<div class="ixTitle">'+logoButton()+title+grow+btn('gear','模拟终端','终端设置','termLabel')+tool('more','menu')+tool('shot','camera')+tool('gear','gear')+win()+'</div><div class="ixEditor"></div><div class="ixFind" hidden><input placeholder="查找"><span></span>'+tool('prev','up')+tool('next','down')+tool('endSearch','close')+'</div>';
 editor=CodeMirror(q('.ixEditor'),{value:f.src,mode:'text/plain',theme:'demo',lineWrapping:true,cursorBlinkRate:590,extraKeys:{Enter:termEnter,'Shift-Enter':ed=>ed.replaceSelection('\n'),'Ctrl-Enter':ed=>ed.replaceSelection('\n'+promptFor(f)),Tab:ed=>ed.replaceSelection('    ')}});
 editor.on('change',ed=>{f.src=ed.getValue();save()});
 q('.ixFind input').oninput=()=>search(0);
 layout();editor.setCursor(editor.lastLine(),editor.getLine(editor.lastLine()).length);
 q('.ixTab.selected')?.scrollIntoView({block:'nearest',inline:'nearest'});save()
}
function termShot(kind){
 const whole=kind==='whole',base=el('div','shotRoot ix dark deskTerm termExport '+id),lh=Math.round(s.font*(id==='cmd'?1.2:1.36));
 base.style.setProperty('--ixSize',s.font+'px');base.style.setProperty('--lh',lh+'px');
 if(whole){
  base.append(q('.ixTitle').cloneNode(true));base.style.minHeight=innerHeight+'px'
 }else base.style.width=Math.min(Math.max(480,innerWidth),1450)+'px';
 const body=sourceBlock(editor,1);body.className='shotCode cm-s-demo';
 const last=body.lastElementChild?.querySelector('.shotText');
 if(last)last.append(el('span','termCursor'));
 base.append(body);
 if(!whole)base.append(el('div','ixLabel','模拟终端'));
 return freezeShot(base,whole,kind,lh,true)
}
function terminalSettings(){
 const f=fileNow();
 $('termCaption').value=f.title||termNames[f.profile];
 $('termPrompt').value=promptFor(f);
 $('termFont').value=s.font;
 $('termSetup').showModal()
}
$('termForm').onsubmit=e=>{
 e.preventDefault();const f=fileNow(),prev=promptFor(f);
 f.command=$('termPrompt').value;f.title=$('termCaption').value;s.font=Number($('termFont').value);
 f.src=f.src.split('\n').map(l=>l.startsWith(prev)?promptFor(f)+l.slice(prev.length):l).join('\n');
 $('termSetup').close();render();editor.focus()
};
$('termCancel').onclick=()=>$('termSetup').close();
function termFileName(f){return ext(f.name)==='txt'?f.name:stem(f.name).slice(0,66)+'.txt'}
function terminalAction(op,arg,b){
 if(op==='save'){saveBlob(new Blob([fileNow().src],{type:'text/plain;charset=utf-8'}),termFileName(fileNow()));return true}
 const f=fileNow();
 if(op==='profiles'||op==='more'){
  const opts=op==='profiles'?['powershell','cmd','bash']:['open','save','copy','search','clear','prompt','full','gear'];
  if(op==='more')opts.push(...s.files.map((t,i)=>t.closed?'restore:'+i:'').filter(Boolean));
  pop.classList.add('dark');pop.innerHTML=opts.map(a=>a.startsWith('restore:')?btn(a,'重新打开 '+esc(s.files[+a.split(':')[1]].name),'恢复标签'):btn('term:'+a,termNames[a]||({open:'导入文本',save:'下载记录',prompt:'插入提示符   Ctrl+Enter',clear:'清空终端记录',gear:'终端设置'})[a]||titles[a])).join('');
  const r=b.getBoundingClientRect();pop.hidden=false;activeMenu=b;
  pop.style.top=Math.max(3,Math.min(r.bottom,innerHeight-pop.offsetHeight-3))+'px';pop.style.left=Math.max(3,Math.min(innerWidth-pop.offsetWidth-4,r.left))+'px';return true
 }
 if(op==='restore'){changeFile(+arg);return true}
 if(op==='term'){
  if(termNames[arg])appendTab(arg);
  else if(arg==='prompt'){editor.replaceSelection('\n'+promptFor(f));editor.focus()}
  else act(arg).catch(e=>shotToast(e.message));
  return true
 }
 if(op==='new'){if(id==='terminal')appendTab(f.profile);else terminalSettings();return true}
 if(op==='clear'){if(confirm('清空当前终端记录？')){editor.setValue(promptFor(f));editor.execCommand('goDocEnd');editor.focus()}return true}
 if(['show','edit','tree','out'].includes(op)){editor.focus();return true}
 if(op==='close'&&s.files.filter(t=>!t.closed).length===1){$('toPy').click();return true}
 return false
}
function terminalEdit(a){
 const f=fileNow(),p=a.profile||f.profile;
 if(id==='cmd'&&p!=='cmd')throw Error('请在 Windows Terminal 中选择其他配置');
 const val=a.code??a.output;
 if(a.action==='create'){
  if(id==='cmd')throw Error('CMD 为单窗口，使用 update 编辑，或切换到 Windows Terminal 创建标签。');
  if(a.filename){checkName(a.filename);if(s.files.length>=100)throw Error('标签已满');s.files.push({...terminalFile(p,1),name:a.filename});s.index=s.files.length-1}
  else appendTab(p)
 }else if(a.action==='select'||a.action==='close'){
  const i=a.filename?s.files.findIndex(t=>t.name===a.filename):s.index;
  if(a.action==='select')changeFile(i);else closeTab(i);
  return info()
 }else{
  checkRevision(a.revision,version());
  if(a.action==='reset'){if(!a.confirm)throw Error('需要明确确认');drafts[id]=initial(id);open(id);return info()}
  if(a.action!=='update')throw Error('不支持此操作');
  if(a.filename){checkName(a.filename,f);f.name=a.filename}
 }
 const cur=fileNow(),prev=promptFor(cur);
 if(cur.profile!==p){cur.command='';cur.title=''}
 cur.profile=p;
 if(a.command!==undefined)cur.command=a.command;
 if(a.project)cur.title=a.project;
 if(a.font)s.font=a.font;
 if(val!==undefined)cur.src=val+(a.code!==undefined&&a.output?'\n'+a.output:'');
 else cur.src=cur.src.split('\n').map(l=>l.startsWith(prev)?promptFor(cur)+l.slice(prev.length):l).join('\n');
 render();return info()
}
