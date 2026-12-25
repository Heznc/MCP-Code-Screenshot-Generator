const picker=$('pyFiles');
const importButton=$('importFiles');
const maxSize=2*1024*1024;
async function importFiles(files){
  if(!files.length)return;
  if(busy||document.querySelector('dialog[open]'))return shotToast('请先结束运行或关闭对话框。');
  if(files.some(f=>!validPyName(f.name)))return shotToast('只能导入文件名有效的 .py 文件，最长 75 个字符。');
  if(files.reduce((a,b)=>a+b.size,0)>maxSize)return shotToast('本次导入超过 2 MiB。');
  const before=JSON.stringify(data);
  try{
    const incoming=[];
    const names=new Set();
    for(const f of files){
      const key=f.name.toLowerCase();
      if(names.has(key))return shotToast('选中的文件有重名，请先改名。');
      names.add(key);
      const text=new TextDecoder('utf-8',{fatal:true}).decode(await f.arrayBuffer()).replace(/\r\n?/g,'\n');
      if(text.includes('\0'))throw Error('内容不是纯文本');
      incoming.push(item(f.name,text))
    }
    if(busy||document.querySelector('dialog[open]')||before!==JSON.stringify(data))return shotToast('编辑器有变动，请重新导入。');
    const replaced=data.files.filter(f=>names.has(f.name.toLowerCase()));
    const other=data.files.filter(f=>!names.has(f.name.toLowerCase()));
    const next=[...incoming,...other];
    if(next.length>100||new Blob([JSON.stringify(next)]).size>maxSize)return shotToast('项目过大。请控制在 100 个文件和 2 MiB 以内。');
    if(replaced.length&&!confirm('以下文件在编辑器中已有同名副本。替换将清空它们的草稿和模拟结果，原磁盘文件不会变动。\n\n'+replaced.map(f=>f.name).join('\n')+'\n\n确定替换？'))return;
    data.files=next;data.index=0;
    lastFile=null;showLive(false);put('log','');put('actual','');put('result','');
    draw();persist();
    shotToast('已导入 '+incoming.length+' 个文件，未执行代码。'+(connected?'选中入口文件后点击绿色三角。':''))
  }catch(e){shotToast('读取失败，请将源码另存为 UTF-8 文本后重试。')}
}
function validPyName(n){
  return n.length<=75 && /^[^- ][^<>:"/\\|?*\x00-\x1f]*\.py$/i.test(n)
    && !/[<>:"/\\|?*\x00-\x1f]/.test(n) && !/^(con|prn|aux|nul|com[1-9]|lpt[1-9])\./i.test(n);
}
importButton.onclick=()=>picker.click();
picker.onchange=()=>{const files=Array.from(picker.files);picker.value='';importFiles(files)};
document.addEventListener('dragover',e=>{
  if(!$('ide').hidden)return;
  if(e.dataTransfer.types.includes('Files')){e.preventDefault();e.dataTransfer.dropEffect='copy'}
},true);
document.addEventListener('drop',e=>{
  if(!$('ide').hidden)return;
  if(e.dataTransfer.types.includes('Files')){
    e.preventDefault();e.stopPropagation();if(!$('vm').hidden){shotToast("请用虚拟机的“文件 → 导入”");return}importFiles(Array.from(e.dataTransfer.files))
  }
},true);
document.addEventListener('keydown',e=>{
  if(!$('vm').hidden||!$('ide').hidden)return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='o'&&!document.querySelector('dialog[open]')){
    e.preventDefault();picker.click()
  }
});
$('resetDesk').onclick=()=>{
  if(busy||snapping)return shotToast('请等运行或截图结束。');
  if(!confirm('清除本工作区在当前浏览器里的全部草稿和模拟结果？请先导出要保留的文件。磁盘上的源码、下载和截图不会删除。'))return;
  try{(aiMode?sessionStorage:localStorage).removeItem(key);(aiMode?sessionStorage:localStorage).removeItem(key+'.centos');location.reload()}
  catch{shotToast('无法清除。请在浏览器中清理此站点的数据。')}
};
