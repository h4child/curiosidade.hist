import json, wave, numpy as np
SR=48000; T=json.load(open('/tmp/arkh_vo.times.json')); DUR=T[-1]['end']+0.2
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
def word_t(n,k=0):
    return TL(n)
BOOM=[TL(3)+1.6,TL(3)+3.8,TL(4)+.9,TL(7)+.3,TL(10)+.2,TL(10)+1.3,TL(10)+2.4,TL(11)+.4]
bo=np.zeros(N)
for s_ in BOOM:
    i=int(s_*SR); n=int(1.2*SR); x=np.arange(n)/SR
    bo[i:i+n]+=np.sin(2*np.pi*(60-25*x)*x)*np.exp(-x*3.2)*1.0+rng.standard_normal(n)*np.exp(-x*9)*.45
# alarm klaxon (slow two-tone) while alarm is on
sir=np.sign(np.sin(2*np.pi*(420+140*(np.sin(2*np.pi*.9*t)>0))*t))*.2*env(0,TL(13),.01,.3); sir=np.convolve(sir,np.ones(6)/6,mode='same')
# sonar pings
sp=np.zeros(N)
for s_ in np.arange(TL(2),TL(13),2.6):
    i=int(s_*SR); n=int(1.0*SR); x=np.arange(n)/SR; sp[i:i+n]+=np.sin(2*np.pi*1400*x)*np.exp(-x*5)*.35
# radio static l6
rs=rng.standard_normal(N)*.18*env(TL(6),TL(7),.05,.1)
# vote blips (sim, sim, nao)
bl=np.zeros(N)
for s_,f in [(TL(9),880),(TL(9)+1.5,1040),(TL(12)+.7,220)]:
    i=int(s_*SR); n=int(.4*SR); x=np.arange(n)/SR; bl[i:i+n]+=np.sin(2*np.pi*f*x)*np.exp(-x*7)*.7
# jazz: simple swing walking bass + muted trumpet-ish notes from l13
jz=np.zeros(N); notes=[261.6,329.6,392,349.2,293.7,392,440,392]
for k,s_ in enumerate(np.arange(TL(13),DUR-.4,.4)):
    f=notes[k%8]/2; i=int(s_*SR); n=int(.35*SR); x=np.arange(n)/SR; jz[i:i+n]+=np.sin(2*np.pi*f*x)*np.exp(-x*5)*.5
    if k%2==0: jz[i:i+n]+=np.sin(2*np.pi*notes[(k*3)%8]*x)*np.exp(-x*7)*.25
# heartbeat-like low pulse while he decides (l10-l11)
hb=np.zeros(N)
for s_ in np.arange(TL(10),TL(12),.8):
    i=int(s_*SR); n=int(.3*SR); x=np.arange(n)/SR; hb[i:i+n]+=np.sin(2*np.pi*55*x)*np.exp(-x*12)*.9
# tense drone
m=np.zeros(N)
for f,a in [(49,1),(49.4,.8),(73.4,.5),(98,.3)]: m+=a*(np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t))
m*=(.7+.3*np.sin(2*np.pi*.1*t)); m*=env(0,TL(13)-.1,.05,.4); m/=np.max(np.abs(m)); m*=.5
tk=bl; st=bo; rp=sp+rs+hb+jz
# voice
w=wave.open('/tmp/arkh_vo.wav'); sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768; 
v=np.interp(np.arange(int(len(v)*SR/sr))/SR*sr,np.arange(len(v)),v); vo=np.zeros(N); vo[:min(N,len(v))]=v[:N]
# duck music/sfx under voice
vm=np.abs(vo); k=np.ones(int(.15*SR))/int(.15*SR); duck=1-.45*np.clip(np.convolve(vm,k,mode='same')*12,0,1)
bed=(m*.55+sir*.4+tk*.6+st*.9+rp)*duck
vo/= (np.max(np.abs(vo))+1e-9); mix=vo*.9+bed*.55
mix=np.tanh(mix*1.1)
st_=np.stack([mix,mix*.98],1); pcm=(np.clip(st_,-1,1)*32767).astype('<i2')
o=wave.open('/tmp/aud/arkh_mix_raw.wav','wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes(pcm.tobytes()); o.close(); print(DUR)
