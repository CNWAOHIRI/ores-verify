// Ores Tech | Agent Services
// One atomic assertion per line. No substring matches or fuzzy verdicts.
function key(s){
  return s.normalize('NFC').trim().replace(/\s+/gu,' ').replace(/\.$/,'')
}
function equivalent(s){
  if(/\b(if|unless|except|only|or|and)\b/i.test(s)) return s
  return s.replace(/ (is|are|was|were) (not )?permitted$/, (_,v,n)=>' '+v+' '+(n||'')+'allowed')
}
function opposite(s){
  const m=s.match(/^(.+?) (is|are|was|were) (not )?(allowed|permitted|required|mandatory|available|eligible)$/i)
  if(!m||/\b(no|never|not|unless|if|and|or|only|neither|except|without)\b/i.test(m[1])) return null
  return m[1]+' '+m[2]+' '+(m[3]?'':'not ')+m[4]
}
export function verify({claims,evidence}){
  if(!Array.isArray(claims)||!claims.length||claims.length>50||
     !Array.isArray(evidence)||evidence.length>100) throw Error('Invalid batch')
  const ids=new Set(), index=new Map()
  for(const {id,text} of evidence){
    if(typeof id!=='string'||!id.trim()||ids.has(id)||typeof text!=='string'||!text.trim()) throw Error('Invalid source')
    ids.add(id)
    text.split(/\r?\n/).forEach((quote,i)=>{
      const k=equivalent(key(quote))
      if(!k) return
      if(!index.has(k)) index.set(k,[])
      index.get(k).push({id,line:i+1,quote})
    })
  }
  const counts={supported:0,contradicted:0,conflicting:0,unsupported:0}
  const results=claims.map(claim=>{
    if(typeof claim!=='string'||claim.length>1000||/[\r\n]/.test(claim)||!key(claim)) throw Error('Invalid claim')
    const k=equivalent(key(claim))
    const supporting=index.get(k)||[], opposing=index.get(opposite(k))||[]
    if(/^The fee is €(0|[1-9]\d*)$/.test(k)){
      for(const [other,refs] of index){
        if(other!==k && /^The fee is €(0|[1-9]\d*)$/.test(other)) opposing.push(...refs)
      }
    }
    const verdict=supporting.length?(opposing.length?'conflicting':'supported'):
      (opposing.length?'contradicted':'unsupported')
    counts[verdict]++
    return {claim,verdict,supporting,opposing}
  })
  return {method:'literal-lines-v2',counts,supportRate:counts.supported/claims.length,
    requiresReview:counts.supported!==claims.length,results}
}
