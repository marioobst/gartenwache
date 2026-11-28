"""Local static preview with Workers-style clean HTML routes and _headers."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlsplit
import os

ROOT = Path(__file__).resolve().parent.parent / 'dist'
HEADERS = []
for line in (ROOT / '_headers').read_text().splitlines():
    if line.startswith('  ') and ':' in line:
        key, value = line.strip().split(':', 1)
        HEADERS.append((key, value.strip()))

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def translate_path(self, path):
        if path == '/gartenwache' or path.startswith('/gartenwache/') or path.startswith('/gartenwache?'):
            path = path[len('/gartenwache'):] or '/'
        translated = super().translate_path(path)
        if not Path(urlsplit(path).path).suffix and Path(translated + '.html').is_file():
            return translated + '.html'
        return translated

    def end_headers(self):
        for key, value in HEADERS:
            self.send_header(key, value)
        super().end_headers()

if __name__ == '__main__':
    server = ThreadingHTTPServer(('127.0.0.1', 8791), Handler)
    print('Gartenwache preview: http://127.0.0.1:8791', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        server.server_close()
