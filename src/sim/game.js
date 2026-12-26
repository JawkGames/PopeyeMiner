import {level,DIRS} from "./levels.js";
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export class Run{
constructor(index,{hearts=3}={}){this.index=index;this.level=level(index);this.w=this.level.w;this.h=this.level.h;this.grid=this.level.grid.slice();let q=this.level.exit;this.p={x:q.x,z:q.z,rx:q.x,rz:q.z,hearts,maxHearts:hearts,inv:0,golden:0,hurt:0,yaw:0,dir:1,state:"idle"};this.gems=this.level.gems.map(g=>({...g,got:false}));this.rocks=this.level.rocks.map(g=>({...g,rx:g.x,rz:g.z,falling:false}));this.enemies=this.level.enemies.map(e=>({...e,rx:e.x,rz:e.z,t:e.phase}));this.vents=this.level.vents.map(v=>({...v}));this.time=0;this.remaining=this.level.limit;this.oxygen=this.level.oxygen;this.power=2;this.collected=0;this.score=0;this.coins=0;this.damage=0;this.continues=0;this.status="play";this.events=[];this.moveTimer=0;this.rockTimer=.18;this.rockFall=[];this.lastSafe={x:q.x,z:q.z};}
idx(x,z){return z*this.w+x} valid(x,z){return x>=0&&x<this.w&&z>=0&&z<this.h}
rockAt(x,z){return this.rocks.find(r=>r.x===x&&r.z===z)}
get progress(){return this.collected/this.level.target}get ready(){return this.moveTimer<=0&&this.status==="play"}
get exitOpen(){return this.collected>=this.level.target}
checkExit(){let p=this.p,q=this.level.exit;if(this.status==="play"&&this.exitOpen&&p.x===q.x&&p.z===q.z){this.status="won";this.score+=Math.floor(this.remaining)*5+p.hearts*200;this.coins+=10+this.level.world;this.emit("win");return true}return false}
emit(name,meta={}){this.events.push({name,...meta})}
boost(){if(this.status!=="play"||!this.power||this.p.golden>0)return false;this.power--;this.p.golden=6.5;this.oxygen=Math.min(this.level.oxygen,this.oxygen+22);this.emit("power");return true}
respawn(){let p=this.p,q=this.lastSafe;Object.assign(p,{x:q.x,z:q.z,rx:q.x,rz:q.z,inv:1.8,hurt:.3,state:"hurt",golden:0});this.oxygen=Math.max(this.oxygen,this.level.oxygen*.68);this.moveTimer=.24;}
harm(reason){if(this.status!=="play"||this.p.inv>0||this.p.golden>0)return false;this.p.hearts--;this.damage++;this.emit(reason);if(this.p.hearts<=0){this.status="lost";this.emit("lost")}else this.respawn();return true}
move(dx,dz){if(!this.ready||Math.abs(dx)+Math.abs(dz)!==1)return false;let p=this.p,x=p.x+dx,z=p.z+dz;if(!this.valid(x,z)||this.grid[this.idx(x,z)]===3)return false;let rock=this.rockAt(x,z);if(rock){if(p.golden>0){this.rocks=this.rocks.filter(r=>r!==rock);this.score+=25;this.emit("smash")}else if(dx&&this.valid(x+dx,z)&&this.grid[this.idx(x+dx,z)]===0&&!this.rockAt(x+dx,z)){rock.x+=dx;rock.falling=false;this.emit("push")}else return false}
 let i=this.idx(x,z),cell=this.grid[i];this.moveTimer=p.golden>0?.078:cell===2?.24:cell===1?.15:.105;p.x=x;p.z=z;p.yaw=Math.atan2(dx,dz);p.state=cell?"punch":"run";if(cell){this.grid[i]=0;this.score+=cell===2?5:2;this.emit("dig")}
 let gem=this.gems.find(g=>!g.got&&g.x===x&&g.z===z);if(gem){gem.got=true;this.collected++;this.score+=100;this.coins+=4;this.emit("gem");if(this.collected%4===0)this.power=Math.min(3,this.power+1);if(this.exitOpen)this.emit("exit")}
 if(this.vents.some(v=>v.x===x&&v.z===z)){if(this.oxygen<this.level.oxygen-1)this.emit("air");this.oxygen=this.level.oxygen;this.lastSafe={x,z};}
 if(x===this.level.exit.x&&z===this.level.exit.z){this.oxygen=this.level.oxygen;this.lastSafe={x,z};this.checkExit();}
 if(this.enemies.some(e=>e.x===p.x&&e.z===p.z))this.harm("hit");return true}
 step(dt,input={}){this.events=[];if(this.status!=="play"||this.checkExit())return;dt=clamp(dt,0,.05);let p=this.p;this.time+=dt;this.remaining=Math.max(0,this.remaining-dt);p.inv=Math.max(0,p.inv-dt);p.golden=Math.max(0,p.golden-dt);p.hurt=Math.max(0,p.hurt-dt);this.moveTimer=Math.max(0,this.moveTimer-dt);
 if(!this.remaining){p.hearts=0;this.status="lost";this.emit("timeout");return}
 this.oxygen=Math.max(0,this.oxygen-dt*(p.z===0?0:p.golden>0?.36:1));if(this.oxygen<=0){if(this.harm("airless"))this.oxygen=this.level.oxygen*.68;else this.oxygen=.1}
 if(this.ready){const dx=Math.sign(input.x||0),dz=Math.sign(input.z||0);if(dx)this.move(dx,0);else if(dz)this.move(0,dz);else p.state=p.hurt?"hurt":"idle"}
 p.rx+=(p.x-p.rx)*Math.min(1,dt*17);p.rz+=(p.z-p.rz)*Math.min(1,dt*17);
 if(this.status!=="play")return;
 this.rockTimer-=dt;if(this.rockTimer<=0){this.rockTimer=.19;for(const r of this.rocks.slice().sort((a,b)=>b.z-a.z)){let z=r.z+1;if(this.valid(r.x,z)&&this.grid[this.idx(r.x,z)]===0&&!this.rockAt(r.x,z)){r.z=z;r.falling=true;if(p.x===r.x&&p.z===r.z){if(p.golden>0){this.rocks=this.rocks.filter(x=>x!==r);this.emit("smash")}else this.harm("crush")}}else r.falling=false}}
 for(const r of this.rocks){r.rx+=(r.x-r.rx)*Math.min(1,dt*9);r.rz+=(r.z-r.rz)*Math.min(1,dt*9)}
 for(const e of this.enemies){e.t-=dt;if(e.t<=0){e.t=e.period;const ops=DIRS.map(([dx,dz])=>({dx,dz,x:e.x+dx,z:e.z+dz})).filter(q=>this.valid(q.x,q.z)&&q.z>0&&!this.rockAt(q.x,q.z)&&(this.grid[this.idx(q.x,q.z)]===0));if(ops.length){let q=ops.sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))[Math.sin(this.time+e.id)>.0?0:ops.length-1];e.x=q.x;e.z=q.z;e.dx=q.dx;e.dz=q.dz;if(e.x===p.x&&e.z===p.z)this.harm("hit")}}
 e.rx+=(e.x-e.rx)*Math.min(1,dt*8);e.rz+=(e.z-e.rz)*Math.min(1,dt*8)}
 }
 continueRun(){if(this.status!=="lost"||this.continues>=2)return false;this.continues++;this.status="play";this.p.hearts=this.p.maxHearts;this.remaining=Math.max(70,this.remaining+70);this.oxygen=this.level.oxygen;this.power=Math.max(1,this.power);this.respawn();return true}
 stars(){return this.continues?1:this.damage===0&&this.remaining>this.level.limit*.3?3:2}
}
