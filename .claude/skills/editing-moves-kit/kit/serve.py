"""Local page server (127.0.0.1 only). /_three/ comes from the kit folder named in kit.json."""
import http.server, json, os
R = os.path.dirname(os.path.abspath(__file__)); C = json.load(open(os.path.join(R, 'kit.json')))
class S(http.server.ThreadingHTTPServer): request_queue_size = 128
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=R, **k)
    def translate_path(s, p):
        if p.startswith('/_three/'):
            s.directory = os.path.join(C['kit'], 'three'); r = super().translate_path(p[7:]); s.directory = R; return r
        return super().translate_path(p)
    def end_headers(s): s.send_header('Cache-Control', 'no-store'); super().end_headers()
    def log_message(s, *a): pass
S(('127.0.0.1', C['port']), H).serve_forever()
