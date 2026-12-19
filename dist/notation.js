// The course, quiz IDs, search and Firebase records keep their original plain text.
// Only typeset complete, known CE124 symbols. E.g. "Vin" is a voltage, "Vincent" isn't.
;(() => {
  const symbols = new Map()
  function define(base, suffixes) {
    for (const sub of suffixes.split(' ')) symbols.set(base + sub, {base, sub})
  }
  define('V', 'A B C D E G K N O R S T X Y Z AB AK BB BC BE CB CC CE CEQ CQ DC DD DS DSQ EB GD GG GS GSQ OS Po Ra SG TH cm d i in k m o out p pp r ra ref tb th cao thấp đỉnh γ 1 2 + −')
  define('I', 'B BQ C CQ D DQ DSS E EQ F G L R3 RC RL RS S Z ZK ZM f i m 1 2')
  define('U', '1 2 AB CB D DC L m max p X,Ra')
  define('R', '1 2 3 4 A B C D E G L S TH b c e f g i in k out p s sig u')
  define('C', '1 2 3 A B S e f i min o s')
  define('A', '0 cl cm d i ol p v v0')
  define('D', '0 1 2 3 4')
  define('N', '1 2 p s')
  define('P', 'D L R Z i')
  define('v', 'b d g gs i in o out s sig + −')
  define('i', 'B b c d in − +')
  define('u', '2 AB L PN')
  define('f', '0 H L c r gợn nguồn')
  define('g', 'm m0')
  define('r', 'd o π')
  define('r′', 'e d')
  define('β', 'DC ac')
  define('α', 'DC')
  define('ω', 'c')
  define('Z', 'C i o')
  define('X', 'C')
  define('h', 'FE')
  define('log', '10')

  const aliases = {
    'V₊':'V+', 'V₋':'V−', 'V(+)':'V+', 'V(−)':'V−', 'Aₒₗ':'Aol', 'Uₚ₍ra₎':'Up(ra)', 'Uₚ':'Up',
    'ICsat':'IC(sat)', 'VCEsat':'VCE(sat)', 'VBEsat':'VBE(sat)', "r'e":'r′e'
  }
  // Juxtaposition is multiplication, not one long index. Preserve case (Rc ≠ RC).
  const products = {
    ICRC:'IC RC', IERE:'IE RE', IBRB:'IB RB', IBRTH:'IB RTH',
    R1R2:'R1 R2', R1R3:'R1 R3', R1C:'R1 C', R1CR3:'R1 C R3', RpR2:'Rp R2',
    RfCi:'Rf Ci', RiCf:'Ri Cf', gmRD:'gm RD', 'αIE':'α IE', 'βIB':'β IB',
    'βib':'β ib', 'βVcao':'β Vcao', 'βVthấp':'β Vthấp',
    'ΔVDS':'Δ VDS', 'ΔVin':'Δ Vin', 'ΔVout':'Δ Vout', 'ΔID':'Δ ID',
    'Δid':'Δ id', 'Δvgs':'Δ vgs', dVin:'d Vin', dvi:'d vi', dvo:'d vo',
    'πf0C':'π f0 C', 'πCf0':'π C f0', 'πf0CR2':'π f0 C R2', 'πCR2':'π C R2',
    'πRfc':'π R fc', 'πfcC':'π fc C', 'πfVp':'π f Vp', 'πRC':'π R C',
    'πfC':'π f C', 'jωRC':'j ω R C', 'jωC':'j ω C', fC:'f C'
  }
  const low = '₀₁₂₃₄₅₆₇₈₉', high = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺'
  const word = /10\^\([\d/.,−+-]+\)|[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+|log₁₀|Uₚ₍ra₎|UX,Ra|V\([+−]\)|[Vvi][+−₊₋]|[\p{L}][\p{L}\p{M}\d₀-₉ₐ-ₜ′']*(?:\((?:off|on|pp|base|sat)\))?/gu

  function parts(text, topic, diagram = false) {
    const result = []
    let last = 0
    for (const {0: raw, index} of text.matchAll(word)) {
      const next = index + raw.length
      let items
      if (high.includes(raw[0])) {
        items = [{power: Array.from(raw, ch => '0123456789−+'[high.indexOf(ch)]).join('')}]
      } else if (raw.startsWith('10^')) {
        items = [{base:'10', power:raw.slice(4,-1)}]
      } else {
        const key = Object.hasOwn(aliases,raw) ? aliases[raw] : raw.replace(/[₀-₉]/g, ch => String(low.indexOf(ch)))
        // Chapters 1 & 2 (zero-based) use collector resistance. In filters RC denotes R and C.
        if (key === 'RC' && !(topic === 1 || topic === 2 || (diagram && text.trim() === 'RC') || (!Number.isFinite(topic) && /\b(VCC|VCE|IC)\b/.test(text)))) continue
        if (key === 'CB' && topic !== 5 && !diagram && !/\bCA\b/.test(text)) continue
        if (key === 'Vi' && /^\s+(?:phân|sai|mạch|xử|điều)/iu.test(text.slice(next))) continue
        if (key === 'vi' && !diagram && !/^(?:$|\s*(?:[=·×/+−.,)]|bằng\b))/.test(text.slice(next))) continue
        if (key === 'id' && topic !== 3 && !/vgs|tăng|giảm|dòng/i.test(text)) continue
        const keys = Object.hasOwn(products,key) ? products[key].split(' ') : [key]
        items = keys.map(k => {
          const name = k.split('(')[0], s = symbols.get(name)
          if (!s) return {base:k}
          return name === k ? s : {base:s.base,sub:s.sub + k.slice(name.length)}
        })
        if (keys.length === 1 && !items[0].sub) continue
      }
      if (last < index) result.push(text.slice(last,index))
      result.push(...items)
      last = next
    }
    if (last < text.length) result.push(text.slice(last))
    return result
  }

  // Match unambiguous ratios in the lesson formula cards only. In prose a slash
  // can also be a unit, a source reference or a score. Longer ratios win.
  const fractions = [
    '(VS − Vγ) / (R + r′d)', 'U₂/U₁', 'N₂/N₁', '2Vđỉnh/π', 'Vđỉnh/π',
    'Vp/(f RL C)', 'Vr(pp)/VDC', '(Vin − VZ)/RS', 'VZ/RL', 'IC/IB',
    'β/(β + 1)', 'α/(1 − α)', 'vout/vin', '(VCC − VCEsat)/RC', 'Vpp/2',
    '(Vin − 0,7 V)/RB', 'ICsat/β', '(VBB − VBE)/RB', '(VCC − VBE)/[RB + (β + 1)RE]',
    'VCC·R2/(R1 + R2)', '(VTH − VBE)/[RTH + (β + 1)RE]',
    '(VCC − VBE)/[RB + (β + 1)(RC + RE)]', '25 mV/IE', 'Rc/(r′e + Ru)',
    'vs·Rin/(Rs + Rin)', 'Re/(r′e + Re)', '2IDSS/VGS(off)', 'VGS/VGS(off)',
    'VDD × R2/(R1 + R2)', 'ID(on)/[VGS(on) − Vth]²', 'Ad / độ lớn Acm', 'Rf/Ri',
    'Ri × Rf / (Ri + Rf)', 'GBW/Acl', 'độ lớn ΔVout / SR', 'R₂/(R₁ + R₂)',
    'V₁/R₁', 'V₂/R₂', 'Vin × Δt/(RC)', 'dVin/dt', 'ΔVin/Δt', '1/(2πRC)',
    '1/3', 'R₃/R₂', 'R₂/(4R₁CR₃)', 'biên độ ra / biên độ vào',
    '1/√[1 + (f/fc)²]', '1/√[1 + (fc/f)²]', 'f/fc', 'fc/f', 'R1/R2',
    '1/[2π√(RA × RB × CA × CB)]', 'f₀/BW', 'R1 × R3/(R1 + R3)',
    '1/[2πC√(Rp × R2)]', '1/(πCR2)'
  ]
  const roots = ['√(RA × RB × CA × CB)', '√(Rp × R2)', '√(fL × fH)', '√[1 + (f/fc)²]', '√[1 + (fc/f)²]']
  const expressions = [...fractions,...roots].sort((a,b)=>b.length-a.length)
  const pattern = new RegExp('(' + expressions.map(s=>s.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,'\\$&')).join('|') + ')','gu')
  const mathNS = 'http://www.w3.org/1998/Math/MathML'
  const svgNS = 'http://www.w3.org/2000/svg'
  function element(name, ...children) {
    const e = document.createElementNS(mathNS,name)
    e.append(...children)
    return e
  }
  function row(source, topic) {
    const s = source.trim().replace(/^\((.*)\)$|^\[(.*)\]$/, (_,a,b) => a ?? b)
    const group = element('mrow')
    if (s.startsWith('biên độ')) return element('mtext',s)
    if (s.startsWith('độ lớn ')) return element('mrow',element('mo','|'),row(s.slice(7),topic),element('mo','|'))
    // Keep parentheses around a squared expression, including (f/fc)².
    if (/^(\[.*\]|\(.*\))²$/.test(s)) {
      const base = element('mrow',element('mo',s[0]),row(s.slice(1,-2),topic),element('mo',s.at(-2)))
      return element('msup',base,element('mn','2'))
    }
    for (const [i,chunk] of s.split(pattern).entries()) {
      if (!chunk) continue
      if (i % 2) { group.append(expression(chunk,topic)); continue }
      for (const item of parts(chunk,topic)) {
        if (typeof item === 'string') {
          for (const token of item.match(/\d+(?:,\d+)?|mV|GBW|BW|SR|[^\s]/gu) || []) {
            const kind = /^\d/.test(token) ? 'mn' : /[+−·×()]/.test(token) ? 'mo' : 'mi'
            const x = element(kind,token)
            if (token === 'mV' || token === 'V' && chunk.includes('0,7')) x.setAttribute('mathvariant','normal')
            group.append(x)
          }
        } else if (item.sub) {
          group.append(element('msub',element('mi',item.base),element('mtext',item.sub)))
        } else if (item.power) {
          const prev = group.lastElementChild
          if (prev) group.append(element('msup',prev,element('mn',item.power)))
        } else group.append(element('mi',item.base))
      }
    }
    return group
  }
  function expression(chunk,topic) {
    if (chunk.startsWith('√')) {
      const body=chunk.slice(2,-1)
      if (body.startsWith('1 + ')) return element('msqrt',element('mn','1'),element('mo','+'),row(body.slice(4),topic))
      return element('msqrt',row(body,topic))
    }
    const split=chunk.indexOf('/')
    return element('mfrac',row(chunk.slice(0,split),topic),row(chunk.slice(split+1),topic))
  }
  function formula(text,topic) {
    const result=document.createDocumentFragment()
    for (const clause of text.split(/\s{2,}[·•]\s{2,}/)) {
      const line=document.createElement('div')
      line.className='ce-equation'
      for (const [i,chunk] of clause.split(pattern).entries()) {
        if (!chunk) continue
        if (i%2) {
          const math=element('math',expression(chunk,topic))
          math.setAttribute('aria-label',chunk)
          math.setAttribute('displaystyle','true')
          line.append(math)
        } else line.append(inline(chunk,topic,false))
      }
      result.append(line)
    }
    return result
  }

  function inline(text,topic,diagram,items=parts(text,topic,diagram)) {
    const out=document.createDocumentFragment()
    for (const item of items) {
      if (typeof item === 'string') { out.append(item); continue }
      const {base,sub,power}=item
      const box=diagram ? document.createElementNS(svgNS,'tspan') : document.createElement('var')
      box.setAttribute('class','ce-symbol')
      if (base) box.append(base)
      if (sub || power) {
        const suffix=diagram ? document.createElementNS(svgNS,'tspan') : document.createElement(sub?'sub':'sup')
        if (diagram) {
          suffix.setAttribute('font-size','76%')
          suffix.setAttribute('baseline-shift',sub?'-25%':'40%')
        }
        suffix.append(sub || power)
        box.append(suffix)
      }
      out.append(box)
    }
    return out
  }

  // Only visit newly rendered content, including modal questions, live readings and AI replies.
  // Never interpret user text as markup, touch editable fields or rewrite our own nodes.
  const skip='script,style,input,textarea,select,option,code,pre,[contenteditable],.note,.mine,.keys,.sketchArea,.ce-copy,.ce-symbol,.ce-equation,math,#time,#level'
  function format(node) {
    const parent=node.parentElement, text=node.data
    if (!parent || !text.trim() || parent.closest(skip)) return
    const diagram=parent.namespaceURI===svgNS
    if (diagram && parent.localName!=='text') return
    const block=parent.classList.contains('formula') && parent.childNodes.length===1
    const topic=Number(parent.closest('[data-topic]')?.dataset.topic)
    if (block) {
      node.replaceWith(formula(text,topic))
    } else {
      const items=parts(text,topic,diagram)
      if (!items.some(p=>typeof p!=='string')) return
      const out=inline(text,topic,diagram,items)
      // A sentence split into separate flex items would introduce gaps between symbols.
      if (!diagram && out.childNodes.length>1 && parent.matches('label,summary,.row,.sideLink,.btn,.text,.tile,.tip,.branches button,.rubric label,.chatIdeas button')) {
        const copy=document.createElement('span')
        copy.className='ce-copy'
        copy.append(out)
        node.replaceWith(copy)
      } else node.replaceWith(out)
    }
  }
  function typeset(root) {
    if (root.nodeType===3) return format(root)
    if (root.nodeType!==1 || root.matches(skip)) return
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
    const nodes=[]
    while (walker.nextNode()) nodes.push(walker.currentNode)
    nodes.forEach(format)
  }
  if (typeof module!=='undefined' && module.exports) {
    module.exports={parts,typeset,fractions,roots,pattern,formula}
  } else {
    const observer=new MutationObserver(records=>{
      for (const record of records) for (const node of record.addedNodes) {
        if (node.isConnected) typeset(node)
      }
    })
    observer.observe(document.body,{subtree:true,childList:true})
  }
})()
