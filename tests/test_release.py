"""Run after python build.py. No browser, external service or extra package required."""
import hashlib
import posixpath
import json
import re
import subprocess
import sys
import unittest
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / 'dist'


class ReleaseTests(unittest.TestCase):
    def test_editions(self):
        version = (ROOT/'VERSION').read_text('ascii').strip()
        manifest = dict(line.split('  ', 1)[::-1] for line in
                        (DIST/'SHA256SUMS.txt').read_text('ascii').splitlines())
        for edition in ('Offline', 'Local', 'AI'):
            path = DIST / f'MCP-Code-Screenshot-Generator-v{version}-{edition}.zip'
            self.assertEqual(hashlib.sha256(path.read_bytes()).hexdigest(), manifest[path.name])
            with ZipFile(path) as z:
                self.assertIsNone(z.testzip())
                top = path.stem + '/'
                self.assertTrue(all(n.startswith(top) for n in z.namelist()))
                files = {n[len(top):] for n in z.namelist()}
                for f in ('README.md', 'LICENSE', 'docs/GUIDE.md', 'vendor/codemirror/LICENSE',
                          'SECURITY.md', 'THIRD_PARTY_NOTICES.md', 'Python-Demo.html'):
                    self.assertIn(f, files)
                for f in ('local_runner.py', 'Start-Python.cmd', 'examples/summary.py'):
                    self.assertEqual(f in files, edition != 'Offline')
                for f in ('Start-AI.cmd', 'README-AI.md', 'python_lite_mcp.py'):
                    self.assertEqual(f in files, edition == 'AI')
                self.assertEqual(z.read(top+'Python-Demo.html'),(ROOT/'Python-Demo.html').read_bytes())
                for f in files:
                    if f.endswith('.md'):
                        for target in re.findall(r'\]\(([^)]+)\)', z.read(top+f).decode()):
                            if not target.startswith(('https://','#')):
                                rel = posixpath.normpath(posixpath.join(posixpath.dirname(f), target.split('#')[0]))
                                self.assertIn(rel, files, f'{f} links to missing {target}')

    def test_bilingual_guides(self):
        version = (ROOT/'VERSION').read_text('ascii').strip()
        for edition in ('Offline', 'Local', 'AI'):
            path = DIST / f'MCP-Code-Screenshot-Generator-v{version}-{edition}.zip'
            with ZipFile(path) as z:
                names = [n[len(path.stem)+1:] for n in z.namelist()]
                for f in names:
                    if f.endswith('.md') and not f.endswith('.en.md') and f != 'README.md':
                        self.assertIn(f[:-3]+'.en.md', names)
                self.assertIn('## English', z.read(path.stem+'/README.md').decode())
        for p in [*ROOT.glob('*.md'), *ROOT.glob('docs/*.md'), *ROOT.glob('editions/*.md')]:
            for target in re.findall(r'\]\(([^)]+)\)', p.read_text('utf-8-sig')):
                if not target.startswith(('https://','#')):
                    self.assertTrue((p.parent/target.split('#')[0]).is_file(), (str(p),target))

    def test_single_file(self):
        html=(ROOT/'Python-Demo.html').read_text(encoding='utf8')
        self.assertNotRegex(html,r'<script[^>]*\bsrc=|<link[^>]*\bhref="https?:')
        self.assertIn('Copyright (C) 2017 by Marijn Haverbeke', html)
        for token in ('/*EDITOR*/','/*LIB*/','/*APP*/','/*APPSTYLE*/','{{VERSION}}'):
            self.assertNotIn(token,html)

    def test_examples(self):
        for given,answer in [('58 76 90 96','平均分 80.0，及格 3/4 人'),
                             ('59 60 61','平均分 60.0，及格 2/3 人'),('','没有输入分数')]:
            p=subprocess.run([sys.executable,'-X','utf8','-B','main.py'],cwd=ROOT/'examples',
                             input=given+'\n',capture_output=True,encoding='utf8',check=True,timeout=10)
            self.assertIn(answer,p.stdout)

    def test_stdio_discovery(self):
        messages = [{'id':1,'method':'initialize','params':{'protocolVersion':'2025-11-25',
                     'capabilities':{},'clientInfo':{'name':'test','version':'1'}}},
                    {'method':'notifications/initialized'}, {'id':2,'method':'tools/list'},
                    {'id':3,'method':'ping'}]
        request=''.join(json.dumps(dict(jsonrpc='2.0',**m))+'\n' for m in messages)
        p=subprocess.run([sys.executable,'-I','python_lite_mcp.py'],cwd=ROOT,
                         input=request,capture_output=True,text=True,check=True,timeout=12)
        result=[json.loads(line) for line in p.stdout.splitlines()]
        self.assertEqual([r['id'] for r in result],[1,2,3])
        tools={t['name'] for t in result[1]['result']['tools']}
        self.assertEqual(len(tools),31)
        self.assertTrue({'run_code','capture','set_mock_output','get_output','switch_workspace','configure_python','import_python','terminal_edit','terminal_command','terminal_window','terminal_vim','terminal_file','export_text'}<=tools)


if __name__=='__main__':
    unittest.main()
