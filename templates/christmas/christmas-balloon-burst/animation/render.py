from pathlib import Path
import subprocess
ROOT=Path(__file__).resolve().parent.parent
import json,os
config=json.loads((ROOT/"animation/config.json").read_text())
fonts='/System/Library/Fonts/Supplemental/'
if not Path(fonts+'Georgia Italic.ttf').exists(): fonts=str(ROOT/'animation/fonts')+'/'
lines=[(config['greeting'][0],'Georgia Italic.ttf',118,300),(config['greeting'][1],'Georgia Italic.ttf',108,435),(config['dedication'].format(recipient=config['recipient']),'Brush Script.ttf',100,585)]
lines=[(text, font if Path(fonts+font).exists() else ('GreatVibes-Regular.ttf' if font=='Brush Script.ttf' else 'LibreBaskerville.ttf'),size,y) for text,font,size,y in lines]
for text,_,_,_ in lines:
 if any(c in text for c in "'\\:%") or len(text)>20: raise ValueError('Use up to 20 letters, spaces and simple punctuation per line.')
draw=''.join(",drawtext=fontfile='%s%s':text='%s':fontsize=%s:fontcolor=0xFFF36A:x=(w-text_w)/2:y=%s"%(fonts,font,text,size,y) for text,font,size,y in lines)
filters=["color=c=black@0.15:s=720x1280:r=24:d=12.1,format=rgba,fade=t=in:st=9:d=0.8:alpha=1[shade]", "[0:v][shade]overlay=shortest=1,format=gbrp[base]", "color=c=black:s=720x1280:r=24:d=12.1,format=gbrp"+draw+",split=3[sharp][near][wide]", "[near]gblur=sigma=7[halo1]", "[wide]gblur=sigma=24,eq=brightness=0.015[halo2]", "[sharp][halo1]blend=all_mode=addition[lit]", "[lit][halo2]blend=all_mode=addition,fade=t=in:st=9.1:d=0.9[text]", "[base][text]blend=all_mode=screen:shortest=1,format=yuv420p[out]"]
graph=';\n'.join(filters).replace('black@0.15','black@'+str(config['darkness'])).replace('st=9.1:d=0.9', 'st='+str(config['overlay_start'])+':d='+str(config['fade_seconds'])).replace('0xFFF36A','0x'+config['color'].lstrip('#'))
(ROOT/'animation/text-overlay.ffgraph').write_text(graph)
subprocess.run(['ffmpeg','-y','-v','error','-i',str(ROOT/'video/base.mp4'),'-i',str(ROOT/'audio/original.m4a'),'-filter_complex_script',str(ROOT/'animation/text-overlay.ffgraph'),'-map','[out]','-map','1:a:0','-c:v','libx264','-crf','18','-preset','medium','-c:a','copy','-t','12.042','-movflags','+faststart',str(ROOT/'preview/sample.mp4')],check=True)
