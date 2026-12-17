import sys, subprocess, os, base64
from playwright.sync_api import sync_playwright
FPS = 30
mode = sys.argv[1]
here = os.path.dirname(os.path.abspath(__file__))
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_page(viewport={'width': 1280, 'height': 720})
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    pg.goto('file://' + os.path.join(here, os.environ.get('PAGE', 'page.html')))
    pg.wait_for_timeout(300)
    if mode == 'stills':
        for ts in sys.argv[2:]:
            pg.evaluate(f'render({ts})')
            pg.screenshot(path=os.path.join(here, os.environ.get('STILLS', 'stills'), f't{float(ts):05.1f}.jpg'), type='jpeg', quality=90)
    else:  # scene start end out
        a, e, out = float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
        n = round((e - a) * FPS)
        tmp = out[:-4] + '.part.mp4'
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-',
                               '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', str(FPS), tmp], stdin=subprocess.PIPE)
        for i in range(n):
            t = a + i / FPS
            url = pg.evaluate(f"(render({t}), document.getElementById('c').toDataURL('image/jpeg', 0.92))")
            ff.stdin.write(base64.b64decode(url.split(',', 1)[1]))
        ff.stdin.close()
        if ff.wait() == 0:
            os.replace(tmp, out)
    if errs: print('ERRORS:', errs[:5])
    b.close()
