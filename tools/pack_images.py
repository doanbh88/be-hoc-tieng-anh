"""Gói img/*.webp vào images-1.js, images-2.js. Chạy trong thư mục app."""
import glob,base64,os
f=sorted(glob.glob('img/*.webp'));h=len(f)//2
for n,p in((1,f[:h]),(2,f[h:])):
    open(f'images-{n}.js','w').write('window.IMG??={};\n'+''.join(f"IMG['{os.path.basename(x)[:-5]}']='data:image/webp;base64,{base64.b64encode(open(x,'rb').read()).decode()}';\n" for x in p))
