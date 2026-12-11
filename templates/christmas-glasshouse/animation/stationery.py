"""Procedural Christmas stationery, editable botanical ornament and typography."""
from PIL import Image,ImageDraw,ImageFont,ImageOps
from pathlib import Path
import math,numpy as np,json
ROOT=Path(__file__).resolve().parent.parent
CONFIG=json.loads((ROOT/"animation/config.json").read_text())
from pathlib import Path
def make_page(w,h,blank=False,progress=1.0,photo_progress=1.0):
 S=3;W,H=w*S,h*S
 rng=np.random.default_rng(12);noise=rng.normal(0,.9,(H,W,1));yy,xx=np.mgrid[:H,:W]
 vign=((xx/W-.5)**2+(yy/H-.5)**2)*7
 a=np.clip(np.array([250,242,223])+noise-vign[:,:,None],0,255).astype('uint8')
 im=Image.fromarray(a);d=ImageDraw.Draw(im)
 def line(pts,color,width=1):d.line([(int(x*S),int(y*S)) for x,y in pts],fill=color,width=max(1,int(width*S)))
 palettes={'classic':('#b49a60','#8b3037','#345b48'),'frost':('#9aaec2','#596c92','#30475b'),'berry':('#c49c68','#972e48','#4c5141')}
 gold,red,green=palettes[CONFIG['palette']]
 d.rectangle((14*S,14*S,(w-15)*S,(h-15)*S),outline=gold,width=2)
 d.rectangle((19*S,19*S,(w-20)*S,(h-20)*S),outline='#d9c9a4',width=1)
 def leaf(cx,cy,angle,length=13):
  ca,sa=math.cos(angle),math.sin(angle)
  pts=[]
  for u,v in [(0,0),(.30,-.22),(.70,-.20),(1,0),(.70,.20),(.30,.22)]:
   pts.append(((cx+(u*ca-v*sa)*length)*S,(cy+(u*sa+v*ca)*length)*S))
  d.polygon(pts,fill=green)
  line([(cx,cy),(cx+ca*length*.9,cy+sa*length*.9)],'#78917a',.35)
 def sprig(cx,cy,angle,n=7):
  dx,dy=math.cos(angle),math.sin(angle);line([(cx,cy),(cx+dx*60,cy+dy*60)],green,.8)
  for j in range(n):
   px=cx+dx*j*8;py=cy+dy*j*8
   leaf(px,py,angle-.85,12-j*.5);leaf(px,py,angle+.85,12-j*.5)
 for cx,cy,angle in [(21,61,-.6),(w-21,61,math.pi+.6),(25,h-45,.5),(w-25,h-45,math.pi-.5)]:
  sprig(cx,cy,angle)
  for dx,dy in [(0,0),(6,4),(-2,7)]:
   px,py=(cx+dx)*S,(cy+dy)*S;r=3*S;d.ellipse((px-r,py-r,px+r,py+r),fill=red)
   d.ellipse((px-S,py-S,px,py),fill='#e6b6a1')
 def star(x,y,r=4):
  line([(x-r,y),(x+r,y)],gold,.6);line([(x,y-r),(x,y+r)],gold,.6)
 for x,y in [(w/2,31),(w/2-38,38),(w/2+38,38),(39,h/2),(w-39,h/2)]:star(x,y)
 serif=str(Path(__file__).parent/'fonts/LibreBaskerville.ttf')
 italic=str(Path(__file__).parent/'fonts/LibreBaskerville.ttf')
 def text(s,x,y,size,color=green,center=False,index=0):
  f=ImageFont.truetype(serif,int(size*S),index=index)
  if center:x-=d.textlength(s,font=f)/(2*S)
  d.text((x*S,y*S),s,font=f,fill=color)
 text(CONFIG['kicker'],w/2,62,9,gold,True)
 text(CONFIG['title'],w/2,80,26,red,True)
 line([(w/2-47,119),(w/2-8,119)],gold,.6);star(w/2,119,3);line([(w/2+8,119),(w/2+47,119)],gold,.6)
 if not blank:
  lines=['Dear '+CONFIG['recipient']+',','']+CONFIG['line1'].splitlines()+CONFIG['line2'].splitlines()+['',CONFIG['salutation'],CONFIG['sign']]
  y=137
  remaining=int(sum(len(v) for v in lines)*max(0,min(1,progress)))
  for i,s in enumerate(lines):
   size=23 if s==CONFIG['sign'] else (21 if i==0 else 16)
   shown=s[:remaining]; remaining=max(0,remaining-len(s))
   text(shown,43,y,size,red if s==CONFIG['sign'] else green)
   y+=25 if s else 12
 # Wide instant-photo frame, preserved full supplied image.
 if photo_progress>0:
  cw=int((w-76)*S); pad=9*S; iw=cw-2*pad; ih=round(iw*2/3)
  ch=ih+pad+27*S
  card=Image.new('RGBA',(cw,ch),'#fffaf0'); cd=ImageDraw.Draw(card)
  src=Image.open(ROOT/CONFIG['photo']).convert('RGB')
  pic=ImageOps.contain(src,(iw,ih),Image.Resampling.LANCZOS)
  card.paste(pic,(pad+(iw-pic.width)//2,pad+(ih-pic.height)//2))
  cf=ImageFont.truetype(serif,10*S)
  caption=CONFIG['caption']
  cd.text(((cw-cd.textlength(caption,font=cf))/2,ih+pad+7*S),caption,font=cf,fill=red)
  card=card.rotate(-1.2,resample=Image.Resampling.BICUBIC,expand=True)
  alpha=max(0,min(1,photo_progress));card.putalpha(card.getchannel('A').point(lambda v:int(v*alpha)))
  px=(W-card.width)//2;py=int((h-273+(1-alpha)*12)*S)
  shadow=Image.new('RGBA',im.size)
  sd=ImageDraw.Draw(shadow);sd.rounded_rectangle((px+3*S,py+5*S,px+card.width+3*S,py+card.height+5*S),radius=3*S,fill=(65,45,26,int(28*alpha)))
  from PIL import ImageFilter
  im=Image.alpha_composite(im.convert('RGBA'),shadow.filter(ImageFilter.GaussianBlur(4*S)))
  im.alpha_composite(card,(px,py));im=im.convert('RGB');d=ImageDraw.Draw(im)
 text(CONFIG['date'],w/2,h-39,8,gold,True)
 return im.resize((w,h),Image.Resampling.LANCZOS)
