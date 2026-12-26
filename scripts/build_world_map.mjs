// Builds assets/world-50m.bin.gz, the detailed world map used by notable-flights.js.
//
//   npm i world-atlas topojson-client topojson-simplify three three-conic-polygon-geometry
//   node scripts/build_world_map.mjs 0.003 world-50m.bin && gzip -9 -n world-50m.bin
//
// Source: Natural Earth 1:50m (public domain) via world-atlas. All land becomes
// one mesh and all borders one line set, so it costs two draw calls where
// globe.gl's polygon layer needs several per landmass.
globalThis.window = {}; // three-conic-polygon-geometry looks for window.THREE
import fs from 'fs';import * as topo from 'topojson-client';import {presimplify,simplify} from 'topojson-simplify';
const { default: ConicPolygonGeometry } = await import('three-conic-polygon-geometry');
const raw=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));const MIN=+process.argv[2]||0.004;
const t=simplify(presimplify(raw),MIN);
const V=[],I=[],key=new Map();const add=(x,y,z)=>{const n=Math.hypot(x,y,z);const q=[x,y,z].map(v=>Math.round(v/n*32767));const k=q.join();let i=key.get(k);if(i===undefined){i=V.length/3;V.push(...q);key.set(k,i)}return i};
let polys=0,fail=0;for(const f of topo.feature(t,t.objects.countries).features){if(!f.geometry)continue;const ps=f.geometry.type=='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;
for(const p of ps){const rings=p.filter((r,i)=>r.length>=4);if(!rings.length||p[0].length<4)continue;polys++;try{const g=new ConicPolygonGeometry(rings,1,1,false,true,false,4);const a=g.attributes.position.array,ix=g.index.array;for(let i=0;i<ix.length;i+=3){const q=[0,1,2].map(k=>add(a[ix[i+k]*3],a[ix[i+k]*3+1],a[ix[i+k]*3+2]));if(q[0]!=q[1]&&q[1]!=q[2]&&q[0]!=q[2])I.push(...q)}}catch(e){fail++}}}
// outlines: each shared border once
const L=[];for(const line of topo.mesh(t,t.objects.countries).coordinates){let prev=-1;for(let j=0;j<line.length;j++){const [lo,la]=line[j];
 const cart=(lo,la)=>{const ph=(90-la)*Math.PI/180,th=(90-lo)*Math.PI/180;return add(Math.sin(ph)*Math.cos(th),Math.cos(ph),Math.sin(ph)*Math.sin(th))};
 if(j){const [p0,a0]=line[j-1],l0=p0-lo>180?p0-360:lo-p0>180?p0+360:p0; // shortest way across the date line
 const seg=Math.ceil(Math.max(Math.abs(lo-l0),Math.abs(la-a0))/2);if(Math.abs(lo)>179.9&&Math.abs(l0)>179.9){prev=cart(lo,la);continue}for(let s=1;s<=seg;s++){const c=cart(l0+(lo-l0)*s/seg,a0+(la-a0)*s/seg);if(c!=prev)L.push(prev,c);prev=c}}else prev=cart(lo,la)}}
// layout: "nVerts nTri nLine" u32×3, int16 positions (padded), u32 triangle indices, u32 line indices — delta-coded for gzip
const n=V.length/3,pad=V.length%2;const delta=a=>{const o=new Int32Array(a.length);let p=0;a.forEach((v,i)=>{o[i]=v-p;p=v});return o};
const buf=Buffer.concat([Buffer.from(new Uint32Array([n,I.length,L.length]).buffer),Buffer.from(new Int16Array([...V,...(pad?[0]:[])]).buffer),Buffer.from(delta(I).buffer),Buffer.from(delta(L).buffer)]);
fs.writeFileSync(process.argv[3],buf);const z=(await import('zlib')).gzipSync(buf);console.log({MIN,polys,fail,verts:n,tris:I.length/3,lines:L.length/2,KB:buf.length>>10,gz:z.length>>10});
