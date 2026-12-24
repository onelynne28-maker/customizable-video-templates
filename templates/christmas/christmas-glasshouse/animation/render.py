from pathlib import Path
import sys,subprocess,math
import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
R=Path(__file__).resolve().parent.parent
base=R/'video/base.mp4';cap=cv2.VideoCapture(str(base));w=int(cap.get(3));h=int(cap.get(4));fps=cap.get(5)
blank='--blank' in sys.argv
out=R/'preview/silent-render.mp4'
pw,ph=int(w*.80),int(h*.72);x=(w-pw)//2;y=int(h*.12)
from stationery import make_page
plate=make_page(384,615,blank).resize((pw,ph),Image.Resampling.LANCZOS)
plate.save(R/'preview/stationery.png')
page=cv2.cvtColor(np.array(plate),cv2.COLOR_RGB2BGR)
p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{w}x{h}','-r',str(fps),'-i','-','-i',str(base),'-map','0:v','-map','1:a?','-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-t','15','-movflags','+faststart',str(out)],stdin=subprocess.PIPE)
i=0
while True:
 ok,frame=cap.read()
 if not ok:break
 t=i/fps
 if t>=10.75:
  a=min(1,(t-10.75)/.65);a=a*a*(3-2*a)
  hsv=cv2.cvtColor(frame,cv2.COLOR_BGR2HSV);mask=cv2.inRange(hsv,np.array([0,0,130]),np.array([42,115,255]));roi=np.zeros_like(mask);roi[int(h*.13):int(h*.85),int(w*.05):int(w*.97)]=255;mask&=roi
  cs,_=cv2.findContours(mask,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE);m=np.zeros_like(mask)
  for c in cs:
   if cv2.contourArea(c)>w*h*.05:cv2.drawContours(m,[c],-1,255,-1)
  m=cv2.dilate(m,np.ones((9,9),np.uint8))
  clean=cv2.inpaint(frame,m,13,cv2.INPAINT_TELEA)
  layer=clean.copy();shadow=np.zeros((h,w),np.uint8);cv2.rectangle(shadow,(x+5,y+7),(x+pw+5,y+ph+7),100,-1);shadow=cv2.GaussianBlur(shadow,(19,19),0)[:,:,None]/255
  layer=(layer*(1-shadow*.5)).astype(np.uint8)
  progress=max(0,min(1,(t-11.4)/1.9))
  photo_progress=max(0,min(1,(t-13.0)/.65));photo_progress=photo_progress*photo_progress*(3-2*photo_progress)
  dynamic=make_page(384,615,blank,progress,photo_progress).resize((pw,ph),Image.Resampling.LANCZOS)
  layer[y:y+ph,x:x+pw]=cv2.cvtColor(np.array(dynamic),cv2.COLOR_RGB2BGR)
  cv2.rectangle(layer,(x,y),(x+pw-1,y+ph-1),(180,204,220),1)
  frame=cv2.addWeighted(frame,1-a,layer,a,0)
  if abs(t-13)<.5/fps:cv2.imwrite(str(R/'preview/cover.jpg'),frame)
 p.stdin.write(frame.tobytes());i+=1
p.stdin.close();p.wait();cap.release();print(out)

# Sound is always a separate layer; base video contains no audio.
import json
cfg=json.loads((R/'animation/config.json').read_text())
cmd=['ffmpeg','-y','-v','error','-i',str(out)]
inputs=[]
for key in ['bgm','voice']:
 if cfg.get(key):
  f=(R/cfg[key]).resolve()
  if not f.is_file():raise ValueError('Missing '+key+' file: '+str(f))
  cmd+=['-i',str(f)];inputs.append(key)
if cfg.get('extra_sfx',False):
 cmd+=['-i',str(R/'audio/sfx/magic-chime.wav')];inputs.append('sfx')
if not inputs:
 cmd+=['-f','lavfi','-i','anullsrc=r=48000:cl=stereo'];inputs.append('silence')
filters=[];labels=[]
for n,key in enumerate(inputs,1):
 if key=='bgm':f='apad,atrim=duration=15,volume='+('1.0' if cfg['bgm']=='audio/happywan-original.m4a' else '0.16')
 elif key=='voice':f='atrim=duration=4,adelay=11000|11000,apad,atrim=duration=15'
 elif key=='silence':f='atrim=duration=15'
 else:f='adelay=6500|6500,apad,atrim=duration=15,volume=0.3'
 filters.append(f'[{n}:a]{f}[a{n}]');labels.append(f'[a{n}]')
if 'bgm' in inputs and 'voice' in inputs:
 b=inputs.index('bgm')+1;v=inputs.index('voice')+1
 filters.append(f'[a{v}]asplit=2[vduck][vmain]')
 filters.append(f'[a{b}][vduck]sidechaincompress=threshold=0.02:ratio=8:attack=20:release=300[ducked]')
 labels=[('[ducked]' if x==f'[a{b}]' else '[vmain]' if x==f'[a{v}]' else x) for x in labels]
filters.append(''.join(labels)+f'amix=inputs={len(labels)}:normalize=0,alimiter=limit=0.95[mix]')
cmd+=['-filter_complex',';'.join(filters),'-map','0:v','-map','[mix]','-c:v','copy','-c:a','aac','-t','15','-movflags','+faststart',str(R/'preview/sample.mp4')]
subprocess.run(cmd,check=True)
