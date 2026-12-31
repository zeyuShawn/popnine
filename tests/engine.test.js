import test from 'node:test';import assert from 'node:assert/strict';import {slotsFor,centerFor,makePlan,analyzeRaster,estimateMask,coverRect} from '../engine.js';
const intersects=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
for(let n=4;n<=12;n++)test(n+' slots, non-overlapping and unique',()=>{const s=slotsFor(n);assert.equal(s.length,n);for(let i=0;i<n;i++){assert.ok(!intersects(s[i],centerFor(n)));for(let j=i+1;j<n;j++)assert.ok(!intersects(s[i],s[j]))}const f=Array.from({length:n},(_,i)=>({weight:i/(n-1),density:.5,aspect:1,sky:0}));let p=makePlan(f);assert.equal(new Set(p.map(x=>x.index)).size,n);assert.ok(p[0].index<p.at(-1).index);assert.deepEqual(makePlan(f,false).map(x=>x.index),Array.from({length:n},(_,i)=>i))});
test('cover rect fully covers target',()=>{const r=coverRect(600,400,10,20,100,100);assert.equal(r.h,100);assert.ok(r.x<=10&&r.x+r.w>=110)});
test('analyze bright vs dark',()=>{const a=new Uint8Array(16*16*4).fill(255),b=new Uint8Array(16*16*4);assert.ok(analyzeRaster(a,16,16).weight<analyzeRaster(b,16,16).weight)});
test('uniform mask abstains',()=>{assert.equal(estimateMask(new Uint8Array(32*32*4).fill(120),32,32),null)});
test('invalid count',()=>{assert.throws(()=>slotsFor(3));assert.throws(()=>slotsFor(13))});
