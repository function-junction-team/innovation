/* Ms. Effie — Rich Response Formatting V1.1. Drop-in replacement for EffieMath.
 * Limited, escaped Markdown subset; no raw HTML, links, or external dependencies.
 * Existing streaming reader, graph commands, feedback boxes and KaTeX remain intact.
 */
(function (global) {
  'use strict';
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  const ready = () => typeof global.katex?.renderToString === 'function';
  const styles = `
.msg.bot .effie-rich {min-width:0;max-width:100%;line-height:1.58;}
.msg.bot .effie-rich > :first-child {margin-top:0;}
.msg.bot .effie-rich > :last-child {margin-bottom:0;}
.msg.bot .effie-rich p {margin:0.55em 0;}
.msg.bot .effie-rich .effie-heading {color:inherit;line-height:1.3;font-weight:800;margin:1em 0 .42em;}
.msg.bot .effie-rich h3.effie-heading {font-size:1.14em;}
.msg.bot .effie-rich h4.effie-heading {font-size:1.04em;}
.msg.bot .effie-rich h5.effie-heading {font-size:1em;}
.msg.bot .effie-rich ul,.msg.bot .effie-rich ol {margin:.45em 0 .65em;padding-inline-start:1.5em;list-style-position:outside;}
.msg.bot .effie-rich ul {list-style-type:disc;}
.msg.bot .effie-rich ol {list-style-type:decimal;}
.msg.bot .effie-rich li {margin:.24em 0;padding-inline-start:.12em;}
.msg.bot .effie-rich li::marker {color:#087e8b;font-weight:700;}
.msg.bot .effie-rich .effie-table-wrap {max-width:100%;overflow-x:auto;margin:.7em 0;border:1px solid #b8dce0;border-radius:10px;overscroll-behavior-inline:contain;}
.msg.bot .effie-rich table {border-collapse:collapse;width:100%;min-width:max-content;font-size:.94em;line-height:1.45;background:#fff;color:#123852;}
.msg.bot .effie-rich th,.msg.bot .effie-rich td {padding:.55em .75em;border-bottom:1px solid #dce9ed;border-right:1px solid #dce9ed;vertical-align:top;text-align:left;}
.msg.bot .effie-rich th {font-weight:800;background:#e0f4f3;color:#0d4265;}
.msg.bot .effie-rich tr:nth-child(even) td {background:#f4fafb;}
.msg.bot .effie-rich tr:last-child td {border-bottom:0;}
.msg.bot .effie-rich th:last-child,.msg.bot .effie-rich td:last-child {border-right:0;}
.msg.bot .effie-rich td.effie-center,.msg.bot .effie-rich th.effie-center {text-align:center;}
.msg.bot .effie-rich td.effie-right,.msg.bot .effie-rich th.effie-right {text-align:right;}
.msg.bot .effie-rich td .katex-display {margin:.2em 0;}
.msg.bot .effie-rich code {font-family:ui-monospace,monospace;font-size:.9em;white-space:pre-wrap;overflow-wrap:anywhere;background:rgba(6,154,166,.09);padding:.1em .25em;border-radius:4px;}
.msg.bot .effie-rich pre {white-space:pre-wrap;overflow-wrap:anywhere;background:rgba(6,154,166,.06);padding:.65em;border-radius:7px;margin:.55em 0;}
.msg.bot .effie-rich pre code {background:none;padding:0;}
.msg.bot .effie-rich .effie-rule {border:0;border-top:1px solid #c9e0e5;margin:.8em 0;}
.msg.bot .effie-rich .effie-math-block {overflow-x:auto;max-width:100%;}
.msg.bot .effie-rich .effie-math-inline {vertical-align:middle;}
@media(max-width:480px){.msg.bot .effie-rich th,.msg.bot .effie-rich td{padding:.45em .6em;}}
`;
  function installStyles() {
    const doc=global.document;
    if (!doc?.head || doc.getElementById('effie-rich-format-style')) return;
    const el=doc.createElement('style'); el.id='effie-rich-format-style'; el.textContent=styles; doc.head.appendChild(el);
  }
  function format(text, originalRenderer) {
    text=String(text).replace(/\r\n?/g,'\n');
    try {
      installStyles();
      let prefix='EFFIERICHSLOT'; while(text.includes(prefix)) prefix+='X';
      const slots=[];
      const slot=(html,block=false)=>{const key=prefix+slots.length+'END';slots.push({html,block});return key;};
      // Protect code and complete maths first, so their pipes, stars and newlines cannot become Markdown.
      const masked=text.replace(/```[^\n`]*\n([\s\S]*?)```|`([^`\n]+)`|\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]|\$\$([\s\S]*?)\$\$|(?<!\$)\$([^$\n]+)\$(?!\$)/g,(whole,fenced,code,inline,block,dollars,single)=>{
        if(fenced!==undefined) return slot('<pre><code>'+esc(fenced.replace(/\n$/,''))+'</code></pre>',true);
        if(code!==undefined) return slot('<code>'+esc(code)+'</code>');
        if(single!==undefined && !/[a-zA-Z=^_\\√π]/.test(single)) return slot(esc(whole));
        const tex=(inline??block??dollars??single).trim(), display=inline===undefined && single===undefined;
        let html;
        if(ready() && tex && tex.length<=2000 && slots.length<120){
          try {html=global.katex.renderToString(tex,{displayMode:display,throwOnError:true,trust:false,maxExpand:100,maxSize:12,strict:'error',output:'htmlAndMathml'});} catch(_){}
        }
        if(html===undefined) html=typeof originalRenderer==='function'?originalRenderer(whole):esc(whole);
        return slot('<span class="effie-math-'+(display?'block':'inline')+'">'+html+'</span>',display);
      });
      const tokenRE=new RegExp(prefix+'(\\d+)END','g');
      const restore=s=>s.replace(tokenRE,(key,i)=>slots[Number(i)]?.html??key);
      const inline=s=>(global.IFUNC_MATH?global.IFUNC_MATH.html(s):esc(s)).replace(/\\\|/g,'|').replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>').replace(/(^|[^*])\*(\S(?:[^*\n]*?\S)?)\*(?!\*)/g,'$1<em>$2</em>');
      const splitRow=line=>{
        let t=line.trim(), cells=[], current='', pipes=0;
        if(t.startsWith('|')) t=t.slice(1);
        if(t.endsWith('|') && !t.endsWith('\\|')) t=t.slice(0,-1);
        for(let i=0;i<t.length;i++){
          if(t[i]==='\\' && t[i+1]==='|'){current+='\\|';i++;}
          else if(t[i]==='|'){cells.push(current.trim());current='';pipes++;}
          else current+=t[i];
        }
        cells.push(current.trim());return pipes?cells:null;
      };
      const alignment=s=>/^:?-{1,}:?$/.test(s)?(s.endsWith(':')?(s.startsWith(':')?'effie-center':'effie-right'):'effie-left'):null;
      const tableAt=(lines,i)=>{
        if(i+2>=lines.length) return null;
        let separator=i+1;
        // AI sometimes leaves a blank line before the table separator.
        if(!lines[separator].trim() && separator+1<lines.length) separator++;
        const head=splitRow(lines[i]), sep=splitRow(lines[separator]);
        if(!head||!sep||head.length!==sep.length||head.length>20) return null;
        const aligns=sep.map(alignment); if(aligns.some(x=>!x))return null;
        let j=separator+1, rows=[];
        if(j<lines.length && !lines[j].trim()) j++;
        while(j<lines.length){const r=splitRow(lines[j]);if(!r||r.length!==head.length)break;rows.push(r);j++;}
        if(!rows.length)return null;
        const cell=(v,n,tag)=>'<'+tag+' class="'+aligns[n]+'"'+(tag==='th'?' scope="col"':'')+'>'+inline(v)+'</'+tag+'>';
        return {end:j,html:'<div class="effie-table-wrap" tabindex="0" role="region" aria-label="Mathematical table"><table><thead><tr>'+head.map((v,n)=>cell(v,n,'th')).join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((v,n)=>cell(v,n,'td')).join('')+'</tr>').join('')+'</tbody></table></div>'};
      };
      const heading=s=>/^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/.exec(s);
      const item=s=>/^([ \t]*)([-+*]|\d{1,6}[.)])\s+(.+)$/.exec(s);
      const rule=s=>/^\s{0,3}(?:-{3,}|\*{3,}|_{3,})\s*$/.test(s);
      const blockSlot=s=>{const m=new RegExp('^'+prefix+'(\\d+)END$').exec(s.trim());return m&&slots[Number(m[1])]?.block;};
      const indent=s=>s.replace(/\t/g,'    ').length;
      function renderList(lines,start,depth=0){
        const first=item(lines[start]), base=indent(first[1]), ordered=/^\d/.test(first[2]), tag=ordered?'ol':'ul';
        let out='<'+tag+(ordered?' start="'+parseInt(first[2],10)+'"':'')+'>', j=start;
        while(j<lines.length){
          const m=item(lines[j]);if(!m||indent(m[1])!==base||/^\d/.test(m[2])!==ordered)break;
          out+='<li'+(ordered?' value="'+parseInt(m[2],10)+'"':'')+'>'+inline(m[3]);j++;
          while(j<lines.length){
            const sub=item(lines[j]);
            if(sub&&indent(sub[1])>base&&depth<8){const nested=renderList(lines,j,depth+1);out+=nested.html;j=nested.end;continue;}
            if(!sub && lines[j].trim() && indent((/^\s*/.exec(lines[j])||[''])[0])>base){out+='<br>'+inline(lines[j].trim());j++;continue;}
            break;
          }
          out+='</li>';
        }
        return {end:j,html:out+'</'+tag+'>'};
      }
      function blocks(s){
        const lines=s.split('\n');let html='', paragraph=[];
        const flush=()=>{if(paragraph.length){
          const joined=paragraph.join('\n');
          const emphasis=paragraph.length>1 && /^\*(?!\*)([\s\S]*[^*])\*$/.exec(joined);
          html+='<p>'+(emphasis?'<em>'+emphasis[1].split('\n').map(inline).join('<br>')+'</em>':paragraph.map(inline).join('<br>'))+'</p>';paragraph=[];
        }};
        for(let i=0;i<lines.length;){
          const line=lines[i];if(!line.trim()){flush();i++;continue;}
          const table=tableAt(lines,i);if(table){flush();html+=table.html;i=table.end;continue;}
          const h=heading(line);if(h){flush();const level=h[1].length<=2?3:h[1].length<=4?4:5;html+='<h'+level+' class="effie-heading">'+inline(h[2])+'</h'+level+'>';i++;continue;}
          if(rule(line)){flush();html+='<hr class="effie-rule">';i++;continue;}
          if(item(line)){flush();const list=renderList(lines,i);html+=list.html;i=list.end;continue;}
          if(blockSlot(line)){flush();html+=line.trim();i++;continue;}
          paragraph.push(line);i++;
        }
        flush();return html;
      }
      // Keep the original teaching feedback classes; allow rich content inside each complete box.
      const marker=/\[\[(OK|WRONG|HINT)\]\]([\s\S]*?)\[\[\/\1\]\]/g;
      let html='', pos=0, m;
      while((m=marker.exec(masked))){html+=blocks(masked.slice(pos,m.index));const cls={OK:'box-ok',WRONG:'box-wrong',HINT:'hint-panel'}[m[1]];html+='<div class="'+cls+'">'+(m[1]==='HINT'?'<strong>Hint:</strong>':'')+blocks(m[2])+'</div>';pos=marker.lastIndex;}
      html+=blocks(masked.slice(pos));
      return '<div class="effie-rich">'+restore(html)+'</div>';
    } catch (_) {return typeof originalRenderer==='function'?originalRenderer(text):esc(text);}
  }
  global.EffieMath=Object.freeze({ready,format,version:'rich-v1.2'});
  installStyles();
})(globalThis);