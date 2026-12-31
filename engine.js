// PopNine: deterministic visual feature and layout engine.
export const palettes={
 macaron:['#f3a58e','#a3d7e7','#b2afe5','#adcbe4','#aabf98','#efb3bd','#ead08b','#efb078','#e98c79'],
 clay:['#dba88c','#b8c8c0','#ccb6a3','#c5b6a1','#b1b993','#e0b4a6','#dcbd79','#b98566','#d68f78'],
 dream:['#eab5d4','#acc8ec','#b8a9ed','#b5d5e8','#b7dabb','#e6bada','#f0dfa6','#eda9b9','#e6a0b8']
};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)); const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
function slot(x,y,w,h,weight,density,color){return {x,y,w,h,weight,density,color}}
export function centerFor(n){return n<=5?{x:165,y:515,w:870,h:623}:{x:364,y:515,w:472,h:623}}
export const centerBox=centerFor(9);
export function slotsFor(n){
 if(n<4||n>12)throw new RangeError('4–12 photos required');
 const s=[],top=[4,6,8].includes(n)?2:3;
 const middle=n<=5?0:n<=7?2:n<=10?4:6;
 const bottom=n-top-middle;
 const gap=26, inner=1104, w=(inner-(top-1)*gap)/top;
 for(let i=0;i<top;i++)s.push(slot(48+i*(w+gap),58,w,385,.20,.32,[0,1,2][i]));
 const perSide=middle/2, mh=(666-(perSide-1)*gap)/Math.max(1,perSide);
 for(let i=0;i<perSide;i++){s.push(slot(48,472+i*(mh+gap),290,mh,.39+i*.10,.62-i*.10,[3,4,1][i]));s.push(slot(862,472+i*(mh+gap),290,mh,.45+i*.10,.38+i*.1,[5,6,2][i]));}
 const bw=(inner-(bottom-1)*gap)/bottom;
 for(let i=0;i<bottom;i++)s.push(slot(48+i*(bw+gap),1165,bw,376,.80+.10*i/Math.max(1,bottom-1),.62+.18*i/Math.max(1,bottom-1),[7,8,0][i]));
 return s;
}
export function analyzeRaster(data,w,h,aspect=1){
 let weight=0,density=0,sky=0,r=0,g=0,b=0;
 const lumin=(i)=>.2126*data[i]+.7152*data[i+1]+.0722*data[i+2];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,lum=lumin(i);weight+=(1-lum/255)*(.7+.6*y/h);r+=data[i];g+=data[i+1];b+=data[i+2];
 if(y<h*.55&&data[i+2]>data[i]*1.12&&data[i+2]>150)sky++;
 if(x>0)density+=Math.abs(lum-lumin(i-4));if(y>0)density+=Math.abs(lum-lumin(i-w*4));}
 const n=w*h;return {weight:clamp(weight/n-sky/n*.5,0,1),density:clamp(density/(n*95),0,1),color:[r/n,g/n,b/n],aspect,sky:sky/n};
}
export function assignLayout(features,slots,automatic=true){
 if(features.length!==slots.length)throw Error('Feature/slot count mismatch');
 const n=features.length;if(!automatic)return features.map((_,i)=>i);
 // Exact minimum-cost assignment with DP, at most 12×4096 states. No random ordering.
 const N=1<<n,dp=new Float64Array(N).fill(Infinity),parent=new Int16Array(N).fill(-1);dp[0]=0;
 for(let mask=0;mask<N;mask++){let k=0;for(let z=mask;z;z>>=1)k+=z&1;if(k===n)continue;const s=slots[k];for(let i=0;i<n;i++)if(!(mask&(1<<i))){const f=features[i]; // aspect, visual weight, density
 let c=1.7*Math.abs(f.weight-s.weight)+.65*Math.abs(f.density-s.density)+.25*Math.abs(Math.log(clamp(f.aspect,.3,3)/(s.w/s.h)));
 // Bright cool landscapes near top; dense/dark frames lower.
 c+=s.weight>.7?f.sky*.23:0;
 const next=mask|1<<i;if(dp[mask]+c<dp[next]){dp[next]=dp[mask]+c;parent[next]=i;}
 }}
 const out=new Array(n);let m=N-1;for(let k=n-1;k>=0;k--){out[k]=parent[m];m^=1<<out[k];}return out;
}
export function estimateMask(pixels,w,h){
 // Small, conservative color-connected region around a high-contrast point.
 // Returns null when uncertain instead of fabricating an object.
 const a=pixels,at=(x,y)=>{const i=(y*w+x)*4;return [a[i],a[i+1],a[i+2]]};
 const bg=[at(1,1),at(w-2,1),at(1,h-2),at(w-2,h-2)];
 let best=-1,seed=0;for(let y=Math.floor(h*.18);y<h*.83;y++)for(let x=Math.floor(w*.18);x<w*.83;x++){
 const c=at(x,y),score=Math.min(...bg.map(k=>d(c,k)))*(.7+.3*(1-Math.hypot(x/w-.5,y/h-.5)));
 if(score>best){best=score;seed=y*w+x}}
 if(best<60)return null;const sr=at(seed%w,Math.floor(seed/w)),seen=new Uint8Array(w*h),queue=[seed];seen[seed]=1;
 for(let p=0;p<queue.length;p++){const idx=queue[p],x=idx%w,y=Math.floor(idx/w);
 for(const [xx,yy] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]]){if(xx<1||xx>=w-1||yy<1||yy>=h-1)continue;const j=yy*w+xx;
 if(!seen[j]&&d(at(xx,yy),sr)<92){seen[j]=1;queue.push(j)}}}
 const area=queue.length/(w*h);if(area<.025||area>.42)return null;
 // Polygon from angular extremes around component centroid; manual outline can override.
 let cx=0,cy=0;for(const i of queue){cx+=i%w;cy+=Math.floor(i/w)}cx/=queue.length;cy/=queue.length;
 const sectors=Array(24).fill(null);for(const i of queue){const x=i%w,y=Math.floor(i/w),angle=(Math.atan2(y-cy,x-cx)+Math.PI*2)%(Math.PI*2),k=Math.floor(angle/(Math.PI*2)*24),r=Math.hypot(x-cx,y-cy);if(!sectors[k]||r>sectors[k].r)sectors[k]={r,x:x/w,y:y/h}}
 const poly=sectors.filter(Boolean).map(({x,y})=>[x,y]);return poly.length>=8?poly:null;
}
export function coverRect(iw,ih,x,y,w,h){let sc=Math.max(w/iw,h/ih),dw=iw*sc,dh=ih*sc;return{x:x+(w-dw)/2,y:y+(h-dh)/2,w:dw,h:dh}}
export function makePlan(features,automatic=true){const slots=slotsFor(features.length),order=assignLayout(features,slots,automatic);return slots.map((s,i)=>({...s,index:order[i]}))}
