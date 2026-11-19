import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {createHash} from 'node:crypto';import {BufferAttribute} from '../game/three.module.js';import {createChunkMesher} from '../game/chunk-work.js';import {VoxelWorld} from '../game/world.js';import {nanpuDeckCell} from '../game/bridge-road.js';
const {cases}=JSON.parse(readFileSync(new URL('./fixtures/terrain-mesh-baseline.json',import.meta.url),'utf8')),world=new VoxelWorld();
for(const c of cases){const w=c.kind==='city'?world:c.kind==='empty'?{get:()=>0}:{get:(x,y,z)=>x>=0&&x<16&&z>=0&&z<16&&y>=0&&y<32&&(x+y+z)%2===0?1+y%12:0};const task=createChunkMesher({...c,world:w,skip:(x,y,z,id)=>id===9&&nanpuDeckCell(x,y,z)});let slices=0;while(!task.step(slices++%2?1:8))assert(slices<600);const d=task.data,hash=createHash('sha256');assert.equal(d.p.length/3,c.vertices);assert.equal(d.indices.length,c.indices);assert(d.p instanceof Float32Array);assert.equal(new BufferAttribute(d.p,3).array,d.p,'Installing the GPU attribute retains the final buffer without copying');assert.equal(task.step(),true,'Completed tasks remain completed');
 for(const k of ['p','norm','uv','col','indices']){const a=d[k];assert(ArrayBuffer.isView(a));hash.update(k);hash.update(new Uint8Array(a.buffer,a.byteOffset,a.byteLength));}assert.equal(hash.digest('hex'),c.sha256,c.kind+' '+c.cx+','+c.cz+' geometry must exactly retain the released appearance');if(c.kind==='checkerboard')assert(d.indices instanceof Uint32Array);
 const compact=createChunkMesher({...c,world:w,compact:true,skip:(x,y,z,id)=>id===9&&nanpuDeckCell(x,y,z)});while(!compact.step()){}
 const p=compact.data,norm=new BufferAttribute(p.norm,3,true);
 assert(p.p instanceof Int16Array&&p.norm instanceof Int8Array);
 for(let i=0;i<d.p.length;i++)assert.equal(p.p[i],d.p[i]);
 for(let i=0;i<norm.count;i++){
  assert.equal(norm.getX(i),d.norm[3*i]);
  assert.equal(norm.getY(i),d.norm[3*i+1]);
  assert.equal(norm.getZ(i),d.norm[3*i+2]);
 }
 for(const k of ['uv','col','indices'])assert.deepEqual(p[k],d[k]);
}
const tiles={get:(x,y,z)=>y===0&&z===0?(x===0?4:x===2?5:0):0};
const task=createChunkMesher({world:tiles,cx:0,cz:0,chunk:3,height:1,atlasRows:2,tileOverride:(x,y,z,id)=>id===5?14:undefined});
while(!task.step()){}
for(let i=0;i<task.data.p.length/3;i++){
 const u=task.data.uv[2*i],v=task.data.uv[2*i+1];
 assert(task.data.p[3*i]<2?u>3/14&&v>.5:u<1/14&&v<.5,'Existing wood samples the original row and plane leaves sample the added row');
}
console.log('PASS: released terrain fixtures retain exact decoded positions and normals, atlas colors/UVs, 32-bit indices and empty chunks with compact buffers.');
