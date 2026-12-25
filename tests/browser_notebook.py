"""Offline, isolated edit / export / import tests. No kernels or databases."""
import json,zipfile,struct
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
root=Path(__file__).resolve().parents[1]
with sync_playwright() as w:
 b=w.chromium.launch(channel='chrome',headless=True)
 p=b.new_page(viewport={'width':1280,'height':768},offline=True)
 p.set_default_timeout(4000)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto((root/'Python-Demo.html').as_uri()+'#jupyter')
 def btn(a):p.locator('#ide [data-ix="'+a+'"]:visible').first.click()
 def switch(k):
  p.click('#ide .ixLogo')
  p.click('#workspaceList [data-ws="'+k+'"]')
 cells=p.locator('#ide .nbCell')
 expect(cells).to_have_count(4)
 btn('new')
 expect(cells).to_have_count(5)
 p.keyboard.insert_text('print("你好")')
 btn('edit')
 p.fill('.nbCurrent textarea.nbOutput','你好')
 btn('move_up')
 expect(cells.first.locator('textarea.nbOutput')).to_have_value('你好')
 btn('duplicate')
 p.select_option('.nbTools select','markdown')
 expect(cells).to_have_count(6)
 with p.expect_download() as d:p.keyboard.press('Control+s')
 raw=d.value.path().read_bytes()
 nb=json.loads(raw)
 assert nb['cells'][0]['source']=='print("你好")' and nb['cells'][0]['outputs'][0]['text']=='你好'
 assert nb['cells'][1]['cell_type']=='markdown'
 p.once('dialog',lambda d:d.accept() if '删除当前单元格' in d.message else d.dismiss())
 btn('remove')
 expect(cells).to_have_count(5)
 p.once('dialog',lambda d:d.accept() if '替换当前笔记本' in d.message else d.dismiss())
 with p.expect_file_chooser() as fc:btn('open')
 fc.value.set_files({'name':'内容.ipynb','mimeType':'application/json','buffer':raw})
 expect(cells).to_have_count(6)
 expect(cells.first.locator('textarea.nbOutput')).to_have_value('你好')
 for k in ['code','out','both','pair','whole']:
  btn('shot')
  with p.expect_download() as dl:p.click('#idePopup [data-ix="snap:'+k+'"]')
  path=dl.value.path()
  if k=='pair':
   with zipfile.ZipFile(path) as z:assert len(z.namelist())==2 and z.testzip() is None
  else:
   hdr=path.read_bytes()[:24]
   assert hdr.startswith(b'\x89PNG')
   print(k,struct.unpack('>II',hdr[16:24]))
 switch('navicat')
 p.locator('.dbGrid tbody td').first.fill('2026')
 btn('pane:文本')
 assert p.input_value('.ixOut').splitlines()[1].startswith('2026')
 p.fill('.ixOut','id\tname\n1\t测试\n2\t名字')
 btn('pane:结果 1')
 expect(p.locator('.dbGrid tbody td').last).to_have_text('名字')
 switch('jupyter')
 expect(cells).to_have_count(6)
 for k in ['vscode','devcpp','androidstudio','hbuilderx','navicat','vc6']:
  switch(k)
  for selector in ['#ide .ixLogo img','#workspaceList [data-ws="'+k+'"] img']:
   assert p.locator(selector).evaluate('e=>e.naturalWidth')==(32 if k=='navicat' else 48)
 assert not errors,errors
 b.close()
 print('Notebook, SQL and icon tests passed')
