"""Tạo thư mục docs/ cho GitHub Pages (web app cài được, chạy không cần mạng) từ mã nguồn. Chạy trong thư mục dự án."""
import os,shutil,json,hashlib,glob
D='docs';shutil.rmtree(D,ignore_errors=True);os.makedirs(D+'/img')
for f in('data.js','audio.js','images-1.js','images-2.js'):shutil.copy(f,D)
shutil.copy('img/1f425.webp',D+'/img');shutil.copytree('audio',D+'/audio');shutil.copytree('pwa/fonts',D+'/fonts');shutil.copytree('pwa/icons',D+'/icons')
s=open('index.html').read()
def r(a,b):
    global s;assert s.count(a)==1,a;s=s.replace(a,b)
r('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&display=swap">','<link rel="stylesheet" href="fonts/baloo.css">')
r('<link rel="apple-touch-icon" href="img/1f425.webp">','<link rel="apple-touch-icon" href="icons/180.png"><link rel="icon" href="icons/192.png"><link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#58c4fb"><meta name="robots" content="noindex">')
r('Mở app bằng Safari trên iPad rồi bấm nút dưới, chọn “Cho phép” khi được hỏi. Trang có thể tự tải lại một lần. Sau đó bấm lại và nói thử “hello”.','Bấm nút dưới, chọn “Cho phép” khi được hỏi rồi nói thử “hello”. Nếu iPad không nhận dạng được giọng nói, bước Nói sẽ tự chuyển sang thu giọng và nghe lại.')
r('Trong app Claude không dùng được micro, hãy mở bằng Safari. Nếu đã ở Safari: bấm nút bên trái thanh địa chỉ, chọn cài đặt trang web rồi cho phép Micro.','Bước Nói sẽ chuyển sang thu giọng nếu có thể. Để bật lại, vào Cài đặt của iPad, chọn Safari rồi cho phép Micro.')
r('<claude-share></claude-share>','')
r('</body>',open('pwa/install.html').read()+'</body>')
open(D+'/index.html','w').write(s)
json.dump({"name":"Bé học tiếng Anh","short_name":"Tiếng Anh","lang":"vi","id":"./","start_url":"./","scope":"./","display":"standalone","background_color":"#8bdcff","theme_color":"#58c4fb","icons":[{"src":f"icons/{n}.png","sizes":f"{n}x{n}","type":"image/png","purpose":p} for n in(192,512) for p in("any","maskable")]},open(D+'/manifest.webmanifest','w'),ensure_ascii=False)
F=sorted(f for f in glob.glob(D+'/**',recursive=True) if os.path.isfile(f))
v=hashlib.sha1(b''.join(open(f,'rb').read() for f in F)).hexdigest()[:10]
open(D+'/sw.js','w').write(open('pwa/sw.js').read().replace('__V__',v).replace('__FILES__',json.dumps(['./']+[f[len(D)+1:] for f in F])))
open(D+'/.nojekyll','w').close();print(len(F),'files',v)
