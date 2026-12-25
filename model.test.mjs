import test from 'node:test';
import assert from 'node:assert/strict';
import {calculate} from './model.mjs';
const base = {team:5,baseline:10,draft:5,review:1,rework:1,rate:100,seat:30,usage:50,capture:60};
test('default ledger and annualization',()=>{
  const r=calculate(base);
  assert.equal(r.grossHours,100); assert.equal(r.netHours,60);
  assert.equal(r.value,3600); assert.equal(r.cost,200);
  assert.equal(r.net,3400); assert.equal(r.annual,40800);
  assert.equal(r.roi,1700); assert.ok(Math.abs(r.breakEvenGross-(2+1/6))<1e-9);
});
test('review and rework can erase gains',()=>{
  const r=calculate({...base,review:4,rework:3});
  assert.equal(r.netHours,-40); assert.equal(r.value,-4000); assert.equal(r.net,-4200);
});
test('zero cost and zero capture have explicit outcomes',()=>{
  assert.equal(calculate({...base,seat:0,usage:0}).roi,null);
  const r=calculate({...base,capture:0});
  assert.equal(r.net,-200); assert.equal(r.breakEvenGross,null);
});
test('break-even threshold produces zero net value',()=>{
  const r=calculate(base);
  const at=calculate({...base,baseline:base.draft+r.breakEvenGross});
  assert.ok(Math.abs(at.net)<1e-8);
});
test('reject invalid values',()=>{
  for(const change of [{team:0},{team:-1},{team:1.5},{capture:101},{rate:NaN},{draft:Infinity}])
    assert.throws(()=>calculate({...base,...change}),RangeError);
});
