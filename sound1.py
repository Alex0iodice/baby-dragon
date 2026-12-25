import numpy as np, wave, sys
R=44100;N=25*R;fx=np.zeros(N+R*2);mu=np.zeros(N+R*2);rng=np.random.default_rng(3)
def add(b,t,x,g=1.):
    i=int(t*R);x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=x*g
def T(d):return np.arange(int(d*R))/R
def env(n,a=.01,r=.05):
    e=np.ones(n);A=max(1,int(a*R));Q=max(1,int(r*R));e[:A]=np.linspace(0,1,A)[:n];e[-Q:]*=np.linspace(1,0,Q);return e
def lp(x,f):   # fft low-pass
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/R);return np.fft.irfft(X/(1+(q/f)**4),len(x))
def bp(x,a,b):return lp(x,b)-lp(x,a)
def nrm(x):return x/(np.abs(x).max()+1e-9)
def voice(fs,d,vib=0,breath=.06):  # little creature chirp: pitch path + soft harmonics
    t=T(d);f=np.interp(t/d,np.linspace(0,1,len(fs)),fs)*(1+vib*np.sin(2*np.pi*11*t));p=2*np.pi*np.cumsum(f)/R
    return nrm(np.sin(p)+.45*np.sin(2*p)+.18*np.sin(3*p)+breath*rng.normal(size=len(t)))*env(len(t),.025,.07)
def pop():t=T(.13);return np.sin(2*np.pi*np.cumsum(np.linspace(320,1150,len(t)))/R)*np.exp(-t*24)
def splat():
    t=T(.4);n=nrm(lp(rng.normal(size=len(t)),1500))*np.exp(-t*14);b=np.sin(2*np.pi*np.cumsum(260*np.exp(-t*9)+60)/R)*np.exp(-t*12);return nrm(n*.7+b)*env(len(t),.003,.1)
def drip(f=900):t=T(.12);return np.sin(2*np.pi*np.cumsum(np.linspace(f,f*1.7,len(t)))/R)*np.exp(-t*32)
def pluck(f,d=.45):t=T(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.15*np.sin(8*np.pi*f*t)*np.exp(-t*18))*np.exp(-t*8)*env(len(t),.004,.04)
def bell(f,d=1.4):t=T(d);return (np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*7))*np.exp(-t*3)*env(len(t),.004,.1)
def slurp(d):
    t=T(d);n=bp(rng.normal(size=len(t)),500,2600);return nrm(n*(.55+.45*np.sin(2*np.pi*(18+8*t/d)*t)))*env(len(t),.05,.07)*np.linspace(.5,1,len(t))
def puff(d):t=T(d);return nrm(bp(rng.normal(size=len(t)),400,2200))*np.sin(np.pi*t/d)
m=lambda n:440*2**((n-69)/12)
# --- effects
add(fx,.15,voice([420,760,980],.5),.4);add(fx,.95,puff(.8),.22)
for x in(1.45,1.65):add(fx,x,drip(),.25)
add(fx,2.12,splat(),.75);add(fx,2.5,voice([620,480],.22),.3)
add(fx,3.4,pop(),.6);add(fx,3.75,voice([560,800],.25),.32);add(fx,5.35,puff(1.3),.2)
for x in(6.1,6.4,6.65):add(fx,x,drip(800),.28)
add(fx,7.07,splat(),.75);add(fx,7.4,voice([480,450,760],.42),.4)
add(fx,8.2,pop(),.6);add(fx,8.5,puff(.35),.35);add(fx,8.85,voice([500,560],.14),.25)
for i,x in enumerate(np.arange(9.6,11.2,.4)):add(fx,x,voice([700+i*70,730+i*70],.16,.05),.16)
t=T(.38);add(fx,11.4,nrm(bp(rng.normal(size=len(t)),900,5000))*np.exp(-t*9)*(.6+.4*np.sign(np.sin(2*np.pi*38*t)))*env(len(t),.005,.05),.4)
add(fx,12.27,splat(),.8)
add(fx,13.4,voice([560,470,400],.8,.03),.32);add(fx,16.72,drip(1300),.5);add(fx,17.4,voice([420,520],.3),.28)
add(fx,19.6,slurp(.38),.4);add(fx,20.08,voice([520,1100],.4),.42)
for i,f in enumerate((1047,1319,1568)):add(fx,20.12+i*.07,bell(f,.8),.16)
for x in(21.05,21.38,21.71,22.04):add(fx,x,slurp(.29),.42)
for i in range(6):add(fx,22.68+i*.15,voice([820+60*(i%2),640],.12),.36)
add(fx,23.68,pop(),.6);add(fx,24.05,voice([520,820,960],.45),.36)
# --- music, 120 bpm (beat .5 s)
def bar(t0,root,mel,g=1.):
    for b in range(4):
        add(mu,t0+b*.5,pluck(m(root+(0 if b%2==0 else 7)-12),.4),.42*g)
        if b%2:
            for k in(12,16,19):add(mu,t0+b*.5,pluck(m(root+k-12),.25),.13*g)
    for b,n in mel:add(mu,t0+b*.5,pluck(m(n)),.34*g)
A=[(0,72),(.5,76),(1,79),(2,76),(3,79),(3.5,81)];B=[(0,77),(.5,81),(1,84),(2,81),(3,79)];C=[(0,79),(.5,77),(1,74),(2,79),(3,71)]
bar(0,60,A[:4])                    # stops for splat at 2.1
bar(3,60,A);bar(5,65,B)
for i in range(15):add(mu,8.7+i*.18,pluck(m(55+i),.3),.14+.018*i)   # rising tension
for k in(57,60,64,69):add(mu,13.2,bell(m(k),2.4),.16)              # sad music box
for x,n in((13.2,76),(13.9,72),(14.6,69),(15.3,74),(16,71),(16.9,69),(17.9,72),(18.4,76)):add(mu,x,bell(m(n)),.26)
for k in(53,57,60):add(mu,15.3,bell(m(k),2.4),.15)
bar(21,65,B);bar(23,60,A)
mix=fx+mu*.62
tail=mix[N:];out=mix[:N].copy();out=out-out.mean()
out=np.tanh(out*1.25);out*=.84/np.abs(out).max()
f=int(.03*R);out[-f:]*=np.linspace(1,0,f)
w=wave.open(sys.argv[1],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((out*32767).astype('<i2').tobytes())
