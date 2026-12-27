import json,numpy as np,wave
from kokoro_onnx import Kokoro
k=Kokoro("voices/kokoro-v1.0.onnx","voices/voices-v1.0.bin")
S=[("l1","Soldados com metralhadoras perderam uma guerra contra pássaros!","pm_alex",1.12,.12),
("l2","O major ri:","pm_alex",1.12,.10),
("l2","Isso vai ser fácil!","pm_santa",1.08,.22),
("l3","Mas os pássaros não pensam assim.","pm_alex",1.12,.16),
("l4","Os tiros erram, e os pássaros correm mais que o caminhão!","pm_alex",1.14,.0)]
t=.05;out=[np.zeros(int(.05*24000),np.float32)];lines={};words=[]
for id,s,v,sp,gap in S:
    a,sr=k.create(s,voice=v,speed=sp,lang="pt-br")
    e=np.where(np.abs(a)>.012)[0];a=a[max(0,e[0]-240):e[-1]+1200]
    a=a/np.abs(a).max()*.85;n=len(a)/sr
    w=s.split();L=np.array([len(x)+1.6+(2.5 if x[-1] in ',:' else 0) for x in w]);c=np.r_[0,np.cumsum(L)]/L.sum()*n
    for i,x in enumerate(w): words.append(dict(i=len(words),w=x,t0=round(t+c[i],3),t1=round(t+c[i+1]-.02,3),line=id))
    lines[id]=(lines.get(id,"")+" "+s).strip()
    print(id,round(t,2),round(t+n,2),s);out+=[a.astype(np.float32),np.zeros(int(gap*sr),np.float32)];t+=n+gap
D=round((t+.12)*30)/30
json.dump(dict(dur=round(t,3),film_dur=D,lines=[dict(id=i,text=x) for i,x in lines.items()],words=words),open("timeline.json","w"),ensure_ascii=False,indent=1)
y=np.concatenate(out);w=wave.open("vo.wav","wb");w.setnchannels(1);w.setsampwidth(2);w.setframerate(24000);w.writeframes((y*32767).astype(np.int16).tobytes());w.close();print(D)
