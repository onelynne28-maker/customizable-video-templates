import pathlib,json,subprocess
r=pathlib.Path(__file__).resolve().parent;c=json.loads((r/'animation/config.json').read_text())
for k in ['recipient','title','line1','line2','signature']:(r/'animation/assets'/(k+'.txt')).write_text(c[k])
for key,limit in [('title',24),('recipient',24),('line1',28),('line2',28),('signature',24)]:
 if not isinstance(c.get(key),str) or len(c[key])>limit or '\n' in c[key]: raise ValueError(f'{key}: one line, max {limit} characters')

# Draw each editable line on the moving paper layer, with staggered opacity and lift.
schedule=[('title',50,45,7.65),('recipient',27,125,7.85),('line1',28,200,8.10),('line2',28,243,8.35),('signature',34,345,8.65)]
letter_filters=[]
for key,size,y,start in schedule:
 font=r/'animation/fonts'/('GreatVibes-Regular.ttf' if key in ['title','signature'] else 'LibreBaskerville.ttf')
 u=f'clip((t-{start})/0.45,0,1)'
 letter_filters.append(f"drawtext=fontfile={font}:textfile={r/'animation/assets'/(key+'.txt')}:fontsize={size}:fontcolor=0x542c29:x=(w-tw)/2:y='{y}+8*pow(1-{u},2)':alpha='{u}*{u}*(3-2*{u})'")
f="[0:v]fps=30[bg];[1:v]format=rgba,"+','.join(letter_filters)+",scale=w='max(2,trunc(600*(0.35+0.65*clip((t-7)/0.8,0,1))/2)*2)':h='max(2,trunc(470*(0.35+0.65*clip((t-7)/0.8,0,1))/2)*2)':eval=frame,fade=t=in:st=7:d=0.25:alpha=1[letter];[bg][letter]overlay=x=(W-w)/2:y='680+120*pow(max(0,1-(t-7)/0.8),3)':enable=gte(t\\,7):shortest=1[out]"
subprocess.run(['ffmpeg','-loglevel','error','-i',str(r/'video/base.mp4'),'-loop','1','-framerate','30','-i',str(r/'animation/assets/letter-base.png'),'-i',str(r/'audio/original.m4a'),'-filter_complex',f,'-map','[out]','-map','2:a:0','-t','10.08','-c:v','libx264','-crf','18','-preset','fast','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart','-y',str(r/'preview/sample.mp4')],check=True)
