export const WORLDS=[
{en:"Harbor Clay",tr:"Liman Kili",base:0x73503d,soil:0xb78051,hard:0x776658,gem:0x5ee1dd,trim:0xf4cc7d,sky:0x22323e},
{en:"Copper Cavern",tr:"Bakır Mağarası",base:0x613c34,soil:0xad6947,hard:0x955a42,gem:0xffc05d,trim:0xf4b26b,sky:0x30262a},
{en:"Frozen Vein",tr:"Donmuş Damar",base:0x415e75,soil:0x88aeb7,hard:0x668da0,gem:0x8df9ff,trim:0xd1f3ff,sky:0x162d44},
{en:"Mossy Vault",tr:"Yosunlu Mahzen",base:0x3a4e3f,soil:0x829156,hard:0x6a7960,gem:0xadea75,trim:0xe8e28e,sky:0x18332c},
{en:"Obsidian Drift",tr:"Obsidyen Geçidi",base:0x3c354c,soil:0x6e627b,hard:0x504c63,gem:0xbd8bff,trim:0xf2c986,sky:0x221c35},
{en:"Amber Core",tr:"Kehribar Çekirdeği",base:0x654136,soil:0x9e7148,hard:0x6d5244,gem:0xffd77a,trim:0xffc674,sky:0x2a2330}];
export const TOTAL=30,DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
const rnd=s=>()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296;
export function level(i){if(!Number.isInteger(i)||i<0||i>=TOTAL)throw RangeError("stage");
 const world=Math.floor(i/5),stage=i%5,theme=WORLDS[world],boss=stage===4,w=12+(stage%3)+(world>=3?1:0),h=16+stage%2+Math.floor(world/2),r=rnd(7789+i*299),grid=new Uint8Array(w*h),idx=(x,z)=>z*w+x;let exit={x:Math.floor(w/2),z:0};
 for(let z=0;z<h;z++)for(let x=0;x<w;x++)grid[idx(x,z)]=(x===0||x===w-1||z===h-1)?3:z===0||x===exit.x&&z<3?0:r()<.16+world*.02?2:1;
 const gems=[],rocks=[],vents=[],enemies=[];let used=new Set([idx(exit.x,exit.z)]),take=(x,z)=>{const k=idx(x,z);if(used.has(k)||grid[k]===3)return false;used.add(k);return true}
 for(let n=0;n<10+world+stage;n++){let j=0,x,z;do{x=1+Math.floor(r()*(w-2));z=3+Math.floor(r()*(h-4));}while(!take(x,z)&&j++<100);gems.push({x,z,id:n});}
 for(let n=0;n<4+stage+Math.floor(world/2);n++){let x,z,j=0;do{x=2+Math.floor(r()*(w-4));z=3+Math.floor(r()*(h-6));}while(!take(x,z)&&j++<100);rocks.push({x,z,id:n});grid[idx(x,z)]=0;}
 for(let n=0;n<3;n++){let x=n===1?w-3:n===2?2:exit.x,z=4+n*Math.floor((h-6)/3),j=0;while(!take(x,z)&&j++<w-2)x=x===w-2?1:x+1;grid[idx(x,z)]=0;vents.push({x,z,id:n});}
 for(let n=0;n<Math.min(4,1+Math.floor(world/2)+(stage>=3));n++){let x,z,j=0;do{x=2+Math.floor(r()*(w-4));z=3+Math.floor(r()*(h-6));}while(!take(x,z)&&j++<100);grid[idx(x,z)]=0;enemies.push({x,z,id:n,dx:n%2?1:-1,dz:0,period:Math.max(.32,.77-world*.05-stage*.039),phase:r()*.5,kind:boss&&n===0?"guardian":"crawler"});}
 return {i,world,stage,theme,w,h,boss,grid,exit,gems,rocks,vents,enemies,target:Math.min(gems.length,7+world+stage),limit:150+world*18+stage*12,oxygen:42+stage*5+world*4}
}
