import test from 'node:test'
import assert from 'node:assert/strict'
import {verify} from './verify/index.mjs'
test("literal",async()=>{
  assert.ok((r=>r.counts.supported===1)(await verify({"claims":["Bids are allowed"],"evidence":[{"id":"A","text":"Bids are allowed."}]})))
})
test("negation",async()=>{
  assert.ok((r=>r.counts.contradicted===1)(await verify({"claims":["Bids are allowed"],"evidence":[{"id":"A","text":"Bids are not allowed."}]})))
})
test("conflict",async()=>{
  assert.ok((r=>r.counts.conflicting===1)(await verify({"claims":["Bids are allowed"],"evidence":[{"id":"A","text":"Bids are allowed\nBids are not allowed"}]})))
})
test("paraphrase",async()=>{
  assert.ok((r=>r.counts.supported===1)(await verify({"claims":["Remote work is permitted"],"evidence":[{"id":"A","text":"Remote work is allowed."}]})))
})
test("numeric mismatch",async()=>{
  assert.ok((r=>r.counts.contradicted===1)(await verify({"claims":["The fee is €300"],"evidence":[{"id":"A","text":"The fee is €500"}]})))
})
test("missing",async()=>{
  assert.ok((r=>r.counts.unsupported===1)(await verify({"claims":["Insurance is required"],"evidence":[{"id":"A","text":"The fee is €500"}]})))
})
