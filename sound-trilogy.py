import sys
exec(open(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/sound1.py').read().split('# --- effects')[0])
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

def knock(f=420):t=T(.12);return np.sin(2*np.pi*f*t)*np.exp(-t*45)+.4*nrm(noise(.12))*np.exp(-t*90)
def crackle(t0,k=7,g=.6):
    for i in range(k):add(fx,t0+.035*i+.02*rng.random(),nrm(bp(noise(.06),900,7000))*np.exp(-T(.06)*70),g*(.5+.5*rng.random()))
def gasp():return voice([560,1050],.28,0,.35)
def hum(t0,ks):
    for i,k in enumerate(ks):add(fx,t0+i*.24,bell(m(k),.6),.16)
def babble(t0,g=.36):
    for i,(a,b) in enumerate(((1250,1700),(1500,1300),(1350,1900))):add(fx,t0+i*.19,voice([a,b],.15),g)
def bgiggle(t0,k=6):
    for i in range(k):add(fx,t0+i*.12,voice([1500+120*(i%2),1150],.1),.28)
def hearts(t0):
    for i,k in enumerate((76,79,84)):add(fx,t0+i*.13,bell(m(k),.9),.16)
def chase(a,b):
    i=0
    while a+i*.21<b-.05:
        x=a+i*.21;c=[45,45,48,43][(i//8)%4]
        if i%2==0:add(mu,x,pluck(m(c),.2),.42)
        else:
            for k in(12,15,19):add(mu,x,pluck(m(c+k),.14),.13)
        q=[69,72,76,72,77,76,72,71,69,72,76,81,79,76,72,74][i%16]
        if i%4!=3:add(mu,x,pluck(m(q),.22),.26)
        if i%2:add(mu,x,nrm(bp(noise(.06),2000,8000))*np.exp(-T(.06)*50),.13)
        i+=1
def cliff(t0):
    for k in(57,63,69,72):add(mu,t0,bell(m(k),1.),.17)
    add(mu,t0,boom(),.4)
if n==7:
    tip(np.arange(.1,1.1,.25),60);add(fx,.1,nrm(lp(noise(1.05),500))*np.linspace(.3,1,int(1.05*R)),.25)
    add(fx,1.15,knock(300),.8);add(fx,1.15,pop(),.4);add(fx,1.2,gasp(),.45);add(fx,2.6,voice([480,620],.3),.28)
    tip(np.arange(2,3.5,.3),57)
    for x in(3.75,4.0):add(fx,x,knock(),.75)
    for x in(4.95,5.25):add(fx,x,knock(760),.7)
    add(fx,5.55,gasp(),.45);tip(np.arange(6,8,.3),60);hum(7.,(84,88,91,88));add(fx,7.35,voice([600,780,700],.4,.03),.26)
    add(fx,8.25,whistle(420,800,.4),.12);bar(8.4,60,E_,.7);hearts(9.1);add(fx,9.3,voice([560,640,560],.6,.03),.26)
    for x in np.arange(10.4,11.5,.07):add(fx,x,knock(900),.13)
    add(fx,10.6,voice([560,460],.35),.28);add(fx,11.3,puff(.35),.3);add(fx,11.65,fire(1.35),.35)
    for i in range(7):add(mu,11.7+i*.2,bell(m(67+[0,2,4,5,7,9,11][i]),.6),.12)
    shimmer(13.1,.2,6);bar(13.6,60,A);bar(15.6,65,B[:3]);giggle(13.8,5);giggle(15.4,4);hearts(13.8)
    crackle(17.,6);add(fx,17.05,knock(500),.6);add(mu,17.5,pluck(m(45),.6),.5);add(mu,17.9,pluck(m(45),.6),.5)
    crackle(18.3,11,.8);add(fx,18.4,gasp(),.5);cliff(19.)
if n==8:
    for x in np.arange(0,.55,.07):add(fx,x,knock(800),.2)
    add(fx,.6,pop(),.6);add(fx,.65,whistle(500,1300,.65),.17);add(fx,.8,gasp(),.45);add(fx,1.35,drip(300),.5);add(fx,1.4,voice([900,1100,700],.45),.36)
    chase(2,10.6)
    for x in(4.75,13.7):add(fx,x,whistle(600,1200,.4),.12)
    for x in np.arange(2.2,14,.37):
        if not(5.4<x<7 or 8<x<12.6):add(fx,x,drip(220),.22)
    add(fx,5.45,knock(220),.8);add(fx,5.5,voice([700,1100,600,1000],.9,.05),.33);add(fx,6.5,boom(),.6)
    for i in range(3):add(fx,6.6+i*.14,bell(m(91-3*i),.3),.1)
    add(fx,8.2,whistle(400,1300,.7),.17);add(fx,8.7,voice([620,900,1040],.45),.34)
    for x in np.arange(8.3,10.6,.13):add(fx,x,nrm(lp(noise(.08),700))*np.hanning(int(.08*R)),.24)
    add(fx,10.6,whistle(1500,350,.5),.2);add(fx,11.1,boom(),1.);add(fx,11.1,splat(),.4)
    for i in range(6):add(fx,11.4+i*.17,drip(1300+300*(i%2)),.13)
    add(fx,11.7,voice([420,330],.5,.04),.28);add(fx,12.3,voice([480,760],.25),.3);chase(12.7,14.)
    t_=T(.5);add(fx,14.,nrm(np.sin(2*np.pi*np.cumsum(180+260*t_/.5+50*np.sin(2*np.pi*14*t_))/R))*np.exp(-t_*5),.7)
    add(fx,14.15,whistle(500,1700,1.2),.15);add(fx,15.4,whistle(1700,450,1.4),.17);add(fx,14.4,voice([700,1100],.35),.32)
    for i in range(12):add(mu,14.3+i*.2,pluck(m(57+i),.25),.14+.02*i)
    add(fx,16.8,pop(),.6);shimmer(16.85,.2,6);bar(17.,60,E_[:3],.7,.35);hearts(17.1);add(fx,17.2,voice([700,560,500],.5),.32)
    crackle(18.2,14,.85);add(fx,18.45,gasp(),.5);shimmer(18.5,.12,6);cliff(19.)
if n==9:
    for x,k in((1,5),(2.2,8),(3.4,12)):crackle(x,k,.75);add(fx,x,knock(500),.5);add(fx,x+.12,gasp(),.3)
    for i,x in enumerate(np.arange(.1,6.4,.45)):add(mu,x,pluck(m(45+(i%2)*7+(i//4)%3),.35),.38)
    for i in range(3):add(mu,4.7+i*.5,bell(m(72+3*i),.9),.13)
    for i in range(14):add(mu,6.5+i*.135,pluck(m(57+i),.2),.2+.025*i)
    for i in range(5):add(fx,6.5+i*.238+.12,knock(260),.45)
    for x in np.arange(7.2,8.35,.08):add(fx,x,knock(900),.22)
    add(fx,8.4,boom(),.9);add(fx,8.4,pop(),.7);crackle(8.4,12,.8);shimmer(8.5,.24,6);shimmer(8.9,.16,6);add(fx,8.5,whistle(700,1900,.8),.12);add(fx,9.3,whistle(1800,500,.85),.13)
    for k in(60,67,72,76):add(mu,9.1,bell(m(k),1.4),.13)
    add(fx,9.35,voice([1300,1700],.22),.34);add(fx,9.8,voice([1500,1900],.2),.28)
    add(fx,10.2,knock(520),.9);add(fx,10.25,drip(500),.4);bgiggle(10.6,8);bar(10.6,60,A[:3],.7,.35)
    add(fx,12.,voice([1000,1250,1500,1800],.95,.03,.25),.3);a=achoo();add(fx,13.,np.interp(np.arange(0,len(a),1.7),np.arange(len(a)),a),.9);shimmer(13.1,.22,6);shimmer(13.5,.15,6)
    giggle(13.4,6);bar(13.3,65,B[:4],.8,.33);babble(13.95)
    add(fx,14.7,whistle(600,1500,.8),.14);add(fx,15.6,drip(600),.5);bar(15.7,60,E_,.7,.4);hearts(16.1);add(fx,16.3,voice([560,680,600],.6,.03),.28);add(fx,16.6,voice([1300,1500,1350],.5,.03),.24)
    beat(17.3,19.1,.8);bar(17.3,60,A,1,.45);giggle(17.5,5);bgiggle(18.1,6);shimmer(18.25,.16,5)
    for k in(60,64,67,72,76):add(mu,19.1,bell(m(k),.9),.18)
    add(fx,19.15,voice([520,820,1000],.5),.35);add(fx,19.25,voice([1300,1700,2000],.45),.3)
out=(fx+mu*.62)[:D];out-=out.mean();out=np.tanh(out*1.25);out*=.84/np.abs(out).max();f=int(.15*R);out[-f:]*=np.linspace(1,0,f)
w=wave.open(sys.argv[2],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((out*32767).astype('<i2').tobytes())
