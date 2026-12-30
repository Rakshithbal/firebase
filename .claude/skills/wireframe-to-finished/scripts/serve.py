"""Local page server for this film (127.0.0.1 only). /_three/ is served from the kit folder in film.config.json."""
import http.server, json, os
R = os.path.dirname(os.path.abspath(__file__)); C = json.load(open(os.path.join(R, 'film.config.json')))
class S(http.server.ThreadingHTTPServer): request_queue_size = 128; allow_reuse_address = False  # Windows would let two films share a port and mix them up
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=R, **k)
    def translate_path(s, p):
        if p.startswith('/_three/'):
            s.directory = os.path.join(C['kit'], 'three'); r = super().translate_path(p[7:]); s.directory = R; return r
        return super().translate_path(p)
    def log_message(s, *a): pass
print('http://127.0.0.1:%d/film.html' % C['port'], flush=True); S(('127.0.0.1', C['port']), H).serve_forever()
