"""Makes docs/cards: one picture and one small page per postcard, so a WhatsApp link shows the postcard as its preview.
Run it again after changing a stop or the postcard design:  python3 tools/make_cards.py FOLDER_WITH_FIGTREE_WOFF2"""
import base64,functools,html,http.server,io,os,shutil,sys,threading
from PIL import Image
from playwright.sync_api import sync_playwright
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','docs');OUT=os.path.join(ROOT,'cards');BASE='https://aoc238.github.io/Walker/cards/'
shutil.rmtree(OUT,ignore_errors=True);os.makedirs(OUT)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=ROOT));threading.Thread(target=srv.serve_forever,daemon=True).start()
b64=lambda f:base64.b64encode(open(os.path.join(sys.argv[1],f),'rb').read()).decode()
R={'latin':'U+0000-00FF,U+2000-206F','latin-ext':'U+0100-02BA,U+1E00-1E9F'}
css=''.join('@font-face{font-family:Figtree;font-weight:%d;src:url(data:font/woff2;base64,%s);unicode-range:%s}'%(w,b64(f'figtree-{k}-{w}-normal.woff2'),r) for k,r in R.items() for w in(400,500,600,800))
JS="""async()=>{for(const w of[400,500,600,800])await document.fonts.load(w+' 40px Figtree','Añő');const {SP,M,postcard,together,slug,km}=window.WALKER();await together();const out=[];
for(const s of SP.filter(s=>s.p)){const b=new Uint8Array(await(await postcard(s)).arrayBuffer());let t='';for(const x of b)t+=String.fromCharCode(x);out.push([slug(s),s.t,(s.km<.1?'At the start of ':(M.real?Math.round(s.km*M.real).toLocaleString('en-IE')+' km':km(s.km))+' along ')+'the '+M.name.replace(/^The /,''),btoa(t)])}return out}"""
seen=set()
with sync_playwright() as p:
    g=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome')).new_context(service_workers='block',locale='en-IE').new_page()
    g.route('**/fonts.g*/**',lambda r:r.abort())
    app=open(os.path.join(ROOT,'app.js')).read().rstrip();assert app.endswith('}')  # reach the drawing code, which is private to app.js
    g.route('**/app.js*',lambda r:r.fulfill(content_type='text/javascript',body=app[:-1]+';window.WALKER=()=>({SP,M,postcard,together,slug,km})}'))
    for w in 'fwlob':
        g.goto(f'http://127.0.0.1:{srv.server_port}/');g.add_style_tag(content=css);g.wait_for_timeout(800);g.click(f'button[data-w={w}]');g.wait_for_timeout(800)
        for n,t,sub,d in g.evaluate(JS):
            assert n not in seen,n
            seen.add(n);Image.open(io.BytesIO(base64.b64decode(d))).save(f'{OUT}/{n}.jpg',quality=80,optimize=True,progressive=True);t,sub=html.escape(t),html.escape(sub)
            open(f'{OUT}/{n}.html','w').write(f'''<!DOCTYPE html>
<html lang="en" prefix="og: https://ogp.me/ns#"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Greetings from {t}</title><meta name="description" content="{sub}"><meta name="robots" content="noindex">
<meta property="og:type" content="website"><meta property="og:title" content="Greetings from {t}"><meta property="og:description" content="{sub}"><meta property="og:url" content="{BASE}{n}.html">
<meta property="og:image" content="{BASE}{n}.jpg"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="860"><meta property="og:image:alt" content="Postcard from {t}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../icons/favicon.ico">
<style>body{{margin:0;min-height:100svh;display:grid;place-items:center;background:#acd4e2}}img{{display:block;width:min(94vw,1000px,125svh);height:auto;border-radius:6px;box-shadow:0 6px 30px #0005}}</style></head>
<body><img src="{n}.jpg" width="1200" height="860" alt="Postcard from {t}. {sub}."></body></html>
''')
print(len(seen),'postcards, largest',max(os.path.getsize(f'{OUT}/{n}.jpg') for n in seen)//1024,'KB, total',sum(os.path.getsize(f'{OUT}/{n}.jpg') for n in seen)//1024,'KB')
