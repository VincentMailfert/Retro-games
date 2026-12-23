# Musique 8 bits des réels nouveautés (validée par Vincent le 23 décembre 2026).
# Même famille que le thème de la loterie et de Metz 98 : 126 BPM, sol majeur, mélodie originale.
# Usage : python3 musique.py video-muette.mp4 sortie.mp4 NOMBRE_DE_NOUVEAUTES
# La musique se cale toute seule sur la durée : une phrase tombe sur l'écran de fin.
import sys, subprocess, tempfile, os
import numpy as np, wave
SR=44100; OS=4; R=SR*OS; NB=int(sys.argv[3]); FIN=2.4+5*NB; T=FIN+3.8; N=int(round(R*T))
WAV=tempfile.mktemp(suffix='.wav'); BT=60/192            # 16 temps = 5 s = une scène
D0=2.4               # fin de la couverture
rng=np.random.default_rng(7)
lead=np.zeros(N); harm=np.zeros(N); bass=np.zeros(N); drum=np.zeros(N)
def hz(m): return 440*2**((m-69)/12)
def put(buf,t,x):
    i=int(t*R); x=x[:max(0,N-i)]; buf[i:i+len(x)]+=x
def env(n,a=.003,rel=.012,dec=0,sus=1):
    t=np.arange(n)/R; e=np.minimum(1,t/a)*np.clip((n/R-t)/rel,0,1)
    return e*(sus+(1-sus)*np.exp(-t*dec)) if dec else e
def pulse(m,d,duty,vib=0,**k):
    n=int(d*R); t=np.arange(n)/R
    f=hz(m)*(1+vib*np.sin(2*np.pi*6*t)*np.clip((t-.14)/.1,0,1))
    ph=np.cumsum(f)/R%1
    return (np.where(ph<duty,1.,-1.)-(2*duty-1))*env(n,**k)
def tri(m,d):
    n=int(d*R); ph=(np.arange(n)/R*hz(m))%1
    return np.round((4*np.abs(ph-.5)-1)*7.5)/7.5*env(n)
def noise(d,rate,dec):
    n=int(d*R); s=rng.choice([-1.,1.],int(d*rate)+2)
    return s[(np.arange(n)/R*rate).astype(int)]*np.exp(-np.arange(n)/R*dec)*env(n,a=.0005)
def kick(t):
    n=int(.13*R); x=np.arange(n)/R; f=48+150*np.exp(-x*38)
    put(drum,t,1.0*np.sin(2*np.pi*np.cumsum(f)/R)*np.exp(-x*17)*env(n,a=.001))
def snare(t,v=1): put(drum,t,v*.5*noise(.13,11000,26))
def hat(t,v=1): put(drum,t,v*.17*noise(.035,22050,90))
def crash(t,d=1.2): put(drum,t,.36*noise(d,16000,3.2))

BT=60/126; M=int(FIN/(4*BT)+1e-6); T0=FIN-M*4*BT   # même tempo que le thème des autres posts ; une mesure tombe pile sur l'écran de fin
CH={'G':(43,(55,59,62)),'Em':(40,(52,55,59)),'C':(36,(48,52,55)),'D':(38,(50,54,57))}
def bar(t0,ch,fill=False,full=True):
    r,tr=CH[ch]
    for k in range(8): put(bass,t0+k*BT/2,tri(r+(12 if k%2 else 0),BT/2*.9)*np.exp(-np.arange(int(BT/2*.9*R))/R*5))
    for k in range(16): put(harm,t0+k*BT/4,pulse(tr[(0,1,2,1)[k%4]]+12,BT/4*.95,.5,dec=12,sus=.5))
    kick(t0); kick(t0+2*BT)
    if full: snare(t0+BT)
    if full and not fill: snare(t0+3*BT)
    if fill:
        for k in range(4): snare(t0+3*BT+k*BT/4,.5+.15*k)
    for k in range(8): hat(t0+k*BT/2,1 if k%2 else .6)
def mel(t,notes):
    for m,d in notes:
        if m: put(lead,t,pulse(m,d*BT*.93,.25,vib=.005,dec=2.5,sus=.65))
        t+=d*BT
A=[[(74,1),(71,.5),(74,.5),(79,1.5),(78,.5)],[(76,1),(71,.5),(74,.5),(76,2)],[(72,1),(76,.5),(79,.5),(76,1),(74,1)],[(69,1),(74,.5),(76,.5),(78,1),(74,1)]]
A2=[A[0],A[1],[(72,.5),(74,.5),(76,1),(79,1),(76,1)],[(78,1),(76,.5),(74,.5),(69,1),(74,1)]]
B=[[(79,1.5),(78,.5),(76,1),(71,1)],[(76,1.5),(74,.5),(72,1),(67,1)],[(71,.5),(74,.5),(79,1),(78,.5),(76,.5),(74,1)],[(74,.5),(76,.5),(78,1),(81,2)]]
np_=min(int(T0/(BT/2)),6)   # croches d'élan avant la première mesure
for q in range(np_):
    tq=T0-(np_-q)*BT/2; mel(tq,[((62,67,71,67,71,74)[6-np_+q],.5)]); put(bass,tq,tri(38,BT*.42))
    if (np_-q)%2: kick(tq)
    else: snare(tq,.9)
for k in range(4):
    if T0>BT/2: snare(T0-BT/2+k*BT/8,.3+.1*k)
corps=(M-2)//4*4 if M>=6 else 0; intro=M-corps
I=[[(74,.5),(0,.5),(74,.5),(79,.5),(0,2)],[(71,.5),(0,.5),(71,.5),(76,.5),(0,2)],[(72,.5),(0,.5),(72,.5),(76,.5),(0,2)],[(69,.5),(0,.5),(69,.5),(74,.5),(0,2)]]
G4=['G','Em','C','D']
blocs=[(G4,A),(G4,A2),(['Em','C','G','D'],B)]; nb=corps//4
choix=[blocs[(k-nb)%3] for k in range(nb)]
seq=[G4[k%4] for k in range(intro)]+[c for g,_ in choix for c in g]
tune=[I[k%4] for k in range(intro)]+[m for _,g in choix for m in g]
for k,(c,m) in enumerate(zip(seq,tune)):
    assert sum(d for _,d in m)==4
    bar(T0+4*k*BT,c,fill=k>=intro-1 and (k-intro+1)%4==0,full=k>0); mel(T0+4*k*BT,m)
    if k>=intro and (k-intro)%4==0: put(drum,T0+4*k*BT,.18*noise(.8,16000,5))
t=FIN; put(drum,t,.25*noise(1,16000,4)); bar(t,'G',fill=True); mel(t,[(79,.5),(79,.5),(76,.5),(79,.5),(83,1),(79,1)])
t+=4*BT; kick(t); put(drum,t,.28*noise(1.4,16000,3)); put(bass,t,tri(43,1.5)*np.exp(-np.arange(int(1.5*R))/R*1.2))
put(lead,t,pulse(79,1.7,.25,vib=.005,dec=2,sus=0))
for k in range(12): put(harm,t+k*BT/4,(1-k/12)*pulse((67,71,74,79)[k%4],BT/4*.95,.5))
x=.15*lead+.055*harm+.42*bass+.62*drum
# retour à 44,1 kHz par FFT (sans repliement), coupe-bas
X=np.fft.rfft(x); f=np.fft.rfftfreq(N,1/R); X*=np.clip((f-20)/20,0,1); X=X[:int(round(SR*T))//2+1]
y=np.fft.irfft(X,int(round(SR*T)))/OS
d=int(.18*SR); e=y.copy(); e[d:]+=.13*y[:-d]
fo=int(.12*SR); e[-fo:]*=np.linspace(1,0,fo)
e=np.tanh(e/np.abs(e).max()*1.5); e*=.8/np.abs(e).max()
w=wave.open(WAV,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((e*32767).astype('<i2').tobytes()); w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i',sys.argv[1],'-i',WAV,'-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-18:TP=-1.5','-ar','44100','-ac','2','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',str(T),sys.argv[2]],check=True)
os.remove(WAV)
