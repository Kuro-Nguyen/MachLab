const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const {parts, pattern, fractions, roots} = require('../dist/notation.js')
const source = ['course','quiz-bank','papers','paper-bank'].map(file =>
  fs.readFileSync('dist/' + file + '.js','utf8')).join('\n')
const {course,bank,papers} = vm.runInNewContext(source+'\n;({course,bank,papers})')

function check(input,expected,topic = 0,svg = false) {
  const result = parts(input,topic,svg).map(p => typeof p === 'string' ? p :
    (p.base || '') + (p.sub ? '_{'+p.sub+'}' : '') + (p.power ? '^{'+p.power+'}' : '')).join('')
  assert.equal(result,expected,input)
}

check('VAK = VA − VK','V_{AK} = V_{A} − V_{K}')
check('VCEQ, ICQ, VCEsat, βDC, hFE','V_{CEQ}, I_{CQ}, V_{CE(sat)}, β_{DC}, h_{FE}',1)
check('VCC − ICRC − IERE','V_{CC} − I_{C}R_{C} − I_{E}R_{E}',2)
check('r′e, rπ, Rc = RC ∥ RL','r′_{e}, r_{π}, R_{c} = R_{C} ∥ R_{L}',2)
check('IDSS × [1 − VGS/VGS(off)]²','I_{DSS} × [1 − V_{GS}/V_{GS(off)}]^{2}',3)
check('gm₀·vgs, gmRD','g_{m0}·v_{gs}, g_{m}R_{D}',3)
check('Vi phân, điện áp vi sai, vi = +2 V','Vi phân, điện áp vi sai, v_{i} = +2 V',4)
check('V₊ − V₋, V(+), V−, i−','V_{+} − V_{−}, V_{+}, V_{−}, i_{−}',4)
check('Aₒₗ, Vout, ΔVin, RiCf','A_{ol}, V_{out}, ΔV_{in}, R_{i}C_{f}',4)
check('f₀ = 1/(2πRC), πf₀CR2','f_{0} = 1/(2πRC), πf_{0}CR_{2}',5)
check('Mạch RC, CA = CB','Mạch RC, C_{A} = C_{B}',5)
check('RA = RB, CA = CB, RC = 22 µs','R_{A} = R_{B}, C_{A} = C_{B}, RC = 22 µs',5)
check('CE, CB và CC','CE, CB và CC',1)
check('RC','R_{C}',undefined,true)
check('CB','C_{B}',undefined,true)
check('VCC','V_{CC}',undefined,true)
check('10⁻⁶ F, 10^(100/20), log₁₀2','10^{−6} F, 10^{100/20}, log_{10}2')
const plain = 'Vincent, Việt Nam, JFET, MOSFET, OpAmp, BJT, CE124, AC, DC, kΩ, mA, mV, µF, kHz, dB/dec'
check(plain,plain)

// Exercise every text field. Highlighted ratios must never consume prose or units.
const seen = new Set()
let count=0
function scan(data,topic) {
  if (Array.isArray(data)) return data.forEach(item=>scan(item,topic))
  if (typeof data !== 'string') return
  for (const p of parts(data,topic)) {
    if (typeof p === 'string') {
      assert.doesNotMatch(p, /(?<!\p{L})(?:VAK|VCC|VBE|VCEQ?|ICQ?|IB|IE|IDSS|VGS|VDS|Vout|Vin|Rf|Ri|R[1-4]|Aol|Av|gm|fc)(?!\p{L})/u)
      continue
    }
    if (p.sub) { assert(p.base); count++ }
  }
}
course.forEach((chapter,c)=>chapter.forEach(lesson=>{
  scan(lesson,c)
  const formula=lesson[4]
  for (const expr of [...fractions,...roots]) if (formula.includes(expr)) seen.add(expr)
  assert(!formula.replace(pattern,'').replaceAll('dB/dec','').includes('/'),formula)
}))
bank.forEach(q=>scan(q.a,q.c))
papers.forEach((p,i)=>{ if (p) scan(p,i<12?i>>1:Math.floor((i-13)/8)) })
assert.equal(seen.size,fractions.length+roots.length)
assert.equal(course.flat().length,48)
assert.equal(bank.length,600)
assert.equal(papers.filter(Boolean).length,60)
assert(count>3000)
console.log('PASS: CE124 notation in 48 lessons, 600 MCQs and 60 papers ('+count+' indices), fractions, powers, SVG and Vietnamese text')
