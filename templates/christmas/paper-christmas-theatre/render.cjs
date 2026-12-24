const fs=require('node:fs'), {spawn}=require('node:child_process'), {once}=require('node:events');
process.chdir(__dirname);
(async()=>{
 const browser=await require('playwright').chromium.launch({channel:'chrome',args:['--allow-file-access-from-files']})
 try{
  const page=await browser.newPage()
  await page.goto(require('node:url').pathToFileURL(__dirname+'/stage.html').href)
  await page.evaluate(async cfg=>{window.cfg=cfg;await Promise.all(['Script','Book'].map(f=>document.fonts.load('40px '+f)))},require('./animation/config.json'))
  const still=process.argv.length>2
  const ff=still?null:spawn('ffmpeg','-loglevel error -y -framerate 30 -f image2pipe -i - -an -c:v libx264 -preset fast -crf 15 -pix_fmt yuv420p -movflags +faststart video/base.mp4'.split(' '),{stdio:['pipe','inherit','inherit']})
  for(let t of still?process.argv.slice(2).map(Number):Array.from({length:420},(_,i)=>i/30)){
    if(!(t>=0&&t<14)) throw Error('Use timestamps from 0 to 13.999 s')
    const data=Buffer.from(await page.evaluate(t=>{draw(t);return document.querySelector('canvas').toDataURL('image/jpeg',.985).split(',')[1]},t),'base64')
    if(still)fs.writeFileSync(t+'.jpg',data)
    else if(!ff.stdin.write(data))await once(ff.stdin,'drain')
  }
  if(ff){ff.stdin.end();if((await once(ff,'close'))[0])throw Error('encoding'); const mux=spawn('ffmpeg',['-loglevel','error','-y','-i','video/base.mp4','-i','audio/music-14s.mp3','-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','192k','-t','14','-movflags','+faststart','preview/sample.mp4'],{stdio:'inherit'});if((await once(mux,'close'))[0])throw Error('audio mux')}
 }finally{await browser.close()}
})()
