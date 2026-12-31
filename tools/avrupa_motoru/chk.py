import sys,json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); pg=b.new_page(viewport={'width':1280,'height':720})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+__import__('os').path.abspath('film.html')+''); pg.wait_for_timeout(300)
    d=json.loads(pg.evaluate('info()')); print('TOTAL',round(d['total'],1)); json.dump(d,open('info.json','w'))
    for s in d['SC']: print(s['n'],round(s['a'],1),round(s['b'],1),end=' | ')
    print()
    import os; os.makedirs('stills',exist_ok=True)
    for ts in sys.argv[1:]:
        pg.evaluate(f'render({ts})'); pg.screenshot(path=f'stills/t{float(ts):06.1f}.jpg',type='jpeg',quality=85)
    print(errs[:3]); b.close()
