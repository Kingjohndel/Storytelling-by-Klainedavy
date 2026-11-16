import fs from 'node:fs/promises';
import sharp from 'sharp';
const {data,info}=await sharp('frontend/public/images/storytelling-logo-transparent.png').ensureAlpha().raw().toBuffer({resolveWithObject:true});
const w=info.width,h=info.height,stride=w+1,edges=new Map();
const ink=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&data[(y*w+x)*4+3]>=112;
const edge=(a,b)=>{const list=edges.get(a)||[];list.push(b);edges.set(a,list);};
for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(ink(x,y)){
 const tl=y*stride+x,tr=tl+1,bl=tl+stride,br=bl+1;
 if(!ink(x,y-1))edge(tl,tr);if(!ink(x+1,y))edge(tr,br);if(!ink(x,y+1))edge(br,bl);if(!ink(x-1,y))edge(bl,tl);
}
function simplify(points){
 if(points.length<3)return points;
 const a=points[0],b=points.at(-1),dx=b[0]-a[0],dy=b[1]-a[1],length=dx*dx+dy*dy;
 let index=0,max=0;
 for(let i=1;i<points.length-1;i++){
  const p=points[i],t=length?Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/length)):0;
  const distance=(p[0]-a[0]-t*dx)**2+(p[1]-a[1]-t*dy)**2;
  if(distance>max){max=distance;index=i;}
 }
 return max>.45**2?[...simplify(points.slice(0,index+1)).slice(0,-1),...simplify(points.slice(index))]:[a,b];
}
const paths=[];
while(edges.size){
 const first=edges.keys().next().value,loop=[];let current=first;
 do{
  loop.push([current%stride,Math.floor(current/stride)]);
  const list=edges.get(current);if(!list)throw Error('Broken outline');
  const next=list.pop();if(!list.length)edges.delete(current);current=next;
 }while(current!==first);
 if(loop.length<5)continue;
 loop.push(loop[0]);const points=simplify(loop);
 paths.push('M'+points.map(p=>p.join(' ')).join('L')+'Z');
}
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="80 175 2015 400" width="2015" height="400"><path fill="#242923" fill-rule="evenodd" d="${paths.join('')}"/></svg>\n`;
await fs.writeFile('frontend/public/images/storytelling-logo-vector.svg',svg);
console.log('Vector logo:',paths.length,'outlines,',Buffer.byteLength(svg),'bytes; no embedded raster image.');
