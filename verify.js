// Local, deterministic checks. Does not execute a real timed exercise or call a model.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const code = html.split('<script>')[1].split('</script>')[0].split('const $=')[0];
const context = {};
vm.createContext(context);
vm.runInContext(code + '\nthis.api={data,parseDraft,score,promptFor};', context);
const {data,parseDraft,score,promptFor} = context.api;
const sum = rows => rows.reduce((n,x)=>n+x.correct,0);
for (const cases of data) {
 const sample = cases.map(c=>[c.id,...c.expected].join(' | ')).join('\n');
 assert.equal(sum(score(cases,parseDraft(sample,cases))),24);
 assert.equal(sum(score(cases,parseDraft('',cases))),0);
 assert.equal(sum(score(cases,parseDraft(sample+'\n'+sample.split('\n')[0],cases))),21);
 assert(promptFor(cases).includes(cases[0].message));
}
assert.equal(JSON.stringify(data[0].map(c=>c.expected.join('|')).sort()),JSON.stringify(data[1].map(c=>c.expected.join('|')).sort()));
const result = JSON.parse(fs.readFileSync(path.join(__dirname,'pilot-results.json'),'utf8'));
for (let i=0;i<2;i++) {
 const round = result.rounds[i];
 for (const item of round.items) assert.equal(JSON.stringify(data[i].find(c=>c.id===item.id).expected),JSON.stringify(item.expected));
 const actual = Object.fromEntries(round.items.map(x=>[x.id,x.actual]));
 assert.equal(sum(score(data[i],actual)), i===0?16:24);
}
assert.equal(sum(score(data[1],Object.fromEntries(result.rawItems.map(x=>[x.id,x.actual])))),17);
assert.equal(sum(score(data[1],parseDraft(result.rawAI,data[1]))),24);
assert.equal(sum(score(data[1],parseDraft(result.rawAI.replace('Escalate to security','Escalate to unknown'),data[1]))),23);
const [m,a] = result.rounds;
assert.equal(((m.elapsedMs-a.elapsedMs)/m.elapsedMs*100).toFixed(1),'46.7');
console.log('PASS: matched fixtures, score calculations, duplicate rejection, recorded pilot arithmetic, formatting regression, unknown-action rejection.');
