"""20 dk ozgun muzik + efekt; info.json'daki sahne ve FX zamanlarina gore"""
import numpy as np, json, wave
from functools import lru_cache
d=json.load(open('info.json')); SR=44100; END=d['total']; N=int(SR*END)+SR*3; L=np.zeros(N,np.float32); R=np.zeros(N,np.float32); FL=np.zeros(N,np.float32); FR=np.zeros(N,np.float32); g=np.random.default_rng(31)
def koy(x,t,v=1,p=0,fx=0):
    i=int(t*SR); 
    if i<0 or i>=N: return
    x=x[:N-i]; A,B=(FL,FR) if fx else (L,R); A[i:i+len(x)]+=(x*v*np.sqrt((1-p)/2)*1.2).astype(np.float32); B[i:i+len(x)]+=(x*v*np.sqrt((1+p)/2)*1.2).astype(np.float32)
T=lambda s:np.arange(int(s*SR))/SR
f=lambda m:440*2**((m-69)/12)
@lru_cache(None)
def cel(m,s=1.2): t=T(s); h=f(m); return (np.sin(2*np.pi*h*t)*np.exp(-3.4*t)+.4*np.sin(6*np.pi*h*t)*np.exp(-7*t)+.15*np.sin(2*np.pi*h*5.4*t)*np.exp(-14*t))*np.minimum(1,t/.002)
@lru_cache(None)
def piz(m,s=.5):
    n=int(SR/f(m)); r=np.random.default_rng(m); b=r.uniform(-1,1,n); y=np.empty(int(s*SR))
    for i in range(0,len(y),n): b=.5*(b+np.roll(b,1))*.995; y[i:i+n]=b[:len(y[i:i+n])]
    return y*np.exp(-4.5*T(s)[:len(y)])
@lru_cache(None)
def klar(m,s=.4): t=T(s); h=f(m); v=1+.004*np.sin(2*np.pi*5.2*t); return sum(np.sin(2*np.pi*h*k*t*v)/k**1.7 for k in (1,3,5,7))*np.minimum(1,t/.02)*np.minimum(1,(s-t)/.05)
@lru_cache(None)
def tuba(m,s=.35): t=T(s); h=f(m); return sum(np.sin(2*np.pi*h*k*t)/k**1.4 for k in (1,2,3,4))*np.minimum(1,t/.015)*np.exp(-4*t)
@lru_cache(None)
def pad(m,s): t=T(s); h=f(m); return (np.sin(2*np.pi*h*t)+.5*np.sin(2*np.pi*h*1.004*t)+.25*np.sin(4*np.pi*h*t))*np.minimum(1,t/.8)*np.minimum(1,(s-t)/.8)
@lru_cache(None)
def zil(): t=T(.08); return sum(np.sin(2*np.pi*q*t+i) for i,q in enumerate((5230,6480,7710,8930)))*np.exp(-45*t)*.25
@lru_cache(None)
def fir(): t=T(.09); return np.random.default_rng(1).normal(size=len(t))*np.exp(-55*t)*.5
def gur(s,a,b,dc):
    n=int(s*SR); F=np.fft.rfft(g.normal(size=n)); q=np.fft.rfftfreq(n,1/SR); F*=np.exp(-(np.log(np.maximum(q,1)/np.sqrt(a*b))/np.log(b/a)*2)**2); y=np.fft.irfft(F,n); return y/abs(y).max()*np.exp(-dc*T(s)[:n])
# (bpm, akorlar[kok,uclu], gam, tarz)
MJ=[0,2,4,5,7,9,11]; MN=[0,2,3,5,7,8,11]
MO={'haber':(132,[(0,'M'),(9,'m'),(5,'M'),(7,'M')],60,MJ,'haber'),'kart':(96,[(0,'M'),(5,'M'),(7,'M'),(0,'M')],65,MJ,'kutu'),'merak':(104,[(0,'M'),(4,'m'),(5,'M'),(7,'M')],62,MJ,'sinsi'),'neseli':(126,[(0,'M'),(5,'M'),(0,'M'),(7,'M'),(9,'m'),(5,'M'),(7,'M'),(0,'M')],65,MJ,'panayir'),'gerilim':(100,[(0,'m'),(0,'m'),(5,'m'),(7,'M')],57,MN,'sinsi'),'sakin':(80,[(0,'M'),(5,'M'),(9,'m'),(7,'M')],60,MJ,'kutu'),'gorkem':(88,[(0,'m'),(8,'M'),(5,'m'),(7,'M')],55,MN,'gorkem'),'kaos':(148,[(0,'m'),(5,'m'),(0,'m'),(7,'M')],57,MN,'panayir'),'ninni':(66,[(0,'M'),(9,'m'),(5,'M'),(7,'M')],65,MJ,'ninni'),'zafer':(138,[(0,'M'),(7,'M'),(9,'m'),(5,'M')],65,MJ,'panayir')}
def ucl(k,q): return [k,k+(4 if q=='M' else 3),k+7]
def cal(m,a,b,seed):
    bpm,ak,kok,gam,tz=MO[m]; r=np.random.default_rng(seed); st=60/bpm; t=a+.1; bar=0; motif=[r.integers(0,5,8) for _ in range(3)]; yon=[r.choice([0,1,1,2],8) for _ in range(3)]
    while t<b-.6:
        k,q=ak[bar%len(ak)]; A=ucl(kok+k,q); bol=(bar//8)%3; sus=(bar//8)%4==3   # her 32 vurusta ezgi dinlenir
        if tz in('panayir','sinsi','haber'):
            for i in range(4):
                z=t+i*st
                if z>=b-.4: break
                if tz=='sinsi':
                    if i%2==0: koy(piz(A[0]-24 if i==0 else A[2]-24),z,.40,-.25)
                    else: [koy(piz(x-12,.35),z,.13,.1) for x in A]
                    if i==3: koy(zil(),z+st/2,.05,.5)
                else:
                    koy(tuba((A[0] if i==0 else A[2] if i==2 else A[0])-24),z,.17 if i%2==0 else 0,-.2)
                    if i%2: [koy(piz(x-12 if x>66 else x,.3),z,.16,.15) for x in A]
                    koy(zil(),z,.05,.5); koy(zil(),z+st/2,.03,.5)
                    if i%2 and m!='haber': koy(fir(),z,.05,.1)
                if not sus:
                    for h in (0,1):
                        n=(bar%2)*4+i; w=yon[bol][(n*1+h)%8]
                        if w==0 and h: continue
                        nt=A[motif[bol][n%8]%3]+(12 if (motif[bol][n%8]+h)%4==3 else 0) if h==0 else kok+gam[(motif[bol][n%8]*2+i+h)%7]+(12 if i>1 else 0)
                        koy((klar if tz=='sinsi' and bol==1 else cel)(nt+(0 if tz=='sinsi' and bol==1 else 12),.28 if tz=='sinsi' and bol==1 else 1.0),z+h*st/2+(st*.08 if h else 0),.07 if tz=='sinsi' and bol==1 else .105,.25)
        elif tz in('kutu','ninni'):
            [koy(pad(x-12,st*4.2),t,.022,-.2) for x in A]
            for i in range(4 if tz=='kutu' else 4):
                z=t+i*st; koy(cel([A[0],A[1],A[2],A[1]][i]+(0 if i else 0),1.6),z,.085,-.15)
                if not sus and (i%2==0 or r.random()<.35): koy(cel(kok+gam[(motif[bol][(bar%2)*4+i]*2)%7]+12,2.0),z,.12,.25)
        else:
            [koy(pad(x-12,st*4.2),t,.045,-.2) for x in A]; koy(pad(A[0]-24,st*4.2),t,.09); koy(tuba(A[0]-24,.8),t,.22)
            for i in (0,2,3): koy(klar(A[(i+bar)%3]+12,st*.9),t+i*st,.05,.2)
        t+=4*st; bar+=1
for i,s in enumerate(d['SC']):
    a,b,m=s['a'],s['b'],s['m']
    if s['n']=='geri': # geri sayim fisiltida: muzik cok seyrek
        cal('ninni',a+16,b-3,i); continue
    if m=='kesit': continue
    cal(m,a,b,i)
# kesitin kendi muzigi (ozgun, onceki 15 sn'lik parca)
k9=[s for s in d['SC'] if s['n']=='kesit'][0]; w=wave.open('../ses.wav'); q=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768; n2=int(11.33*SR); ix=np.arange(n2)*48000/SR; i0=int(k9['a']*SR)
for c,X in enumerate((L,R)): y=np.interp(ix,np.arange(len(q)),q[:,c]); y[-3000:]*=np.linspace(1,0,3000); X[i0:i0+n2]+=(y*.42).astype(np.float32)
def DZ(sn,L_):
    y=np.zeros(int(sn*SR))
    for o,q in L_: i=int(o*SR); q=q[:max(0,len(y)-i)]; y[i:i+len(q)]+=q
    return y
def FXS(n):
    t=T
    if n=='tik': return cel(98,.15)*.35
    if n=='tok': x=t(.12); return np.sin(2*np.pi*(520-1400*x)*x)*np.exp(-38*x)*.8
    if n in('kapi',): return np.concatenate([cel(76,.45)[:int(.42*SR)],cel(72,1.2)])*.55
    if n=='ding': return cel(88,1.0)*.45
    if n=='tring': return DZ(.6,[(i*.09,cel(100+4*i,.4)*.4) for i in range(3)])
    if n=='coin': return DZ(.5,[(i*.07,cel(95+5*i,.35)*.4) for i in range(2)])
    if n=='sparkle': return DZ(1.4,[(i*.09,cel(84+m,.8)*.28) for i,m in enumerate((0,4,7,12,16))])
    if n=='msg': x=t(.13); return (np.sin(2*np.pi*(880+700*x*8)*x))*np.exp(-26*x)*.22
    if n=='haber': return DZ(1.6,[(i*.13,klar(m,.22)*.18) for i,m in enumerate((72,72,79,72,84))])
    if n=='seytan': x=t(1.6); return sum(np.tanh(2.2*np.sin(2*np.pi*f(m)*x))*a for m,a in ((29,.5),(36,.3),(42,.26)))*np.minimum(1,x/.03)*np.exp(-1.6*x)*.42
    if n=='boom': return gur(1.0,40,170,5)*.8
    if n=='gum': return gur(.5,50,300,9)*.95
    if n=='gok': y=gur(1.9,35,240,2.4)*.8; c=gur(.3,900,6000,16)*.45; y[:len(c)]+=c; return y
    if n=='sak' or n=='splat': y=gur(.4,60,260,12)*.7; c=gur(.3,300,2600,18)*.6; y[:len(c)]+=c; return y
    if n=='splat2': return gur(.22,250,2400,22)*.32
    if n=='pat': return gur(.12,300,1800,34)*.25
    if n=='whoosh': x=t(.4); return gur(.4,400,3000,0)*np.sin(np.pi*x/.4)**2*.4
    if n=='rise': x=t(1.1); return np.sin(2*np.pi*(280+520*x)*x)*np.sin(np.pi*x/1.1)*.14
    if n=='boing': x=t(.6); return np.sin(2*np.pi*(180+160*x)*x+5*np.sin(2*np.pi*13*x)*np.exp(-4*x))*np.exp(-5*x)*.5
    if n=='puf': x=t(.7); return gur(.7,200,1800,5)*np.minimum(1,x/.06)*.45
    if n=='hata': x=t(.42); return np.sign(np.sin(2*np.pi*165*x))*((x<.16)|((x>.22)&(x<.42)))*.12
    if n=='blip': x=t(.12); return np.sin(2*np.pi*1350*x)*np.exp(-45*x)*.25
    if n=='cig': x=t(.6); return np.sin(2*np.pi*(760+260*np.sin(2*np.pi*7*x)/14+300*x)*x)*np.sin(np.pi*x/.6)*.22
    if n in('horul','horul2'):
        def h(): x=t(1.0); return gur(1.0,90,420,0)*np.sin(np.pi*x)**1.5*(.55+.45*np.sign(np.sin(2*np.pi*27*x)))*.26
        x=t(.8); isl=np.sin(2*np.pi*(1150-420*x)*x)*np.sin(np.pi*x/.8)*.05
        return h()[:int(.5*SR)] if n=='horul2' else np.concatenate([h(),isl,h(),isl])
    if n=='sprey': return np.concatenate([gur(.3,3000,9000,4)*.2,np.zeros(5000),gur(.3,3000,9000,4)*.2])
    if n=='kalem': return np.concatenate([gur(.09,1800,5200,8)*.16 for _ in range(4)])
    if n=='sis': x=t(1.5); return np.sin(2*np.pi*(140+130*x)*x)*np.minimum(1,x/.1)*np.minimum(1,(1.5-x)/.1)*.13
    if n=='sonme': x=t(1.1); return np.sin(2*np.pi*(520-190*x+18*np.sin(2*np.pi*19*x)/6)*x)*np.exp(-1.5*x)*.16+gur(1.1,900,5000,2.5)*.12
    if n=='viz': x=t(2.6); return np.tanh(2*np.sin(2*np.pi*205*x+3*np.sin(2*np.pi*3.1*x)))*np.sin(np.pi*x/2.6)*.09
    if n=='zirh': return np.concatenate([np.concatenate([gur(.09,2200,7000,40)*.22,np.zeros(int(.24*SR))]) for _ in range(5)])
    if n=='fisek': return DZ(1.5,[(0,gur(1.4,40,200,4)*.5),(0,gur(.3,600,3500,18)*.25)]+[(.35+g.uniform(0,.8),gur(.03,2500,9000,150)*.10) for _ in range(18)])
    if n=='kutu': return DZ(5,[(i*.42,cel(m,2.2)*.30) for i,m in enumerate((77,81,84,89,86,84,81,77))])
    raise SystemExit('efekt yok '+n)
for n,t0 in d['FX']: koy(np.asarray(FXS(n),float),t0,1,float(g.uniform(-.25,.25)),1)
S=np.stack([L,R],1)*1.0; e=np.stack([FL,FR],1)
# efekt gelince muzik biraz kisilir
z=np.abs(e).max(1); k=2205; zz=np.array([z[i:i+k].max() for i in range(0,len(z),k)]); zz=np.convolve(zz,np.ones(6)/6,'same'); kis=np.repeat(1-.45*np.minimum(1,zz*2.2),k)[:len(z)]; S*=kis[:,None]; X=S*.85+e*.8
for dl,v in ((.037,.13),(.071,.09)): q=int(dl*SR); X[q:]+=X[:-q][:,::-1]*v
X=X[:int(END*SR)]; X=np.tanh(X*1.35)*.9; X[-SR*2:]*=np.linspace(1,0,SR*2)[:,None]
w=wave.open('muzik.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((X*32767).astype('<i2').tobytes()); print('sure',len(X)/SR,'tepe',abs(X).max())
for s in d['SC']: q=X[int(s['a']*SR):int(s['b']*SR)]; print(s['n'],'%.3f'%np.sqrt((q**2).mean()),end=' | ')
