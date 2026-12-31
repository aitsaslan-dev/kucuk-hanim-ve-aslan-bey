import sys, subprocess, base64, os, json
from playwright.sync_api import sync_playwright
K='/home/claude/film/ozel/'; PC=os.environ.get('PACE','1')
with sync_playwright() as p:
    b=p.chromium.launch(); s=b.new_page(viewport={'width':1280,'height':720}); er=[]; s.on('pageerror',lambda e:er.append(str(e)[:300])); s.add_init_script(f'window.PACE={PC}'); s.goto('file://'+K+'ozel.html'); s.wait_for_timeout(500)
    def al(t,q): return base64.b64decode(s.evaluate(f"(render({t}),document.getElementById('c').toDataURL('image/jpeg',{q}))").split(',',1)[1])
    if sys.argv[1]=='tara': print(s.evaluate('()=>{const h=[];for(let t=0;t<T;t+=.35){try{render(t)}catch(e){h.push(t.toFixed(1)+":"+e.message)}}return h.slice(0,8)}'))
    elif sys.argv[1]=='denet': print(s.evaluate('denetle()'))
    elif sys.argv[1]=='bilgi':
        d=json.loads(s.evaluate('info()')) if not er else None
        if d: json.dump(d,open(K+'info.json','w'),ensure_ascii=False); print('toplam',round(d['total'],1),'replik',d['n']); print(' | '.join('%s %.0f-%.0f'%(x['n'],x['a'],x['b']) for x in d['SC']))
    elif sys.argv[1]=='t':
        os.makedirs(K+'k',exist_ok=True)
        for t in sys.argv[2:]: open(K+'k/%07.2f.jpg'%float(t),'wb').write(al(t,.88))
    else:
        a,e,o=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]; g=K+o+'_gecici.mp4'
        f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709','-c:v','libx264','-crf','25','-preset','veryfast','-pix_fmt','yuv420p','-g','90','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',g],stdin=subprocess.PIPE)
        for i in range(a,e):
            f.stdin.write(al(i/30,.92))
            if i%3000==0: print(o,i,flush=True)
        f.stdin.close(); assert f.wait()==0; os.rename(g,K+o+'.mp4')
    print('hata:',er[:4]); b.close()
