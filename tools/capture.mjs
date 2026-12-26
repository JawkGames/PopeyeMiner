import {openBrowser,wait} from "./browser.mjs";const b=await openBrowser(3),{page,errors}=b;
try{await page.goto(b.url);await wait(page,()=>window.__QA?.state==="home");
for(const [n,i] of [0,6,12,18,24,25,29].entries()){
 await page.evaluate(i=>{window.__QA.freeze(false);window.__QA.start(i)},i);await wait(page,()=>window.__QA.run.time>.05);
 const result=await page.evaluate(n=>{const q=window.__QA,r=q.run;q.freeze(true);let goalCount=3+n%3;
 for(let i=0;i<12000&&r.status==="play"&&r.collected<goalCount;i++){
 if(r.ready){let p=r.p;if(r.power&&!p.golden&&(r.oxygen<r.level.oxygen*.4||r.enemies.some(e=>Math.hypot(e.x-p.x,e.z-p.z)<2.8)||r.rocks.some(e=>e.x===p.x&&e.z===p.z-1)))r.boost();
 let st=r.idx(p.x,p.z),Q=[st],par=new Map([[st,null]]),goals=new Set((r.oxygen<r.level.oxygen*.3?[...r.vents,r.level.exit]:r.gems.filter(g=>!g.got)).map(g=>r.idx(g.x,g.z))),found=null;
 for(let j=0;j<Q.length;j++){let k=Q[j],x=k%r.w,z=Math.floor(k/r.w);if(goals.has(k)&&k!==st){found=k;break}for(let[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]]){let a=x+dx,b=z+dz,m=r.idx(a,b);if(r.valid(a,b)&&r.grid[m]!==3&&!par.has(m)&&(!r.rockAt(a,b)||p.golden>0)){par.set(m,k);Q.push(m)}}}
 if(found!==null){while(par.get(found)!==st)found=par.get(found);r.step(1/60,{x:found%r.w-p.x,z:Math.floor(found/r.w)-p.z})}else r.step(1/60,{});
 }else r.step(1/60,{})}
 for(let j=0;j<15;j++)r.step(1/60,{});q.freeze(false);return {status:r.status,collected:r.collected,hearts:r.p.hearts};},n);
 if(result.status!=="play"||result.hearts<1||result.collected<2)throw Error(JSON.stringify(result));
 await wait(page,()=>{let r=window.__QA.run;return document.getElementById("score").textContent===r.score.toLocaleString("en-US")&&document.getElementById("paint-count").textContent==="◆ "+r.collected+"/"+r.level.target});
 await page.evaluate(()=>{const q=window.__QA;q.freeze(true);q.view.render(1/60,q.run);document.getElementById("toast").classList.remove("on")});await page.screenshot({timeout:90000,path:"store/gameplay-"+String(n+1).padStart(2,"0")+".jpg",type:"jpeg",quality:91});console.log(i,result);
}
if(errors.length)throw Error(errors.join("\n"));}finally{await b.close()}
