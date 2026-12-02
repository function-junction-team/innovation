/* I-FUNC Math Notation 1.0 — display only; no evaluation or data mutation. */
(function(global){
  'use strict';
  const escape=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  const normalize=s=>String(s)
    .replace(/\b(?:infinity|infty)\b/gi,'∞').replace(/(?<=[(,\s−-])inf(?=[,)\s])/g,'∞').replace(/\bpi\b|(?<=\d)pi\b/g,'π').replace(/\btheta\b/g,'θ')
    .replace(/!=/g,'≠').replace(/>=/g,'≥').replace(/<=/g,'≤').replace(/\+\/-/g,'±').replace(/->/g,'→')
    .replace(/\bunion\b(?=\s*[([])/gi,'∪').replace(/\b(?:x|y)\s+not equal(?: to)?\s+(?=[a-z0-9−-])/g,m=>m[0]+' ≠ ')
    .replace(/(\d)\s+degrees\b/g,'$1°')
    .replace(/\b(45-45-90|30-60-90)\b/g,m=>m.split('-').map(x=>x+'°').join('–'))
    .replace(/(^|[\s(=+<>,\[≥≤≠:^])-(?=\d|[a-zA-Z]\b|[θπ∞]|\()/g,'$1−')
    .replace(/(?<=[\dxyabchkpθπ)\]])\s*-\s*(?=\d|[xyabchkp](?![A-Za-z])|[θπ(])/g,' − ');
  // Strictly bounded mathematical atoms; never turn ordinary prose such as growth/decay into fractions.
  const atom=String.raw`(?:[−-]?\d+(?:\.\d+)?(?:π|[a-z])?|[−-]?[a-zA-Zθπ]|[−-]?∞|\|[a-zA-Zθ]+\|)`;
  const frac=new RegExp(String.raw`(?<![A-Za-zθπ\d.])(${atom})\s*\/\s*(${atom}|\([^()\n]+\))(?![A-Za-zθπ\d]|\.\d)`,'gu');
  const superChars={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻','−':'⁻','+':'⁺','=':'⁼','(':'⁽',')':'⁾','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','f':'ᶠ','g':'ᵍ','h':'ʰ','i':'ⁱ','j':'ʲ','k':'ᵏ','l':'ˡ','m':'ᵐ','n':'ⁿ','o':'ᵒ','p':'ᵖ','r':'ʳ','s':'ˢ','t':'ᵗ','u':'ᵘ','v':'ᵛ','w':'ʷ','x':'ˣ','y':'ʸ','z':'ᶻ'};
  function balanced(s,i){const pair={'(':')','{':'}','[':']'};if(!pair[s[i]])return null;const stack=[pair[s[i]]];for(let j=i+1;j<s.length;j++){if(pair[s[j]])stack.push(pair[s[j]]);else if(s[j]===stack[stack.length-1]){stack.pop();if(!stack.length)return {body:s.slice(i+1,j),end:j+1};}else if(')}]'.includes(s[j]))return null;}return null;}
  function exponent(s,i){const group=balanced(s,i);if(group)return group;const m=/^[−-]?(?:\d+(?:\.\d+)?|[a-zA-Zθπ])/.exec(s.slice(i));return m?{body:m[0],end:i+m[0].length}:null;}
  function convert(s,mode,depth=0){if(depth>12)return mode==='html'?escape(s):s;let out='',i=0;const literal=mode==='html'?escape:String;
    while(i<s.length){
      const tail=s.slice(i);const root=/^(?:sqrt|√)\s*\(/.exec(tail);
      if(root){const g=balanced(s,i+root[0].length-1);if(g){const content=convert(g.body,mode,depth+1);out+=mode==='html'?'<span class="ifu-m-root"><span aria-hidden="true">√</span><span class="ifu-m-radicand">'+content+'</span></span>':'√('+content+')';i=g.end;continue;}}
      if(s[i]==='^'){const e=exponent(s,i+1);if(e){const body=e.body.trim();if(mode==='html')out+='<sup class="ifu-m-sup">'+convert(body,mode,depth+1)+'</sup>';else {const chars=[...body.replace(/\s+/g,'')];out+=chars.length&&chars.every(c=>superChars[c])?chars.map(c=>superChars[c]).join(''):'^('+body+')';}i=e.end;continue;}}
      if(mode==='html'){
        frac.lastIndex=i;const m=frac.exec(s);if(m&&m.index===i && !/^[\s]*[\^²³⁰¹⁴⁵⁶⁷⁸⁹/]/.test(s.slice(i+m[0].length)) && !/[\/\wπθ.]$/.test(s.slice(0,i))){let den=m[2];if(den[0]==='('&&den.endsWith(')'))den=den.slice(1,-1);out+='<span class="ifu-m-frac"><span class="ifu-m-num">'+convert(m[1],mode,depth+1)+'</span><span class="ifu-m-den">'+convert(den,mode,depth+1)+'</span></span>';i+=m[0].length;continue;}
      }
      out+=literal(s[i]);i++;
    }return out;
  }
  function html(value){return convert(normalize(value),'html');}
  function canvas(value){return convert(normalize(value),'canvas');}
  global.IFUNC_MATH=Object.freeze({html,canvas});
  if(global.document?.head){const style=global.document.createElement('style');style.id='ifunc-math-notation-style';style.textContent=`
.ifu-m-frac{display:inline-flex;flex-direction:column;align-items:stretch;vertical-align:middle;line-height:1.08;margin:0 .1em;text-align:center;white-space:nowrap;font-family:Georgia,'Cambria Math',serif;font-weight:inherit}
.ifu-m-num,.ifu-m-den{display:block;padding:.05em .16em;min-width:1em;text-align:center}.ifu-m-num{border-bottom:1.5px solid currentColor;padding-bottom:.11em}.ifu-m-den{padding-top:.1em}
.ifu-m-root{display:inline-flex;align-items:flex-start;vertical-align:middle;white-space:nowrap;font-family:Georgia,'Cambria Math',serif}.ifu-m-root>span:first-child{font-size:1.12em;line-height:1.05}.ifu-m-radicand{border-top:1.5px solid currentColor;padding:0 .08em;line-height:1.08}
sup.ifu-m-sup,.quiz-math sup.ifu-m-sup{position:static;vertical-align:super;font-size:.72em;line-height:0;margin:0;font-family:Georgia,'Cambria Math',serif;font-weight:inherit}
`;global.document.head.appendChild(style);}
})(typeof window!=='undefined'?window:globalThis);
