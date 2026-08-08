import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
await mkdir('proof', { recursive: true });
const server=createServer((req,res)=>{let file=join(process.cwd(),'dist',req.url==='/'?'index.html':req.url);res.setHeader('Content-Type',{'.html':'text/html','.js':'text/javascript','.css':'text/css'}[extname(file)]||'application/octet-stream');createReadStream(file).pipe(res)});await new Promise(r=>server.listen(4174,'127.0.0.1',r));
const browser = await chromium.launch({headless:true,args:['--no-sandbox']});
async function page(video=false){const context=await browser.newContext({viewport:{width:1280,height:720},recordVideo:video?{dir:'proof',size:{width:1280,height:720}}:undefined});const p=await context.newPage();await p.goto('http://127.0.0.1:4174');await p.waitForFunction(()=>window.__shatter?.version===1);return {context,p}}
let {context,p}=await page(); await p.screenshot({path:'proof/title.png'}); await context.close();
({context,p}=await page()); await p.evaluate(()=>{const a=window.__shatter;a.reset({seed:42});a.startGame();a.clearRocks();a.setInvuln(0);a.setShip({x:470,y:430,vx:60,vy:-20,angle:-.35});a.addRock('large',{x:880,y:220,vx:-80,vy:40});a.addRock('medium',{x:820,y:500,vx:-40,vy:-80});a.addRock('small',{x:300,y:260,vx:110,vy:45});a.addBullet({x:470,y:430,vx:430,vy:-180});a.step(30)});await p.screenshot({path:'proof/gameplay.png'});await context.close();
({context,p}=await page());await p.evaluate(()=>{const a=window.__shatter;a.reset({seed:3});a.startGame();a.clearRocks();a.setLives(1);a.setInvuln(0);a.setShip({x:640,y:560,vx:0,vy:0});a.addRock('small',{x:640,y:560,vx:0,vy:0});a.step(1)});await p.screenshot({path:'proof/game-over.png'});await context.close();
({context,p}=await page(true));await p.evaluate(()=>{const a=window.__shatter;a.reset({seed:7});a.startGame();a.clearRocks();a.setShip({x:300,y:560,vx:0,vy:0,angle:-.75});a.addRock('large',{x:940,y:230,vx:-60,vy:85});a.addRock('medium',{x:840,y:550,vx:-90,vy:-20});a.addRock('small',{x:430,y:250,vx:110,vy:50});a.addBullet({x:420,y:480,vx:500,vy:-180});a.setAutoStep(true)});await p.waitForTimeout(3500);await context.close();await browser.close();server.close();
