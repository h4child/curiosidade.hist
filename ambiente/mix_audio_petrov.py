import json, wave, numpy as np
SR=48000; T=json.load(open('/tmp/petrov_vo.times.json')); DUR=T[-1]['end']+0.2
N=int(DUR*SR); t=np.arange(N)/SR; rng=np.random.default_rng(5)
TL=lambda n:T[n-1]['start']
def env(a,b,fi=.02,fo=.05): 
    e=np.zeros(N); i0,i1=int(a*SR),int(min(b,DUR)*SR); n=i1-i0
    if n<=0: return e
    x=np.ones(n); fi_=int(fi*SR); fo_=int(fo*SR)
    if fi_: x[:fi_]=np.linspace(0,1,fi_)
    if fo_: x[-fo_:]*=np.linspace(1,0,fo_)
    e[i0:i1]=x; return e
# music: tense drone (detuned low saw-ish pad + slow pulse), swell into the twist, cut for silence line
m=np.zeros(N)
for f,a in [(55,1),(55.4,.8),(82.4,.5),(110.3,.3)]:
    ph=2*np.pi*f*t; m+=a*(np.sin(ph)+.5*np.sin(2*ph)+.25*np.sin(3*ph))
m*= (.7+.3*np.sin(2*np.pi*.12*t))
pulse=(np.sin(2*np.pi*1.2*t)>0.2).astype(float)*np.sin(2*np.pi*110*t)*.35
m+=pulse*env(TL(6),TL(11),.5,.3)
m*=env(0,TL(12)-.3,.05,.5)+ .0
# swell to twist
sw=np.cumsum(rng.standard_normal(N))*0; 
sweep=np.sin(2*np.pi*(220*t+ (880-220)/ (2*(TL(13)-TL(12))) * np.clip(t-TL(12),0,None)**2))*np.clip((t-TL(12))/(TL(13)-TL(12)),0,1)*env(TL(12),TL(13),.2,.02)*.5
m+=sweep
# resolve pad after the twist
res=(np.sin(2*np.pi*110*t)+np.sin(2*np.pi*165*t)+.6*np.sin(2*np.pi*220*t))*env(TL(13),DUR,.05,.8)*.4
m+=res
m/=np.max(np.abs(m)); m*=.5
# siren: two-tone alarm until the false-alarm line
sir=np.sign(np.sin(2*np.pi*(660+ 220*(np.sin(2*np.pi*1.1*t)>0))*t))*.25*env(0,TL(11),.01,.15)
sir=np.convolve(sir,np.ones(4)/4,mode='same')
# ticks of the clock 22.7-36.4
tk=np.zeros(N)
for s in np.arange(TL(7),TL(11),1.0):
    i=int(s*SR); n=int(.05*SR); tk[i:i+n]+=np.sin(2*np.pi*1800*np.arange(n)/SR)*np.exp(-np.arange(n)/(.01*SR))*.5
# blips when each missile appears
bl=np.zeros(N)
for s in [TL(4)+.3,TL(6)+.05,TL(6)+.55,TL(6)+1.1,TL(6)+1.65]:
    i=int(s*SR); n=int(.35*SR); x=np.arange(n)/SR
    bl[i:i+n]+=np.sin(2*np.pi*(1200*x+900*x*x*0))*np.exp(-x*9)*.6; bl[i:i+n]+=(rng.standard_normal(n)*np.exp(-x*30))*.25
# phone pick up thud + stinger on twist
st=np.zeros(N)
for s,f in [(TL(11)-.35,90),(TL(13),55)]:
    i=int(s*SR); n=int(.9*SR); x=np.arange(n)/SR; st[i:i+n]+=np.sin(2*np.pi*f*x)*np.exp(-x*4)*.9+rng.standard_normal(n)*np.exp(-x*14)*.15
# radar ping loops line 9
rp=np.zeros(N)
for s in np.arange(TL(9),TL(10),1.4):
    i=int(s*SR); n=int(.5*SR); x=np.arange(n)/SR; rp[i:i+n]+=np.sin(2*np.pi*1000*x)*np.exp(-x*7)*.3
# voice
w=wave.open('/tmp/petrov_vo.wav'); sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768; 
v=np.interp(np.arange(int(len(v)*SR/sr))/SR*sr,np.arange(len(v)),v); vo=np.zeros(N); vo[:min(N,len(v))]=v[:N]
# duck music/sfx under voice
vm=np.abs(vo); k=np.ones(int(.15*SR))/int(.15*SR); duck=1-.45*np.clip(np.convolve(vm,k,mode='same')*12,0,1)
bed=(m*.55+sir*.5+tk*.5+bl*.7+st*.8+rp)*duck
vo/= (np.max(np.abs(vo))+1e-9); mix=vo*.9+bed*.55
mix=np.tanh(mix*1.1)
st_=np.stack([mix,mix*.98],1); pcm=(np.clip(st_,-1,1)*32767).astype('<i2')
o=wave.open('/tmp/aud/petrov_mix_raw.wav','wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes(pcm.tobytes()); o.close(); print(DUR)
