"""Render one 11-second greeting. Paths are relative to the template root."""
import json
import math
import subprocess as sp
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

root = Path(__file__).resolve().parents[1]
def read(path):
    return json.loads(path.read_text(encoding="utf-8"))

manifest = read(root / "animation/template.json")
config = read(root / "animation/config.json")
if len(sys.argv) > 1:
    config.update(read(Path(sys.argv[1])))
target = Path(sys.argv[2]) if len(sys.argv) > 2 else root / "preview/sample.mp4"
for field in manifest["order_form"]:
    key = field["key"]
    if field.get("required") and not str(config[key] or "").strip():
        raise ValueError(key)
    if "max" in field and (len(config[key]) > field["max"] or "\n" in config[key]):
        raise ValueError(f"Use at most {field['max']} characters on one line for {key}")

layer = manifest["animation_layer"]
colors = layer["palettes"][config["palette"]]
card, gradient, greeting, signature = layer["elements"]
canvas = manifest["canvas"]
size = canvas["width"], canvas["height"]
fps = canvas["fps"]
duration = canvas["duration"]

def label(text, width, height, points, color, shadow=True):
    name = "NotoSerifSC-Semibold.ttf" if any(ord(c)>255 for c in text) else "LibreBaskerville.ttf"
    for n in range(points, 9, -1):
        font = ImageFont.truetype(str(root / "animation/fonts" / name), n)
        x, y, right, bottom = font.getbbox(text)
        if right-x <= width-4 and bottom-y <= height-4:
            break
    else:
        raise ValueError("Shorten text: " + text)
    out = Image.new("RGBA", (width,height))
    draw = ImageDraw.Draw(out)
    tx, ty = (width-right-x)//2, (height-bottom-y)//2
    if shadow:
        draw.text((tx+1,ty+2), text, font=font, fill=(0,0,0,195))
    draw.text((tx,ty), text, font=font, fill=color)
    return out

photo = ImageOps.exif_transpose(Image.open(root / config["photo"])).convert("RGB")
paper = Image.new("RGBA", (880,722), colors["card"])
paper.paste(ImageOps.fit(photo,(812,530),centering=(0.5,0.39)),(34,34))
paper.alpha_composite(label(config["caption"],800,105,46,colors["ink"],False),(40,584))
paper = paper.rotate(-card["angle_deg"], Image.Resampling.BICUBIC, expand=True)
shade = Image.new("RGBA",tuple(gradient["rect"][2:]))
for y in range(shade.height):
    ImageDraw.Draw(shade).line((0,y,719,y),fill=(0,0,0,round(255*gradient["opacity"]*y/shade.height)))
layers = [(gradient,shade)]
for field, entry, points in [("message",greeting,28),("sign",signature,17)]:
    layers.append((entry,label(config[field],*entry["rect"][2:],points,colors["text"])))

def progress(t, start, length):
    return max(0,min(1,(t-start)/length))

def overlay(frame, image, pos, opacity):
    if opacity <= 0:
        return
    if opacity < 1:
        image = image.copy()
        image.putalpha(image.getchannel("A").point(lambda p: round(p*opacity)))
    frame.alpha_composite(image,pos)

def draw_frame(t):
    frame = Image.new("RGBA",size)
    if t >= card["appear"]:
        (start,x,y0),(end,_,y1) = card["track"]
        p = progress(t,start,end-start)
        scale = (card["initial_width"]*(1-p)+card["width"]*p)/880
        image = paper.resize(tuple(round(v*scale) for v in paper.size),Image.Resampling.LANCZOS)
        pos = (x-image.width//2,round(y0+(y1-y0)*p)-image.height//2)
        overlay(frame,image,pos,progress(t,start,card["fade"]))
    for spec, image in layers:
        overlay(frame,image,tuple(spec["rect"][:2]),progress(t,spec["appear"],spec["fade"]))
    return frame

default = manifest["audio_layer"]["bgm"]["default"]
music = config["bgm"]
args = ["ffmpeg","-v","error","-y","-i",str(root/"video/base.mp4"),
        "-f","rawvideo","-pix_fmt","rgba","-s","720x1280","-r",str(fps),"-i","pipe:0"]
if music in ("none",None):
    args += ["-f","lavfi","-i","anullsrc=r=48000:cl=stereo"]
else:
    args += ["-i",str(root / (default if music=="default" else music))]
filters = ["[0:v][1:v]overlay=shortest=1:format=auto,format=yuv420p[v]"]
audio, codec = "2:a:0", "copy"
if config["voice"]:
    spec = manifest["audio_layer"]["voice"]
    voice = root / config["voice"]
    seconds = float(sp.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",str(voice)]))
    if not math.isfinite(seconds) or seconds > spec["max"]+0.03:
        raise ValueError("Voice must fit in five seconds")
    args += ["-i",str(voice)]
    start = spec["at"]
    filters += [f"[2:a]apad,volume={spec['duck_bgm_db']}dB:enable='between(t,{start},{start+seconds})'[bed]",
                f"[3:a]adelay={start*1000}:all=1[voice]",
                "[bed][voice]amix=inputs=2:normalize=0,alimiter=limit=0.97[a]"]
    audio, codec = "[a]", "aac"
elif music not in (default,"default"):
    filters.append("[2:a]apad[a]")
    audio, codec = "[a]", "aac"
args += ["-filter_complex",";".join(filters),"-map","[v]","-map",audio,"-t",str(duration),
         "-c:v","libx264","-crf","18","-c:a",codec,"-movflags","+faststart",str(target)]
with sp.Popen(args,stdin=sp.PIPE) as proc:
    for i in range(fps*duration):
        proc.stdin.write(draw_frame(i/fps).tobytes())
    proc.stdin.close()
    if proc.wait():
        raise SystemExit(proc.returncode)
