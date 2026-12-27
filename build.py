"""Build standalone HTML and the three ZIP assets using only Python 3.9+."""
import argparse
from base64 import b64encode
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parent
DIST = ROOT / 'dist'
VERSION = (ROOT / 'VERSION').read_text('ascii').strip()
PREFIX = 'MCP-Code-Screenshot-Generator-v' + VERSION
WEB = 'Python-Demo.html'
SHARED = [WEB, 'LICENSE', 'THIRD_PARTY_NOTICES.md', 'vendor/codemirror/LICENSE',
          'docs/GUIDE.md', 'docs/EDITIONS.md', 'docs/IDE.md', 'docs/CENTOS.md', 'SECURITY.md', 'examples/scores.py']
SHARED += [name[:-3] + '.en.md' for name in SHARED if name.endswith('.md')]
RUN = ['Start-Python.cmd', 'local_runner.py', 'examples/main.py', 'examples/summary.py']
EDITIONS = {'Offline': SHARED, 'Local': SHARED + RUN,
            'AI': SHARED + RUN + ['Start-AI.cmd', 'python_lite_mcp.py', 'README-AI.md', 'README-AI.en.md']}


def read(name):
    return (ROOT / name).read_text(encoding='utf-8-sig')


def build_html():
    cm = 'vendor/codemirror/'
    lib = '\n;\n'.join(read(cm + name) for name in (
        'lib/codemirror.js', 'mode/python/python.js', 'mode/clike/clike.js', 'mode/javascript/javascript.js', 'mode/sql/sql.js',
        'addon/mode/simple.js', 'mode/xml/xml.js', 'mode/css/css.js', 'mode/htmlmixed/htmlmixed.js', 'mode/php/php.js', 'mode/go/go.js', 'mode/rust/rust.js', 'mode/shell/shell.js', 'mode/r/r.js', 'mode/octave/octave.js', 'mode/lua/lua.js', 'mode/powershell/powershell.js',
        'addon/selection/active-line.js',
        'addon/fold/foldcode.js', 'addon/fold/foldgutter.js', 'addon/fold/brace-fold.js',
        'addon/fold/indent-fold.js', 'addon/fold/comment-fold.js'))
    app = '\n;\n'.join(read('src/' + n + '.js') for n in (
        'editor', 'import', 'capture', 'actions', 'runner', 'ai', 'vm', 'ide'))
    app=app.replace('/*EXTRA_VIEWS*/',read('src/views.js')+'\n'+read('src/extra.js'))
    brands = ('vscode', 'devcpp', 'androidstudio', 'hbuilderx', 'navicat', 'vc6')
    assets = [('@@' + name.upper() + '@@', name + '.webp') for name in brands]
    for tag, f in assets + [('@@SKIN@@','icons.webp')]:
        if tag not in app:
            raise ValueError('Missing asset marker ' + tag)
        app=app.replace(tag,b64encode((ROOT / 'src' / f).read_bytes()).decode('ascii'))
    if '</script' in (app + lib).lower():
        raise ValueError('Escape closing script tags before embedding JavaScript')
    html = read('src/shell.html')
    for marker, content in (
        ('{{VERSION}}', VERSION),
        ('LICENSES', 'PyDesk Snap - MIT for original code only. Third-party icons and trademarks are excluded. See THIRD_PARTY_NOTICES.md.\n' + read('LICENSE') + '\nCodeMirror ' + read(cm + 'VERSION') + read(cm + 'LICENSE')),
        ('/*EDITOR*/', read(cm + 'lib/codemirror.css') + '\n' + read(cm + 'addon/fold/foldgutter.css')),
        ('/*APPSTYLE*/', read('src/app.css') + '\n' + read('src/vm.css')+'\n'+read('src/ide.css')+'\n'+read('src/views.css')+'\n'+read('src/extra.css')),
        ('<!--VM-->',read('src/vm.html')+'\n'+read('src/ide.html')),
        ('/*LIB*/', lib), ('/*APP*/', app)):
        if marker not in html:
            raise ValueError('Missing marker: ' + marker)
        html = html.replace(marker, content)
    data = html.encode('utf-8')
    (ROOT / WEB).write_bytes(data)
    return data


def write_file(archive, name, data):
    info = ZipInfo(name, (2026, 1, 1, 0, 0, 0))
    info.create_system = 3
    info.external_attr = 0o100644 << 16
    archive.writestr(info, data, compress_type=ZIP_DEFLATED, compresslevel=9)


def build_releases():
    DIST.mkdir(exist_ok=True)
    checks = []
    for edition, files in EDITIONS.items():
        folder = PREFIX + '-' + edition
        path = DIST / (folder + '.zip')
        with ZipFile(path, 'w') as z:
            for item in files + ['editions/' + edition + '.md']:
                name = 'README.md' if item.startswith('editions/') else item
                raw = (ROOT / item).read_bytes()
                if item.startswith('editions/'):
                    raw = raw.replace(b'](../', b'](')
                if item.endswith('.cmd'):
                    raw = raw.replace(b'\r\n', b'\n').replace(b'\n', b'\r\n')
                write_file(z, folder + '/' + name, raw)
        checks.append(sha256(path.read_bytes()).hexdigest() + '  ' + path.name)
        print(path.name, path.stat().st_size, 'bytes')
    (DIST / 'SHA256SUMS.txt').write_bytes(('\n'.join(checks) + '\n').encode('ascii'))


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--html-only', action='store_true')
    args = parser.parse_args()
    build_html()
    if not args.html_only:
        build_releases()
