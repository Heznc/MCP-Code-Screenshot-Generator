"""Local optional browser checks for the file-based IDE workspaces."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import io, zipfile,struct,sys
root=Path(__file__).resolve().parents[1]
modes=['vscode','idea','eclipse','codeblocks','devcpp','vc6','sublime','navicat','webstorm', 'hbuilderx', 'phpstorm', 'goland', 'rustrover', 'androidstudio', 'visualstudio', 'clion', 'zerobrane', 'rstudio', 'matlab']
with sync_playwright() as w:
 b=w.chromium.launch(channel='chrome',headless=True)
 p=b.new_page(viewport={'width':1280,'height':768},offline=True)
 p.set_default_timeout(3000)
 errs=[]
 p.on('pageerror',lambda e:errs.append(str(e)))
 p.on('console',lambda e:errs.append(e.text[:120]) if e.type=='error' else None)
 p.goto((root/'Python-Demo.html').as_uri())
 def btn(a):return p.locator('#ide [data-ix="'+a+'"]:visible').first
 def switch(k):
  p.click('#ide .ixLogo' if p.is_visible('#ide') else '#pyApp')
  p.click('#workspaceList [data-ws="'+k+'"]')
 def image(kind):
  btn('shot').click()
  with p.expect_download(timeout=7000) as d:
   p.click('#idePopup [data-ix="snap:'+kind+'"]')
  data=d.value.path().read_bytes()
  if kind=='pair':
   with zipfile.ZipFile(io.BytesIO(data)) as z:assert len(z.namelist())==2 and z.testzip() is None
  else:
   assert data.startswith(b'\x89PNG')
   return struct.unpack('>II',data[16:24])
 for i,k in enumerate(modes):
  switch(k)
  assert p.locator('#ide .CodeMirror').is_visible()
  if k=='vc6':
   assert 'Compiling...' in p.input_value('.ixOut')
   p.fill('.ixOut','test-build')
   p.keyboard.press('F5')
   assert 'Average' in p.input_value('.ixOut')
   p.keyboard.press('F7')
   assert p.input_value('.ixOut')=='test-build'
   assert image('whole')==(2560,1536)
  btn('gear').click()
  p.fill('#ideProject','Demo'+str(i))
  p.fill('#ideResult','你好 world\n'+k)
  p.click('#ideSetup .primary')
  assert p.input_value('#ide .ixOut').endswith(k)
  print(k,flush=True)
  assert image('whole')==(2560,1536)
  for kind in ('code','out','both','pair'):image(kind)
  p.locator('#ide .CodeMirror').click()
  p.keyboard.press('Control+End')
  p.keyboard.insert_text('\n// '+k)
  with p.expect_download() as d:p.keyboard.press('Control+s')
  assert d.value.path().read_text('utf8').endswith(k)
  p.keyboard.press('Control+f')
  p.fill('.ixFind input',k)
  assert '1 / 1' in p.inner_text('#ide .ixFind')
  p.keyboard.press('Escape')
  p.keyboard.press('Control+o')
  p.set_input_files('#idePicker',{'name':'第二.c','mimeType':'text/plain','buffer':('int n = 3;\n'*125).encode()})
  p.locator('.ixTab.selected').get_by_text('第二.c').wait_for()
  assert image('whole')[1]>4400
  p.locator('.ixTab.selected .ixX').click()
  assert p.input_value('#ide .ixOut').endswith(k)
  for width in (960,720,420):
   p.set_viewport_size({'width':width,'height':640})
   bb=btn('shot').bounding_box()
   assert bb and bb['x']+bb['width']<=width,(k,width,bb)
   btn('shot').click()
   assert p.is_visible('#idePopup')
   p.keyboard.press('Escape')
  p.set_viewport_size({'width':1280,'height':768})
 p.reload()
 for k in modes:
  switch(k)
  assert p.input_value('#ide .ixOut').endswith(k)
 p.click('#ide .ixLogo');p.click('#toVM')
 p.click('#vmApp');p.click('[data-ws=idea]')
 p.click('#ide .ixLogo');p.click('#toPy')
 assert p.is_visible('#editor') and not p.is_visible('#ide')
 assert not errs,errs
 print('All IDE views passed')
 b.close()
