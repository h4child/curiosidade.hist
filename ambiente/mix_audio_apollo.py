import json, wave, numpy as np
SR=48000; T=json.load(open('/tmp/apollo_vo.times.json')); DUR=T[-1]['end']+0.2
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
def word_t(n): return T[n-1]['start']
BOOM=[TL(5)+.3,TL(7)+1.5,TL(10)+1.5]
bo=np.zeros(N)
for s_,amp in zip(BOOM,[1.0,.5,.6]):
    i=int(s_*SR); n=int(1.4*SR); x=np.arange(n)/SR
    bo[i:i+n]+=(np.sin(2*np.pi*(55-20*x)*x)*np.exp(-x*3)+rng.standard_normal(n)*np.exp(-x*8)*.45)*amp
tF=TL(13)+ .9; tFall=TL(13)+3.0
# master alarm beeps while the CO2 is high (l8 .. fan)
al=np.zeros(N)
for s_ in np.arange(TL(8),tF,.6):
    i=int(s_*SR); n=int(.25*SR); x=np.arange(n)/SR; al[i:i+n]+=np.sign(np.sin(2*np.pi*880*x))*.18*np.exp(-x*6)
# clock ticks l10
tk=np.zeros(N)
for s_ in np.arange(TL(10),TL(11),.8):
    i=int(s_*SR); n=int(.05*SR); tk[i:i+n]+=np.sin(2*np.pi*1700*np.arange(n)/SR)*np.exp(-np.arange(n)/(.01*SR))*.5
# radio crackle (Houston) l11-l12 + tape rip sounds
rc=np.zeros(N)
for s_ in np.arange(TL(11)+.3,TL(13),.9):
    i=int(s_*SR); n=int(.25*SR); rc[i:i+n]+=rng.standard_normal(n)*np.exp(-np.arange(n)/(.08*SR))*.35
# fan whir from the fan line, swelling
fan=np.sin(2*np.pi*(90+40*np.clip(t-tF,0,3))*t)*.3*env(tF,DUR,.3,.5)+rng.standard_normal(N)*.05*env(tF,DUR,.3,.5)
# success chime at "funcionou"
ch=np.zeros(N)
for k,f in enumerate([523.3,659.3,784]):
    i=int((tFall+k*.12)*SR); n=int(1.2*SR); x=np.arange(n)/SR; ch[i:i+n]+=np.sin(2*np.pi*f*x)*np.exp(-x*2.5)*.5
# tense drone then hopeful pad after the fix
m=np.zeros(N)
for f,a_ in [(55,1),(55.5,.8),(82.4,.5),(98,.3)]: m+=a_*(np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t))
m*=(.7+.3*np.sin(2*np.pi*.1*t))*env(0,tFall,.05,.4)
pad=(np.sin(2*np.pi*130.8*t)+np.sin(2*np.pi*164.8*t)+np.sin(2*np.pi*196*t))*env(tFall,DUR,.3,.8)*.5
m=m/np.max(np.abs(m))*.5+pad*.35
hb=np.zeros(N)
for s_ in np.arange(TL(6),TL(13),.9):
    i=int(s_*SR); n=int(.3*SR); x=np.arange(n)/SR; hb[i:i+n]+=np.sin(2*np.pi*50*x)*np.exp(-x*12)*.7
sir=al; st=bo; bl=ch; rp=rc+fan+hb
# voice
w=wave.open('/tmp/apollo_vo.wav'); sr=w.getframerate(); v=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768; 
v=np.interp(np.arange(int(len(v)*SR/sr))/SR*sr,np.arange(len(v)),v); vo=np.zeros(N); vo[:min(N,len(v))]=v[:N]
# duck music/sfx under voice
vm=np.abs(vo); k=np.ones(int(.15*SR))/int(.15*SR); duck=1-.45*np.clip(np.convolve(vm,k,mode='same')*12,0,1)
bed=(m*.55+sir*.6+tk*.6+bl*.8+st*.9+rp)*duck
vo/= (np.max(np.abs(vo))+1e-9); mix=vo*.9+bed*.55
mix=np.tanh(mix*1.1)
st_=np.stack([mix,mix*.98],1); pcm=(np.clip(st_,-1,1)*32767).astype('<i2')
o=wave.open('/tmp/aud/apollo_mix_raw.wav','wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes(pcm.tobytes()); o.close(); print(DUR)
