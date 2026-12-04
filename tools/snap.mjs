import puppeteer from 'puppeteer-core';import {mkdir} from 'node:fs/promises';
const [out,...ts]=process.argv.slice(2);await mkdir(out,{recursive:true});
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox']});
const pg=await b.newPage();await pg.setViewport({width:1080,height:1920});
pg.on('pageerror',e=>console.log('ERR',e.message));
await pg.goto('file:///home/claude/work/index.html?clean=1');await pg.waitForFunction('window.OPENER&&window.OPENER.ready',{timeout:60000});
const all=ts[0]==='ALL';const list=all?[...Array(300).keys()].map(i=>i/30):ts.map(Number);
for(const [i,t] of list.entries()){await pg.evaluate(t=>{window.OPENER.seek(t)},t);
 await pg.screenshot({path:`${out}/${all?'f'+String(i).padStart(5,'0'):'t'+t.toFixed(2)}.png`,clip:{x:0,y:0,width:1080,height:1920}});}
await b.close();
