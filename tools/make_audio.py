"""Tạo giọng đọc (Kokoro-82M, Apache 2.0). Chạy: python make_audio.py items.json OUT_WAV_DIR shard/of
Cần kokoro-v1.0.onnx và voices-v1.0.bin trong thư mục đang đứng."""
import sys,json,os,numpy as np,soundfile as sf,onnxruntime as o
from kokoro_onnx import Kokoro
items,out,shard=sys.argv[1:4];i,n=map(int,shard.split('/'));os.makedirs(out,exist_ok=True)
so=o.SessionOptions();so.intra_op_num_threads=1
k=Kokoro.from_session(o.InferenceSession('kokoro-v1.0.onnx',so),'voices-v1.0.bin')
def say(t,s):
    a,sr=k.create(t,voice='af_heart',speed=s,lang='en-us')
    r=np.sqrt(np.mean(a[np.abs(a)>.02]**2));a=a*min(.14/r,.95/np.abs(a).max())
    return a
jobs=[]
for l in json.load(open(items)):
    if 'phrases' in l: jobs+=[(f'phrases_{j}_n',p,1) for j,p in enumerate(l['phrases'])]
    else:
        for j,w in enumerate(l['words']): jobs+=[(f"{l['id']}_{j}_n",w['en']+'.',.85),(f"{l['id']}_{j}_s",w['en']+'.',.55),(f"{l['id']}_{j}_c",w['sen'],.85)]
for name,t,s in jobs[i::n]:
    p=f'{out}/{name}.wav'
    if not os.path.exists(p): sf.write(p,say(t,s),24000)
