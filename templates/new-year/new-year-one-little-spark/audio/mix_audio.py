#!/usr/bin/env python3
"""Rebuild the default 15-second mix from the bundled independent audio."""
from pathlib import Path
import subprocess
r=Path(__file__).resolve().parents[1]
f="[0:a]atrim=duration=15,asetpts=PTS-STARTPTS,volume=0.28,volume=0.45:enable='between(t,4.6,6.3)',afade=t=out:st=14.4:d=0.6[m];[1:a]silenceremove=start_periods=1:start_duration=0.01:start_threshold=-45dB,asetpts=PTS-STARTPTS,asplit=2[b1][b2];[b1]volume=0.65,adelay=4800:all=1[b];[b2]volume=0.10,adelay=9000:all=1[c];[2:a]asetpts=PTS-STARTPTS,volume=0.38,afade=t=out:st=3:d=3,adelay=6200:all=1[f];[3:a]asetpts=PTS-STARTPTS,volume=0.22,afade=t=in:d=0.2,afade=t=out:st=2.4:d=0.6[w];[m][b][c][f][w]amix=inputs=5:normalize=0,alimiter=limit=0.9,apad,atrim=duration=15[a]"
cmd=['ffmpeg','-hide_banner','-v','error','-y']
for name in ['music.mp3','sfx/bell.mp3','sfx/fireworks.mp3','sfx/air.mp3']:cmd+=['-i',str(r/'audio'/name)]
cmd+=['-filter_complex',f,'-map','[a]','-ar','48000','-c:a','pcm_s16le',str(r/'audio/final-mix.wav')]
subprocess.run(cmd,check=True)
