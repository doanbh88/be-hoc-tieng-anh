"""Tạo từ đơn (thường + chậm): thử nhiều cách đọc, giữ bản mà Whisper nghe ra đúng từ."""
import sys,json,re,os,glob,difflib,numpy as np,soundfile as sf,onnxruntime as o,sherpa_onnx as s
from kokoro_onnx import Kokoro
i,n=map(int,sys.argv[1].split('/'));only=set(sys.argv[2].split(',')) if len(sys.argv)>2 else None
so=o.SessionOptions();so.intra_op_num_threads=1
k=Kokoro.from_session(o.InferenceSession('kokoro-v1.0.onnx',so),'voices-v1.0.bin')
d=glob.glob('../asr/sherpa-onnx-whisper*')[0]
r=s.OfflineRecognizer.from_whisper(encoder=d+'/base.en-encoder.int8.onnx',decoder=d+'/base.en-decoder.int8.onnx',tokens=d+'/base.en-tokens.txt',num_threads=1)
num=dict(zip('1 2 3 4 5 6 7 8 9 10'.split(),'one two three four five six seven eight nine ten'.split()))
c=lambda t:' '.join(num.get(x,x) for x in re.sub('[^a-z0-9 ]','',t.lower()).split())
def asr(a):
    p=np.zeros(12000,'float32');st=r.create_stream();st.accept_waveform(24000,np.concatenate([p,a.astype('float32'),p]));r.decode_stream(st);return c(st.result.text)
def trim(a):
    e=np.array([np.sqrt(np.mean(a[j:j+240]**2)) for j in range(0,len(a)-240,240)]);w=np.where(e>.006)[0]
    a=a[max(0,w[0]-3)*240:min(len(e),w[-1]+8)*240].copy();f=120;a[:f]*=np.linspace(0,1,f);a[-480:]*=np.linspace(1,0,480);return a
def last(a):   # phần sau khoảng lặng dài nhất
    e=np.array([np.sqrt(np.mean(a[j:j+240]**2)) for j in range(0,len(a)-240,240)])<.006
    idx=np.where(~e)[0];g=[(idx[j+1]-idx[j],idx[j]) for j in range(len(idx)-1)]
    m,p=max(g)
    return a[(p+m//2)*240:] if m>=10 else None
def cand(w,sp):
    W=w.capitalize()
    for v in('af_heart','af_bella'):
        for t,cut in((f'Listen to this word. {W}.',1),(f'Ready? {W}!',1),(f'{W}.',0),(f'Okay... {w}.',1),(f'{w}! {W}!',1)):
            for q in(sp,sp+.1):
                a,_=k.create(t,voice=v,speed=q,lang='en-us',trim=False)
                if cut:a=last(a)
                if a is None:continue
                a=trim(a)
                if len(a)>6000:yield a
J=[(f"{l['id']}_{j}",w['en']) for l in json.load(open('items.json')) for j,w in enumerate(l.get('words',[]))]
if only:J=[x for x in J if x[1] in only]
for f,w in J[i::n]:
    for suf,sp in(('n',.85),('s',.6)):
        best=(-1,None,'')
        for a in cand(w,sp):
            t=asr(a);q=1 if t.replace(' ','')==w.replace(' ','') else difflib.SequenceMatcher(None,t,w).ratio()*.9
            if q>best[0]:best=(q,a,t)
            if q==1:break
        q,a,t=best;x=np.sqrt(np.mean(a[np.abs(a)>.02]**2));a=a*min(.14/x,.95/np.abs(a).max())
        sf.write(f'wav/{f}_{suf}.wav',a,24000)
        if q<1:print(f,suf,w,'|',t,flush=True)
print('done',flush=True)
