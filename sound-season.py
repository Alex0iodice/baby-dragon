import sys
exec(open('sound1.py').read().split('# --- effects')[0])
n=int(sys.argv[1]);D=20*R
def noise(d):return rng.normal(size=int(d*R))
def boom():t=T(.8);return nrm(np.sin(2*np.pi*np.cumsum(110*np.exp(-t*5)+38)/R)*np.exp(-t*5)+.5*lp(noise(.8),500)*np.exp(-t*12))*env(len(t),.003,.1)
def rumble(d):t=T(d);return nrm((np.sin(2*np.pi*np.cumsum(120+45*np.sin(2*np.pi*5*t))/R)+.6*np.sin(2*np.pi*np.cumsum(240+80*np.sin(2*np.pi*5*t))/R))*(.6+.4*np.sin(2*np.pi*17*t)))*env(len(t),.06,.15)
def achoo(g=1):
    x=np.zeros(int(.6*R));a=nrm(bp(noise(.3),900,6000))*np.exp(-T(.3)*11);b=voice([900,520],.28);x[:len(a)]+=a*.8;x[:len(b)]+=b*.6;return x*g
def ahh(d):return voice([420,520,640,820],d,.03,.25)
def shimmer(t0,g=.16,k=6):
    for i in range(k):add(fx,t0+i*.06,bell([1047,1319,1568,2093,2637,3136][i%6],.8),g)
def fire(d):t=T(d);return nrm(lp(noise(d),900))*np.sin(np.pi*t/d)*(.8+.2*np.sin(2*np.pi*13*t))
def whistle(a,b,d):t=T(d);return np.sin(2*np.pi*np.cumsum(np.linspace(a,b,len(t))*(1+.02*np.sin(2*np.pi*7*t)))/R)*env(len(t),.05,.05)
def giggle(t0,k=5):
    for i in range(k):add(fx,t0+i*.15,voice([820+60*(i%2),640],.12),.33)
def crunch():return nrm(bp(noise(.13),800,5000))*np.exp(-T(.13)*25)
def bar(t0,root,mel,g=1.,bt=.5):
    for b in range(4):
        add(mu,t0+b*bt,pluck(m(root+(0 if b%2==0 else 7)-12),.4),.42*g)
        if b%2:
            for k in(12,16,19):add(mu,t0+b*bt,pluck(m(root+k-12),.25),.13*g)
    for b,k in mel:add(mu,t0+b*bt,pluck(m(k)),.34*g)
A=[(0,72),(.5,76),(1,79),(2,76),(3,79),(3.5,81)];B=[(0,77),(.5,81),(1,84),(2,81),(3,79)];G=[(0,79),(.5,77),(1,74),(2,79),(3,71)];E_=[(0,76),(1,79),(1.5,77),(2,76),(3,72)]
def tip(ts,root=57):   # sneaky tiptoe plucks
    for i,x in enumerate(ts):add(mu,x,pluck(m(root+[0,3,7,3,8,7,3,2][i%8]),.22),.5)
def beat(a,b,g=1.):
    for i in range(int(round((b-a)*4))):
        x=a+i*.25
        if i%4==0:add(mu,x,boom()[:int(.25*R)]*np.linspace(1,0,int(.25*R)),.5*g)
        if i%4==2:add(mu,x,nrm(bp(noise(.1),1200,6000))*np.exp(-T(.1)*32),.24*g)
        add(mu,x,pluck(m([45,45,57,45,48,48,60,48][i%8]),.2),.34*g)
if n==2:
    for i,s in enumerate((2,5.4,8.8)):
        add(fx,s-1.2,ahh(1.1),.3);add(fx,s,achoo(),.75);shimmer(s+.25);add(fx,s+.75,voice([520,860],.25),.3)
    bar(0,60,A[:3],.8);bar(3,60,A,.8);bar(6.4,65,B,.8);add(mu,9.6,bell(m(79)),.2)
    for i in range(16):add(mu,10.8+i*.2,pluck(m(55+i),.3),.14+.018*i)
    add(fx,10.7,puff(.3),.3);add(fx,13.4,ahh(.75),.4);add(fx,14.2,achoo(),1);add(fx,14.2,boom(),.6);shimmer(14.45,.22,6);shimmer(14.9,.16,6)
    bar(15.2,60,A);bar(17.2,65,B[:4]);giggle(15.4);add(fx,18.9,ahh(1.),.3)
if n==3:
    bar(0,60,E_,.7);bar(2,65,B,.6);add(fx,2.1,fire(2.1),.4);shimmer(4.35,.2,4);add(fx,4.5,voice([520,820,960],.45),.36);bar(4.4,60,A,.8)
    add(fx,6.95,voice([500,380],.18),.3)
    for x in(7.25,7.5,7.75,8.):add(fx,x,crunch(),.35)
    add(fx,8.4,voice([500,620,560],.5,.03),.32);add(fx,9.5,voice([500,720],.3),.3);add(fx,9.8,whistle(1700,420,1.75),.2)
    for i in range(8):add(mu,9.8+i*.2,pluck(m(45+(i%2)),.2),.3+.03*i)
    add(fx,11.55,boom(),1.);add(fx,11.6,splat(),.35)
    for x in(12.5,12.9):add(fx,x,voice([300,260],.16),.16)
    for x in np.arange(13.1,14.1,.2):add(fx,x,voice([300,380],.12),.18)
    add(fx,14.1,pop(),.8);add(fx,14.5,voice([520,900],.3),.38);add(fx,15.4,fire(2.1),.5);bar(14.4,60,E_,.6);bar(16.,65,B[:3],.6);shimmer(17.8,.22,6);giggle(18.1,6);bar(18,60,A[:4])
if n==4:
    tip(np.arange(.2,3,.285));tip(np.arange(5.6,7.9,.285));tip(np.arange(11.2,13,.285),59)
    for x in(.4,2.4,6.,11.6):add(fx,x,nrm(lp(noise(1.),380))*np.sin(np.pi*T(1.))*(.7+.3*np.sin(2*np.pi*26*T(1.))),.14)
    add(fx,3.2,rumble(.85),.45);add(fx,8,rumble(.9),.65);add(fx,13.2,rumble(.95),.95)
    for x in(4.05,8.85,14.):add(fx,x,voice([700,880],.12),.28)
    add(fx,4.6,voice([330,290],.4),.16);add(fx,9.3,voice([430,640,480],.5),.3)
    for i in range(6):add(mu,9+i*.3,pluck(m(45),.18),.35)
    add(fx,14.15,voice([620,980,560],.55),.42);add(fx,15.4,rumble(.9),.8);add(fx,16.35,voice([460,760,600],.4),.36);bar(16.4,60,A[:5]);bar(18.4,65,B[:3])
    for x in np.arange(17.2,19.8,.37):add(fx,x,crunch(),.38)
    giggle(18.3,4)
if n==5:
    for i,a in enumerate((.6,2.1,3.6)):
        add(fx,a,nrm(bp(noise(.5),500,2500))*np.linspace(0,1,int(.5*R))*env(int(.5*R),.02,.03),.3);add(fx,a+.55,puff(.75),.4);add(fx,a+.55,whistle(260+i*110,420+i*130,.7),.13)
    tip(np.arange(0,5,.5),60);add(fx,5.15,pop(),.5);add(fx,5.9,voice([520,820,960],.45),.36);add(fx,6.9,voice([520,900],.4),.34)
    bar(5.8,60,A,.7)
    for i,(r,q) in enumerate(((65,B),(60,E_),(67,G))):bar(7.8+i*1.7,r,q,.75,.425)
    giggle(8.6,4)
    for x in(11.2,11.5,12.1):add(fx,x,voice([2100,2700,2200],.13,.0,.01),.16)
    for x in(12.85,13.16,13.47):add(fx,x,drip(1500),.4)
    add(fx,13.6,nrm(noise(.16))*np.exp(-T(.16)*28),.8);add(fx,13.6,pop(),.6);add(fx,14.05,voice([600,520],.16),.28);add(fx,14.5,whistle(1500,330,1.55),.22);add(fx,14.6,voice([1000,640],1.1,.05),.3)
    for x in np.arange(15.4,19,.09):add(fx,x,nrm(lp(noise(.06),700))*np.hanning(int(.06*R)),.2)
    shimmer(17,.2,6);bar(16.4,60,A);bar(18.2,65,B[:3],.9);giggle(17.4,5);add(fx,19.1,drip(300),.5);add(fx,19.3,voice([520,820,960],.45),.36)
if n==6:
    add(fx,.6,voice([500,900],.3),.36);tip(np.arange(1,3,.25),60);add(fx,1.6,voice([560,760],.25),.3);beat(3,12.4)
    for t0,mel in((3,A),(5,B),(7,A),(9,G),(11,B[:3])):
        for b,k in mel:add(mu,t0+b*.5,pluck(m(k)),.3)
    for x in(4.6,7.6):add(fx,x,voice([500,800],.22),.28)
    add(fx,6.1,whistle(500,1100,.9),.12);add(fx,7.5,whistle(400,1600,1.2),.14);add(fx,10.65,whistle(500,1700,.55),.15);add(fx,11.75,boom(),.6);shimmer(11.85,.18,5);add(fx,12.,voice([600,1000],.35),.36)
    add(fx,12.6,voice([560,470,400],.7,.03),.3)
    for x,k in((12.6,69),(13.1,72),(13.6,76)):add(mu,x,bell(m(k)),.25)
    add(fx,14.1,voice([520,700],.25),.3);add(fx,14.75,nrm(noise(.08))*np.exp(-T(.08)*40),.7);shimmer(14.8,.16,4)
    beat(15.4,19.1,1.1)
    for t0,mel in((15.4,A),(17.4,B[:4])):
        for b,k in mel:
            for o in(0,-8 if k in(72,76,79) else -5):add(mu,t0+b*.5,pluck(m(k+o)),.24)
    giggle(16.,5);add(fx,17,whistle(500,1300,1.1),.12)
    for k in(60,64,67,72,76):add(mu,19.1,bell(m(k),.9),.18)
    add(fx,19.15,voice([520,820,1000],.5),.4)
out=(fx+mu*.62)[:D];out-=out.mean();out=np.tanh(out*1.25);out*=.84/np.abs(out).max();f=int(.15*R);out[-f:]*=np.linspace(1,0,f)
w=wave.open(sys.argv[2],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((out*32767).astype('<i2').tobytes())
