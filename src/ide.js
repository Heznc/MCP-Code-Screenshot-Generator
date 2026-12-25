// IDE workspaces share an editor engine, not files or execution state.
let ideLeave,ideCommand,ideHandles;
(()=>{
const root=$('ide'),pop=$('idePopup'),picker=$('idePicker'),cfg=$('ideSettings');
const labels={...{"webstorm": "WebStorm", "hbuilderx": "HBuilderX", "phpstorm": "PhpStorm", "goland": "GoLand", "rustrover": "RustRover", "androidstudio": "Android Studio", "visualstudio": "Visual Studio 2022", "clion": "CLion", "zerobrane": "ZeroBrane Studio", "rstudio": "RStudio", "matlab": "MATLAB", "cmd": "命令提示符 (CMD)", "terminal": "Windows Terminal"},vc6:'Visual C++ 6.0',vscode:'Visual Studio Code',idea:'IntelliJ IDEA',eclipse:'Eclipse IDE',codeblocks:'Code::Blocks',devcpp:'Dev-C++',sublime:'Sublime Text',jupyter:'Jupyter Notebook',navicat:'Navicat Premium'};
const classic=['matlab','rstudio','hbuilderx','zerobrane','vc6','eclipse','codeblocks','devcpp','jupyter','navicat'],store=aiMode?sessionStorage:localStorage;
let id='',s,editor,activeMenu=null,importFor;
const tokens=Object.fromEntries(Object.keys(labels).map(k=>[k,trackRevision()]));
const drafts={},fileNow=()=>s.files[s.index],q=selector=>root.querySelector(selector);
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ext=n=>n.split('.').pop().toLowerCase(),stem=n=>n.replace(/\.[^.]+$/,'');
const types={sql:['text/x-mysql','SQL'],md:['text/plain','Markdown'],java:['text/x-java','Java'],c:['text/x-csrc','C'],cpp:['text/x-c++src','C++'],js:['javascript','JavaScript'],ts:['text/typescript','TypeScript'],py:['python','Python'],txt:['text/plain','Plain Text']};
for(const x of ['cc','cxx','h','hpp'])types[x]=types.cpp;
const type=n=>types[ext(n)]||types.txt;
const valid=n=>n&&n.length<=72&&Object.hasOwn(types,ext(n))&&validPyName(n+'.py');
const empty=(name,src='',out='')=>({name,src,out,start:1,exit:0,command:'',closed:false});
const sampleJava='public class Main {\n    public static void main(String[] args) {\n        int[] scores = {86, 92, 78, 96};\n        int sum = 0;\n\n        for (int score : scores) {\n            sum += score;\n        }\n\n        double average = (double) sum / scores.length;\n        System.out.println("Average: " + average);\n    }\n}';
const cpp='#include <iostream>\nusing namespace std;\n\nint main()\n{\n    int scores[] = {86, 92, 78, 96};\n    int sum = 0;\n\n    for (int i = 0; i < 4; i++) {\n        sum += scores[i];\n    }\n\n    cout << "Average: " << sum / 4.0 << endl;\n    return 0;\n}';
/*EXTRA_VIEWS*/
function initial(k){
 if(extraIDE[k]||isTerm(k))return extraInitial(k);
 if(['jupyter','sublime','navicat'].includes(k))return newWorkspace(k);
 if(k==='vc6')return {project:'ScoreLab',dir:'C:\\Projects',index:0,files:[empty('main.cpp',cpp.replace('#include <iostream>\nusing namespace std;','#include <iostream.h>'),'Average: 88')],font:16,tree:innerWidth>660,run:true,outline:false,scale:2,tab:'Build',sidebar:0,bottom:0};
 const vs=k==='vscode',java=['idea','eclipse'].includes(k);
 const f=java?empty('Main.java',sampleJava,'Average: 88.0'):vs?empty('main.py','def average(scores):\n    total = sum(scores)\n    return total / len(scores)\n\n\ndef main():\n    scores = [86, 92, 78, 96]\n    result = average(scores)\n    print(f"Average: {result:.1f}")\n\n\nif __name__ == "__main__":\n    main()','Average: 88.0'):empty('main.cpp',cpp,'Average: 88');
 return {project:'ScoreLab',dir:'D:\\Projects',index:0,files:[f],font:14,tree:innerWidth>=680,run:true,outline:k==='eclipse'&&innerWidth>920,scale:2,sidebar:0,bottom:0}
}
const keyFor=k=>key+'.ide.'+k;
function read(k){
 if(!drafts[k]){
  let saved;
  try{saved=JSON.parse(store.getItem(keyFor(k)))}catch{}
  drafts[k]=saved?.files?.[saved.index]?saved:initial(k)
 }
 return drafts[k]
}
function save(){try{store.setItem(keyFor(id),JSON.stringify(s))}catch{shotToast('草稿空间不足，请导出源码')}}
const art={
 sublime:'<rect width="24" height="24" rx="4" fill="#434343"/><path fill="#ff9800" d="M4 7L20 2v6L4 13zm0 9 16-5v6L4 22z"/><path fill="#ffb435" d="M4 7l16 5v5L4 12z"/>',
 jupyter:'<g fill="#f37726"><path d="M2 10C4 1 20 1 22 10Q12 4 2 10M2 14C4 23 20 23 22 14Q12 20 2 14"/></g><g fill="#777"><circle cx="19" cy="2" r="1.8"/><circle cx="5" cy="22" r="1.8"/><circle cx="3" cy="4" r="1.2"/></g>',

 idea:'<path fill="#fe397c" d="M0 4L10 0l14 9-4 14L4 20z"/><path fill="#178df4" d="M0 10L18 0l6 6-6 13-15 5z"/><path fill="#f69c21" d="M0 4l9-3 5 7-9 5z"/><path fill="#08080a" d="M4 4h16v16H4z"/><path stroke="white" stroke-width="1.55" fill="none" d="M6 7h4M8 7v6M6 13h4M16 6v5q0 4-4 1M6 18h7"/>',
 eclipse:'<circle cx="12" cy="12" r="10.6" fill="#342b64"/><path stroke="#f39923" stroke-width="2" fill="none" d="M11 1A11 11 0 0 0 11 23"/><path stroke="white" stroke-width="1.2" d="M4 9h18M3 12h20M4 15h18"/>',
 codeblocks:'<g stroke="#525252" stroke-width=".6"><path fill="#f52925" d="M1 5l6-4 5 3v7L1 12z"/><path fill="#f7df24" d="M13 4l5-3 5 4v7l-10-1z"/><path fill="#138bdf" d="M1 13h11v8l-6 2-5-3z"/><path fill="#54bd3e" d="M13 13h10v7l-5 3-5-2z"/></g><path stroke="white" fill="none" d="M2 5l5 2 4-3M14 4l4 3 4-2M2 14l5 2 4-2M14 14l4 2 4-2"/>',

};
const vector=v=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+v+'</svg>';
const compressed={vscode:'@@VSCODE@@',devcpp:'@@DEVCPP@@',androidstudio:'@@ANDROIDSTUDIO@@',hbuilderx:'@@HBUILDERX@@',navicat:'@@NAVICAT@@',vc6:'@@VC6@@'};
Object.assign(art,extraArt());
const logo=k=>compressed[k]?'<img class="ixBrand" width="18" height="18" alt="" src="data:image/webp;base64,'+compressed[k]+'">':vector(art[k]);
Object.assign(icons,{back:'M20 12H4m7-7-7 7 7 7',forward:'M4 12h16m-7-7 7 7-7 7',files:'M6 16H3V3h11v4M8 7h8l5 5v9H8zM16 7v5h5',account:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0M5 19q7-10 14 0',blocks:'M3 4h7v7H3zM3 14h7v7H3zM13 14h7v7h-7zM13 6l5-5 5 5-5 5z',bug:'M6 10h12v6a6 6 0 0 1-12 0zM8 10a4 4 0 0 1 8 0M4 7l3 4M20 7l-3 4M2 14h4M18 14h4M4 21l3-4M20 21l-3-4M8 3l2 3M16 3l-2 3',close:'M5 5l14 14M19 5 5 19',max:'M4 4h16v16H4z',list:'M3 5h2M8 5h13M3 12h2M8 12h13M3 19h2M8 19h13',layout:'M3 3h8v8H3zM15 3h6v18h-6zM3 15h8v6H3z',split:'M3 4h18v16H3zM12 4v16',build:'M2 7l6-5 7 7-4 4-3-3-4 3zM13 12l8 8-2 2-8-8',undo:'M4 4v7h7M4 11q14-11 16 6v2',redo:'M20 4v7h-7M20 11Q6 0 4 17v2'});
const titles={move_up:'上移单元格',move_down:'下移单元格',duplicate:'复制单元格',remove:'删除当前单元格',open:'导入源码 · Ctrl+O',save:'保存当前源码 · Ctrl+S',new:'新建文件',tree:'切换项目栏',out:'显示或隐藏控制台',show:'预览模拟输出 · F5',gear:'项目、文件和输出设置',shot:'截图与导出',search:'查找 · Ctrl+F',copy:'复制代码',undo:'撤销',redo:'重做',full:'切换全屏',outline:'文件大纲',wrap:'切换自动换行',edit:'编辑模拟输出',clear:'清空模拟输出',back:'上一个文件',forward:'下一个文件',close:'关闭当前标签',more:'更多操作',help:'使用说明',reset:'复位布局',switch:'切换工作区',hide:'隐藏面板',collapse:'展开或收起项目',select:'全选',copyOut:'复制模拟输出',newWindow:'展开或还原编辑器'};
const btn=(act,body,title=titles[act],cls='')=>'<button type="button" class="'+cls+'" data-ix="'+esc(act)+'" title="'+esc(title||body)+'">'+body+'</button>';
const tool=(act,ic,cls='',tip)=>btn(act,icon(ic),tip||titles[act],'ixTool '+cls);
const sep='<i class="ixSep"></i>',grow='<span class="grow"></span>';
const logoButton=()=>btn('switch',logo(id),'切换工作区','ixLogo');
const light=()=>classic.includes(id);
function mark(n){
 if(fileArt[ext(n)])return languageIcon(n);
 if(ext(n)==='sql')return dbIcon('query');
 if(ext(n)==='md')return icon('list');
 const e=ext(n);
 if(e==='py')return icon('py');
 if(e==='java')return id==='idea'?'<i class="ixRound">C</i>':vector('<path fill="#fff" stroke="#879caf" d="M4 2h11l5 5v15H4z"/><path stroke="#c4813b" stroke-width="2" fill="none" d="M11 12q-5-3 1-6m1 6q-3-2 2-4"/><path fill="#316791" d="M5 13h11l-3 6H8z"/>');
 return '<b class="ixLetter">'+(e==='js'?'JS':e==='ts'?'TS':e==='txt'?'≡':e==='c'?'C':'C⁺⁺')+'</b>'
}
function folder(){return vector('<path stroke="#ab8233" fill="#f4cf77" d="M2 5h8l2 2h10v13H2z"/><path fill="#fee4a3" stroke="#cc9b37" d="M2 10h21l-3 10H1z"/>')}
const win=()=>'<div class="ixWin">'+tool('tree','minus','','切换侧栏')+tool('full','max')+tool('close','close')+'</div>';
function top(){
 const f=fileNow(),n=esc(f.name),p=esc(s.project),gear=tool('gear','gear'),shot=tool('shot','camera'),play=tool('show','play','ixGreen'),more=tool('more','dots');
 const menus=str=>str.split('|').map(t=>btn('menu:'+t,t,t,'ixMenuItem')).join('');
 if(extraIDE[id]&&!jet(id))return specialTop(menus,n,p,gear,shot,play,tools);
 if(id==='sublime'||id==='navicat')return extraTop(menus,n,p,gear,shot,play);
 if(id==='vscode')return '<div class="ixTitle">'+logoButton()+menus('File|Edit|Selection|View|Go|Run|Terminal|Help')+btn('more','•••','菜单','ixCompact')+grow+'<div class="ixNav">'+tool('back','back')+tool('forward','forward')+'</div>'+btn('search',icon('search')+p,'搜索','ixCenter')+grow+tool('tree','sidebar')+tool('out','panel')+tool('outline','layout')+shot+win()+'</div>';
 if(jet(id))return '<div class="ixTitle">'+logoButton()+tool('more','menu')+btn('gear','<b class="ixBadge">'+esc(s.project.slice(0,1).toUpperCase())+'</b>'+p+icon('down'))+btn('tree',icon('branch')+'main'+icon('down'),'项目','ixOptional')+grow+btn('gear',mark(f.name)+esc(stem(f.name))+icon('down'))+play+tool('show','bug','ixGreen')+more+sep+shot+tool('search','search')+gear+win()+'</div>';
 const ec=id==='eclipse',cb=id==='codeblocks';
 const title=ec?'eclipse-workspace - '+p+'/src/'+n+' - Eclipse IDE':cb?n+' - '+p+' - Code::Blocks':p+' - Dev-C++ 5.11';
 const m=ec?'File|Edit|Source|Refactor|Navigate|Search|Project|Run|Window|Help':cb?'File|Edit|View|Search|Project|Build|Debug|Fortran|wxSmith|Tools|Plugins|Settings|Help':'文件(F)|编辑(E)|搜索(S)|视图(V)|项目(P)|执行(X)|工具(T)|AStyle(A)|窗口(W)|帮助(H)';
 function tools(str){return str.split(' ').map(tok=>{
  if(tok==='|')return sep;
  if(tok==='v')return '<span class="ixDrop">▾</span>';
  const [ic,act]=tok.split(':');
  const emblem={save:'<path stroke="#274887" fill="#497bb6" d="M2 2h17l3 3v17H2z"/><path fill="#fafafa" d="M6 3h11v6H6zM5 13h14v8H5z"/><path fill="#163564" d="M13 3h3v5h-3z"/>',fileplus:'<path stroke="#60809e" fill="#fff" d="M4 2h10l6 6v14H4z"/><path fill="#c8dcec" d="M14 2v6h6z"/><path stroke="#328131" stroke-width="2.5" d="M4 14h11M9.5 8v12"/>',play:'<path d="M5 2l16 10L5 22z" fill="#4cba42" stroke="#1c7016" stroke-width="1.4"/>',search:'<circle cx="10" cy="10" r="7" fill="#cceeff" stroke-width="2" stroke="#477492"/><path d="M15 15l7 7" stroke="#16364d" stroke-width="4"/>'};
  return btn(act||ic,ic==='folder'?folder():emblem[ic]?vector(emblem[ic]):icon(ic),titles[act||ic],'ixTool ink-'+ic)
 }).join('')}
 if(id==='vc6')return vcTop(p,n,menus,tools,shot,gear);
 const common=tools('fileplus:new v folder:open save copy | undo redo |');
 const exe=tools(ec?'bug:show v play:show v stop:out | search v list:outline | back forward':cb?'search | gear:show play:show build:show replay:show stop:out':'search list:outline | build:show play:show gear:show replay:show stop:out | bug:show');
 return '<div class="ixTitle">'+logoButton()+'<span class="ixCaption">'+title+'</span>'+grow+win()+'</div><div class="ixMenus">'+menus(m)+btn('more','»','更多','ixCompact')+'</div><div class="ixBar">'+common+exe+btn('gear',esc(ec?'Java':cb?'Debug':'TDM-GCC 4.9.2 64-bit Release')+grow+'▾','项目设置','ixDropBox')+grow+tool('tree','sidebar')+tool('out','panel')+shot+gear+(ec?sep+btn('outline',mark('Main.java')+'Java'):'')+'</div>'+(cb||!ec?'<div class="ixBar ixBar2">'+tools(cb?'bug:show v forward back down:out up:out | list:outline':'back forward | sidebar:tree list:outline')+btn('outline',(cb?'Global':'全局函数')+grow+'⌄','文件大纲','ixDropBox')+btn('outline',n+grow+'⌄','文件大纲','ixDropBox')+grow+'</div>':'')
}

function rail(){
 if(light()||id==='sublime'||id==='visualstudio')return '';
 const vs=id==='vscode';
 const items=vs?'files:tree search:search branch:tree bug:show blocks:more':'folder:tree list:outline more:more';
 return '<div class="ixRail">'+items.split(' ').map((x,i)=>{const [ic,act]=x.split(':');return tool(act,ic,!i&&s.tree?'ixOn':'')}).join('')+grow+(vs?tool('gear','account')+tool('gear','gear'):tool('out','play',s.run?'ixOn':'')+tool('out','term')+tool('tree','branch'))+'</div>'
}
const path=()=>s.dir.replace(/[\\/]+$/,'')+'\\'+s.project;
function tree(){
 if(extraIDE[id])return specialTree();
 if(id==='vc6')return vcTree();
 if(id==='sublime'||id==='navicat')return extraTree();
 const vs=id==='vscode',ij=jet(id),ec=id==='eclipse',cb=id==='codeblocks',p=esc(s.project),arrow=icon(s.folded?'right':'down');
 let title=vs?'EXPLORER':ij?'Project':ec?'Package Explorer':cb?'Management':'项目管理';
 let h='<div class="ixTreeHead">'+(ec?folder():'')+title+(ij?icon('down'):'')+grow+(!light()?tool('more','more'):tool('tree','close'))+'</div>';
 if(cb||id==='devcpp')h+='<div class="ixSub">'+(cb?btn('collapse','Projects')+btn('outline','Symbols')+btn('more','Resources'):btn('collapse','项目')+btn('outline','类')+btn('search','调试'))+'</div>';
 const row=(dep,art,t,action='collapse',cls='')=>btn(action,art+t,t.replace(/<[^>]+>/g,''),'ixNode depth'+dep+' '+cls);
 if(cb)h+=row(0,icon('down')+logo(id),'Workspace');
 h+=row(cb?1:0,arrow+(vs?'':folder()),(vs?p.toUpperCase():p)+(ij?'<span class="ixWeak"> '+esc(s.dir)+'</span>':''),'collapse','ixProject');
 if(!s.folded){
 if(ij)h+=row(1,icon('right')+folder(),'.idea','gear');
 if(ec)h+=row(1,icon('right')+icon('books'),'JRE System Library [JavaSE-17]','gear');
 if(ij||ec||cb)h+=row(cb?2:1,icon('down')+folder(),cb?'Sources':'src');
 if(ec)h+=row(2,icon('down')+icon('box'),'(default package)');
 h+=s.files.map((f,i)=>row(vs?1:ec||cb?4:ij?3:2,mark(f.name),esc(f.name),'file:'+i,i===s.index?'ixChosen':'')).join('');
 }
 if(ij)h+=row(0,icon('right')+icon('books'),'External Libraries','gear')+row(0,icon('list'),'Scratches and Consoles','out');
 h+='<div class="grow"></div>';
 if(vs)h+=btn('outline',icon('right')+'OUTLINE','大纲','ixFold')+btn('more',icon('right')+'TIMELINE','项目工具','ixFold');
 if(ij)h+= '<div class="ixTreeFoot">'+tool('new','fileplus')+tool('open','folder')+grow+tool('tree','minus')+'</div>';
 return h
}
function tabs(){
 const vs=id==='vscode';
 return s.files.map((f,i)=>f.closed?'':'<div class="ixTab '+(i===s.index?'selected':'')+'">'+btn('file:'+i,mark(f.name)+esc(f.name),'切换文件，双击改名')+btn('close:'+i,icon('close'),'关闭标签','ixX')+'</div>').join('')+grow+(vs?tool('show','play')+tool('outline','split')+tool('more','more'):jet(id)?tool('new','add')+tool('more','down'):tool('newWindow','max'))
}
function outline(){
 if(id==='matlab')return matrixOutline();
 const rows=[];editor.eachLine(l=>{
  const m=l.text.match(/^\s*(?:(?:public|static|private|protected|final|async|export|const|virtual|inline|unsigned|long)\s+)*(class|enum|struct|def|function|func|fun|fn|let|var|const|int|double|float|char|void|bool|String|long|short|[A-Z]\w*)\s+[*&]*([a-zA-Z_$]\w*)\s*(\(|\{|;|=|$)/);
  if(m)rows.push(btn('line:'+editor.getLineNumber(l),'<i class="ixRound">'+(m[1]==='class'?'C':m[3]==='('?'m':'f')+'</i>'+esc(m[2])+(m[3]==='('? '()':''),l.text.trim(),'ixNode '+(m[1]==='class'?'depth0':'depth1')))
 });
 q('.ixSymbols').innerHTML=rows.join('')||'<div class="ixWeak">No symbols</div>'
}
function command(){
 const f=fileNow(),n=f.name,b=stem(n),d=path(),lang=ext(n);
 if(id==='vc6')return s.tab==='Build'?'--------------------Configuration: '+s.project+' - Win32 Debug--------------------':f.command||'';
 if(f.command)return f.command;
 if(extraIDE[id])return displayCommand(f);
 if(id==='sublime'||id==='navicat')return '';
 if(id==='vscode')return 'PS '+d+'> '+(lang==='py'?'python -u "'+d+'\\'+n+'"':lang==='java'?'java '+b:lang==='js'?'node '+n:'.\\'+b+'.exe');
 if(id==='idea')return '"C:\\Program Files\\Java\\jdk-17\\bin\\java.exe" -classpath "'+d+'\\out\\production\\'+s.project+'" '+b;
 if(id==='eclipse')return '<terminated> '+b+' [Java Application] C:\\Program Files\\Java\\jdk-17\\bin\\javaw.exe';
 if(id==='codeblocks')return '-------------- Build: Debug in '+s.project+' (compiler: GNU GCC Compiler) ---------------';
 return '编译文件: '+d+'\\'+n
}
function finish(){
 if(extraIDE[id])return extraEnd();
 if(id==='vc6')return s.tab==='Build'?'':'Press any key to continue';
 const f=fileNow();
 if(id==='sublime')return f.exit?'[Finished with exit code '+f.exit+']':'[Finished]';
 if(id==='navicat')return '';
 return id==='vscode'?'PS '+path()+'>':id==='idea'?'Process finished with exit code '+f.exit:id==='eclipse'?'':id==='codeblocks'?'Process returned '+f.exit:'Process exited with return value '+f.exit
}
const panels={...Object.fromEntries(Object.entries(extraIDE).map(([k,v])=>[k,v.panes])),cmd:['cmd'],terminal:['powershell','cmd','bash'],vc6:['Build','Debug','Find in Files 1','Find in Files 2','Run'],sublime:['Build Output'],navicat:['结果 1','信息','文本'],jupyter:['Notebook'],vscode:['PROBLEMS','OUTPUT','DEBUG CONSOLE','TERMINAL','PORTS'],idea:['Run','Console'],eclipse:['Problems','Javadoc','Declaration','Console'],codeblocks:['Code::Blocks','Search results','Build log','Build messages','Debugger','Program output'],devcpp:['编译器','资源','编译日志','调试','查找结果','运行结果']};
const standard=()=>isTerm()?fileNow().profile:extraIDE[id]?extraIDE[id].panes[0]:({vc6:'Run',sublime:'Build Output',navicat:'结果 1',jupyter:'Notebook',vscode:'TERMINAL',idea:'Run',eclipse:'Console',codeblocks:'Program output',devcpp:'运行结果'})[id];
function consoleView(){
 const f=fileNow(),tab=s.tab||standard();
 const out=id==='vc6'&&tab==='Build'||tab===standard()||tab==='Console'||tab==='OUTPUT'||tab==='DEBUG CONSOLE';
 let bar=panels[id].map(t=>btn('pane:'+t,(t==='Console'&&light()?icon('term'):'')+t,t,t===tab?'selected':'')).join('');
 if(jet(id)&&!extraIDE[id])bar=btn('show','Run')+btn('edit',mark(f.name)+esc(stem(f.name))+'  ×','编辑输出','selected');
 const consoleTitle=id==='codeblocks'?'Logs & others':null;
 let head=(consoleTitle?'<div class="ixLogHead">'+consoleTitle+grow+tool('out','close')+'</div>':'')+'<div class="ixPanels">'+bar+grow+(id==='vscode'?btn('edit',icon('term')+' powershell')+tool('new','add'):'')+tool('edit','pen')+tool('clear','trash')+tool('out',jet(id)?'minus':'close')+'</div>';
 return head+'<div class="ixConsole">'+(jet(id)?'<div class="ixRunTools">'+tool('show','replay','ixGreen')+tool('out','stop')+tool('wrap','wrap')+tool('copyOut','copy')+'</div>':'')+'<div class="ixScroll"><div class="ixCmd"></div><textarea class="ixOut" aria-label="模拟输出" spellcheck="false" placeholder="输入模拟输出…" '+(out?'':'hidden')+'></textarea><div class="ixEnd"></div></div></div>'
}
function foot(){
 if(extraIDE[id]&&!jet(id))return specialFoot();
 if(id==='vc6')return '<div class="ixFoot">Ready'+grow+btn('edit','模拟输出','编辑运行结果','ixSim')+'<span>OVR</span><span class="ixPos"></span>'+tool('gear','gear')+'</div>';
 if(id==='sublime'||id==='navicat')return extraFoot();
 const f=fileNow();
 const left=id==='vscode'?icon('branch')+'main　'+icon('close')+'0　△ 0':jet(id)?esc(s.project)+' '+icon('right')+(['idea','rustrover'].includes(id)?' src '+icon('right'):'')+mark(f.name)+esc(f.name):id==='codeblocks'?'default　|　'+esc(path()+'\\'+f.name):id==='devcpp'?'就绪　'+esc(f.name):'Writable　　 Smart Insert';
 return '<div class="ixFoot"><div class="ixLeft">'+left+'</div>'+grow+btn('edit','模拟输出','双击下方文本编辑模拟输出','ixSim')+'<span class="ixPos"></span><span class="ixOptional">'+(id==='devcpp'?'插入　':'UTF-8　 CRLF　')+type(f.name)[1]+'</span>'+tool('gear','gear')+'</div>'
}
function decorate(){
 const map=q('.ixMap');
 if(map){
  let n=0,items='';
  for(const l of fileNow().src.split('\n',210)){
   const pad=l.search(/\S/),width=Math.min(92,Math.max(0,l.trim().length*1.15));
   if(width)items+='<i style="top:'+n+'px;left:'+Math.max(0,pad)+'px;width:'+width+'px"></i>';
   n+=3
  }
  map.innerHTML=items
 }
}
function drawConsole(){
 if(id==='navicat')return drawGrid();
 const pane=q('.ixBottom'),f=fileNow(),t=s.tab||standard();pane.innerHTML=consoleView();
 const area=q('.ixOut'),isLog=/^(Build log|编译日志)$/.test(t),out=!area.hidden;
 q('.ixCmd').textContent=out?command():isLog?command()+'\n'+(ext(f.name)==='c'?'gcc':'g++')+' -o '+stem(f.name)+'.exe '+f.name:/roblem|编译器|Build messages/.test(t)?(f.exit?'Exit code: '+f.exit:'0 errors, 0 warnings'):/Search results|查找结果/.test(t)?s.matches||'':'';
 q('.ixEnd').textContent=out?finish():'';
 if(id==='vc6'){
  pane.classList.toggle('vcRun',t==='Run');
  if(!out)q('.ixCmd').textContent=t==='Debug'?'':s.matches||'';
  if(t==='Build'){area.value=vcBuild();area.oninput=()=>{f.build=area.value;fitOut();save()};fitOut();return}
 }
 area.value=f.out;area.classList.toggle('ixError',!!f.exit);
 area.oninput=()=>{f.out=area.value;fitOut();save()};
 fitOut()
}
function fitOut(){
 const o=q('.ixOut');if(!o||o.hidden)return;
 o.style.height='1px';o.style.height=Math.max(o.scrollHeight,Math.round(s.font*1.45))+'px'
}
function layout(){
 if(isTerm()){root.style.setProperty('--ixSize',s.font+'px');editor.refresh();return}
 if(id==='jupyter'){notebookLayout();return}
 root.style.setProperty('--ixSize',s.font+'px');
 root.style.setProperty('--ixSide',s.sidebar?s.sidebar+'px':id==='rstudio'?'34vw':id==='visualstudio'?'23vw':jet(id)?'23vw':id==='vscode'?'19vw':'20vw');
 root.style.setProperty('--ixBottom',s.bottom?s.bottom+'px':id==='devcpp'?'22vh':id==='navicat'?'34vh':id==='rstudio'?'40vh':'26vh');
 q('.ixRail [data-ix=tree]')?.classList.toggle('ixOn',s.tree);
 q('.ixRail [data-ix=out]')?.classList.toggle('ixOn',s.run);
 for(const sel of ['.ixTree','.ixV'])q(sel).hidden=!s.tree;
 for(const sel of ['.ixBottom','.ixH'])q(sel).hidden=!s.run;
 q('.ixOutline').hidden=!s.outline;
 editor.refresh();fitOut()
}
function position(){
 const p=editor.getCursor(),line=fileNow().start+p.line;
 q('.ixPos').textContent=id==='vscode'?'Ln '+line+', Col '+(p.ch+1)+'　 Spaces: 4':jet(id)?line+':'+(p.ch+1):'Line: '+line+'　Col: '+(p.ch+1)
}
function render(){
 if(isTerm())return paintTerminal();
 if(id==='jupyter')return renderNotebook();
 nbEditors=[];nbActive=null;
 const f=fileNow(),vs=id==='vscode',ij=jet(id);
 const focused=editor&&editor._ws===id&&editor._file===f,old=focused?editor.getDoc():null;
 const scroll=focused?editor.getScrollInfo():null;
 root.className='ix '+skin()+(light()?'':' dark');
 root.dataset.ws=id;
 const crumbs=vs?'<div class="ixCrumbs">'+mark(f.name)+esc(f.name)+icon('right')+' …</div>':'';
 const treePane='<div class="ixTree">'+tree()+'</div><div class="ixV"></div>';
 const edit='<div class="ixMid"><div class="ixTabs">'+tabs()+'</div>'+(id==='navicat'?queryBar():crumbs)+'<div class="ixEditor"></div>'+(vs||id==='sublime'?'<div class="ixMap" title="定位代码"></div>':'')+'<div class="ixFind"  hidden><input placeholder="查找" aria-label="查找"><span></span>'+tool('prev','up','','上一个')+tool('next','down','','下一个')+tool('endSearch','close','','关闭查找')+'</div></div>';
 const side='<div class="ixOutline"><div class="ixTreeHead">'+icon('list')+' Outline '+grow+tool('outline','close')+'</div><div class="ixSymbols"></div></div>';
 const run='<div class="ixH"></div><div class="ixBottom"></div>';
 root.innerHTML=top()+'<div class="ixWork">'+rail()+(vs?treePane:'')+'<div class="ixStack"><div class="ixUpper">'+(vs?'':treePane)+edit+side+'</div>'+run+'</div>'+(ij?'<div class="ixRail ixRight">'+tool('more','bell')+tool('outline','list')+tool('out','term')+'</div>':'')+'</div>'+foot();
 if(old)editor.swapDoc(new CodeMirror.Doc(''));
 editor=CodeMirror(q('.ixEditor'),{value:old||f.src,mode:type(f.name)[0],theme:'demo',lineNumbers:id!=='vc6',foldGutter:id!=='vc6',gutters:id==='vc6'?[]:['CodeMirror-linenumbers','CodeMirror-foldgutter'],firstLineNumber:f.start,indentUnit:4,tabSize:4,lineWrapping:!!s.wrap,styleActiveLine:true,extraKeys:{Tab:c=>c.somethingSelected()?c.indentSelection('add'):c.execCommand('insertSoftTab')}});
 editor._ws=id;editor._file=f;editor.setOption('mode',type(f.name)[0]);
 editor.on('change',()=>{f.src=editor.getValue();outline();decorate();save()});
 decorate();
 if(vs||id==='sublime')q('.ixMap').onclick=e=>{const n=Math.floor((e.clientY-q('.ixMap').getBoundingClientRect().top)/3);editor.setCursor(Math.min(editor.lineCount()-1,n),0);editor.focus()};
 if(extraIDE[id])extraArrange();
 editor.on('cursorActivity',position);
 drawConsole();layout();outline();position();
 if(scroll)editor.scrollTo(scroll.left,scroll.top);
 q('.ixTabs .selected')?.scrollIntoView({block:'nearest',inline:'nearest'});
 q('.ixFind input').oninput=()=>search(0);
 for(const dir of ['V','H']){
  const bar=q('.ix'+dir);bar.onpointerdown=e=>{
   e.preventDefault();bar.setPointerCapture(e.pointerId);
   bar.onpointermove=m=>{
    if(dir==='V')s.sidebar=Math.min(innerWidth*.55,Math.max(120,['rstudio','visualstudio'].includes(id)?q('.ixWork').getBoundingClientRect().right-m.clientX:m.clientX-q('.ixTree').getBoundingClientRect().left));
    else s.bottom=Math.max(72,Math.min(q('.ixStack').clientHeight-110,q('.ixStack').getBoundingClientRect().bottom-m.clientY));
    layout()
   };bar.onlostpointercapture=()=>{bar.onpointermove=null;save()}
  }
 }
 save()
}

function dismiss(){pop.hidden=true;activeMenu=null}
function open(k){
 if(!Object.hasOwn(labels,k))throw Error('未知工作区');
 if(!$('vm').hidden)$('toPy').click();
 dismiss();toggleShots(false);id=k;s=read(k);
 document.querySelectorAll('body>header,body>main,body>footer').forEach(n=>n.inert=true);
 root.hidden=false;render();editor.focus()
}
ideLeave=()=>{dismiss();root.hidden=true;delete root.dataset.ws;id='';root.replaceChildren();editor=null;nbEditors=[];nbActive=null};
for(const b of document.querySelectorAll('#workspaceList [data-ws]')){
 b.insertAdjacentHTML('afterbegin',logo(b.dataset.ws));b.onclick=()=>open(b.dataset.ws)
}
$('toPy').insertAdjacentHTML('afterbegin','<span class="ixMiniPC">PC</span>');
$('toVM').insertAdjacentHTML('afterbegin','<span class="ixMiniVM"></span>');
function changeFile(i){
 if(i<0||!s.files[i])throw Error('文件不存在');
 if(id==='cmd')s.files.forEach((t,j)=>t.closed=j!==i);
 if(id==='jupyter'&&s.files[i]===nbEditors[i]?._file)return activeCell(i,true);
 s.index=i;fileNow().closed=false;render();if(id==='jupyter')activeCell(i,true);else editor.focus()
}
function closeTab(i){
 const rest=s.files.filter((f,j)=>!f.closed&&i!==j);
 if(!s.files[i])throw Error('找不到文件');
 if(!rest.length)throw Error('至少保留一个标签页');
 s.files[i].closed=true;
 changeFile(i===s.index?s.files.indexOf(rest[0]):s.index)
}
function checkName(n,except){
 if(!valid(n))throw Error('请使用有效文件名，支持 '+Object.keys(types).map(k=>'.'+k).join('、'));
 if(s.files.some(f=>f!==except&&f.name.toLowerCase()===n.toLowerCase()))throw Error('已有同名文件')
}
function add(n,src='',out=''){
 checkName(n);
 if(s.files.length>=100)throw Error('最多 100 个文件');
 s.folded=false;s.tab='';s.files.push(empty(n,src,out));changeFile(s.files.length-1)
}
function search(dir){
 const input=q('.ixFind input'),str=editor.getValue(),needle=input.value;
 let hits=[],p=0;
 if(needle)while((p=str.indexOf(needle,p))>=0){hits.push(p);p+=needle.length}
 let i=hits.findIndex(x=>x>=editor.indexFromPos(editor.getCursor('from')));
 if(i<0)i=0;
 if(hits.length){
  i=(i+dir+hits.length)%hits.length;
  editor.setSelection(editor.posFromIndex(hits[i]),editor.posFromIndex(hits[i]+needle.length));editor.scrollIntoView(editor.getCursor(),45)
 }
 q('.ixFind span').textContent=hits.length?(i+1)+' / '+hits.length:'0 / 0';
 s.matches=hits.map(t=>fileNow().name+':'+(editor.posFromIndex(t).line+fileNow().start)+'   '+editor.getLine(editor.posFromIndex(t).line)).slice(0,200).join('\n')
}
function menu(b,act){
 if(b===activeMenu)return dismiss();
 activeMenu=b;
 const title=act.split(':')[1]||'',list=isTerm()&&act==='shot'?['snap:whole','snap:code','|','scale:1','scale:2']:act==='shot'?['snap:both','snap:code','snap:out','snap:whole','snap:pair','|','scale:1','scale:2']:
 id==='vc6'&&title==='Build'?['pane:Build','show','edit','out','copyOut','clear']:
 id==='jupyter'&&title==='File'?['open','save','shot','gear']:
 id==='jupyter'&&/Cell|Insert/.test(title)?['new','duplicate','move_up','move_down','remove','|','edit','show','clear']:
 id==='jupyter'&&title==='Kernel'?['show','out','edit','clear']:
 /File|文件/.test(title)?['new','open','save','close','|','shot','gear']:
 /Edit|编辑|Source|Refactor|Selection|AStyle/.test(title)?['undo','redo','select','copy','search','wrap']:
 /Run|执行|Build|Debug|Terminal|调试/.test(title)?['show','out','edit','copyOut','clear']:
 /Window|窗口|View|视图/.test(title)?['tree','out','outline','wrap','full','reset']:
 /Search|搜索|Navigate|Go/.test(title)?['search','outline','back','forward']:
 /帮助|Help/.test(title)?['help','gear','switch']:
 ['new','open','save','copy','|','search','tree','outline','out','show','edit','|','shot','gear','reset','full','help'];
 const captions={'pane:Build':'模拟编译 · F7','snap:whole':'完整 IDE 界面','snap:code':'完整代码','snap:out':'完整运行结果','snap:pair':'代码和结果分图 ZIP','snap:both':'代码与结果合图','scale:1':'原尺寸 1×','scale:2':'高清 2×'};
 if(isTerm()){captions['snap:whole']='完整终端窗口';captions['snap:code']='仅终端内容'}
 pop.classList.toggle('dark',!light());
 pop.innerHTML=list.map(a=>a==='|'?'<hr>':btn(a,(a==='scale:'+s.scale?'✓  ':'')+(captions[a]||titles[a]),titles[a]||captions[a])).join('');
 pop.hidden=false;
 const r=b.getBoundingClientRect();
 pop.style.left=Math.max(3,Math.min(r.left,innerWidth-pop.offsetWidth-4))+'px';
 pop.style.top=Math.max(3,Math.min(r.bottom+1,innerHeight-pop.offsetHeight-4))+'px'
}
function settings(){
 if(isTerm())return terminalSettings();
 const f=fileNow();
 const nb=id==='jupyter';
 put('ixPathLabel',id==='navicat'?'演示连接名':'演示工作目录');
 for(const field of ['Path','Start','Exit','Command','Count']){
  const control=$('ide'+field);
  control.parentElement.hidden=control.disabled=field==='Count'?!nb:nb;
 }
 $('ideCount').value=f.count??'';
 put('ixOutLabel',id==='navicat'?'模拟结果 · 首行为列名，以 Tab 或英文逗号分隔':id==='jupyter'?'当前单元格的文本输出':'模拟输出');
 put('ixSetupHint',id==='navicat'?'可从表格软件复制多行数据，切换到“文本”粘贴。这里只预览数据，不会连接数据库。':id==='jupyter'?'项目名作为笔记本名称。Shift+Enter 预览并选中下一格。Ctrl+S 导出 .ipynb。':'F5 预览模拟输出。Ctrl+O 导入文件，Ctrl+S 保存源码，Ctrl+F 查找。');
 put('ideHeading',labels[id]+' · 演示设置');
 for(const [k,v] of Object.entries({Project:s.project,Filename:f.name,Path:s.dir,Font:s.font,Start:f.start,Result:f.out,Exit:f.exit,Command:f.command}))$('ide'+k).value=v;
 cfg.showModal();$('ideFilename').select()
}
$('ideSetup').onsubmit=e=>{
 e.preventDefault();const val=k=>$('ide'+k).value.trim(),f=fileNow();
 try{checkName(val('Filename'),f)}catch(e){alert(e.message);return}
 Object.assign(s,{project:val('Project')||s.project,dir:val('Path')||s.dir,font:+val('Font')});
 Object.assign(f,{name:val('Filename'),out:$('ideResult').value,start:+val('Start'),exit:+val('Exit'),command:val('Command')});
 if(id==='jupyter')f.count=val('Count')===''?null:+val('Count');
 if(id==='vc6'){s.tab='Run';s.run=true}
 cfg.close();render()
};
$('ideCancel').onclick=()=>cfg.close();
$('ideClear').onclick=()=>{if(confirm('重置 '+labels[id]+' 当前草稿和预设结果？其他工作区不受影响。')){cfg.close();drafts[id]=initial(id);open(id)}};
$('ideCreate').onsubmit=e=>{e.preventDefault();try{add($('ideNew').value.trim());$('ideName').close();editor.focus()}catch(e){alert(e.message)}};
$('ideAbort').onclick=()=>$('ideName').close();
async function importSources(files,k){
 if(!files.length||k!==id)return;
 if(k==='cmd'&&files.length!==1)return shotToast('CMD 请一次导入一份终端记录');
 const old=JSON.stringify(s),seen=new Set(),items=[];
 try{
  if(files.reduce((a,f)=>a+f.size,0)>maxSize)throw Error('一次最多导入 2 MiB');
  if(files.some(f=>ext(f.name)==='ipynb')){
   if(k!=='jupyter'||files.length!==1)throw Error('请在 Jupyter Notebook 中单独导入一个 .ipynb 文件');
   const raw=await files[0].text();
   if(k!==id||JSON.stringify(s)!==old)throw Error('工作区已改变，请重试');
   return importNotebook(raw,files[0].name)
  }
  for(const f of files){
   const low=f.name.toLowerCase();
   if(!valid(f.name)||seen.has(low))throw Error('文件类型不支持或重名');
   seen.add(low);
   const src=new TextDecoder('utf-8',{fatal:true}).decode(await f.arrayBuffer()).replace(/\r\n?/g,'\n');
   if(src.includes('\0'))throw Error('请导入纯文本文件');
   const item=empty(f.name,src);
   if(isTerm(k))item.profile=k==='cmd'?'cmd':({ps1:'powershell',sh:'bash',bash:'bash',cmd:'cmd',bat:'cmd'})[ext(f.name)]||fileNow().profile;
   items.push(item)
  }
  if(k!==id||JSON.stringify(s)!==old||document.querySelector('dialog[open]'))throw Error('工作区已改变，请重新导入');
  const rest=s.files.filter(f=>!seen.has(f.name.toLowerCase()));
  if(rest.length+items.length>100)throw Error('最多 100 个文件');
  if(rest.length<s.files.length&&!confirm('替换此工作区中的同名草稿及预设结果？'))return;
  if(k==='cmd')rest.forEach(t=>t.closed=true);
  s.files=[...items,...rest];if(id==='jupyter')s.files.forEach(f=>{if(!f.cellType)f.cellType=ext(f.name)==='md'?'markdown':'code'});s.folded=false;s.tab='';changeFile(0)
 }catch(e){shotToast(e.message)}
}
picker.onchange=()=>{const files=Array.from(picker.files);picker.value='';importSources(files,importFor)};
root.ondragover=e=>{if(e.dataTransfer.types.includes('Files')){e.preventDefault();e.stopPropagation()}};
root.addEventListener('drop',e=>{if(e.dataTransfer.files.length){e.preventDefault();e.stopPropagation();importSources(Array.from(e.dataTransfer.files),id)}},true);
function snapshotFor(k){
 if(isTerm())return termShot(k);
 if(id==='jupyter')return notebookShot(k);
 const whole=k==='whole',f=fileNow(),lh=Math.round(s.font*(light()?1.36:1.5)),base=el('div','shotRoot ix '+skin()+(light()?'':' dark')+(whole?' ixWhole':' ixPart'));
 base.style.cssText=root.style.cssText;
 base.style.setProperty('--lh',lh+'px');base.style.setProperty('--size',s.font+'px');
 base.style.setProperty('--num',Math.max(45,(''+(f.start+editor.lineCount())).length*9+24)+'px');
 const code=sourceBlock(editor,f.start);code.className='shotCode cm-s-demo';
 for(let i=0;i<code.children.length;i++){
  const line=editor.getLine(i);
  if(/\{\s*$/.test(line)||ext(f.name)==='py'&&/:\s*$/.test(line))code.children[i].firstElementChild.classList.add('ixFoldHint')
 }
 const result=el('div','shotOut');
 const build=id==='vc6'&&s.tab==='Build';
 if(id==='vc6'&&!build)result.classList.add('vcRun');
 result.append(el('div','ixCmd',command()),el('div',f.exit?'ixError':'',build?vcBuild():f.out),el('div','ixEnd',finish()));
 if(id==='navicat'&&!f.exit&&gridOK(f.out)){result.classList.add('dbShot');result.replaceChildren(resultTable(f.out,false))}
 if(whole){
  for(const c of root.children)base.append(c.cloneNode(true));
  const z=sel=>base.querySelector(sel);
  base.style.setProperty('--ixSide',Math.max(120,q('.ixTree').offsetWidth)+'px');
  z('.ixOutline').style.width=Math.max(130,q('.ixOutline').offsetWidth)+'px';
  z('.ixEditor').replaceChildren(code);z('.ixFind').remove();
  z('.ixScroll').replaceChildren(result);
  if(id==='navicat')z('.dbStatus').textContent=gridOK(f.out)?'共 '+(gridRows(f.out).length-1)+' 条记录':'模拟输出';
  for(const t of base.querySelectorAll('.ixBottom,.ixH'))t.hidden=false;
  for(const t of base.querySelectorAll('.ixPanels button'))t.classList.toggle('selected',t.textContent===(build?'Build':standard())||id==='idea'&&t.dataset.ix==='edit'&&!t.classList.contains('ixTool'));
  z('.ixBottom').style.minHeight=Math.max(112,Math.min(480,q('.ixBottom').offsetHeight))+'px';
  base.style.minHeight=Math.max(570,Math.min(innerHeight,1100))+'px'
 }else{
  if(k!=='out')base.append(code);
  if(k==='both'){const bar=el('div','shotDivider',(build?'Build':standard())+'    '+f.name);base.append(bar)}
  if(k!=='code'){result.append(el('div','ixLabel','模拟输出'));base.append(result)}
 }
 return freezeShot(base,whole,k,lh,true)
}
const capture=(kind,ai=false,scale=s.scale)=>makeShot(kind,ai,scale,{name:id==='jupyter'?safeNotebookName():stem(fileNow().name),snapshot:snapshotFor});
async function act(a,b){
 const [op,arg]=a.split(':'),f=fileNow();
 if(op==='menu'&&arg==='Find')return act('search');
 if(op==='shot'||(!isTerm()&&['menu','more'].includes(op)))return menu(b,a);
 dismiss();
 if(isTerm()&&terminalAction(op,arg,b))return;
 if(id==='jupyter'&&notebookAction(op,arg,b))return;
 if(id==='navicat'&&op==='edit'){s.tab='文本';s.run=true;drawGrid();layout();q('.ixOut').focus();q('.ixOut').select();save();return}
 if(id==='vc6'&&s.tab==='Build'&&op==='clear'){
  if(confirm('清空模拟编译日志？')){f.build='';drawConsole();save()}return
 }
 if(id==='vc6'&&s.tab==='Build'&&op==='copyOut'){await navigator.clipboard.writeText(vcBuild());return}
 switch(op){
 case 'switch':return window.showSwitcher(q('.ixLogo'));
 case 'file':if(+arg===s.index)return editor.focus();return changeFile(+arg);
 case 'close':return closeTab(arg===undefined?s.index:+arg);
 case 'line':editor.setCursor(+arg,0);editor.scrollIntoView(editor.getCursor(),42);editor.focus();return;
 case 'back':case 'forward':return changeFile((s.index+(op==='back'?-1:1)+s.files.length)%s.files.length);
 case 'new':{let i=1;while(s.files.some(f=>stem(f.name)==='Demo'+i))i++;$('ideNew').value='Demo'+i+'.'+ext(f.name);$('ideName').showModal();$('ideNew').select();return}
 case 'open':importFor=id;picker.click();return;
 case 'save':return saveBlob(new Blob([f.src],{type:'text/plain;charset=utf-8'}),f.name);
 case 'gear':return settings();
 case 'full':return actions.full();
 case 'help':return $('help').showModal();
 case 'undo':case 'redo':case 'select':editor.execCommand(op==='select'?'selectAll':op);editor.focus();return;
 case 'copy':case 'copyOut':await navigator.clipboard.writeText(op==='copyOut'?f.out:editor.getSelection()||f.src);shotToast('已复制');return;
 case 'clear':if(!f.out||confirm('清空此文件的模拟结果？')){f.out='';drawConsole()}break;
 case 'search':q('.ixFind').hidden=false;q('.ixFind input').focus();q('.ixFind input').select();return;
 case 'prev':case 'next':return search(op==='prev'?-1:1);
 case 'endSearch':q('.ixFind').hidden=true;editor.focus();return;
 case 'show':case 'edit':case 'pane':
  s.tab=arg||standard();s.run=true;drawConsole();layout();
  if(op==='edit'){q('.ixOut').focus();q('.ixOut').select()}
  if(op==='show')shotToast(id==='navicat'?'模拟查询 · 双击表格或切到文本编辑结果':'预览模拟输出 · 可在下方直接编辑');break;
 case 'collapse':s.folded=!s.folded;q('.ixTree').innerHTML=tree();break;
 case 'wrap':s.wrap=!s.wrap;editor.setOption('lineWrapping',s.wrap);break;
 case 'reset':Object.assign(s,{sidebar:0,bottom:0,tree:innerWidth>650,run:true,outline:id==='eclipse'&&innerWidth>920,tab:'',folded:false});render();break;
 case 'newWindow':{const expand=s.tree||s.run||s.outline;s.run=s.tree=!expand;s.outline=!expand&&id==='eclipse'&&innerWidth>920;layout();break}
 case 'tree':case 'out':case 'outline':{const k=op==='out'?'run':op;s[k]=!s[k];if(innerWidth<=660&&s[k]&&k!=='run')s[k==='tree'?'outline':'tree']=false;layout();break}
 case 'scale':s.scale=+arg;shotToast('截图倍率 '+arg+'×');break;
 case 'snap':return capture(arg)
 }
 save()
}
function action(e){
 const b=e.target.closest('[data-ix]');if(!b)return;
 const a=b.dataset.ix;
 if(e.detail===2&&a.startsWith('file:'))return settings();
 act(a,pop.contains(b)?q('.ixTitle [data-ix=shot],.ixBar [data-ix=shot]')||q('.ixLogo'):b).catch(e=>shotToast(e.message))
}
root.onclick=pop.onclick=action;
root.ondblclick=e=>{if(e.target.closest('.ixTab,.ixNode.ixChosen')&&!cfg.open)settings()};
if(!local){
 const chooseHash=()=>{const target=location.hash.slice(1);if(target==='centos')$('toVM').click();else if(target==='python')$('toPy').click();else if(Object.hasOwn(labels,target))open(target)};
 window.addEventListener('hashchange',chooseHash);
 chooseHash()
}
window.addEventListener('pointerdown',e=>{if(!pop.hidden&&!pop.contains(e.target)&&!activeMenu?.contains(e.target))dismiss()},true);
window.addEventListener('resize',()=>{dismiss();if(id)layout()});
document.addEventListener('keydown',e=>{
 if(!id||document.querySelector('dialog[open]'))return;
 if(isTerm()&&e.key==='F5'){e.preventDefault();editor.focus();return}
 if(id==='jupyter'&&e.shiftKey&&e.key==='Enter'){e.preventDefault();act('show');return}
 if(id==='vc6'&&e.key==='F7'){e.preventDefault();act('pane:Build');return}
 if(id==='sublime'&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='b'){e.preventDefault();act('show');return}
 const a=e.key==='Escape'?'endSearch':e.key==='F5'?'show':(e.ctrlKey||e.metaKey)?({s:'save',o:'open',f:'search',b:'tree',j:'out'})[e.key.toLowerCase()]:e.target===q('.ixFind input')&&e.key==='Enter'?(e.shiftKey?'prev':'next'):null;
 if(a){e.preventDefault();act(a).catch(err=>shotToast(err.message))}
},true);

const version=(k=id)=>{const d=read(k);return tokens[k]([k,d.files,d.project,d.index,d.dir,d.font])};
function info(k=id){
 const d=read(k),f=d.files[d.index];
 return {...(isTerm(k)?{profile:f.profile||'cmd',title:f.title||termNames[f.profile],prompt:promptFor(f)}:{}),language:isTerm(k)?f.profile||'cmd':k==='jupyter'?f.cellType==='markdown'?'Markdown':'Python':type(f.name)[1],...(k==='vc6'?{build_log:vcBuild(d)}:{}),...(k==='jupyter'?{cells:d.files.map(t=>({name:t.name,type:t.cellType||'code',count:t.count??null})),cell_index:d.index}:{}),workspace:k,ide:k,project:d.project,dir:d.dir,active:f.name,files:d.files.map(t=>t.name),tabs:d.files.filter(t=>!t.closed).map(t=>t.name),code:f.src,output:isTerm(k)?f.src:f.out,simulated:true,exit_code:f.exit,command:f.command,font:d.font,start:f.start,tree:d.tree,run:d.run,outline:d.outline,sidebar:d.sidebar,bottom:d.bottom,scale:d.scale,revision:version(k),temporary:aiMode,...(k===id?{line:editor.getCursor().line+f.start,selection:editor.getSelection(),tab:s.tab||standard(),panels:panels[id]}:{})}
}
ideHandles=(name,a)=>name.startsWith('ide_')||name==='switch_workspace'&&Object.hasOwn(labels,a.workspace)||
 !!id&&['get_workspace','open_workspace'].includes(name)||
 ['capture','export_text'].includes(name)&&!['terminal','file','vm'].includes(a.kind)&&!!(a.ide||id)&&a.ide!=='python';
ideCommand=async(name,a)=>{
 const k=a.ide||a.workspace||id;
 if(!k)throw Error('请指定 ide 或先切换工作区。');
 if(name==='ide_state'&&id!==k)return info(k);
 if(k!==id)open(k);
 if(name==='switch_workspace')return aiDisplay(info(),a.fullscreen);
 if(name==='get_workspace'&&a.help)return {...info(),help:$('help').textContent};
 const f=fileNow();
 if(name==='capture'){
  const kind=a.kind||'both',meta={kind,workspace:id,name:f.name,output:kind==='code'&&!isTerm()?null:'simulated'};
  return aiShot(await capture(kind,true,a.scale||s.scale),meta)
 }
 if(name==='export_text'){
  if(id==='vc6'&&a.kind==='output'&&s.tab==='Build')return {kind:'output',name:f.name,text:vcBuild(),simulated:true};
  if(isTerm()&&a.kind==='code')return {kind:'code',name:termFileName(f),text:f.src,simulated:true};
  if(id==='jupyter'&&a.kind==='project')return {kind:a.kind,files:{[safeNotebookName()+'.ipynb']:notebookJSON()}};
  if(a.kind==='project')return {kind:a.kind,files:Object.fromEntries(s.files.map(t=>[t.name,t.src]))};
  return {kind:a.kind,name:f.name,text:a.kind==='output'&&!isTerm()?f.out:f.src,simulated:true}
 }
 if(isTerm()&&name==='ide_edit')return terminalEdit(a);
 if(name==='ide_edit'){
  if(id==='jupyter'&&['move_up','move_down','remove','duplicate'].includes(a.action)){
   checkRevision(a.revision,version());
   if(a.action==='remove'&&!a.confirm)throw Error('删除单元格需要 confirm=true。');
   notebookAction(a.action,null,null,true);return info()
  }
  const i=s.files.findIndex(t=>t.name===a.filename);
  if(a.action==='create'){if(id==='jupyter')insertCell(a.filename,a.code||'',a.output||'',a.cell_type||'code',a.count);else add(a.filename,a.code||'',a.output||'');if(a.exit_code!==undefined||id==='vc6'){if(a.exit_code!==undefined)fileNow().exit=a.exit_code;if(id==='vc6'&&a.build_log!==undefined){fileNow().build=a.build_log;s.tab='Build'}if(id==='jupyter')render();else drawConsole();save()}}
  else if(a.action==='select')changeFile(i);
  else if(a.action==='close'){if(id==='jupyter')throw Error('笔记本请使用 remove 删除单元格');closeTab(a.filename?i:s.index)}
  else{
   checkRevision(a.revision,version());
   if(a.action==='reset'){
    if(!a.confirm)throw Error('仅在用户明确要求后传入 confirm=true。');
    drafts[id]=initial(id);open(id)
   }else{
    if(a.action!=='update')throw Error('当前工作区不支持此操作。');
    if(a.filename!==undefined){checkName(a.filename,f);f.name=a.filename}
    for(const field of ['font','dir','project'])if(a[field])s[field]=a[field];
    for(const [x,y] of [['output','out'],['exit_code','exit'],['start','start'],['command','command']])if(a[x]!==undefined)f[y]=a[x];
    if(id==='jupyter'){if(a.cell_type)f.cellType=a.cell_type;if(a.count!==undefined)f.count=a.count}
    if(a.code!==undefined){editor.setValue(a.code);f.src=editor.getValue()}
    if(a.output!==undefined){s.tab='';s.run=true}
    if(id==='vc6'&&a.build_log!==undefined){f.build=a.build_log;s.tab='Build';s.run=true}
    render()
   }
  }
 }
 if(name==='ide_view'){
  if(isTerm()&&a.tab){if(!panels[id].includes(a.tab))throw Error('不支持该配置');profileTab(a.tab);delete a.tab}
  if(a.tab&&!panels[id].includes(a.tab))throw Error('请使用 ide_state 返回的 panels 选项。');
  for(const field of ['sidebar','bottom','tree','run','outline','scale','tab'])if(a[field]!==undefined)s[field]=a[field];
  if(isTerm())layout();else if(id==='jupyter')notebookLayout();else{drawConsole();layout()}
  if(a.line)editor.setCursor(Math.max(0,a.line-f.start),0);
  if(a.query!==undefined){q('.ixFind').hidden=false;q('.ixFind input').value=a.query;search(0)}
  save()
 }
 return info()
};
})();
