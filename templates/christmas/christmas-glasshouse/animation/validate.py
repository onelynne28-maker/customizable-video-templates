from pathlib import Path
import json
from PIL import ImageFont
R=Path(__file__).resolve().parent.parent
j=json.loads((R/'animation/config.json').read_text());spec=json.loads((R/'animation/template.json').read_text())
f=ImageFont.truetype(str(R/'animation/fonts/LibreBaskerville.ttf'),48)
for field in spec['order_form']:
 k=field['key'];v=j.get(k)
 if field.get('required'):assert v, f'{k} is required'
 if v and field.get('type')=='text':assert len(v)<=field['max'],f'{k} too long'
for k in ['line1','line2']:
 lines=j[k].splitlines();assert len(lines)<=2,f'{k}: max 2 lines'
 for line in lines:assert len(line)<=30 and f.getlength(line)<=900,f'{k}: line too wide'
for k in ['photo','voice','bgm']:
 if j.get(k):assert (R/j[k]).is_file(),f'Missing {k}'
assert j['palette'] in ['classic','frost','berry']
print('Configuration validated')
import subprocess
for k in ['voice','bgm']:
 if j.get(k):
  meta=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','json',str(R/j[k])]))
  if k=='voice':assert float(meta['format']['duration'])<=4,'voice must be <=4 seconds'
