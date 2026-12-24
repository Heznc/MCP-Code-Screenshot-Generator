"""Local-only companion for Python-Demo.html. MIT license. Run only trusted code."""
import codecs
import json
import os
from pathlib import Path
import queue
import re
import secrets
import subprocess
import sys
import tempfile
import threading
import time
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HTML = Path(__file__).with_name("Python-Demo.html").read_bytes()
TOKEN = secrets.token_urlsafe(32)
LOCK = threading.Lock()
events_out = queue.SimpleQueue()
current = None
active = None
last_seen = time.monotonic()
LIMIT = 256 * 1024
TIMEOUT = 120
AI_MODE = False

def child_env():
    keep={'SYSTEMROOT','WINDIR','TEMP','TMP','PATH','PATHEXT','COMSPEC','LANG','LC_ALL'}
    env={k:v for k,v in os.environ.items() if k.upper() in keep}
    env.update(PYTHONIOENCODING='utf-8')
    if AI_MODE:
        env['PYTHONNOUSERSITE']='1'
    return env


def stop(job):
    if job and job.poll() is None:
        job.kill()


def read_output(pipe, events):
    try:
        while True:
            chunk = pipe.read1(8192)
            if not chunk:
                break
            events.put(chunk)
    finally:
        events.put(None)


def valid_name(s):
    return (isinstance(s, str) and len(s) <= 75
            and re.fullmatch(r'[^<>:"/\\|?*\x00-\x1f]+\.py', s, re.I)
            and not re.match(r'^(con|prn|aux|nul|com[1-9]|lpt[1-9])\.',s,re.I) and not s.startswith(('-', ' ')))


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def headers_for(self, code, kind):
        self.send_response(code)
        self.send_header('Content-Type', kind + '; charset=utf-8')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Frame-Options', 'DENY')
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Referrer-Policy', 'no-referrer')
        self.send_header('Content-Security-Policy', "default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
        self.end_headers()

    def respond(self, code, msg=''):
        self.headers_for(code, 'text/plain')
        self.wfile.write(msg.encode())

    def do_GET(self):
        if self.headers.get('Host') != self.server.host or self.path != '/':
            return self.respond(404)
        self.headers_for(200, 'text/html')
        self.wfile.write(HTML)

    def do_POST(self):
        global last_seen
        if (self.headers.get('Host') != self.server.host
                or self.headers.get('Origin') != 'http://' + self.server.host
                or self.headers.get('X-Local-Key') != TOKEN
                or self.headers.get('Content-Type') != 'application/json'):
            return self.respond(403, '请通过启动器重新打开页面。')
        last_seen = time.monotonic()
        try:
            n = int(self.headers['Content-Length'])
            max_mb=48 if AI_MODE and self.path=='/ai-reply' else 2
            if not 0 < n <= max_mb * 1024 * 1024:
                return self.respond(413, '项目过大，请缩小到 2 MB 以内。')
            body = json.loads(self.rfile.read(n))
            if not isinstance(body, dict):
                raise ValueError
        except (ValueError, TypeError):
            return self.respond(400)
        if AI_MODE and self.path in ('/ai-next','/ai-reply'):
            return self.server.bridge(self,body)
        if self.path == '/hello':
            return self.respond(200, sys.version.split()[0])
        if self.path == '/run':
            return self.run_file(body)
        if self.path == '/poll' and current and body.get('id') == current:
            items = []
            for _ in range(128):
                try:
                    items.append(events_out.get_nowait())
                except queue.Empty:
                    break
            return self.respond(200, json.dumps(items, ensure_ascii=False))
        job = active
        if not job or job.poll() is not None or body.get('id') != job.pid:
            return self.respond(409, '程序已经结束。')
        if self.path == '/stop':
            stop(job)
            return self.respond(200)
        if self.path == '/input':
            line = body.get('text')
            if not isinstance(line, str) or len(line) > 4096:
                return self.respond(400, '每次最多输入 4096 个字符。')
            try:
                job.stdin.write((line + '\n').encode())
                job.stdin.flush()
            except (OSError, ValueError):
                return self.respond(409, '输入已经关闭。')
            return self.respond(200)
        self.respond(404)

    def event(self, **fields):
        events_out.put(fields)

    def run_file(self, body):
        global active
        name, files = body.get('name'), body.get('files')
        if not (valid_name(name) and isinstance(files, dict) and name in files
                and len(files) <= 100 and all(valid_name(k) and isinstance(v, str) for k, v in files.items())):
            return self.respond(400, '请检查 Python 文件名和项目文件数（上限 100）。')
        if not LOCK.acquire(False):
            return self.respond(409, '已有程序运行，请先停止。')
        global current, events_out
        current = secrets.token_hex(12)
        events_out = queue.SimpleQueue()
        threading.Thread(target=self.execute, args=(name, files), daemon=True).start()
        self.respond(200, current)

    def execute(self, name, files):
        global active
        try:
            with tempfile.TemporaryDirectory(prefix='PyDemo-') as tmp:
                for filename, src in files.items():
                    with (Path(tmp) / filename).open('xb') as f:
                        f.write(src.encode())
                cmd = [sys.executable, '-X', 'utf8', '-u', name]
                with subprocess.Popen(cmd, cwd=tmp, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                                      stderr=subprocess.STDOUT, env=child_env(),
                                      creationflags=getattr(subprocess, 'CREATE_NO_WINDOW', 0)) as job:
                    active = job
                    try:
                        self.event(id=job.pid, cmd=subprocess.list2cmdline(cmd))
                        events = queue.SimpleQueue()
                        threading.Thread(target=read_output, args=(job.stdout, events), daemon=True).start()
                        decoder = codecs.getincrementaldecoder('utf-8')('replace')
                        deadline, total, reason = time.monotonic() + TIMEOUT, 0, ''
                        while True:
                            if time.monotonic() > deadline:
                                reason = '已达到 120 秒运行上限'
                                break
                            try:
                                chunk = events.get(timeout=0.2)
                            except queue.Empty:
                                if job.poll() is not None:
                                    break
                                continue
                            if chunk is None:
                                break
                            total += len(chunk)
                            if total > LIMIT:
                                reason = '输出超过 256 KB，已停止'
                                break
                            self.event(text=decoder.decode(chunk))
                        if reason:
                            stop(job)
                        try:
                            job.wait(timeout=max(0.1, deadline - time.monotonic()))
                        except subprocess.TimeoutExpired:
                            reason = '已达到 120 秒运行上限'
                            stop(job)
                            job.wait()
                        self.event(text=decoder.decode(b'', final=True), code=job.returncode, note=reason)
                    finally:
                        stop(job)
                        active = None
        except Exception as exc:
            self.event(error=str(exc))
        finally:
            LOCK.release()


def make_server(port=48756):
    server = ThreadingHTTPServer(('127.0.0.1', port), Handler)
    server.host = '127.0.0.1:' + str(server.server_port)
    server.timeout = 1
    return server


if __name__ == '__main__':
    try:
        server = make_server()
    except OSError:
        server = make_server(0)
    with server:
        url = 'http://' + server.host + '/#' + TOKEN
        print('PyDesk Snap | 本地 Python', sys.version.split()[0], '已启动。请保留此窗口，仅运行可信代码。')
        print('若浏览器没有自动打开，请在本机打开以下地址，不要分享该地址。')
        print(url, flush=True)
        webbrowser.open(url)
        try:
            while active or time.monotonic() - last_seen < 180:
                server.handle_request()
        except KeyboardInterrupt:
            pass
        finally:
            stop(active)
            LOCK.acquire(timeout=2)
