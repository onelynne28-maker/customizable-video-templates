#!/usr/bin/env python3
"""Compose the editable greeting into an existing 15-second moving base.

Requires Python 3.10+, FFmpeg (drawtext/libfreetype) and FFprobe. No pip packages.
All overlay time is included in the 15-second output. This does not generate
the production base, retime shorter footage, or add a still-image extension.
"""
import argparse
import json
import math
import re
import shutil
import struct
import subprocess
import tempfile
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WIDTH, HEIGHT, FPS, SECONDS = 720, 1280, 30, 15


def probe(path):
    result = subprocess.run(
        ["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)],
        check=True, capture_output=True, text=True,
    )
    return json.loads(result.stdout)


def source_path(value, config_dir):
    p = Path(value).expanduser()
    return p.resolve() if p.is_absolute() else (config_dir / p).resolve()


def validate_config(config):
    if config.get("duration_seconds", SECONDS) != SECONDS:
        raise ValueError("duration_seconds must be 15; the greeting is included in those 15 seconds.")
    if config.get("language", "en") != "en":
        raise ValueError("This bundled font/layout is for English and Latin-script names.")
    if not re.fullmatch(r"[0-9]{4}", str(config.get("year", ""))):
        raise ValueError("year must contain exactly four digits.")
    lines = config.get("message_lines")
    if not isinstance(lines, list) or not 1 <= len(lines) <= 2:
        raise ValueError("message_lines must contain one or two lines.")
    fields = [("title", 20, True), ("recipient", 24, False), ("signature", 28, False)]
    for key, maximum, required in fields:
        value = config.get(key, "")
        if not isinstance(value, str) or (required and not value.strip()) or len(value) > maximum:
            raise ValueError(f"{key} must be text, at most {maximum} characters.")
    for line in lines:
        if not isinstance(line, str) or not line.strip() or len(line) > 38:
            raise ValueError("Each message line must contain 1–38 characters.")
    values = [str(config["year"]), *lines, *(config.get(k, "") for k, _, _ in fields)]
    if any("\n" in v or "\r" in v for v in values):
        raise ValueError("Each field must be a single line; use message_lines for line breaks.")
    # ASCII accents and common Latin punctuation are covered by the bundled font.
    if any(ord(c) > 0x024F and c not in "’‘“”–—…" for v in values for c in v):
        raise ValueError("Use Latin-script text without emoji, or supply an adapted font/layout.")
    volume = config.get("bgm_volume", 0.18)
    if isinstance(volume, bool) or not isinstance(volume, (int, float)) or not 0 <= volume <= 1:
        raise ValueError("bgm_volume must be between 0 and 1.")


def gradient_png(path):
    """Original transparent navy readability gradient; no image dependencies."""
    raw = bytearray()
    for y in range(HEIGHT):
        fade_in = max(0.0, min(1.0, (y - 130) / 100))
        fade_out = max(0.0, min(1.0, (850 - y) / 160))
        alpha = int(0.28 * 255 * fade_in * fade_out)
        raw.extend(b"\x00" + bytes((16, 44, 69, alpha)) * WIDTH)

    def chunk(kind, data):
        return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data) & 0xFFFFFFFF)

    path.write_bytes(
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", struct.pack(">IIBBBBB", WIDTH, HEIGHT, 8, 6, 0, 0, 0))
        + chunk(b"IDAT", zlib.compress(raw))
        + chunk(b"IEND", b"")
    )


def text_layout(config):
    items = [
        ("2027", 66, 170, 9.0, "FFE6A0"),
        ("Happy New Year", 76, 265, 9.1, "FFF0BA"),
        (config.get("recipient", ""), 25, 385, 9.35, "FFF3D8"),
    ]
    for i, line in enumerate(config["message_lines"]):
        items.append((line, 25, 443 + i * 42, 9.55 + i * 0.12, "FFF3D8"))
    items.append((config.get("signature", ""), 23, 555, 9.85, "E8C77A"))
    return [item for item in items if item[0]]


def prepare_text(work, config):
    shutil.copyfile(ROOT / "animation/fonts/LibreBaskerville.ttf", work / "font.ttf")
    shutil.copyfile(ROOT / "animation/fonts/GreatVibes-Regular.ttf", work / "script.ttf")
    filters = []
    for i, (text, size, y, start, color) in enumerate(text_layout(config)):
        name = f"line-{i}.txt"
        (work / name).write_text(text, encoding="utf-8")
        font = "script.ttf" if i < 2 else "font.ttf"
        draw = f"drawtext=fontfile={font}:textfile={name}:expansion=none:fontsize={size}"
        measurement = subprocess.run(
            ["ffmpeg", "-hide_banner", "-v", "debug", "-f", "lavfi", "-i",
             f"color=s={WIDTH}x{HEIGHT}:r=1:d=1", "-vf", draw + ":x=0:y=0",
             "-frames:v", "1", "-f", "null", "-"],
            cwd=work, capture_output=True, text=True,
        )
        match = re.search(r"text_w:(\d+).*?text_h:(\d+)", measurement.stderr)
        if measurement.returncode or not match:
            raise RuntimeError("FFmpeg could not measure text. Ensure drawtext/libfreetype is available.")
        width, height = map(int, match.groups())
        if width > 576 or y + height > 790:
            raise ValueError(f"Shorten text to fit the safe zone: {text!r} (measured width {width}px)")
        alpha = f"if(lt(t,{start}),0,min(1,(t-{start})/0.35))"
        if i < 2:
            filters.append(draw + f":fontcolor=0xE8C77A@0.25:x=(w-text_w)/2:y={y}:borderw=5:bordercolor=0xF6C85F@0.10:alpha='{alpha}'")
        filters.append(draw + f":fontcolor=0x{color}:x=(w-text_w)/2:y={y}"
                       + f":alpha='{alpha}':shadowcolor=black@0.35:shadowx=0:shadowy=2")
    for k, (x, y) in enumerate([(95,280),(620,310),(280,190),(450,230),(150,335),(580,265)]):
        a = f"if(lt(t,9),0,min(1,(t-9)/0.4)*pow(max(0,sin((t-9)*3.5+{k})),14))"
        filters.append(f"drawtext=fontfile=font.ttf:text=+:fontsize=28:fontcolor=0xFFF9DE:x={x}:y={y}:alpha='{a}':shadowcolor=0xFFD77A@0.7:shadowx=2:shadowy=2")
    return filters


def render(args):
    config_path = args.config.resolve()
    config = json.loads(config_path.read_text(encoding="utf-8"))
    config.update(year="2027", title="Happy New Year")
    validate_config(config)
    base = args.base.resolve()
    output = args.output.resolve()
    if output == base:
        raise ValueError("Output must not overwrite the moving base.")
    if not base.is_file():
        raise ValueError(f"Moving base not available yet: {base}")
    info = probe(base)
    video = next((s for s in info["streams"] if s["codec_type"] == "video"), None)
    if not video:
        raise ValueError("Base must contain a video stream.")
    duration = float(video.get("duration") or info["format"]["duration"])
    if duration + 0.001 < SECONDS:
        raise ValueError("Base must provide all 15 seconds; this renderer never freezes or extends it.")
    if abs(video["width"] / video["height"] - 9 / 16) > 0.005:
        raise ValueError("Base must use a 9:16 composition.")
    audio_files = {}
    for key in ("bgm", "voice"):
        if config.get(key):
            audio_files[key] = source_path(config[key], config_path.parent)
            if not audio_files[key].is_file():
                raise ValueError(f"Missing {key}: {audio_files[key]}")
            if key == "voice" and float(probe(audio_files[key])["format"]["duration"]) > 8.05:
                raise ValueError("Voice recording must be no longer than 8 seconds.")
            if not any(s["codec_type"] == "audio" for s in probe(audio_files[key])["streams"]):
                raise ValueError(f"{key} must contain an audio stream.")

    with tempfile.TemporaryDirectory(prefix="one-little-spark-") as directory:
        work = Path(directory)
        text_filters = prepare_text(work, config)
        if args.validate_only:
            print(json.dumps({"valid": True, "duration_seconds": 15, "greeting_window": [9, 15]}))
            return
        command = ["ffmpeg", "-hide_banner", "-v", "error", "-y", "-i", str(base)]
        graph = [f"[0:v]fps={FPS},scale={WIDTH}:{HEIGHT},setsar=1,setpts=PTS-STARTPTS[base]"]
        index = 1
        if config.get("readability_gradient", True):
            gradient_png(work / "gradient.png")
            command += ["-loop", "1", "-framerate", str(FPS), "-i", "gradient.png"]
            graph += ["[1:v]format=rgba,fade=t=in:st=9:d=0.35:alpha=1[shade]",
                      "[base][shade]overlay=shortest=1:format=auto[shaded]"]
            video_label = "shaded"
            index += 1
        else:
            video_label = "base"
        graph.append(f"[{video_label}]" + ",".join(text_filters) + "[outv]")
        audio_labels = []
        for key, path in audio_files.items():
            command += ["-i", str(path)]
            if key == "voice":
                audio_filter = "atrim=duration=8,asetpts=PTS-STARTPTS,adelay=7000:all=1,apad,atrim=duration=15"
            else:
                volume = float(config.get("bgm_volume", 0.18))
                audio_filter = f"asetpts=PTS-STARTPTS,apad,atrim=duration=15,volume={volume}"
                if "voice" in audio_files:
                    audio_filter += ",volume=0.316:enable='between(t,7,15)'"
            graph.append(f"[{index}:a]{audio_filter}[{key}]")
            audio_labels.append(f"[{key}]")
            index += 1
        if not audio_labels:
            command += ["-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo"]
            graph.append(f"[{index}:a]atrim=duration=15[silence]")
            audio_labels = ["[silence]"]
        graph.append("".join(audio_labels)
                     + f"amix=inputs={len(audio_labels)}:normalize=0,alimiter=limit=0.95,"
                       "afade=t=out:st=14.7:d=0.3[outa]")
        (work / "filters.txt").write_text(";\n".join(graph), encoding="utf-8")
        output.parent.mkdir(parents=True, exist_ok=True)
        command += ["-filter_complex_script", "filters.txt", "-map", "[outv]", "-map", "[outa]",
                    "-frames:v", str(FPS * SECONDS), "-t", str(SECONDS), "-c:v", "libx264",
                    "-preset", "fast", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac",
                    "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", str(output)]
        subprocess.run(command, cwd=work, check=True)
    result = probe(output)
    v = next(s for s in result["streams"] if s["codec_type"] == "video")
    a = [s for s in result["streams"] if s["codec_type"] == "audio"]
    if (v["width"], v["height"], v["r_frame_rate"], int(v.get("nb_frames", 0))) != (720, 1280, "30/1", 450):
        raise RuntimeError("Output failed resolution/frame-count verification.")
    if len(a) != 1 or not math.isclose(float(result["format"]["duration"]), 15, abs_tol=0.05):
        raise RuntimeError("Output failed duration/single-audio-stream verification.")
    print(json.dumps({"output": str(output), "seconds": 15, "frames": 450,
                      "greeting_window": [9, 15], "audio_streams": 1}, ensure_ascii=False))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--config", type=Path, default=ROOT / "animation/config.json")
    parser.add_argument("--base", type=Path, default=ROOT / "video/base.mp4")
    parser.add_argument("--output", type=Path, default=ROOT / "preview/sample.mp4")
    parser.add_argument("--validate-only", action="store_true")
    try:
        render(parser.parse_args())
    except (ValueError, RuntimeError, subprocess.CalledProcessError) as error:
        raise SystemExit(str(error))
