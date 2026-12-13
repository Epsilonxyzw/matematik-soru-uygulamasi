const assert = require('node:assert/strict')
const {compare,question} = require('./fractions')
for(let b=2;b<=20;b++) for(let a=1;a<b;a++)
  for(let d=2;d<=20;d++) for(let c=1;c<d;c++)
    assert.equal(compare(a,b,c,d),a/b===c/d?'=':a/b<c/d?'<':'>')
for(const max of [6,12,20]) for(let i=0;i<1000;i++){
  const [a,b,c,d]=question(max)
  assert.ok(0<a && a<b && b<=max && 0<c && c<d && d<=max)
}
console.log('36100 comparisons and 3000 generated pairs passed')
