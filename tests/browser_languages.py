"""Offline file detection, highlighting, mixed HTML and terminal interactions."""
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import struct
root=Path(__file__).resolve().parents[1]
samples={
 'html':'<h1>你好</h1><style>h1 {color:red}</style><script>let x=2;</script>',
 'htm':'<p>Test</p>',
 'css':'body {color: red; padding: 10px;}',
 'php':'<?php echo "Test"; ?>',
 'cs':'public class Program { public int x = 3; }',
 'go':'package main\nfunc main() { println("ok") }',
 'rs':'fn main() { let x = 1; }',
 'sh':'#!/bin/sh\necho "test"',
 'bash':'echo "test"',
 'R':'foo <- c(1, 2, 3)\nprint(foo)',
 'm':'if x > 2\n disp(3)\nend',
 'kt':'fun main() { println("Hello") }',
 'kts':'val a = 2',
 'lua':'local a = 42\nprint(a)',
 'ps1':'Write-Output "Hello"',
 'bat':'@echo off\necho hi',
 'cmd':'echo hi'
}
with sync_playwright() as w:
 b=w.chromium.launch(channel='chrome',headless=True)
 p=b.new_page(viewport={'width':1250,'height':790},offline=True)
 p.set_default_timeout(5500)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda e:errors.append(e.text[:120]) if e.type=='error' else None)
 p.goto((root/'Python-Demo.html').as_uri()+'#webstorm')
 def btn(a):p.locator('#ide [data-ix="'+a+'"]:visible').first.click()
 def switch(k):
  p.click('#ide .ixLogo')
  p.click('#workspaceList [data-ws="'+k+'"]')
 def shot(k):
  btn('shot')
  with p.expect_download() as d:p.click('#idePopup [data-ix="snap:'+k+'"]')
  raw=d.value.path().read_bytes()
  assert raw.startswith(b'\x89PNG') and len(raw)>600
  return struct.unpack('>II',raw[16:24])
 for ext,src in samples.items():
  name='demo.'+ext
  p.keyboard.press('Control+o')
  p.set_input_files('#idePicker',{'name':name,'mimeType':'text/plain','buffer':src.encode()})
  p.locator('.ixTab.selected').get_by_text(name).wait_for()
  tags=p.locator('#ide .CodeMirror-code .CodeMirror-line span[class*="cm-"]')
  assert tags.count(),(ext,errors)
  print(ext,tags.first.get_attribute('class'),shot('code'),flush=True)
  with p.expect_download() as d:p.keyboard.press('Control+s')
  assert d.value.path().read_text('utf8')==src
 switch('cmd')
 p.keyboard.insert_text('echo test')
 p.keyboard.press('Enter')
 def text():return p.locator('#ide .CodeMirror-code').inner_text()
 assert 'test\ntest' in text(),text()
 btn('gear')
 p.fill('#termCaption','学习记录')
 p.fill('#termPrompt','D:\\test>')
 p.click('#termForm .primary')
 assert 'D:\\test>' in text()
 assert shot('whole')==(2500,1580)
 assert shot('code')[1]<1580
 switch('terminal')
 btn('profiles')
 p.click('#idePopup [data-ix="term:bash"]')
 p.keyboard.insert_text('pwd')
 p.keyboard.press('Enter')
 assert '/home/student' in text(),text()
 btn('new')
 expect(p.locator('#ide .ixTab')).to_have_count(3)
 p.keyboard.insert_text('hello')
 p.keyboard.press('Control+Enter')
 assert 'hello\nstudent' in text()
 p.locator('.ixTab.selected .ixX').click()
 btn('more')
 p.click('#idePopup [data-ix="restore:2"]')
 assert 'hello' in text()
 for width in (960,720,420,360):
  p.set_viewport_size({'width':width,'height':540})
  for k in ('cmd','terminal'):
   switch(k)
   box=p.locator('#ide [data-ix=shot]').first.bounding_box()
   assert box and box['x']+box['width']<=width,(width,k,box)
   shot('code')
   if k=='cmd':assert 'D:\\test>' in text()
 p.reload()
 switch('terminal')
 assert 'hello' in text()
 assert not errors,errors
 b.close()
 print('All language and terminal checks passed')
