const actions={
copycode:async()=>{try{await navigator.clipboard.writeText(cm.getValue());status('代码已复制')}catch{cm.focus();cm.execCommand('selectAll');status('请按 Ctrl + C 复制')}},
outline,search,closeSearch,prevMatch:()=>findNext(-1),nextMatch:()=>findNext(1),
wrap:()=>{const active=$('run').classList.toggle('nowrap');$('wrap').classList.toggle('on',!active);$('out').wrap=active?'off':'soft';fit()},
clear:()=>{
 if(busy)return status('请先停止运行');
 if($('live').hidden&&file().out&&!confirm('清空这个文件的预设输出？'))return;
 if($('live').hidden){$('out').focus();$('out').select();document.execCommand('delete');file().out=$('out').value;fit();persist()}
 else{put('log','');put('result','');put('actual','')}
},

tree:()=>{treeOpen=!treeOpen;panels()},run:()=>{runOpen=!runOpen;panels()},
new:()=>{if(data.files.length>=100)return shotToast('最多 100 个文件');let i=1;while(data.files.some(f=>f.name.toLowerCase()==='demo'+i+'.py'))i++;
data.index=data.files.push(item('demo'+i+'.py'))-1;treeOpen=innerWidth>670;draw();persist();cm.focus();status('已新建文件，可在设置中改名')},
prefs,cancel:()=>$('settings').close(),help:()=>$('help').showModal(),done:()=>$('help').close(),
preview:()=>{if(connected)return $('launch').click();showLive(false);runOpen=true;panels();$('console').scrollTop=0;if(!file().out)return actions.edit();$('console').animate([{background:'#2c3531'},{background:'#1e1f22'}],380);status('已显示预设结果')},
edit:()=>{if(busy)return status('请先停止程序');showLive(false);runOpen=true;panels();$('console').scrollTop=0;$('out').focus({preventScroll:true});$('out').select()},
top:()=>consoleBox().scrollTop=0,bottom:()=>consoleBox().scrollTop=consoleBox().scrollHeight,
copy:async()=>{try{await navigator.clipboard.writeText($('live').hidden?file().out:$('log').textContent);status('已复制输出')}catch{actions.edit();status('请按 Ctrl + C 复制')}},
full:async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{status('按 F11 切换全屏')}},
save:()=>{const a=document.createElement('a');a.download=file().name;a.href=URL.createObjectURL(new Blob([cm.getValue('\r\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
};
$('sideLoad').onclick=()=>picker.click();
document.querySelectorAll('[data-act]').forEach(b=>{b.onclick=actions[b.dataset.act];if(b.title)b.setAttribute('aria-label',b.title)});
document.addEventListener('keydown',e=>{
if(!$('vm').hidden||!$('ide').hidden)return;
if(document.querySelector('dialog[open]'))return;
if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='f'){e.preventDefault();search();return}
if(e.ctrlKey&&e.key==='F2'){e.preventDefault();stopRun();return}
const k=(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'?'save':e.shiftKey&&e.key==='F10'?'preview':e.altKey&&e.key==='1'?'tree':e.altKey&&e.key==='4'?'run':null;
if(k){e.preventDefault();actions[k]()}
},true);
for(const id of ['vbar','hbar']){
const bar=$(id);bar.onpointerdown=e=>{
e.preventDefault();bar.setPointerCapture(e.pointerId);
bar.onpointermove=m=>{
const box=$('space').getBoundingClientRect(),vertical=id==='vbar';
const n=vertical?Math.min(box.width-260,Math.max(155,m.clientX-box.left)):Math.min(box.height-115,Math.max(100,box.bottom-m.clientY));
document.documentElement.style.setProperty(vertical?'--sidebar':'--bottom',n+'px')};
bar.onlostpointercapture=()=>bar.onpointermove=null
}}
new ResizeObserver(()=>cm.refresh()).observe($('editor'));
new ResizeObserver(fit).observe($('console'));
window.addEventListener('resize',()=>{document.documentElement.style.removeProperty('--bottom');document.documentElement.style.removeProperty('--sidebar')});
