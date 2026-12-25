import json,os,sys,subprocess,shutil,zipfile
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
from tempfile import TemporaryDirectory
temp=TemporaryDirectory()
here=Path(temp.name)
root=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parents[1]
for name in ['local_runner.py','Python-Demo.html','python_lite_mcp.py']:
 shutil.copy2(root/name,here/name)
fixture="""import webbrowser,runpy,sys
def test_open(url):
 print(url,file=sys.stderr,flush=True)
 return True
webbrowser.open=test_open
runpy.run_path('python_lite_mcp.py',run_name='__main__')"""
proc=subprocess.Popen([sys.executable,'-I','-c',fixture],cwd=here,stdin=subprocess.PIPE,stdout=subprocess.PIPE,stderr=subprocess.PIPE)
n=0
def send(method,params={},notify=False):
 global n
 n+=1
 msg={'jsonrpc':'2.0','method':method,'params':params}
 if not notify:msg['id']=n
 proc.stdin.write((json.dumps(msg)+'\n').encode());proc.stdin.flush()
def recv():
 r=json.loads(proc.stdout.readline());assert r['id']==n,r
 return r['result']
def call(tool_name,bad=False,**kw):
 send('tools/call',{'name':tool_name,'arguments':kw})
 r=recv()
 if bad:
  assert r['isError'];return
 assert not r['isError'],r
 value=json.loads(r['content'][0]['text'])
 print(tool_name,flush=True)
 return value
try:
 send('initialize',{'protocolVersion':'2025-11-25','clientInfo':{'name':'test','version':'1'},'capabilities':{}})
 assert recv()['protocolVersion']=='2025-11-25'
 send('notifications/initialized',notify=True)
 send('tools/list');assert len(recv()['tools'])==31
 with sync_playwright() as w:
  b=w.chromium.launch(channel='chrome',headless=True)
  p=b.new_page(viewport={'width':1300,'height':825})
  p.set_default_timeout(5000)
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('console',lambda e:print(e.text[:165]) if e.type=='error' else None)
  send('tools/call',{'name':'open_workspace','arguments':{}})
  url=proc.stderr.readline().decode().strip()
  if not url.startswith('http://127.0.0.1'):raise ValueError('missing browser URL')
  p.goto(url)
  r=recv();assert not r['isError'],r
  assert call('list_files')['files']==['main.py']
  call('create_file',name='demo.py',code='print("测试")')
  call('switch_file',name='main.py')
  call('set_code',name='main.py',code='print("hello")')
  call('set_code',name='main.py',code='123',bad=True)
  rev=call('get_code')['revision']
  call('set_code',name='main.py',code='name = input("请输入名字：")\nprint("你好，" + name)',revision=rev)
  call('set_mock_output',text='示例输出',exit_code=0)
  assert call('get_output')['kind']=='simulated'
  state=call('get_workspace',help=True)
  assert state['help'] and '1.4.0' in state['version']
  assert call('switch_workspace',workspace='python',fullscreen=True)['fullscreen_requested']
  assert not call('switch_workspace',workspace='python',fullscreen=False)['fullscreen_requested']
  assert state['active']=='main.py'
  assert not call('python_view',tree=False,run=True,wrap=False,bottom=200)['wrap']
  rev=call('get_code')['revision']
  new=call('configure_python',project='Lab',name='lab.py',font=16,start=20,scale=1,revision=rev)
  assert new['active']=='lab.py'
  call('configure_python',name='demo.py',revision=new['revision'],bad=True)
  call('python_edit',action='replace',revision=new['revision'],text='def f():\n    pass\n',**{'from':0,'to':0})
  assert call('python_view',action='symbols')['symbols'][0]['name']=='f'
  call('python_edit',action='undo',revision=call('get_code')['revision'])
  assert not call('get_code')['code'].startswith('def')
  call('python_edit',action='redo',revision=call('get_code')['revision'])
  assert call('python_view',query='pass')['selection']=='pass'
  call('python_view',action='close_search')
  call('python_view',action='close_tab')
  call('switch_file',name='lab.py')
  call('import_python',files=[dict(name='one.py',code='x=1'),dict(name='lab.py',code='')],bad=True)
  assert 'one.py' not in call('list_files')['files']
  call('import_python',files=[dict(name='one.py',code='x=1'),dict(name='two.py',code='y=2')])
  call('import_python',files=[dict(name='../one.py',code='')],bad=True)
  call('set_mock_output',text='你好',exit_code=1)
  assert Path(call('export_text',kind='output')['path']).read_text('utf8')=='你好'
  assert Path(call('export_text',kind='code')['path']).read_text('utf8')=='x=1'
  with zipfile.ZipFile(call('export_text',kind='project')['path']) as z:assert len(z.namelist())==4 and z.testzip()==None
  import struct
  def shot(k,dim=None,**kw):
   r=call('capture',kind=k,**kw)
   blob=Path(r['path']).read_bytes()
   if k=='pair':
    with zipfile.ZipFile(r['path']) as z:assert len(z.namelist())==2 and z.testzip()==None
    return
   assert blob.startswith(b'\x89PNG')
   if dim:assert struct.unpack('>II',blob[16:24])==dim,(k,struct.unpack('>II',blob[16:24]),dim)
  for k in ['code','out','both','whole','pair']:shot(k,scale=1)
  assert call('switch_workspace',workspace='centos')['mode']=='shell'
  v=call('configure_terminal',user='root',host='lab',dir='~/桌面',filename='a.c',theme='night',font=18)
  assert v['prompt'].endswith('# ')
  v=call('terminal_window',zoom='ratio',x=160,y=190,width=720,height=400,scale=2,layout='standard')
  assert v['x']==160 and v['height']==400
  assert 'hello' in call('terminal_command',command='echo hello')['text']
  assert 'notice' in call('terminal_command',command='gcc a.c')
  assert call('terminal_command',command='vim a.c')['mode']=='vim'
  call('terminal_vim',key='i')
  call('terminal_edit',action='insert',text='int main() {return 0;}\n')
  assert call('terminal_view',query='return')['selection']=='return'
  call('terminal_vim',key='Escape')
  call('terminal_vim',key=':q',bad=True)
  shot('terminal',(1440,800),preview=True)
  shot('vm',(1284,883),scale=1)
  call('terminal_vim',key=':wq')
  assert 'return' in call('terminal_file',action='read',filename='a.c')['text']
  assert 'return' in call('terminal_command',command='cat a.c')['text']
  call('terminal_file',action='write',filename='a.c',text='no',bad=True)
  call('terminal_file',action='write',filename='b.c',text='ok')
  assert Path(call('export_text',kind='file',filename='b.c')['path']).read_text('utf8')=='ok'
  call('terminal_file',action='open',filename='b.c')
  call('terminal_vim',key='A')
  call('terminal_edit',action='append',text='!')
  call('terminal_vim',key=':wq',revision=call('get_terminal')['revision'])
  call('terminal_window',action='minimize')
  call('capture',kind='terminal',bad=True)
  shot('vm',(2568,1766))
  call('terminal_window',action='maximize')
  shot('terminal',(1280,706),scale=1)
  call('terminal_window',action='restore',zoom='follow')
  v=call('get_terminal')
  shot('vm',tuple(v['desktop']),layout='live',scale=1)
  call('terminal_edit',mode='free',text='自定义\n'*80,revision=v['revision'])
  p.locator('#vmInput').press('End')
  p.keyboard.insert_text('human')
  assert 'human' in call('get_terminal')['buffer']
  p.keyboard.press('Backspace')
  call('terminal_edit',text='自定义\n'*80,revision=call('get_terminal')['revision'])
  call('terminal_edit',text='stale',revision=v['revision'],bad=True)
  assert call('terminal_view',action='top')['top']==0
  assert call('terminal_view',action='bottom')['top']>0
  assert Path(call('export_text',kind='terminal')['path']).read_text('utf8')=='自定义\n'*80
  call('reset_workspace',workspace='centos',confirm=False,revision=call('get_terminal')['revision'],bad=True)
  call('reset_workspace',workspace='centos',confirm=True,revision=call('get_terminal')['revision'])
  assert not call('get_terminal')['files']
  assert call('run_code')['phase']=='pending_approval'
  expect(p.locator('#review')).to_be_visible()
  call('terminal_command',command='pwd',bad=True)
  call('send_input',text='a',bad=True)
  call('set_code',name='one.py',revision=call('get_code')['revision'],code='oops',bad=True)
  call('stop_run')
  expect(p.locator('#review')).not_to_be_visible()
  assert call('get_output')['phase']=='declined'
  call('reset_workspace',workspace='python',confirm=True,revision=call('get_workspace')['workspace_revision'])
  assert call('list_files')['files']==['main.py']
  for ide in ('vscode','idea','eclipse','codeblocks','devcpp','vc6','sublime','navicat','webstorm', 'hbuilderx', 'phpstorm', 'goland', 'rustrover', 'androidstudio', 'visualstudio', 'clion', 'zerobrane', 'rstudio', 'matlab'):
   v=call('ide_state',ide=ide)
   assert v['revision'] and v['ide']==ide
   assert call('switch_workspace',workspace=ide)['workspace']==ide
   assert call('get_workspace')['ide']==ide
   a=call('ide_edit',action='update',code='int x = 4;',filename='test.c',output='4',revision=v['revision'],font=16,start=55)
   assert a['code']=='int x = 4;' and a['active']=='test.c'
   call('ide_edit',action='update',code='stale',revision=v['revision'],bad=True)
   assert call('ide_view',query='x',tree=False,bottom=150,outline=False)['selection']=='x'
   shot('whole',scale=1,ide=ide)
   shot('pair',scale=1)
   assert Path(call('export_text',kind='code',ide=ide)['path']).read_text('utf8')=='int x = 4;'
   assert call('ide_edit',action='create',filename='a.java',code='class A {}')['active']=='a.java'
   call('ide_edit',action='create',filename='../file.c',bad=True)
   with zipfile.ZipFile(call('export_text',kind='project')['path']) as z:assert set(z.namelist())==({'test.c','a.java','style.css'} if ide in ('webstorm','hbuilderx') else {'test.c','a.java'})
   assert call('ide_edit',action='close')['active']=='test.c'
   v=call('ide_edit',action='select',filename='a.java')
   assert v['code']=='class A {}'
   call('ide_edit',action='reset',revision=v['revision'],confirm=True)
  assert call('switch_workspace',workspace='python')['workspace']=='python'

  v=call('switch_workspace',workspace='vc6')
  z=call('ide_edit',action='update',revision=v['revision'],build_log='Build example',output='123')
  assert z['build_log']=='Build example' and z['tab']=='Build'
  assert Path(call('export_text',kind='output')['path']).read_text('utf8')=='Build example'
  assert call('ide_view',tab='Run')['output']=='123'
  assert Path(call('export_text',kind='output')['path']).read_text('utf8')=='123'
  st=call('switch_workspace',workspace='jupyter')
  assert len(st['cells'])==4
  z=call('ide_edit',action='create',filename='new.py',code='2+3',output='5',count=4)
  z=call('ide_edit',action='move_up',revision=z['revision'])
  assert z['cell_index']==0
  shot('whole',scale=1)
  with zipfile.ZipFile(call('export_text',kind='project')['path']) as nb:assert json.loads(nb.read(nb.namelist()[0]))['cells'][0]['source']=='2+3'
  z=call('ide_edit',action='remove',confirm=True,revision=z['revision'])
  assert len(z['cells'])==4
  for k in ('cmd','terminal'):
   v=call('switch_workspace',workspace=k)
   assert v['profile']==('cmd' if k=='cmd' else 'powershell')
   v=call('ide_edit',action='update',code='C:>echo 1',output='1',font=18,revision=v['revision'])
   assert v['code']=='C:>echo 1\n1'
   shot('whole',scale=1)
   shot('code',scale=1)
   assert Path(call('export_text',kind='code')['path']).read_text('utf8')==v['code']
  z=call('ide_edit',action='create',profile='bash',code='user$ pwd',filename='history.txt')
  assert z['profile']=='bash'
  assert call('ide_view',tab='powershell')['code']=='C:>echo 1\n1'
  assert call('ide_view',tab='bash')['code']=='user$ pwd'
  assert call('ide_edit',action='close')['profile']=='powershell'
  assert not errors,errors
  b.close()
  print('PASS',n,'messages')
finally:
 proc.stdin.close();proc.wait(timeout=8);temp.cleanup()
