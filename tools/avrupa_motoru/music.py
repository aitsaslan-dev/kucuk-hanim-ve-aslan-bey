import numpy as np, wave, json, subprocess
d=json.load(open('info.json')); SR=44100; END=d['total']+0.5; N=int(SR*END); out=np.zeros(N); rng=np.random.default_rng(3)
mt=lambda m:440*2**((m-69)/12)
def add(t0,sig,g=1.0):
    i=int(t0*SR)
    if i<0 or i>=N: return
    j=min(N,i+len(sig)); out[i:j]+=sig[:j-i]*g
def pluck(f,dur,dec=0.2):
    n=int(dur*SR); t=np.arange(n)/SR
    return (np.sin(2*np.pi*f*t)+0.55*np.sin(4*np.pi*f*t)+0.28*np.sin(6*np.pi*f*t)+0.1*np.sin(8*np.pi*f*t))*np.minimum(t/0.002,1)*np.exp(-t/dec)
def pad(f,dur,g=1.0):
    n=int(dur*SR); t=np.arange(n)/SR; env=np.minimum(t/0.8,1)*np.minimum((dur-t)/0.8,1)
    return (np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*1.005*t)+0.3*np.sin(2*np.pi*f*2*t))*env*(0.8+0.2*np.sin(2*np.pi*0.3*t))*g
sc=[57,59,60,62,64,65,68,69]  # A harmonik minör (tarantella)
def mel(i): return mt(sc[i%8]+ (12 if i%8<7 else 0)-12)
patA=[0,2,3,2,1,0,None,2]; patB=[3,4,5,4,3,2,1,2]
def greek(a,b,bpm,gain=0.3,sparse=False):
    t=a+0.1; i=0
    while t<b-0.5:
        st=60/bpm/2
        pat=patA if (i//8)%2==0 else patB
        k=i%8
        if pat[k] is not None and not (sparse and k%2): add(t,pluck(mel(pat[k]),0.35,0.2),gain)
        if k%4==0: add(t,pluck(mt([45,52][(i//8)%2]),0.5,0.32),gain*0.7)
        t+=st; i+=1
for s in d['SC']:
    a,b,m=s['a'],s['b'],s['m']
    if m=='card':
        for k,n in enumerate([62,66,69,74]): add(a+0.2+k*0.35,pluck(mt(n),1.4,0.7),0.35)
        add(a+0.2,pad(mt(50),b-a-0.2,0.12))
    elif m in('greek','ital'): greek(a,b,104,0.3)
    elif m=='span':
        # Endülüs kadansı (Am-G-F-E), frig dizisi gitar arpejleri + ritim vuruşları
        chords=[[57,60,64],[55,59,62],[53,57,60],[52,56,59]]; bpm=118; st=60/bpm/2; t=a+0.1; i=0
        mel_n=[64,65,64,62,60,59,60,64]
        while t<b-0.4:
            bar=(i//8)%4; k=i%8; ch=chords[bar]
            add(t,pluck(mt(ch[[0,1,2,1,0,1,2,1][k]]-12+12),0.35,0.22),0.30)
            if k==0: add(t,pluck(mt(ch[0]-24),0.6,0.4),0.35)
            if k in(2,5,7): add(t,pluck(mt(mel_n[(i//2)%8]+12),0.4,0.2),0.17)
            if k%4==3:
                n=int(0.08*SR); tt=np.arange(n)/SR; add(t,rng.normal(0,1,n)*np.exp(-tt*60)*0.25,0.6)
            t+=st; i+=1
    elif m=='french':
        # valse musette 3/4: bas-akor-akor + akordeon melodisi (Re minör / La7)
        chords=[[62,65,69],[61,64,67],[62,65,69],[67,70,74],[65,69,72],[61,64,67],[62,65,69],[62,65,69]]
        roots=[38,45,38,43,41,45,38,38]
        melo=[69,70,69,67,65,67,69,65, 64,65,64,62,61,62,64,61, 69,72,70,69,67,65,67,69, 70,69,67,65,64,62,62,62]
        bpm=168; st=60/bpm; t=a+0.1; i=0
        while t<b-0.4:
            bar=(i//3)%8; k=i%3; ch=chords[bar]
            if k==0: add(t,pluck(mt(roots[bar]),0.45,0.3),0.40)
            else:
                for n in ch: add(t,pluck(mt(n),0.22,0.12),0.10)
            if i%3==0 or i%3==2: add(t,pluck(mt(melo[(i//3*2+(i%3)//2)%len(melo)]+12),0.34,0.22),0.22)
            t+=st; i+=1
    elif m=='brit':
        # 6/8 jig: D-G-A-D, pluck melodi + bas
        chords=[[62,66,69],[67,71,74],[64,69,73],[62,66,69]]; roots=[38,43,45,38]
        melo=[74,76,78,76,74,73, 71,73,74,71,69,71, 73,74,76,73,69,73, 74,78,76,74,73,74]
        st=0.2; t=a+0.1; i=0
        while t<b-0.4:
            k=i%6; bar=(i//6)%4; ch=chords[bar]
            if k in(0,3): add(t,pluck(mt(roots[bar]),0.4,0.28),0.38 if k==0 else 0.26)
            if k in(1,2,4,5): add(t,pluck(mt(ch[(k%3)]),0.2,0.12),0.09)
            if k in(0,2,3,5) or i%12==1: add(t,pluck(mt(melo[(i//1)%len(melo)]),0.3,0.18),0.2)
            if k==3:
                n=int(0.05*SR); tt=np.arange(n)/SR; add(t,rng.normal(0,1,n)*np.exp(-tt*80)*0.2,0.5)
            t+=st; i+=1
    elif m=='german':
        # oompah polka 2/4: bas-akor-bas-akor, C - G7 - C - F - C - G7 - C
        chords=[[60,64,67],[59,62,67],[60,64,67],[60,65,69],[60,64,67],[59,62,65],[60,64,67],[60,64,67]]
        roots=[36,43,36,41,36,43,36,36]
        melo=[72,76,79,76,72,76,79,84, 83,79,74,71,74,79,83,79, 72,76,79,76,77,81,84,81, 79,77,76,74,72,72,72,72]
        bpm=128; st=60/bpm/2; t=a+0.1; i=0
        while t<b-0.4:
            bar=(i//4)%8; k=i%4; ch=chords[bar]
            if k in(0,2): add(t,pluck(mt(roots[bar]+(0 if k==0 else 7)),0.3,0.2),0.34)
            else:
                for n in ch: add(t,pluck(mt(n),0.16,0.1),0.11)
            add(t,pluck(mt(melo[(i//1)%len(melo)]),0.22,0.14),0.17)
            t+=st; i+=1
    elif m=='dutch':
        # carillon/draaiorgel 4/4: G - C - D - G, çan benzeri melodi + oompah bas
        chords=[[67,71,74],[72,76,79],[62,66,69],[67,71,74],[64,67,71],[69,72,76],[62,66,69],[67,71,74]]
        roots=[43,36,38,43,40,45,38,43]
        melo=[79,83,86,83,79,83,86,91, 84,83,81,79,81,84,88,84, 83,86,90,86,83,81,79,81, 79,78,79,83,86,83,79,79]
        bpm=124; st=60/bpm/2; t=a+0.1; i=0
        while t<b-0.4:
            bar=(i//4)%8; k=i%4; ch=chords[bar]
            if k in(0,2): add(t,pluck(mt(roots[bar]+(0 if k==0 else 7)),0.3,0.22),0.34)
            else:
                for n in ch: add(t,pluck(mt(n),0.16,0.1),0.10)
            if k in(0,1,2,3) and (i%2==0 or i%8==5): add(t,pluck(mt(melo[i%len(melo)]),0.5,0.32)+0.35*pluck(mt(melo[i%len(melo)]+12),0.5,0.2),0.15)
            t+=st; i+=1
    elif m=='czech':
        # Bohem polkası 2/4: Re minör - La7 - Re minör - Sol minör
        chords=[[62,65,69],[61,64,67],[62,65,69],[62,65,69],[58,62,67],[61,64,67],[62,65,69],[62,65,69]]
        roots=[38,45,38,38,43,45,38,38]
        melo=[74,77,76,74,72,70,69,70, 72,73,76,73,72,69,67,69, 74,77,81,77,76,74,72,73, 74,72,70,69,67,69,74,74]
        bpm=130; st=60/bpm/2; t=a+0.1; i=0
        while t<b-0.4:
            bar=(i//4)%8; k=i%4; ch=chords[bar]
            if k in(0,2): add(t,pluck(mt(roots[bar]+(0 if k==0 else 7)),0.3,0.2),0.34)
            else:
                for n in ch: add(t,pluck(mt(n),0.16,0.1),0.11)
            add(t,pluck(mt(melo[i%len(melo)]),0.24,0.15),0.18)
            t+=st; i+=1
    elif m=='austria':
        # Viyana valsi 3/4: D - A7 - D - G - A7 - D (bas-akor-akor + keman benzeri melodi)
        chords=[[62,66,69],[61,64,67],[62,66,69],[59,62,67],[61,64,67],[62,66,69],[67,71,74],[62,66,69]]
        roots=[38,45,38,43,45,38,43,38]
        melo=[81,79,78,74,76,78, 79,78,76,73,74,76, 78,76,74,71,74,78, 81,79,78,76,74,74]
        bpm=172; st=60/bpm; t=a+0.1; i=0
        while t<b-0.4:
            bar=(i//3)%8; k=i%3; ch=chords[bar]
            if k==0: add(t,pluck(mt(roots[bar]),0.5,0.32),0.40)
            else:
                for n in ch: add(t,pluck(mt(n),0.22,0.12),0.10)
            add(t,pluck(mt(melo[i%len(melo)]),0.3,0.2),0.20)
            t+=st; i+=1
    elif m=='stille':
        # Sessiz Gece (6/8, G majör) yumuşak çan sesi + pad
        add(a,pad(mt(55),b-a,0.10)); add(a,pad(mt(62),b-a,0.07))
        nt=[(67,3),(69,1),(67,2),(64,6),(67,3),(69,1),(67,2),(64,6),(74,6),(74,3),(71,3),(72,6),(72,3),(67,3),(69,6),(69,3),(72,2),(71,1),(69,2),(67,2),(69,1),(67,2),(64,6)]
        e=0.38; t=a+0.3; j=0
        while t<b-1.2:
            n,dd=nt[j%len(nt)]; add(t,pluck(mt(n),dd*e*1.2,0.5)+0.3*pluck(mt(n+12),dd*e*1.2,0.3),0.22)
            if j%4==0: add(t,pluck(mt(43),1.0,0.6),0.18)
            t+=dd*e; j+=1
    elif m=='swiss':
        # Ländler 3/4: G - D7 - G - C - D7 - G (oom-pah-pah + yodel benzeri melodi)
        chords=[[59,62,67],[60,63,66],[59,62,67],[60,64,67],[60,63,66],[59,62,67],[64,67,71],[59,62,67]]
        roots=[43,50,43,48,50,43,48,43]
        melo=[74,71,67,71,74,79, 78,74,72,69,72,78, 76,72,69,72,76,79, 74,71,67,71,74,74]
        bpm=156; st=60/bpm; t=a+0.1; i=0
        while t<b-0.4:
            bar=(i//3)%8; k=i%3; ch=chords[bar]
            if k==0: add(t,pluck(mt(roots[bar]),0.5,0.32),0.40)
            else:
                for n in ch: add(t,pluck(mt(n),0.2,0.11),0.10)
            add(t,pluck(mt(melo[i%len(melo)]),0.3,0.2),0.20)
            t+=st; i+=1
    elif m=='gondol':
        add(a,pad(mt(45),b-a,0.12)); add(a,pad(mt(52),b-a,0.08)); add(a,pad(mt(57),b-a,0.06))
        t=a+0.2; i=0
        while t<b-0.8:
            k=i%6; add(t,pluck(mt([57,60,64,60,64,69][k]),0.9,0.45),0.22)
            if k==0: add(t,pluck(mt(45),1.2,0.6),0.2)
            t+=0.5; i+=1
    elif m=='calm':
        add(a,pad(mt(50),b-a,0.10)); add(a,pad(mt(57),b-a,0.08))
        greek(a,b,66,0.2,True)
    elif m=='night':
        add(a,pad(mt(50),b-a,0.10)); add(a,pad(mt(54),b-a,0.07)); add(a,pad(mt(61),b-a,0.06))
        t=a+1
        while t<b-1:
            add(t,pluck(mt(sc[int(rng.integers(0,8))]+12),1.2,0.5),0.18); t+=1.6+rng.random()
    elif m=='dance':
        fx={'slow':1e9,'fast':1e9}; fx.update({n:t for n,t in d['FX'] if n in('slow','fast')})
        t=a+0.3; i=0; dur=b-a
        while t<b-0.6:
            if fx['slow']<=t<fx['fast']:
                add(t,pluck(mt(69),1.5,0.8),0.25); add(t,pad(mt(50),1.4,0.08)); t+=1.2; continue
            bpm=92+78*min(1,(t-a)/(dur-6)) if t<fx['slow'] else 150
            st=60/bpm/2; pat=patA if (i//8)%2==0 else patB; k=i%8
            if pat[k] is not None: add(t,pluck(mel(pat[k]),0.3,0.16),0.32)
            if k%2==0: add(t,pluck(mt(45 if (i//8)%2==0 else 52),0.3,0.2),0.24)
            t+=st; i+=1
# efektler
def noise(n): return rng.normal(0,1,n)
def whoosh(dur,up=True):
    n=int(dur*SR); t=np.arange(n)/SR; f=300+(2200*(t/dur)**2 if up else 2500-2200*(t/dur)); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/dur)
for name,t0 in d['FX']:
    if name=='tik': add(t0,pluck(2200,0.08,0.02),0.5)
    elif name=='cig':
        n=int(0.5*SR); t=np.arange(n)/SR; add(t0,np.sin(2*np.pi*(1200+900*t)*t)*np.exp(-t*5),0.4)
    elif name=='sprey':
        for k in range(3): n=int(0.7*SR); t=np.arange(n)/SR; add(t0+k*2.6,noise(n)*np.exp(-t*4)*0.18*(np.sin(2*np.pi*3000*t)*0.5+0.5),0.8)
    elif name=='pirt':
        n=int(0.35*SR); t=np.arange(n)/SR; add(t0,np.sin(2*np.pi*(260-420*t)*t)*np.exp(-t*7),0.55)
    elif name=='sak':
        n=int(0.3*SR); t=np.arange(n)/SR; add(t0,(np.sin(2*np.pi*(120-200*t)*t)*np.exp(-t*14)+noise(n)*0.3*np.exp(-t*30)),0.8)
    elif name in('engine','vroom'):
        n=int(1.6*SR); t=np.arange(n)/SR; f=60+140*t; add(t0,np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*0.4*np.minimum(1,t*6)*np.exp(-t*0.8),0.5)
    elif name=='boom':
        n=int(0.9*SR); t=np.arange(n)/SR; add(t0,(np.sin(2*np.pi*(90-70*t)*t)*np.exp(-t*5)+noise(n)*0.4*np.exp(-t*9)),0.9)
    elif name=='rise':
        add(t0,whoosh(1.6,True),0.4)
    elif name=='slap':
        n=int(0.25*SR); t=np.arange(n)/SR; add(t0,(noise(n)*np.exp(-t*30)+np.sin(2*np.pi*300*t)*np.exp(-t*25)),0.9)
    elif name=='tring':
        for k in range(2): add(t0+k*0.11,pluck(3520,0.3,0.12)+0.5*pluck(5274,0.3,0.1),0.5)
    elif name=='bell':
        n=int(1.4*SR); tt=np.arange(n)/SR; add(t0,(np.sin(2*np.pi*880*tt)+0.6*np.sin(2*np.pi*1320*tt)+0.4*np.sin(2*np.pi*2210*tt))*np.exp(-tt*3.2),0.4)
    elif name=='tok':
        n=int(0.12*SR); tt=np.arange(n)/SR; add(t0,np.sin(2*np.pi*(520-1400*tt)*tt)*np.exp(-tt*38)+noise(n)*0.15*np.exp(-tt*60),0.9)
    elif name=='coin': add(t0,pluck(3100,0.25,0.07),0.5); add(t0+0.07,pluck(4200,0.3,0.09),0.4)
    elif name=='splash':
        n=int(0.8*SR); t=np.arange(n)/SR; add(t0,noise(n)*np.exp(-t*5)*np.sin(np.pi*np.minimum(1,t*8)),0.5)
    elif name=='rumble':
        n=int(1.6*SR); t=np.arange(n)/SR; add(t0,(noise(n)*0.5+np.sin(2*np.pi*40*t))*np.sin(np.pi*t/1.6),0.7)
    elif name=='whoosh': add(t0,whoosh(0.5),0.35)
    elif name=='slow': add(t0,whoosh(0.9,False),0.3)
    elif name=='fast': add(t0,whoosh(0.6,True),0.3)
    elif name=='plate':
        n=int(0.5*SR); t=np.arange(n)/SR; add(t0,(noise(n)*np.exp(-t*12)*0.5+np.sin(2*np.pi*3200*t)*np.exp(-t*20)*0.4),0.7)
    elif name in('sparkle','huni'):
        for k,nn in enumerate([81,84,88,93]): add(t0+k*0.12,pluck(mt(nn),0.8,0.35),0.25)
env=np.ones(N); fo=int(2*SR); env[-fo:]=np.linspace(1,0,fo); out*=env
out=out/np.max(np.abs(out))*0.6
w=wave.open('music.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close(); print('ok',END)
