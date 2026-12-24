import json, subprocess, pathlib, sys, math
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps
R=pathlib.Path(__file__).resolve().parent
C=json.load(open(R/(sys.argv[1] if len(sys.argv)>1 else 'config.json')))
if len(C['lines'])!=4:raise ValueError('Exactly four body lines required')
W,H,FPS=720,1280,30
fonts=R/'animation/fonts'
def font(n,s): return ImageFont.truetype(str(fonts/n),s)
serif=lambda s:font('LibreBaskerville.ttf',s)
script=lambda s:font('GreatVibes-Regular.ttf',s)
# transparent decoration/content layer: original paper texture remains visible
S=3; cw,ch=360,440
card=Image.new('RGBA',(cw*S,ch*S)); d=ImageDraw.Draw(card)
def line(points,fill,width=1):d.line([(int(x*S),int(y*S)) for x,y in points],fill=fill,width=width*S)
def centered(txt,y,f,fill):
 b=d.textbbox((0,0),txt,font=f)
 if b[2]-b[0]>310*S:raise ValueError('Text exceeds letter width: '+txt)
 d.text(((cw*S-(b[2]-b[0]))/2-b[0],y*S),txt,font=f,fill=fill)
# restrained holly sprigs drawn as vector ornaments
def holly(x,y,flip=1):
 for dx,dy in [(0,0),(12,-7),(24,-11)]:
  px,py=x+dx*flip,y+dy
  d.ellipse(((px-9)*S,(py-4)*S,(px+9)*S,(py+4)*S),fill='#315C45')
 for dx,dy in [(6,1),(13,4),(10,-3)]:
  px,py=x+dx*flip,y+dy;d.ellipse(((px-3)*S,(py-3)*S,(px+3)*S,(py+3)*S),fill='#A63738')
holly(38,26);holly(322,26,-1)
centered(C['title'],38,script(36*S),'#8C3037')
centered(C['recipient'],87,serif(13*S),'#365442')
# Decorative central Christmas tree, authored vector ornament
for width,y in [(16,131),(25,147),(34,165)]:
 d.polygon([(180*S,(y-20)*S),((180-width)*S,(y+6)*S),((180+width)*S,(y+6)*S)],fill='#315C45')
d.rectangle((177*S,171*S,183*S,182*S),fill='#A77C45')
for x,y in [(170,148),(188,160),(178,169)]:
 d.ellipse(((x-2)*S,(y-2)*S,(x+2)*S,(y+2)*S),fill='#B84640')
line([(180,108),(180,121)],'#B69253');line([(174,114),(186,114)],'#B69253')
for i,t in enumerate(C['lines']):centered(t,216+i*28,serif(15*S),'#354A3C')
line([(125,351),(235,351)],'#B69253')
centered(C['signature'],363,script(28*S),'#8C3037')
for x,y in [(27,108),(331,108),(28,374),(332,374)]:
 line([(x-3,y),(x+3,y)],'#B69253');line([(x,y-3),(x,y+3)],'#B69253')
card=card.resize((cw,ch),Image.Resampling.LANCZOS)
source=R/'video/base.mp4'
audio=R/'audio/generated.m4a'
dec=subprocess.Popen(['ffmpeg','-loglevel','error','-i',str(source),'-vf','fps=30','-t','15','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
out=R/'preview/sample.mp4'
enc=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','720x1280','-r','30','-i','-','-i',str(audio),'-map','0:v','-map','1:a:0','-t','15','-c:v','libx264','-crf','18','-preset','fast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',str(out)],stdin=subprocess.PIPE)
track=[]; smooth=None
for i in range(450):
 raw=dec.stdout.read(W*H*3)
 if len(raw)!=W*H*3:break
 arr=np.frombuffer(raw,dtype=np.uint8).reshape(H,W,3); im=Image.fromarray(arr).convert('RGBA'); t=i/FPS
 if t>=10:
  # detect warm ivory paper in upper-middle region, excluding box and forest
  a=arr[180:840,100:620].astype(float)
  mask=(a[:,:,0]>175)&(a[:,:,1]>155)&(a[:,:,2]>110)&(a[:,:,0]>a[:,:,2]*1.06)
  ys=np.where(mask.sum(axis=1)>160)[0]
  if len(ys)>150:
   y0,y1=int(ys[0]+180),int(ys[-1]+180)
   xs=np.where(mask[ys].sum(axis=0)>len(ys)*.72)[0]
   if len(xs)>130:
    box=np.array([xs[0]+100+21,y0+25,xs[-1]+100-21,y1-24],float)
    smooth=box if smooth is None else smooth*.15+box*.85
  if smooth is not None:
   x0,y0,x1,y1=map(int,smooth)
   # Paper finishes changing size near 12s. Content stays invisible until then.
   # Each block has its own smooth fade; no lagging scale during ascent.
   reveal=card.copy()
   alpha=np.array(reveal.getchannel('A'),dtype=float)
   def ease(start,dur=.55):
    u=min(1,max(0,(t-start)/dur)); return u*u*(3-2*u)
   rows=[(0,36,12.0),(36,84,12.08),(84,108,12.35),(108,205,12.45),
         (205,244,12.65),(244,272,12.8),(272,300,12.95),(300,341,13.1),
         (341,440,13.3)]
   for ya,yb,start in rows:alpha[ya:yb]*=ease(start)
   reveal.putalpha(Image.fromarray(alpha.astype('uint8')))
   layer=reveal.resize((max(1,x1-x0),max(1,y1-y0)),Image.Resampling.LANCZOS)
   im.alpha_composite(layer,(x0,y0)); track.append([round(t,3),x0,y0,x1,y1])
 if i==405:im.convert('RGB').save(R/'preview/cover.jpg',quality=95)
 enc.stdin.write(im.convert('RGB').tobytes())
enc.stdin.close(); enc.wait(); dec.wait()
json.dump(track,open(R/'animation/letter-track.json','w'))
if enc.returncode:raise SystemExit(enc.returncode)
print(out)
