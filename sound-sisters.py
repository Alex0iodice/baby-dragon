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

# two voices: B = brother, A = little sister
def sB(t0,a,d=.3,g=.32):add(fx,t0,voice(a,d),g)
def sA(t0,a,d=.2,g=.32):add(fx,t0,voice(a,d),g)
def sneak(a,b,root=57,st=.3):tip(np.arange(a,b,st),root)
def boing(t0,g=.5):t_=T(.4);add(fx,t0,nrm(np.sin(2*np.pi*np.cumsum(200+240*t_/.4+45*np.sin(2*np.pi*14*t_))/R))*np.exp(-t_*6),g)
def tada(t0):
    for k in(60,64,67,72,76):add(mu,t0,bell(m(k),.9),.17)
def lull(a,b,g=.2):
    q=[76,79,84,83,79,76,77,74,72,76,79,76];i=0
    while a+i*.42<b:add(mu,a+i*.42,bell(m(q[i%12]),.9),g);add(mu,a+i*.42,pluck(m([48,55,52,55][i%4]),.4),g*.9);i+=1
def snore(t0,hi=False):
    d=.8;t_=T(d);x=nrm(lp(noise(d),500 if not hi else 1100))*np.sin(np.pi*t_/d)*(.6+.4*np.sin(2*np.pi*(24 if not hi else 34)*t_));add(fx,t0,x,.2 if not hi else .12)
if n==10:
    bar(0,60,A[:3],.7,.4);sB(.5,[520,820,960],.4);sA(1.3,[1100,1700,1950],.35);shimmer(.5,.1,3);shimmer(1.3,.1,3)
    sneak(2.2,4.1,60);sB(2.95,[500,640],.25);sA(3.6,[1050,1350],.22)
    add(fx,4.25,whistle(500,1200,.75),.14);add(fx,5.1,whistle(900,2100,.9),.13)
    for i in range(5):add(fx,6.+i*.15,bell(m(91-2*i),.3),.09)
    sneak(6.7,8.3,54);sB(6.9,[420,380],.3,.26);sA(7.6,[900,820],.25,.26)
    add(fx,8.3,whistle(300,600,1.2),.12);add(fx,9.1,whistle(500,1500,.9),.14);add(fx,10,pop(),.9);add(fx,10,boom(),.4);sA(10.05,[1700,1200],.2);giggle(10.55,4);bgiggle(10.7,5)
    sB(11.4,[480,560,520],.4,.26);lull(12,14.,.16);snore(12.4);snore(13.2,True);sneak(14.6,16.5,57,.25)
    sA(16.55,[1200,1500],.2);sA(17.05,[1100,1900],.3,.36);add(mu,17.05,pluck(m(45),.5),.5);add(fx,17.72,pop(),.8);sB(17.75,[600,1000,900],.35,.4);sA(17.85,[1500,2100],.3,.36);bar(18.2,60,A[:4],.9,.42);giggle(18.5,6);bgiggle(18.7,8);shimmer(17.8,.18,5)
if n==11:
    for i,x in enumerate((.25,1.0,1.75)):sB(x,[440+60*i,420+60*i],.35,.3);add(mu,x,pluck(m(60+2*i),.4),.4)
    for x in np.arange(.35,1.1,.12):add(fx,x,drip(700),.16)
    bgiggle(1.85,4);add(fx,2.45,nrm(bp(noise(.35),1500,7000))*np.hanning(int(.35*R)),.35);sB(2.8,[520,860],.3,.36);sneak(3.2,8.4)
    for x in(3.5,6.2):add(fx,x,pop(),.35);bgiggle(x+.15,4)
    for x in(4.55,7.15):add(fx,x,whistle(1500,600,.18),.18);add(fx,x+.05,nrm(bp(noise(.3),1500,7000))*np.hanning(int(.3*R)),.3)
    for x in(5,7.5):add(fx,x,nrm(bp(noise(.6),1500,7000))*np.hanning(int(.6*R)),.22)
    sB(7.4,[430,390],.35,.28)
    for x in(8.55,8.85,9.15):add(fx,x,drip(250),.3)
    add(fx,9.5,nrm(bp(noise(.6),1500,7000))*np.hanning(int(.6*R)),.3);sB(9.7,[520,900],.3,.34);sB(10.4,[620,480],.3,.3)
    add(fx,10.75,pop(),.7);shimmer(10.8,.14,4);bgiggle(11.1,5);sneak(11.6,13.5,60,.24);bgiggle(12.7,5);sB(11.9,[460,520],.25,.26);sB(13.7,[560,470,400],.7,.32)
    for x,k in((13.7,69),(14.2,67),(14.7,64)):add(mu,x,bell(m(k)),.2)
    sA(15.45,[1100,1000],.2,.24);sA(16.3,[1500,2100],.3,.45);add(fx,16.35,pop(),.6);boing(16.35,.4);sB(16.42,[600,1150,900],.45,.4);shimmer(16.45,.2,6);bar(17.3,60,A[:5],1,.45);giggle(17.4,6);bgiggle(17.6,9);hearts(17.4);tada(19.2)
if n==12:
    bar(0,60,E_[:3],.6,.4);shimmer(.1,.14,5);sB(.4,[500,700,640],.45);sA(.8,[1100,1500,1400],.4);add(fx,1.62,whistle(400,900,.3),.16);add(fx,1.75,knock(300),.6)
    add(mu,2.1,pluck(m(45),.6),.5)
    for i in range(5):add(mu,3.4+i*.32,pluck(m(45+(i%2)),.25),.45)
    sB(3.6,[330,290],.5,.26);sA(4.2,[800,720],.45,.26)
    for i in range(14):add(mu,5+i*.22,pluck(m(52+[0,3,7,3][i%4]+i//4),.2),.32)
    for x in(5.3,6.6,7.8):sB(x,[380,460,360],.45,.26)
    for x in(6.,7.2):sA(x,[950,1150,900],.45,.26)
    for x in(5.8,6.9,7.7):add(fx,x,nrm(np.sin(2*np.pi*np.cumsum(np.linspace(170,300,int(.3*R)))/R)+.4*lp(noise(.3),700)[:int(.3*R)])*np.hanning(int(.3*R)),.25)
    add(fx,8.1,pop(),.9);add(fx,8.15,whistle(500,1900,1.1),.17);add(fx,9.25,whistle(1900,700,1.),.17);add(fx,8.3,gasp(),.4)
    add(fx,10,pop(),.6);add(fx,10.45,crunch(),.8);add(fx,10.5,gasp(),.4)
    for x in(10.75,11.05,11.35,11.7,12.0,12.35):add(fx,x,crunch(),.45)
    add(fx,12.5,voice([620,820,560],.5),.34);sB(12.9,[560,440],.5,.3);sA(13.5,[1400,1000,1200,900],.8,.3)
    for x,k in((12.9,69),(13.4,65),(13.9,62)):add(mu,x,bell(m(k)),.2)
    sB(14.45,[480,560,700],.45,.32);shimmer(15.05,.22,6);add(fx,15.0,pop(),.6)
    for i in range(22):add(fx,16.+rng.random()*1.6,knock(500+500*rng.random()),.2)
    bar(15.4,60,A,1,.45);bar(17.3,65,B[:4],.9,.45);sA(15.8,[1300,1900,2100],.4);sB(15.8,[560,900],.35);bgiggle(16.4,6);giggle(16.6,5);hearts(17.5)
    for x in np.arange(17.7,19.6,.33):add(fx,x,crunch(),.35)
    add(fx,18.6,voice([620,900,700],.45),.28);tada(19.3)
if n==13:
    add(fx,0,fire(1.1),.3);bar(0,60,E_[:2],.6,.4);add(fx,.75,nrm(lp(noise(.7),700))*np.hanning(int(.7*R)),.55);add(fx,1.2,puff(.4),.35);sA(1.35,[1300,900],.3);sB(1.4,[620,420],.4,.3)
    add(mu,1.6,pluck(m(45),.7),.5);sB(2.7,[500,720,860],.4,.34);sA(2.95,[1100,1500],.22)
    for a in(3.2,6.7,10.2):add(fx,a,nrm(bp(noise(.75),500,2500))*np.linspace(0,1,int(.75*R))*env(int(.75*R),.02,.03),.25);add(mu,a,whistle(300,600,.7),.1)
    for i in range(16):add(fx,4.05+i*.11,drip(700+500*rng.random()),.28)
    bar(4.2,60,A[:4],.7,.4);giggle(5.1,5);bgiggle(6.05,4);add(fx,7.45,pop(),.7);shimmer(7.5,.2,6)
    for i in range(12):add(fx,7.5+i*.1,bell(m(79+[0,4,7,12,9,5][i%6]),.4),.09)
    sB(8.3,[520,640],.3);bgiggle(9.1,5);sB(10.05,[500,700],.25);t_=T(.35);add(fx,11.05,nrm(np.sin(2*np.pi*np.cumsum(np.linspace(330,150,len(t_)))/R))*env(len(t_),.01,.1),.4);add(fx,11.1,puff(.4),.25)
    sA(12.3,[1300,1000,900],.6,.28)
    for x,k in((12.2,69),(12.7,65)):add(mu,x,bell(m(k)),.2)
    hearts(13);sB(13.2,[520,620,560],.5,.28);sA(14.05,[900,800],.25,.32)
    for i in range(12):add(mu,14.2+i*.115,pluck(m(50+i),.18),.25+.02*i)
    add(fx,14.3,whistle(300,1300,1.25),.15);add(fx,15.6,boom(),.9);add(fx,15.62,fire(1.4),.95);add(fx,15.65,nrm(lp(noise(1.3),1600))*np.hanning(int(1.3*R)),.5);sB(15.75,[700,1150,900],.6,.34);shimmer(16.35,.18,6)
    add(fx,17.1,drip(500),.3);sA(17.75,[1300,1900],.3)
    for x in(17.35,17.65):add(fx,x,nrm(bp(noise(.13),400,2500))*np.exp(-T(.13)*20),.5);sB(x,[380,300],.12,.28)
    bar(18.2,60,A[:4],1,.42);giggle(18.4,5);bgiggle(18.6,8);add(fx,17.,fire(3.),.2);tada(19.2)
if n==14:
    bar(0,60,A,.8,.42);giggle(.2,4);bgiggle(.5,5);sB(1.6,[500,760],.35)
    def tick(t0,g=.3):add(fx,t0,knock(1500),g)
    for x in np.arange(1.9,12.9,.5):tick(x,.18)
    def yawn(t0,lo,hi,d):add(fx,t0,voice([lo,hi,hi*.9,lo*.8],d,.01,.3),.28)
    yawn(2.45,900,1500,.8);yawn(3.65,420,700,1.);lull(4,6);snore(5.1,True);sB(5.6,[430,520],.25);add(fx,5.98,drip(400),.4);sA(6.08,[1300,2000],.25,.36);bgiggle(6.6,3)
    lull(7,8.3);snore(7.95);bgiggle(8.0,3);d=.45;t_=T(d);h_=np.sign(np.sin(2*np.pi*np.cumsum(np.linspace(380,620,len(t_)))/R));add(fx,8.92,nrm(lp(h_,2600))*env(len(t_),.01,.08),.42);sB(9.0,[600,1150],.35,.36);bgiggle(9.4,5)
    lull(10.2,16.,.17);snore(10.9);snore(11.6,True);snore(12.4);snore(13.4,True);snore(14.2);snore(15.1,True)
    for i,x in enumerate((13,14,15)):add(fx,x,bell(m(72),1.),.4);add(mu,x,pluck(m(48),.5),.5)
    for k in(60,72,79,84):add(fx,16,bell(m(k),1.6),.25)
    for a in(16,16.45,16.8,17.25,17.6,18,18.35,18.75,19.05):
        add(fx,a-.4,whistle(700,1800,.4),.08);add(fx,a,boom(),.6)
        for i in range(8):add(fx,a+.12+.05*i+.03*rng.random(),nrm(bp(noise(.05),2000,9000))*np.exp(-T(.05)*80),.18*(1-i/9))
    sB(16.2,[600,1150,1000],.4,.38);sA(16.25,[1400,2100,1900],.4,.36);bar(17.2,60,A,1.1,.42);bar(18.8,65,B[:2],1,.42);giggle(17.5,6);bgiggle(17.9,9)
if n==15:
    for x in(.33,1.,1.66):boing(x-.3,.32);bgiggle(x-.1,3)
    bar(0,60,A[:3],.7,.5);sB(2.15,[420,360],.35,.32)
    add(fx,2.7,nrm(bp(noise(.4),700,4000))*np.hanning(int(.4*R)),.25);lull(3,6.6,.24)
    for i,f in enumerate((520,620,780,740,620,520)):sB(3.05+i*.36,[f,f*1.01],.32,.17)
    def yawn(t0,lo,hi,d):add(fx,t0,voice([lo,hi,hi*.9,lo*.8],d,.01,.3),.28)
    yawn(3.85,900,1500,.7);snore(5.6,True);tip(np.arange(5.7,6.6,.3),57);boing(6.8,.5);sA(6.85,[1300,2000,2100],.4,.42);bgiggle(7.1,4);sB(6.95,[600,1000],.3,.34)
    sB(7.75,[500,460],.25);lull(8,11.1,.18)
    for i in range(6):sB(8.3+i*.33,[480+70*(i%3),520-40*(i%2)],.25,.2)
    shimmer(8.4,.08,4);snore(10.4,True);boing(11.12,.5);sA(11.17,[1300,2000,2100],.4,.42);sB(11.25,[620,480],.35,.34);bgiggle(11.5,4)
    lull(12,15.8,.2)
    for i in range(3):
        for q in range(3):boing(12.1+i*.95+q*.7,.16)
        t_=T(.4);add(fx,12.45+i*.95,voice([520,500,480],.4,.09,.1),.24)
    yawn(13.05,420,700,.9);snore(14.7);add(fx,15.55,whistle(900,400,.35),.12);add(fx,15.93,boom(),.45);sA(16.,[1200,1700],.25);snore(16.5)
    bgiggle(16.7,3);add(fx,17.1,nrm(bp(noise(.7),700,4000))*np.hanning(int(.7*R)),.25);lull(17,19.8,.22);snore(17.7);hearts(18);add(fx,18.8,knock(1400),.5);yawn(18.9,900,1400,.5);snore(19.1);
if n==16:
    bar(0,60,E_,.7,.42)
    for i in range(12):add(fx,.1+i*.13,drip(700+600*rng.random()),.2)
    bgiggle(.7,5);add(fx,2.1,nrm(bp(noise(1.5),400,2200))*np.linspace(.2,1,int(1.5*R))*env(int(1.5*R),.05,.05),.25);add(fx,2.1,whistle(260,760,1.55),.14)
    add(fx,3.72,pop(),.6);shimmer(3.75,.18,6);sB(3.85,[620,1050],.35,.36);sA(4.6,[1300,1800],.3);add(fx,4.4,whistle(400,900,1.2),.1)
    for x in(5.5,6.25,7.):boing(x,.34);add(fx,x+.6,drip(230),.45)
    sB(5.6,[520,760],.3);sB(7.75,[360,420],.4,.3);bar(4.4,65,B,.6,.42);sneak(6.3,8.2,57,.25)
    add(fx,8.3,whistle(400,1100,.6),.16);sB(8.5,[560,840,1000],.45,.36);bgiggle(8.1,4)
    for x in np.arange(8.4,17.6,.13):add(fx,x,nrm(lp(noise(.08),700))*np.hanning(int(.08*R)),.15)
    for i,(rr,q) in enumerate(((60,A),(65,B),(67,G))):bar(8.5+i*1.45,rr,q,.7,.36)
    sA(10.9,[1200,1000],.3);boing(12.1,.6);boing(12.85,.6);sB(12.3,[600,450],.25);sB(13.1,[600,450],.25);sB(13.5,[460,560],.25,.3)
    add(fx,14,pop(),1.);add(fx,14,nrm(noise(.1))*np.exp(-T(.1)*40),.5);shimmer(14.05,.2,6);sA(14.35,[1900,1500,1300],.9,.32);add(fx,14.5,whistle(1700,500,1.25),.18)
    for i in range(8):add(mu,14.3+i*.18,pluck(m(69-i),.2),.3)
    add(fx,15.75,drip(400),.6);shimmer(15.8,.22,6);tada(15.8);bar(16.,60,A[:5],1,.45);giggle(16.2,5);bgiggle(16.5,7);hearts(16);add(fx,17.8,drip(260),.6)
    for i in range(6):add(fx,18.75+i*.06,drip(900+90*i),.3)
    add(fx,18.95,whistle(300,900,.4),.18);add(fx,19.3,pop(),.7);sB(19.35,[620,1050],.35,.38);bgiggle(19.3,5)
out=(fx+mu*.62)[:D];out-=out.mean();out=np.tanh(out*1.25);out*=.84/np.abs(out).max();f=int(.15*R);out[-f:]*=np.linspace(1,0,f)
w=wave.open(sys.argv[2],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((out*32767).astype('<i2').tobytes())
