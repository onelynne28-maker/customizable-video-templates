"""Render personalized greeting; Python + Pillow + numpy + OpenCV + ffmpeg."""
from pathlib import Path
import json,sys,subprocess,tempfile,textwrap
import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
R=Path(__file__).resolve().parent
def run(*a):subprocess.run(a,check=True)
def duration(p):return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(p)]))
c=json.loads(Path(sys.argv[1] if len(sys.argv)>1 else R/'animation/config.json').read_text())
for key,limit in [('recipient',20),('greeting',60)]:
 if not isinstance(c.get(key),str) or not c[key].strip() or len(c[key])>limit:raise ValueError(f'{key}: required, max {limit}')
voice=Path(c['voice']).resolve() if c.get('voice') else None
vd=duration(voice) if voice else 0
if vd>8.001:raise ValueError('Voice must be at most 8 seconds')
end=max(12,10.45+vd)
output=Path(sys.argv[2] if len(sys.argv)>2 else R/'preview/custom.mp4').resolve()
with tempfile.TemporaryDirectory() as td:
 t=Path(td); ink=Image.new('RGBA',(1920,1120));d=ImageDraw.Draw(ink)
 lines=['To '+c['recipient']]+textwrap.wrap(c['greeting'],width=21)
 size=160
 while True:
  f=ImageFont.truetype(str(R/'animation/fonts/PatrickHand.ttf'),size)
  if max(d.textbbox((0,0),s,font=f)[2] for s in lines)<1680 and len(lines)*size*1.4<1000:break
  size-=2
 for i,s in enumerate(lines):d.text((960,180+i*size*1.4),s,font=f,anchor='mt',fill='#731a1a')
 rgba=np.array(ink)
 mat=cv2.getPerspectiveTransform(np.float32([[0,0],[1919,0],[1919,1119],[0,1119]]),np.float32([[118,795],[600,780],[616,1060],[119,1074]]))
 fixed=cv2.warpPerspective(rgba,mat,(720,1280))
 cap=cv2.VideoCapture(str(R/'video/card.mp4'));w=cv2.VideoWriter(str(t/'card.avi'),cv2.VideoWriter_fourcc(*'FFV1'),30,(720,1280));idx=0
 while idx<120:
  ok,frame=cap.read()
  if not ok:raise RuntimeError('Card source shorter than 4s')
  a=np.clip((idx/30-2.45)/.3,0,1);a=a*a*(3-2*a);alpha=fixed[:,:,3:4]/255*a
  frame=(frame*(1-alpha)+fixed[:,:,:3][:,:,::-1]*alpha).astype('uint8');w.write(frame);idx+=1
 cap.release();w.release()
 args=['ffmpeg','-y','-loglevel','error','-i',str(R/'video/dance.mp4'),'-i',str(t/'card.avi'),'-loop','1','-i',str(R/'animation/title.png'),'-i',str(R/'reference/sample-mix.m4a')]
 if voice:args+=['-i',str(voice)]
 vf=f'[0:v]trim=duration=8,setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1:a=0,tpad=stop_mode=clone:stop_duration={end-12}[base];[2:v]scale=720:1280,format=rgba,fade=t=in:st=1.15:d=0.25:alpha=1[title];[base][title]overlay=shortest=1[v];'
 if voice:
  vf+=f'[3:a]apad,atrim=duration={end},volume=0.316:enable=\'between(t,10.45,{end})\'[bg];[4:a]adelay=10450|10450,apad,atrim=duration={end}[voice];[bg][voice]amix=inputs=2:normalize=0,alimiter=limit=0.95[audio]'
 else:vf+=f'[3:a]apad,atrim=duration={end}[audio]'
 args+=['-filter_complex',vf,'-map','[v]','-map','[audio]','-t',str(end),'-r','30','-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-movflags','+faststart',str(output)]
 run(*args)
