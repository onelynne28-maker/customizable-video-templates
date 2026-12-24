#!/usr/bin/env node
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {spawnSync} from 'node:child_process';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');const configPath=path.resolve(process.argv[2]||path.join(root,'animation/config.json'));const cfg=JSON.parse(fs.readFileSync(configPath));const scene=JSON.parse(fs.readFileSync(path.join(root,'animation/scene.json')));const limits={recipient:20,message:110,signature:24};
for(const [key,limit] of Object.entries(limits)){if(typeof cfg[key]!=='string'||!cfg[key].trim()||cfg[key].length>limit)throw Error(`${key}: required text, maximum ${limit} characters`)}
for(const [key,input] of [['to','recipient'],['msg','message'],['sign','signature']]){delete scene.fields[key].wishes;scene.fields[key].example={zh:cfg[input],en:cfg[input]};}
fs.writeFileSync(path.join(root,'card.json'),JSON.stringify(scene,null,2));
const run=(cmd,args)=>{const p=spawnSync(cmd,args,{stdio:'inherit'});if(p.status)throw Error(`${cmd} failed`)};
run('node',[path.join(root,'animation/runtime/scripts/card.mjs'),'check',root]);const sample=path.join(root,'preview/custom.mp4');
if(cfg.voice){const voice=path.resolve(path.dirname(configPath),cfg.voice);const p=spawnSync('ffprobe',['-v','error','-show_entries','format=duration','-of','json',voice],{encoding:'utf8'});if(p.status||Number(JSON.parse(p.stdout).format.duration)>8.05)throw Error('Voice must be no longer than 8 seconds');run('ffmpeg',['-v','error','-y','-i',path.join(root,'web/sample.mp4'),'-i',voice,'-filter_complex',"[0:a]volume=0.316:enable='gte(t,6.5)'[bg];[1:a]atrim=duration=8,asetpts=PTS-STARTPTS,adelay=6500:all=1,apad[v];[bg][v]amix=inputs=2:normalize=0,alimiter=limit=0.95,atrim=duration=14.533333[a]",'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-t','14.533333','-movflags','+faststart',sample]);}else fs.copyFileSync(path.join(root,'web/sample.mp4'),sample);
console.log(sample);
