import numpy as np,wave,json,subprocess
sr=48000;D=11.4;n=int(D*sr);R=np.random.default_rng(3)
def rd(p):
    w=wave.open(p);a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768;r=w.getframerate();return np.interp(np.arange(int(len(a)*sr/r))*r/sr,np.arange(len(a)),a)
W=json.load(open('/tmp/pv/timeline.json'))['words'];T=lambda i:W[i]['t0']
C2,C3,C4,C5=T(3)-.03,T(8)-.08,T(15)-.1,T(21)-.05
def filt(x,lo,hi):
    f=np.fft.rfftfreq(len(x),1/sr);X=np.fft.rfft(x);return np.fft.irfft(X/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4),len(x))
N=lambda s,lo,hi:filt(R.normal(size=int(s*sr)),lo,hi)
norm=lambda x:x/np.abs(x).max()
L=np.zeros((n,2));
def add(x,t,g,p=0):
    i=int(t*sr);
    if i<0:x=x[-i:];i=0
    m=min(len(x),n-i)
    if m>0:L[i:i+m,0]+=x[:m]*g*min(1,1-p);L[i:i+m,1]+=x[:m]*g*min(1,1+p)
e=lambda s,k:np.exp(-np.arange(int(s*sr))/sr*k)
t_=lambda s:np.arange(int(s*sr))/sr
def shot():
    a=norm(N(.28,250,6500))*e(.28,30)+norm(N(.28,60,500))*e(.28,16)*.9;q=t_(.28);return norm(a+np.sin(2*np.pi*(70*q+40*(1-np.exp(-30*q))/30*3))*e(.28,20)*.8)
def step():q=t_(.12);return norm(norm(N(.12,60,380))*e(.12,38)+.5*np.sin(2*np.pi*75*q)*e(.12,30))
def whoosh(s=.45):x=norm(N(s,300,2600));return x*np.sin(np.pi*np.linspace(0,1,len(x)))**2
def drum(f=58):q=t_(.4);return norm(np.sin(2*np.pi*(f*q+3*(1-np.exp(-18*q))))*e(.4,9)+.25*norm(N(.4,80,400))*e(.4,30))   # emu booming grunt
def grunt():q=t_(.22);return norm((np.sin(2*np.pi*95*q)+.6*np.sign(np.sin(2*np.pi*95*q))*.4)*np.sin(np.pi*q/.22))
def pop():q=t_(.09);return np.sin(2*np.pi*(500*q+4500*q*q))*e(.09,25)
burst=lambda a,b:np.arange(a,b,1/9)
for s in np.r_[burst(0,.92),burst(C2-.3,C2+.55)]:add(shot(),s,.36,.25)
for s in np.r_[burst(C5+.02,T(23)+.3),burst(T(25),T(28))]:add(shot(),s,.25,-.15)
def stamp(a,b,rate,g0,g1):
    for s in np.sort(R.uniform(a,b,int((b-a)*rate))):add(step()*R.uniform(.5,1),s,g0+(g1-g0)*(s-a)/(b-a),R.uniform(-.7,.7))
stamp(0,C2,26,.10,.14);stamp(C2,C3,44,.12,.34);stamp(C4+1.6,C5,24,.06,.22);stamp(C5,D,34,.17,.26)
for s,p in[(.62,.6),(1.12,.4),(C2+.95,-.3),(C2+1.45,.4)]:add(whoosh(),s,.3,p)
for s in(C2,C3,C4,C5):add(whoosh(.3),s-.15,.16)
for s,g,p in[(C2+.3,.3,.3),(C3+1.0,.16,.4),(T(13)+.1,.18,.4),(C4+.05,.34,0),(T(18),.3,0),(T(29),.3,.3)]:add(drum(),s,g,p)
add(grunt(),T(20)+.02,.22);add(grunt(),T(31),.2,.3);add(norm(N(.25,900,5000))*e(.25,18),T(14)+.28,.2,.3);add(pop(),T(14)+.33,.3,.2)
for i in range(34):
    s=np.sin(i*127.1+23*311.7)*43758.5453;add(pop()*.8,T(17)-.28+.85*(s-np.floor(s)),.10,np.sin(i*9)*.7)
q=t_(D-C5);en=norm(np.sign(np.sin(2*np.pi*46*q+1.2*np.sin(2*np.pi*5*q)))*.5+norm(N(D-C5,50,240)));en=filt(en,40,900);add(norm(en)*np.minimum(1,q*8),C5,.13)
q=t_(C4-C3);add(norm(filt(np.sign(np.sin(2*np.pi*27*q)),40,500)),C3,.05)
wind=norm(N(D,150,700))*(.6+.4*np.sin(2*np.pi*.23*np.arange(int(D*sr))/sr));add(wind,0,.045)
# music: fast snare march with a low brass-like riff, ducked under the voice; one bar loops
bpm=140;b=60/bpm;M=np.zeros(n)
def put(x,t,g):
    i=int(t*sr);m=min(len(x),n-i)
    if m>0:M[i:i+m]+=x[:m]*g
sn=norm(N(.13,900,7000))*e(.13,32);pat=[1,0,.4,.4,.9,0,.4,0]
def note(f,s):
    q=t_(s);x=sum(np.sin(2*np.pi*f*k*q)/k*(1 if k<6 else .4) for k in range(1,9));return norm(x)*np.minimum(1,q*40)*np.exp(-q*3.2)
riff=[0,0,3,0,5,3,0,-2]
k=0
while k*b/2<D:
    t=k*b/2;quiet=C3<t<C4-.05 or C4<=t<T(17)-.3
    if pat[k%8] and not quiet:put(sn,t,.22*pat[k%8])
    if k%2==0:put(drum(50),t,.0 if quiet else .5)
    if not quiet and k%2==0:put(note(98*2**(riff[(k//2)%8]/12),b*.9),t,.34)
    if quiet and k%2==0:put(note(196*2**([0,3,7,3][(k//2)%4]/12),.16),t,.18)
    k+=1
vo=np.zeros(n);v=rd('/tmp/pv/vo.wav');v=filt(v,90,9000);vo[:min(n,len(v))]=v[:n];vo=np.tanh(vo*1.7)*.72
env=np.convolve(np.abs(vo),np.ones(4800)/4800,'same');duck=1/(1+5*env)
L=.78*L*(1/(1+3.2*env))[:,None]+(M*.33*duck)[:,None]+vo[:,None]*.95
_a=env>.05;print('voice/bed dB',20*np.log10(np.sqrt(((vo[_a]*.95)**2).mean())/np.sqrt(((L.mean(1)-vo*.95)[_a]**2).mean())))
L=np.tanh(L*.95)/np.tanh(1.05);o=wave.open('/tmp/pv/pre.wav','wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(sr);o.writeframes((np.clip(L,-1,1)*32000).astype(np.int16).tobytes());o.close()
r=subprocess.run('ffmpeg -hide_banner -i /tmp/pv/pre.wav -af loudnorm=I=-14:TP=-1.5:LRA=7:print_format=json -f null -',shell=True,capture_output=True,text=True).stderr;j=json.loads(r[r.rindex('{'):])
subprocess.run(f"ffmpeg -v error -y -i /tmp/pv/pre.wav -af loudnorm=I=-14:TP=-1.5:LRA=7:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']} -ar 48000 /tmp/pv/mix.wav",shell=True)
print(subprocess.run('ffmpeg -hide_banner -i /tmp/pv/mix.wav -af ebur128=peak=true -f null - 2>&1 | tail -12',shell=True,capture_output=True,text=True).stdout)
