"""Ghép WAV thành audio/<bài>.mp3 và ghi mốc thời gian vào audio.js. python pack_audio.py items.json WAV_DIR APP_DIR"""
import sys,json,subprocess,numpy as np,soundfile as sf
items,wav,app=sys.argv[1:];M={}
for l in json.load(open(items)):
    out=[np.zeros(4800)];pos=.2;M[l['id']]=[]
    for j in range(len(l.get('words') or l['phrases'])):
        row=[]
        for k in('nsc' if 'words' in l else 'n'):
            a,sr=sf.read(f"{wav}/{l['id']}_{j}_{k}.wav");d=len(a)/sr
            row.append([round(pos-.02,3),round(d+.12,3)]);out+=[a,np.zeros(7200)];pos+=d+.3
        M[l['id']].append(row)
    sf.write('/tmp/_s.wav',np.concatenate(out),24000)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/_s.wav','-b:a','64k',f"{app}/audio/{l['id']}.mp3"],check=True)
open(f'{app}/audio.js','w').write('// Tự tạo bởi tools/pack_audio.py: [bắt đầu, độ dài] tính bằng giây\nconst AUDIO='+json.dumps(M,separators=(',',':'))+';\n')
