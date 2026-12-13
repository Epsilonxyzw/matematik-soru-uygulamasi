function compare(a,b,c,d) {
  return ['<','=','>'][1 + Math.sign(a*d - c*b)]
}

function question(limit, random = Math.random) {
  const pick = n => Math.floor(random()*n)
  const b = 2 + pick(limit-1)
  const a = 1 + pick(b-1)
  if (random() < 0.2 && b*2 <= limit) return [a,b,2*a,2*b]
  const d = 2 + pick(limit-1)
  return [a,b,1 + pick(d-1),d]
}

if (typeof module !== 'undefined') module.exports = {compare,question}
