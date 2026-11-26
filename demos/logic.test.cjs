// Browser-independent logic checks: node demos/logic.test.cjs
const fs=require("node:fs"), vm=require("node:vm"), assert=require("node:assert/strict");
const source=fs.readFileSync(require("node:path").join(__dirname,"lab.js"),"utf8");
const logic=source.split("\n\n(() => {")[0];
const ctx=vm.createContext({});vm.runInContext(logic,ctx);
assert.equal(ctx.escapeHTML('<script>"&'),"&lt;script&gt;&quot;&amp;");
assert.ok(!ctx.generatePage({name:"<script>alert(1)</script>",desc:"Sample",theme:"ocean",kind:"product"}).includes("<script>"));
assert.equal(ctx.orderTotals([{status:"Paid",total:25},{status:"Pending",total:80},{status:"Fulfilled",total:10}]).revenue,35);
assert.equal(ctx.nextOrder("Pending"),"Paid");assert.equal(ctx.nextOrder("Paid"),"Fulfilled");assert.equal(ctx.nextOrder("Fulfilled"),"Fulfilled");
assert.equal(ctx.transformTask("slug","Hello, World!"),"hello-world");
assert.equal(ctx.transformTask("keywords","React, react, Node"),"react, node");
assert.equal(ctx.transformTask("json",'{"a":1}'),'{\n  "a": 1\n}');
assert.throws(()=>ctx.transformTask("json","not json"));
console.log("8 logic checks passed");
