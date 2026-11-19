import assert from 'node:assert/strict';
import * as T from '../game/three.module.js';
import {bundStaticGeometry,partitionBundStaticSources} from '../game/bund-static-batch.js';

// Original Bund writer: push numbers first, then let Three create its buffers.
function published(sources){const position=[],normal=[],uv=[],index=[],v=new T.Vector3(),n=new T.Vector3(),nm=new T.Matrix3();for(const mesh of sources){const g=mesh.geometry,p=g.attributes.position,no=g.attributes.normal,t=g.attributes.uv,base=position.length/3;nm.getNormalMatrix(mesh.matrixWorld);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);position.push(v.x,v.y,v.z);n.fromBufferAttribute(no,i).applyMatrix3(nm).normalize();normal.push(n.x,n.y,n.z);uv.push(t?.getX(i)??0,t?.getY(i)??0);}if(g.index)for(let i=0;i<g.index.count;i++)index.push(base+g.index.getX(i));else for(let i=0;i<p.count;i++)index.push(base+i);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(position,3));g.setAttribute('normal',new T.Float32BufferAttribute(normal,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(index);g.computeBoundingSphere();return g;}
function compare(sources){const a=published(sources),b=bundStaticGeometry(sources);for(const name of ['position','normal','uv'])assert.deepEqual(b.attributes[name].array,a.attributes[name].array,name+' GPU bytes');assert.deepEqual(b.index.array,a.index.array,'Index width and bytes');assert.deepEqual(b.boundingSphere,a.boundingSphere);}
const scene=new T.Scene(),parent=new T.Group();parent.position.set(-3,8,-40);parent.rotation.set(.1,.5,.3);parent.scale.set(2,3,.5);scene.add(parent);const sources=[];
for(let i=0;i<8;i++){const geometry=i%2?new T.BoxGeometry():new T.BoxGeometry().toNonIndexed();if(i===2)geometry.deleteAttribute('uv');const mesh=new T.Mesh(geometry,new T.MeshLambertMaterial());mesh.position.set(i,Math.sin(i),-i);mesh.rotation.set(i*.3,.7,.2);mesh.scale.set(i===3?-1:1,.5,2);parent.add(mesh);sources.push(mesh);}scene.updateMatrixWorld(true);compare(sources);compare([]);
for(const vertices of [65535,65536,66000]){const g=new T.BufferGeometry(),p=new Float32Array(vertices*3),n=new Float32Array(vertices*3);for(let i=0;i<p.length;i++){p[i]=i%19;n[i]=i%3===1?1:0;}g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(n,3));const mesh=new T.Mesh(g);mesh.updateMatrixWorld(true);compare([mesh]);g.setIndex([0,1,2]);compare([mesh]);}
const positioned=[[-1,4],[8,4],[-14,4],[8,-1]].map(([x,z])=>{
 const mesh=new T.Mesh(new T.BoxGeometry());mesh.position.set(x,0,z);mesh.updateMatrixWorld();return mesh;
});
const [a,b,c,d]=positioned,parts=partitionBundStaticSources(positioned,16);
assert.deepEqual(parts,[[a,c],[b],[d]],'World cells preserve the original order of their members');
for(const part of parts)compare(part);
console.log('PASS: Bund static positions/normals/UV/index type and bounding sphere match published GPU buffers, including nested/mirrored transforms and 65535 restart boundaries.');
